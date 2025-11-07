import dbConfig from "../config/db.config.js";
import { Sequelize } from "sequelize";
import PokemonModel from "../app/models/pokemon.model.js";
import TypeModel from "../app/models/type.model.js";

const sequelize = new Sequelize({
    dialect: dbConfig.dialect,
    storage: dbConfig.storage
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.pokemon = PokemonModel(sequelize, Sequelize.DataTypes);
db.type = TypeModel(sequelize, Sequelize.DataTypes);

export default db;