import { Router } from "express";
import { auth } from "../../middleware/auth.js";
import { UserRole } from "../../../generated/prisma/enums.js";
import { idParamSchema } from "../../middleware/requestSchemas.js";
import validateRequest from "../../middleware/validateRequest.js";
import { UserController } from "../user/user.controller.js";
import { UserValidation } from "../user/user.validation.js";

const router = Router();

router.get("/users", auth(UserRole.ADMIN), UserController.getAllUsers);
router.patch(
  "/users/:id",
  auth(UserRole.ADMIN),
  validateRequest(idParamSchema),
  validateRequest(UserValidation.updateUserStatusValidationSchema),
  UserController.updateUserStatus,
);

export const AdminRoutes = router;
