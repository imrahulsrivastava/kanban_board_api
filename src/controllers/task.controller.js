import asyncHandler from "../util/asyncHandler.util.js";
import { ApiError, ApiResponse } from "../util/response.util.js";

import TaskService from "../services/task.service.js";

export const getAllTasks = asyncHandler(async (req, res, next) => {
   let tasks = await TaskService.getAll(req.user.id);

   tasks = tasks.map((task) => ({
      id: task._id.toString(),
      title: task.title,
      status: task.status,
   }));

   return ApiResponse(
      res,
      200,
      `${tasks.length === 0 ? "No task found" : "Tasks retrieval successful"}`,
      tasks,
   );
});

export const createTask = asyncHandler(async (req, res, next) => {
   const { title, status } = req.body || {};

   const newTask = await TaskService.create({ owner: req.user.id, title, status });

   return ApiResponse(res, 201, "Task creation successful", {
      id: newTask._id.toString(),
      title: newTask.title,
      status: newTask.status,
   });
});

export const updateTask = asyncHandler(async (req, res, next) => {
   const { id } = req.params || {};
   if (!id) {
      throw ApiError(400, "Id is required");
   }

   const task = await TaskService.getById(id);
   if (!task) {
      throw ApiError(404, "No task found");
   }

   if (req.user.id !== task.owner._id.toString()) {
      throw ApiError(403, "You are not authorized to update another user's task");
   }

   const { title, description, status } = req.body || {};
   let updatingValueFound = false;

   if (title && task.title !== title) {
      updatingValueFound = true;
      task.title = title;
   }

   if (status && task.status !== status) {
      if (!updatingValueFound) {
         updatingValueFound = true;
      }
      task.status = status;
   }

   if (updatingValueFound) {
      await TaskService.save(task);
   }

   return ApiResponse(
      res,
      200,
      `${updatingValueFound ? "Task updation successful" : "Nothing to update"}`,
      {
         id: task._id.toString(),
         title: task.title,
         status: task.status,
      },
   );
});

export const deleteTask = asyncHandler(async (req, res, next) => {
   const { id } = req.params || {};
   if (!id) {
      throw ApiError(400, "Id is required");
   }

   const task = await TaskService.getById(id);
   if (!task) {
      throw ApiError(404, "No task found");
   }

   if (req.user.id !== task.owner._id.toString()) {
      throw ApiError(403, "You are not authorized to delete another user's task");
   }

   await TaskService.delete(task);

   return ApiResponse(res, 200, "Task deletion successful");
});
