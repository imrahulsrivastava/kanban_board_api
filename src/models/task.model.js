import { Schema, model } from "mongoose";

const schema = new Schema(
   {
      title: {
         type: String,
         required: [true, "Title is required"],
         trim: true,
         minLength: [5, "Minimum 5 characters is required for title"],
         maxLength: [100, "Maximum 100 characters is allowed for title"],
      },
      status: {
         type: String,
         enum: ["pending", "in_progress", "completed"],
         default: "pending",
      },
      owner: {
         type: Schema.Types.ObjectId,
         ref: "User",
         required: [true, "User id is required"],
         index: true,
      },
   },
   {
      timestamps: true,
      versionKey: false,
   },
);

schema.index({ owner: 1, createdAt: -1 });

const Task = model("Task", schema);

export default Task;
