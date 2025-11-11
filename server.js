import express from "express";
import cors from "cors";
import dotenv from  "dotenv";
import userRouter from "./app/routes/auth.routes.js";
import pokemonRouter from "./app/routes/pokemon.routes.js";
import typeRouter from "./app/routes/type.routes.js";
import db from "./db/database.js";

const PORT = process.env.PORT;

const corsOptions = {
  origin: "http://localhost:8081"
};

const app = express();

app.use(cors(corsOptions));
app.use(express.json())

db.sequelize.sync({force: true})
.then(() => {
    console.log("Drop and re-sync DB")
})

app.use('/pokemons', pokemonRouter);
app.use('/types', typeRouter);
app.use('/auth', userRouter);

app.use(express.static(process.cwd() + "/public"));
app.use(express.json());

app.listen(PORT, () => {
    console.log(`Server oppened on port ${PORT}`);
})