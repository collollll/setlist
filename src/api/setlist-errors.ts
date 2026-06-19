export class SetlistApiError extends Error {
  readonly status: number;

  constructor(status: number, message?: string) {
    super(message ?? `setlist.fm API error: ${status}`);
    this.name = "SetlistApiError";
    this.status = status;
  }
}

export function isSetlistApiError(error: unknown): error is SetlistApiError {
  return error instanceof SetlistApiError;
}

export function isSetlistRateLimited(error: unknown): boolean {
  return isSetlistApiError(error) && error.status === 429;
}

export function isSetlistNotFound(error: unknown): boolean {
  return isSetlistApiError(error) && error.status === 404;
}
