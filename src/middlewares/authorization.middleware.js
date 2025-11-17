import asyncHandler from "../util/asyncHandler.util.js";
import { ApiError } from "../util/response.util.js";

const authorization = asyncHandler(async (request, response, nextHandler) => {
   switch (request.user.role) {
      case "admin":
         nextHandler();
      default:
         throw ApiError(403, "You are not authorized");
   }
});

export default authorization;
