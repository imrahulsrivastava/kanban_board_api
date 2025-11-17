import jwt from "jsonwebtoken";

import asyncHandler from "../util/asyncHandler.util.js";
import { ApiError, ApiResponse } from "../util/response.util.js";
import { assignCookie } from "../util/cookie.util.js";

import UserService from "../services/user.service.js";

const verifyTokenAndGetUser = async (tokenName, token, secret) => {
   if (!token) {
      throw ApiError(400, `${tokenName} token is missing`);
   }

   let decoded;

   try {
      decoded = jwt.verify(token, secret);
   } catch (error) {
      throw ApiError(401, `${tokenName} token is invalid or expired`);
   }

   const user = await UserService.getById(decoded.id);

   if (!user) {
      throw ApiError(404, "User not found");
   }

   return user;
};

export const authentication = asyncHandler(async (request, response, nextHandler) => {
   const { accessToken } = request.cookies || {};
   const user = await verifyTokenAndGetUser("Access", accessToken, process.env.ACCESS_TOKEN_SECRET);

   request.user = {
      id: user._id.toString(),
      role: user.role,
      email: user.email,
      name: user.name,
      age: user.age,
   };

   nextHandler();
});

export const refreshAuthentication = asyncHandler(async (request, response, nextHandler) => {
   const { refreshToken } = request.cookies || {};
   const user = await verifyTokenAndGetUser(
      "Refresh",
      refreshToken,
      process.env.REFRESH_TOKEN_SECRET,
   );

   const newAccessToken = await user.generateAccessToken();

   assignCookie(response, "accessToken", newAccessToken);

   return ApiResponse(response, 200, "Assigning new access token successful");
});
