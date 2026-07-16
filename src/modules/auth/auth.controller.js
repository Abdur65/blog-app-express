import { loginUser, registerUser, getCurrentUser } from "./auth.service.js";
import { validateLoginInput, validateRegistrationInput } from "./auth.validation.js";

export async function register(req, res, next) {
    
    try {
        const userData = await validateRegistrationInput(req.body)

        const user = await registerUser(userData);

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                user
            }            
        })
    } catch (error)
    {
        next(error);
    }
}

export async function login(req, res, next) {
    try {
        const userData = await validateLoginInput(req.body);
        const result = await loginUser(userData);

        return res.status(200).json({
            success: true,
            message: "Log in successful",
            result         
        })

    } catch (error) {
        next(error);
    }
}

export async function getMe(req, res, next) {
    try {
        const user = await getCurrentUser(req.auth.userId);

        res.status(200).json({
            success: true,
            message: "Current user retireved successfully",
            data: {
                user
            }
        })

    } catch (error) {
        next(error);
    }
}