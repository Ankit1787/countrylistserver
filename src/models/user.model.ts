import mongoose, { Document, Schema, model } from "mongoose";
import bcrypt from "bcryptjs";
export interface User extends Document {
  email: string;
  password: string;
  comparePassword(password: string): Promise<boolean>;
}

const userSchema = new Schema<User>(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
    versionKey: false,
  },
);
userSchema.methods.comparePassword = async function (password: string) {
  return bcrypt.compare(
    password,

    this.password,
  );
};
userSchema.pre("save", async function () {
  const user = this as User;
  if (!user.isModified("password")) return;

  const hashedPassword = await bcrypt.hash(
    this.password,

    10,
  );

  this.password = hashedPassword;

  return;

  // user.password = await bcrypt.hash(user.password, 10);
});
const UserModel = model<User>("User", userSchema);
export default UserModel;
