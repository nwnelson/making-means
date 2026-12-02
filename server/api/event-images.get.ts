import { serverSupabaseClient } from "#supabase/server";
import { eventImageBucket, eventImageFolder } from "@server/utils/event-image-storage";

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseClient(event);
  const storage = supabase.storage.from(eventImageBucket);
  const images: { id: string; name: string; url: string }[] = [];
  const limit = 100;

  for (let offset = 0; ; offset += limit) {
    const { data, error } = await storage.list(eventImageFolder, {
      limit,
      offset,
      sortBy: { column: "name", order: "asc" },
    });

    if (error) {
      throw createError({ statusCode: 502, statusMessage: "Could not load event images" });
    }

    for (const image of data) {
      if (image.id) {
        const { data: { publicUrl } } = storage.getPublicUrl(`${eventImageFolder}/${image.name}`);
        images.push({ id: image.id, name: image.name, url: publicUrl });
      }
    }

    if (data.length < limit) return images;
  }
});
