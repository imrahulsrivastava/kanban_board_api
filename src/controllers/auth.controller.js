import UserService from "../services/user.service.js";
import asyncHandler from "../util/asyncHandler.util.js";
import { assignCookie, removeCookie } from "../util/cookie.util.js";
import { ApiError, ApiResponse } from "../util/response.util.js";

export const register = asyncHandler(async (req, res, next) => {
   if (req.cookies?.accessToken) {
      throw ApiError(400, "Found logged in user");
   }

   const { name, age, email, password } = req.body || {};

   const existingUser = await UserService.getByEmail(email);
   if (existingUser) {
      throw ApiError(409, "Email already in use");
   }

   const newUser = await UserService.createNew({ email, password, name, age });

   const accessToken = newUser.generateAccessToken();
   const refreshToken = newUser.generateRefreshToken();

   assignCookie(res, "accessToken", accessToken);
   assignCookie(res, "refreshToken", refreshToken);

   return ApiResponse(res, 201, "User creation successful", {
      id: newUser._id.toString(),
      role: newUser.role,
      email: newUser.email,
      name: newUser.name,
      age: newUser.age,
   });
});

export const login = asyncHandler(async (req, res, next) => {
   if (req.cookies?.accessToken) {
      throw ApiError(400, "Found logged in user");
   }

   const { email, password } = req.body || {};

   const user = await UserService.getByEmail(email, true);
   if (!user) {
      throw ApiError(404, "No user found");
   }

   const matchedPassword = user.matchPassword(password);
   if (!matchedPassword) {
      throw ApiError(400, "Incorrect password");
   }

   const accessToken = user.generateAccessToken();
   const refreshToken = user.generateRefreshToken();

   assignCookie(res, "accessToken", accessToken);
   assignCookie(res, "refreshToken", refreshToken);

   return ApiResponse(res, 200, "Login successful", {
      id: user._id.toString(),
      role: user.role,
      email: user.email,
      name: user.name,
      age: user.age,
   });
});

export const logout = asyncHandler(async (req, res, next) => {
   removeCookie(res, "accessToken");
   removeCookie(res, "refreshToken");
   return ApiResponse(res, 200, "Logout successful");
});
