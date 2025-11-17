import TaskService from "../services/task.service.js";
import UserService from "../services/user.service.js";
import asyncHandler from "../util/asyncHandler.util.js";
import { removeCookie } from "../util/cookie.util.js";
import { ApiError, ApiResponse } from "../util/response.util.js";

export const getMe = asyncHandler(async (req, res, next) => {
   const { id, role, email, name, age } = req.user;

   return ApiResponse(res, 200, "User retrieval successful", {
      id,
      role,
      email,
      name,
      age,
   });
});

export const updateUser = asyncHandler(async (req, res, next) => {
   const { id } = req.params || {};
   if (!id) {
      throw ApiError(400, "Id is required");
   }

   const isOwner = req.user.id === id;
   if (!isOwner) {
      throw ApiError(403, "You are not authorized to update another user");
   }

   const user = await UserService.getById(id, true);
   if (!user) {
      throw ApiError(404, "User not found");
   }

   const { name, age, email, password } = req.body || {};
   let updatingValueFound = false;

   if (name && user.name !== name) {
      updatingValueFound = true;
      user.name = name;
   }

   if (age && user.age !== age) {
      if (!updatingValueFound) {
         updatingValueFound = true;
      }
      user.age = age;
   }

   if (email && user.email !== email) {
      if (!updatingValueFound) {
         updatingValueFound = true;
      }
      user.email = email;
   }

   if (password && !user.matchPassword(password)) {
      if (!updatingValueFound) {
         updatingValueFound = true;
      }
      user.password = password;
   }

   if (updatingValueFound) {
      await UserService.save(user);
   }

   return ApiResponse(
      res,
      200,
      `${updatingValueFound ? "User updation successful" : "Nothing to update"}`,
      {
         id: user._id.toString(),
         role: user.role,
         email: user.email,
         name: user.name,
      },
   );
});

export const deleteUser = asyncHandler(async (req, res, next) => {
   const { id } = req.params || {};
   if (!id) {
      throw ApiError(400, "id is required as params");
   }

   const isOwner = req.user.id === id;
   if (!isOwner) {
      throw ApiError(403, "You are not authorized to delete another user");
   }

   const user = await UserService.getById(id);
   if (!user) {
      throw ApiError(404, "No user found");
   }

   await UserService.delete(id);
   await TaskService.deleteAll(id);

   removeCookie(res, "accessToken");
   removeCookie(res, "refreshToken");

   return ApiResponse(res, 200, "User deletion successful");
});
