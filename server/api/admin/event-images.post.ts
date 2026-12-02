import { randomUUID } from "node:crypto";
import { serverSupabaseClient } from "#supabase/server";
import { fileTypeFromBuffer } from "file-type";
import { uploadFile } from "@server/services/storage.service";
import { requireAdmin } from "@server/utils/auth/requireAdmin";
import { eventImageBucket, eventImageFolder } from "@server/utils/event-image-storage";
import { getImageValidationMessage } from "~~/utils/validation/image";

export default defineEventHandler(async (event) => {
  await requireAdmin(event);

  const fields = await readMultipartFormData(event);
  const image = fields?.find((field) => field.name === "image" && field.filename);
  if (!image?.data.length) {
    throw createError({ statusCode: 400, statusMessage: "Please select an image" });
  }

  const type = await fileTypeFromBuffer(image.data).catch(() => undefined);
  if (!type) {
    throw createError({ statusCode: 400, statusMessage: "Unsupported image type" });
  }

  const upload = {
    filename: `${eventImageFolder}/${Date.now()}-${randomUUID()}.${type.ext}`,
    buffer: image.data,
    size: image.data.length,
    contentType: type.mime,
  };

  const validationMessage = getImageValidationMessage(upload, { enforceSizeLimit: false });
  if (validationMessage) {
    throw createError({ statusCode: 400, statusMessage: validationMessage });
  }

  const supabase = await serverSupabaseClient(event);
  try {
    await uploadFile(supabase, upload, eventImageBucket);
  } catch {
    throw createError({ statusCode: 502, statusMessage: "Could not upload event image" });
  }

  setResponseStatus(event, 201);
  return { success: true };
});
