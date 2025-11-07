import express from "express";
import * as pokemonController from "../controllers/pokemon.controller.js";
import { tokenValidated } from "../middlewares/auth.js";

const pokemonRouter = express.Router();

/*--- Public Routes  ---*/

pokemonRouter.get("/", pokemonController.findAll);

pokemonRouter.get("/:id", pokemonController.findById);

/*--- Private Routes  ---*/

pokemonRouter.use("/{*any}", tokenValidated);

pokemonRouter.post("/", pokemonController.create);

pokemonRouter.put("/:id", pokemonController.update);

pokemonRouter.delete("/:id", pokemonController.remove);

export default pokemonRouter;