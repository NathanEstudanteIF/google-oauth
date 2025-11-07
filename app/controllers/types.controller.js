import db from "../../db/database.js";
import { Sequelize } from "sequelize";

const Type = db.type;

const Op = Sequelize.Op

export const findAll = (req,res) => {
    const name = req.query.name;
    const condition = name ? {name : {[Op.like] : `%${name}%`}}: null;
    
    Type.findAll ({where : condition})
    .then(data => res.status(202).send(data))
    .catch(err => res.status(500).send({
        message: err.message || "An error has ocorred when find type"
    }))
}

export const findById = async (req,res) => {
    const id = req.params.id;

    Type.findByPk(id)
    .then(data =>{
        if(data){
          res.status(200).send(data);
        }else {
            res.status(404).send ({
                message: "Type not found!"
            })
        }
    })
    .catch(err => res.status(500).send({
        message: err.message || "An error has ocorred when retrieve type"
    }))
}

export const create = (req,res) => {
    if(!req.body.name){
        res.status(400).send();
        return;
    }

    const type = {
        name: req.body.name,
    }

    Type.create(type)
    .then(data => res.status(202).send(data))
    .catch(err => res.status(500).send ({
        message: err.message || "An error has ocorred when create type"
        
    }))
}

export const update = async (req, res) => {
    const id = req.params.id;

    if(!req.body.name){
        res.status(400).send();
        return;
    }

    const type = {
        id: req.params.id,
        name: req.body.name,
    }

    if(!(await Type.findByPk(id))) {
        res.status(404).send({
        message: "Type not found"
        })

        return;
    };

    Type.update(type, {
        where : {id : id}
    })
    .then((data) => {res.status(200).send(data)})
    .catch(err => res.status(500).send ({
        message: err.message || "An error has ocorred when update type"
    }))
}

export const remove = (req,res) => {
    const id = req.params.id;
    Type.destroy({
        where : {id : id}
    }).then(num =>{
        if(num == 1){
          res.sendStatus(204)  
        }else {
            res.status(404).send ({
                message: "Type not found!"
            })
        }
    })
    .catch(err => res.status(500).send({
        message: err.message || "An error has ocorred when delete type"
    }))
}