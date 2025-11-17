import User from "../models/user.model.js";

class UserService {
   static async getById(id, withPassword) {
      if (withPassword) {
         return await User.findById(id).select("+password");
      }
      return await User.findById(id);
   }

   static async getByEmail(email, withPassword) {
      if (withPassword) {
         return await User.findOne({ email }).select("+password");
      }
      return await User.findOne({ email });
   }

   static async createNew({ role, email, password, name, age }) {
      return await User.create({ role, email, password, name, age });
   }

   static async save(user) {
      return await user.save();
   }

   static async delete(id) {
      await User.deleteOne({ _id: id });
   }
}

export default UserService;
