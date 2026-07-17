import { Router } from "express";
import { getMe, login, register } from "./auth.controller.js";
import { authenticate } from "./auth.middleware.js";
import { validateBody } from "../../common/middleware/validation.middleware.js";
import { validateLoginInput, validateRegistrationInput } from "./auth.validation.js";

export const authRouter = Router();

authRouter.post('/register', validateBody(validateRegistrationInput), register);
authRouter.post('/login', validateBody(validateLoginInput),  login)
authRouter.get("/me", authenticate, getMe)

