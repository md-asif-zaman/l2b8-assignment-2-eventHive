import { Router } from "express";
import { eventController } from "./event.controller";
import auth from "../../middleware/auth.middleware";
import { TUser } from "../../types/authType";

const router = Router();

router.post("/", auth(TUser.organizer), eventController.createEvent);
router.get("/", eventController.getAllEvents);
router.get("/:id", eventController.getSingleEvent);
router.delete("/:id", eventController.deleteEvent);

export const eventRouter = router;
