import { inProduction } from "../constants.js";
import { ApiError } from "../util/response.util.js";

function errorMiddleware(error, request, response, nextHandler) {
   const newError =
      error instanceof ApiError
         ? error
         : new ApiError(error.statusCode, error.message, error.stack);

   if (!inProduction) {
      const excluded = ["node_modules", "node:internal", "CustomError", "ApiError", "asyncHandler"];

      newError.stack = newError.stack
         .split("\n")
         .filter((line) => !excluded.some((excludedItem) => line.includes(excludedItem)))
         .map((line) => line.trim())
         .join("\n    ");

      console.error(newError);
   }

   return response.status(newError.statusCode).json({
      statusCode: newError.statusCode,
      success: newError.success,
      message: newError.message,
      data: newError.data,
      stack: inProduction ? null : newError.stack,
   });
}

export default errorMiddleware;
