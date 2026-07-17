import { AppError } from "../../common/errors/app-error.js";

const ALLOWED_CREATE_FIELDS = ["title", "content"];
const ALLOWED_UPDATE_FIELDS = ["title", "content"];

function ensurePlainObject(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new AppError("Request body must be a JSON object", 400);
  }
}

function rejectUnsupportedFields(input, allowedFields) {
  const unsupportedFields = Object.keys(input).filter(
    (field) => !allowedFields.includes(field),
  );

  if (unsupportedFields.length > 0) {
    throw new AppError(
      `Unsupported field(s): ${unsupportedFields.join(", ")}`,
      400,
    );
  }
}

function validateTitle(title) {
  if (typeof title !== "string" || !title.trim()) {
    throw new AppError("Title must be a non-empty string", 400);
  }

  const cleanedTitle = title.trim();

  if (cleanedTitle.length > 255) {
    throw new AppError("Title must not exceed 255 characters", 400);
  }

  return cleanedTitle;
}

function validateContent(content) {
  if (typeof content !== "string" || !content.trim()) {
    throw new AppError("Content must be a non-empty string", 400);
  }

  return content;
}

export function validateBlogId(value) {
  const blogId = Number(value);

  if (!Number.isInteger(blogId) || blogId <= 0) {
    throw new AppError("Blog ID must be a positive integer", 400);
  }

  return blogId;
}

export function validateCreateBlogInput(input) {
  ensurePlainObject(input);

  rejectUnsupportedFields(input, ALLOWED_CREATE_FIELDS);

  return {
    title: validateTitle(input.title),
    content: validateContent(input.content),
  };
}

export function validateUpdateBlogInput(input) {
  ensurePlainObject(input);

  rejectUnsupportedFields(input, ALLOWED_UPDATE_FIELDS);

  const providedFields = Object.keys(input);

  if (providedFields.length === 0) {
    throw new AppError("At least one field must be provided", 400);
  }

  const updates = {};

  if (input.title !== undefined) {
    updates.title = validateTitle(input.title);
  }

  if (input.content !== undefined) {
    updates.content = validateContent(input.content);
  }

  return updates;
}
