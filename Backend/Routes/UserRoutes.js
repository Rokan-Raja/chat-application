const UserModel = require('../Model/UserModel');
const express = require('express');
const router = express.Router();

router.get('/user/:id', (req,res) => {
    UserModel.findOne({_id: req.params.id}).then(success=>{
        res.send({data:success}).status(200);
    }).catch(err=>{
        res.status(400).send({message: "invaild Id"});
    })
});

router.post('/user', (req, res) => {
    console.log(req.body);
    if(!req.body.name){
        res.status(400).send({name: "Required"});
    }
    if(!req.body.phone) {
        res.status(400).send({phone: "Required"});
    }
    if(!req.body.password) {
        res.status(400).send({password: "Required"})
    }
    const User = UserModel({
        name: req.body.name,
        phone: req.body.phone,
        password: req.body.password
    })
    User.save().then(success=>{
        res.send({message:"User Created Successfully",data: success, error: false, code: 200}).status(200);
    }).catch(err =>{
        if(err.code == 11000) res.status(400).send({message: 'Already the Phone number Exist'});
        res.status(400).send(err);
    })
})

router.delete('/user/:id', (req,res) => {
    UserModel.findOneAndDelete({_id: req.params.id}).then(success=>{
        res.send({data:success}).status(200);
    }).catch(err=>{
        res.status(400).send({message: "invaild Id"});
    })
});

router.put('/user/:id', (req,res) => {
    UserModel.findOneAndUpdate({_id: req.params.id}, {name: req?.body?.name, password: req?.body.password}).then(success=>{
        res.send({data:success}).status(200);
    }).catch(err=>{
        res.status(400).send(err);
    })
});

module.exports = router;