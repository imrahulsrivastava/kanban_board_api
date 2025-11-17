export class CustomError extends Error {
   constructor(statusCode = 500, message = "Something went wrong", stack = null) {
      super(message);
      this.statusCode = statusCode;
      this.success = false;
      this.data = null;

      if (stack) {
         this.stack = stack;
      } else {
         Error.captureStackTrace(this, this.constructor);
      }
   }
}

class CustomResponse {
   constructor(statusCode = 200, message = "Request successful", data = null) {
      this.statusCode = statusCode;
      this.success = statusCode >= 200 && statusCode < 300;
      this.message = message;
      this.data = data;
   }
}

export function ApiError(statusCode, message, stack) {
   return new CustomError(statusCode, message, stack);
}

export function ApiResponse(response, statusCode, message, data) {
   const responseObj = new CustomResponse(statusCode, message, data);
   return response.status(responseObj.statusCode).json({
      statusCode: responseObj.statusCode,
      success: responseObj.success,
      message: responseObj.message,
      data: responseObj.data,
   });
}
