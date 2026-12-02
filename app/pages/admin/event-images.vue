<script setup lang="ts">
import { getImageValidationMessage } from "~~/utils/validation/image";

definePageMeta({ layout: "dashboard", middleware: "admin" });
useSeoMeta({ title: "Event Images", robots: "noindex, nofollow" });

const { data: images, status, refresh } = await useFetch("/api/event-images");
const selectedFiles = shallowRef<File[]>([]);
const uploading = ref(false);
const deletingId = ref<string | null>(null);
const deletionMessage = ref("");
const deletionError = ref("");
const message = ref("");
const failures = ref<string[]>([]);

function selectFiles(event: Event) {
  const input = event.target as HTMLInputElement;
  selectedFiles.value = Array.from(input.files ?? []);
  input.value = "";
  message.value = "";
  failures.value = [];
}

async function uploadImages() {
  if (uploading.value || deletingId.value || !selectedFiles.value.length) return;

  uploading.value = true;
  message.value = "";
  const failedFiles: File[] = [];
  const errors: string[] = [];
  let uploaded = 0;

  try {
    for (const file of selectedFiles.value) {
      const validationMessage = getImageValidationMessage({
        size: file.size,
        contentType: file.type,
      }, { enforceSizeLimit: false });

      if (validationMessage) {
        errors.push(`${file.name}: ${validationMessage}`);
        continue;
      }

      const form = new FormData();
      form.append("image", file);

      try {
        await $fetch("/api/admin/event-images", { method: "POST", body: form });
        uploaded++;
      } catch {
        failedFiles.push(file);
        errors.push(`${file.name}: Upload failed. You can retry this file.`);
      }
    }
  } finally {
    selectedFiles.value = failedFiles;
    failures.value = errors;
    message.value = uploaded ? `Uploaded ${uploaded} ${uploaded === 1 ? "image" : "images"}.` : "";
    if (uploaded) await refresh();
    uploading.value = false;
  }
}

async function deleteImage(image: { id: string; name: string }) {
  if (uploading.value || deletingId.value) return;
  if (!window.confirm("Permanently delete this photo from the Impact gallery?")) return;

  deletingId.value = image.id;
  deletionMessage.value = "";
  deletionError.value = "";
  try {
    await $fetch("/api/admin/event-images", {
      method: "DELETE",
      body: { name: image.name },
    });
    images.value = images.value?.filter(({ id }) => id !== image.id);
    deletionMessage.value = "Event photo deleted.";
  } catch {
    deletionError.value = "Could not delete the event photo. Please try again.";
  } finally {
    deletingId.value = null;
  }
}
</script>

<template>
  <div class="admin-page">
    <AdminPageHeader title="Event Images" description="Upload photos to the gallery on the Impact page." />

    <AdminPanel class="admin-section">
      <form class="event-upload" @submit.prevent="uploadImages">
        <label for="event-image-files">Choose images</label>
        <input
          id="event-image-files"
          type="file"
          multiple
          accept="image/jpeg,image/png,image/gif,image/webp"
          aria-describedby="event-image-formats"
          :disabled="uploading"
          @change="selectFiles"
        >
        <p id="event-image-formats">JPEG, PNG, GIF, or WebP. Uploading publishes the images immediately.</p>
        <p v-if="selectedFiles.length">{{ selectedFiles.length }} ready to upload</p>
        <Button type="submit" :disabled="uploading || !!deletingId || !selectedFiles.length">
          {{ uploading ? "Uploading…" : "Upload images" }}
        </Button>
        <p v-if="message" role="status">{{ message }}</p>
        <ul v-if="failures.length" role="alert">
          <li v-for="(failure, index) in failures" :key="index">{{ failure }}</li>
        </ul>
      </form>
    </AdminPanel>

    <p v-if="deletionMessage" role="status">{{ deletionMessage }}</p>
    <p v-if="deletionError" role="alert">{{ deletionError }}</p>
    <p v-if="status === 'pending'" role="status">Loading event images…</p>
    <AdminEmptyState v-else-if="status === 'error'" title="Event images could not be loaded" message="Refresh the page to try again." />
    <AdminEmptyState v-else-if="!images?.length" title="No event images yet" message="Uploaded images will appear here." />
    <div v-else class="admin-cards">
      <article v-for="(image, index) in images" :key="image.id" class="admin-card">
        <img :src="image.url" :alt="`Event photo ${index + 1}`" class="admin-card__image" loading="lazy">
        <div class="admin-card__body">
          <div class="admin-card__actions">
            <Button
              variant="danger"
              :disabled="uploading || !!deletingId"
              :aria-label="`Delete event photo ${index + 1}`"
              @click="deleteImage(image)"
            >
              {{ deletingId === image.id ? "Deleting…" : "Delete" }}
            </Button>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.event-upload {
  display: grid;
  justify-items: start;
  gap: 0.75rem;
}

.event-upload p,
.event-upload ul {
  margin: 0;
}

.event-upload input {
  max-width: 100%;
}
</style>
