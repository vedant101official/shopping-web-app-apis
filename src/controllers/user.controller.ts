import { Request, Response } from "express";
import * as userService from "../services/user.service.js";

export const getAllUsers = async (_: Request, res: Response) => {
  const users = await userService.getUsers();
  res.json(users);
};

export const addUser = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;
  const user = await userService.createUser(name, email, password);
  res.status(201).json(user);
};

export const removeUser = async (req: Request, res: Response) => {
  await userService.deleteUser(req.params.id);
  res.status(204).send();
};