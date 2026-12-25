import { Router } from "express";
import { auth } from "../../middleware/auth.js";
import { UserRole } from "../../../generated/prisma/enums.js";
import { GearController } from "../Gear/gear.controller.js";
import { GearValidation } from "../Gear/gear.validation.js";
import { RentalController } from "../Rental/rental.controller.js";
import { RentalValidation } from "../Rental/rental.validation.js";
import { idParamSchema } from "../../middleware/requestSchemas.js";
import validateRequest from "../../middleware/validateRequest.js";

const router = Router();

router.get("/gear", auth(UserRole.PROVIDER), GearController.getProviderGears);
router.post(
  "/gear",
  auth(UserRole.PROVIDER),
  validateRequest(GearValidation.createGearValidationSchema),
  GearController.createGear,
);

router.get("/orders", auth(UserRole.PROVIDER), RentalController.getMyRentals);
router.patch(
  "/orders/:id",
  auth(UserRole.PROVIDER),
  validateRequest(idParamSchema),
  validateRequest(RentalValidation.updateRentalStatusValidationSchema),
  RentalController.updateRentalStatus,
);

export const ProviderRoutes = router;
