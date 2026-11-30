import { Router } from "express";
import { eventController } from "./event.controller";
import auth from "../../middleware/auth.middleware";
import { TUser } from "../../types/authType";

const router = Router();

router.post("/", auth(TUser.organizer), eventController.createEvent);

export const eventRouter = router;
