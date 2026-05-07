import { Router } from "express";
import { loginController, logoutController, meController, refreshController, registerController } from "./auth.controller";
import { validateBody } from "../../middleware/ValidationMiddleware";
import { LoginSchema, RegisterSchema } from "./auth.validation";
import { authenticate } from "../../middleware/AuthMiddleware";

const router = Router();

router.post('/register', validateBody(RegisterSchema), registerController);
router.post('/login', validateBody(LoginSchema), loginController);
router.get('/me', authenticate , meController);
router.post('/refresh', refreshController);
router.post('/logout', logoutController);


export default router;