import { Router } from "express";
import { Auth } from "../Middleware/Auth.js";
import * as rh from "../Controllers/taskController.js";

const router = Router();

router.use(Auth);

router.get("/", rh.getTasks);
router.post("/", rh.createTask);
router.put("/:id", rh.updateTask);
router.delete("/:id", rh.deleteTask); 

export default router;