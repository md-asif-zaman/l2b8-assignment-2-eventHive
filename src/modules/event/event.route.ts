import { Router } from "express";
import { eventController } from "./event.controller";
import auth from "../../middleware/auth.middleware";
import { User_ROLE } from "../../types/authType";

const router = Router();

router.post("/", auth(User_ROLE.organizer), eventController.createEvent);
router.get("/", eventController.getAllEvents);
router.get("/:id", eventController.getSingleEvent);
router.patch("/:id", auth(User_ROLE.organizer), eventController.updateEvent);
router.delete("/:id", auth(User_ROLE.organizer), eventController.deleteEvent);

export const eventRouter = router;
