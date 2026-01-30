import { pool } from "../utils/db.js";
import bcrypt from "bcryptjs";

export const loginUser = async (email: string, password: string) => {
  const res = await pool.query("SELECT * FROM users WHERE email=$1", [email]);
  const user = res.rows[0];
  if (!user) return null;

  const match = await bcrypt.compare(password, user.password);
  return match ? user : null;
};