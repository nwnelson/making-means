import { serverSupabaseClient } from "#supabase/server";
import { deleteFile } from "@server/services/storage.service";
import { requireAdmin } from "@server/utils/auth/requireAdmin";
import { eventImageBucket, eventImageFolder } from "@server/utils/event-image-storage";

export default defineEventHandler(async (event) => {
  await requireAdmin(event);

  const body = await readBody(event);
  const name = body?.name;
  if (typeof name !== "string" || !name.trim() || name === "." || name === ".." ||
      ["/", "\\", "\0"].some((character) => name.includes(character))) {
    throw createError({ statusCode: 400, statusMessage: "Invalid event image name" });
  }

  const supabase = await serverSupabaseClient(event);
  try {
    await deleteFile(supabase, `${eventImageFolder}/${name}`, eventImageBucket);
  } catch {
    throw createError({ statusCode: 502, statusMessage: "Could not delete event image" });
  }

  return { success: true };
});
