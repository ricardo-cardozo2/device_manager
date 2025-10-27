export class ValidationError extends Error {
  status = 422;
  details: unknown;
  constructor(message: string, details?: unknown) {
    super(message);
    this.details = details;
  }
}
