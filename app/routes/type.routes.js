import express from "express";
import * as typeController from "../controllers/types.controller.js";
import { tokenValidated } from "../middlewares/auth.js";

const typeRouter = express.Router();

/*--- Public Routes  ---*/

typeRouter.get("/", typeController.findAll);

typeRouter.get("/:id", typeController.findById);

/*--- Private Routes  ---*/

typeRouter.use("/{*any}", tokenValidated);

typeRouter.post("/", typeController.create);

typeRouter.put("/:id", typeController.update);

typeRouter.delete("/:id", typeController.remove);

export default typeRouter;