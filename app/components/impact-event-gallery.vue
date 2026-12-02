<script setup lang="ts">
import VueEasyLightbox from "vue-easy-lightbox";

const { data, status } = useFetch("/api/event-images", { lazy: true });
const images = computed(() => data.value ?? []);
const imageUrls = computed(() => images.value.map((image) => image.url));
const track = useTemplateRef<HTMLElement>("track");
const lightboxIndex = ref(0);
const lightboxVisible = ref(false);

function scrollGallery(direction: number) {
  if (!track.value) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  track.value.scrollBy({
    left: direction * track.value.clientWidth * 0.85,
    behavior: reducedMotion ? "instant" : "smooth",
  });
}

function openImage(index: number) {
  lightboxIndex.value = index;
  lightboxVisible.value = true;
}
</script>

<template>
  <div class="event-gallery" role="group" aria-label="Event photos">
    <div v-if="images.length" class="gallery-strip">
      <button v-if="images.length > 1" class="gallery-arrow" type="button" aria-label="Scroll photos left" @click="scrollGallery(-1)">
        <span aria-hidden="true">‹</span>
      </button>
      <div ref="track" class="gallery-track">
        <button
          v-for="(image, index) in images"
          :key="image.id"
          class="gallery-photo"
          type="button"
          :aria-label="`Enlarge event photo ${index + 1}`"
          @click="openImage(index)"
        >
          <img :src="image.url" alt="" loading="lazy">
        </button>
      </div>
      <button v-if="images.length > 1" class="gallery-arrow" type="button" aria-label="Scroll photos right" @click="scrollGallery(1)">
        <span aria-hidden="true">›</span>
      </button>
    </div>
    <div v-else class="gallery-placeholder">
      <span v-if="status === 'error'">Event photos are temporarily unavailable.</span>
      <span v-else-if="status === 'success'">Event photos coming soon</span>
    </div>

    <ClientOnly>
      <VueEasyLightbox
        v-if="images.length"
        :imgs="imageUrls"
        :index="lightboxIndex"
        :visible="lightboxVisible"
        @hide="lightboxVisible = false"
      />
    </ClientOnly>
  </div>
</template>

<style scoped>
.event-gallery {
  --gallery-height: clamp(13rem, 19vw, 23rem);
  margin: clamp(1.5rem, 2.5vw, 3rem) auto 0;
  max-width: 125rem;
}

.gallery-strip {
  display: flex;
  align-items: center;
}

.gallery-track {
  display: flex;
  flex: 1;
  min-width: 0;
  overflow-x: auto;
}

.gallery-photo,
.gallery-arrow {
  border: 0;
  padding: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
}

.gallery-photo {
  flex: 0 0 auto;
}

.gallery-photo img {
  display: block;
  height: var(--gallery-height);
  width: auto;
  max-width: min(65vw, 38rem);
  min-width: 8rem;
  object-fit: cover;
}

.gallery-photo:focus-visible {
  position: relative;
  outline: 3px solid var(--impact-gold);
  outline-offset: -3px;
}

.gallery-arrow {
  min-width: clamp(2rem, 4vw, 4rem);
  min-height: 44px;
  font-size: clamp(2.75rem, 5vw, 5rem);
  line-height: 1;
}

.gallery-placeholder {
  display: grid;
  min-height: var(--gallery-height);
  margin-inline: clamp(1rem, 2vw, 2.5rem);
  place-items: center;
  border: 1px dashed var(--impact-gold);
  color: var(--impact-gold);
}
</style>
