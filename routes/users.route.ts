import express, { Router } from "express";
import { createUser } from "../controllers/users.controller.ts";

export const userRouter = Router();

userRouter.post('/signup', createUser);