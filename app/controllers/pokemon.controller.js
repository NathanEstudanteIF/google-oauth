import db from "../../db/database.js";
import { v4 as uuid } from "uuid";
import { Sequelize } from "sequelize";

const Pokemon = db.pokemon;

const Op = Sequelize.Op

export const findAll = (req,res) => {
    const name = req.query.name;
    const condition = name ? {name : {[Op.like] : `%${name}%`}}: null;
    
    Pokemon.findAll ({where : condition})
    .then(data => res.status(202).send(data))
    .catch(err => res.status(500).send({
        message: err.message || "An error has ocorred when find pokemon"
    }))
}

export const findById = async (req,res) => {
    const id = req.params.id;

    Pokemon.findByPk(id)
    .then(data =>{
        if(data){
          res.status(200).send(data);
        }else {
            res.status(404).send ({
                message: "Pokemon not found!"
            })
        }
    })
    .catch(err => res.status(500).send({
        message: err.message || "An error has ocorred when retrieve pokemon"
    }))
}

export const create = (req,res) => {
    if(!req.body.name){
        res.status(400).send();
        return;
    }

    const pokemon = {
        id: uuid(),
        name: req.body.name
    }

    Pokemon.create(pokemon)
    .then(data => res.status(202).send(data))
    .catch(err => res.status(500).send ({
        message: err.message || "An error has ocorred when create pokemon"
        
    }))
}

export const update = async (req, res) => {
    const id = req.params.id;

    if(!req.body.name){
        res.status(400).send();
        return;
    }

    const pokemon = {
        id: req.params.id,
        name: req.body.name,
    }

    if(!(await Pokemon.findByPk(id))) {
        res.status(404).send({
        message: "Pokemon not found"
        })

        return;
    };

    Pokemon.update(pokemon, {
        where : {id : id}
    })
    .then(() => res.status(200).send(Pokemon.findByPk(id)))
    .catch(err => res.status(500).send ({
        message: err.message || "An error has ocorred when update pokemon"
    }))
}

export const remove = (req,res) => {
    const id = req.params.id;
    Pokemon.destroy({
        where : {id : id}
    }).then(num =>{
        if(num == 1){
          res.sendStatus(204)  
        }else {
            res.status(404).send ({
                message: "Pokemon not found!"
            })
        }
    })
    .catch(err => res.status(500).send({
        message: err.message || "An error has ocorred when delete pokemon"
    }))
}