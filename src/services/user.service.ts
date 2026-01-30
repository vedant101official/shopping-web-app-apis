import { pool } from "../utils/db.js";

export const getUsers = async () => {
  const res = await pool.query("SELECT id, name, email FROM users");
  return res.rows;
};

export const createUser = async (name: string, email: string, password: string) => {
  const res = await pool.query(
    "INSERT INTO users (name, email, password) VALUES ($1,$2,$3) RETURNING id,name,email",
    [name, email, password]
  );
  return res.rows[0];
};


export const deleteUser = async (id: string) => {
  await pool.query("DELETE FROM users WHERE id=$1", [id]);
};