import Task from "../models/task.model.js";

class TaskService {
   static async getAll(owner) {
      return await Task.find({ owner }).sort({ createdAt: -1 });
   }

   static async getById(id) {
      return await Task.findOne({ _id: id });
   }

   static async create({ title, status, owner }) {
      return await Task.create({ title, status, owner });
   }

   static async save(task) {
      await task.save();
   }

   static async delete(id) {
      return await Task.deleteOne({ _id: id });
   }

   static async deleteAll(owner) {
      return await Task.deleteMany({ owner });
   }
}

export default TaskService;
