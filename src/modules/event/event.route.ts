import { Router } from "express";
import { eventController } from "./event.controller";
import auth from "../../middleware/auth.middleware";
import { TUser } from "../../types/authType";

const router = Router();

router.post("/", auth(TUser.organizer), eventController.createEvent);
router.get("/", eventController.getAllEvents);
router.get("/:id", eventController.getSingleEvent);
router.put("/:id", auth(TUser.organizer), eventController.updateEvent);
router.delete("/:id", auth(TUser.organizer), eventController.deleteEvent);

export const eventRouter = router;
