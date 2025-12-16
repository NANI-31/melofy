export class ApiError extends Error {
  public statusCode: number;
  public isOperational: boolean;

  constructor(
    statusCode: number,
    message: string = "Something went wrong",
    isOperational = true
  ) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;

    // Prevent prototype pollution attacks
    Error.captureStackTrace(this, this.constructor);
  }
}
