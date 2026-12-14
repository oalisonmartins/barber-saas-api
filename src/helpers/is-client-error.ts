import type { ClientError } from "@/errors/client-error";

export function isClientError(error: unknown): error is ClientError {
  return (
    error instanceof Error &&
    "statusCode" in error &&
    typeof error.statusCode === "number" &&
    Number.isInteger(error.statusCode) &&
    error.statusCode < 500 &&
    error.statusCode >= 400 &&
    (!("code" in error) || error.code === undefined || typeof error.code === "string")
  );
}
