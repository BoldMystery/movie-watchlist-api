const UserDB = require('../models/Users');
const bcrypt = require('bcrypt');
const JWT = require('jsonwebtoken');

const registerUser = async (req,res) => {
    if(!req.body || !req.body.Username || !req.body.password){
        return res.status(400).json({error : `Error Occurred! Username and Password ARE Required!`});
    }

    try{
        const duplicate = await UserDB.findOne({Username : req.body.Username});

        if(duplicate){
            return res.status(409).json({error : `Username is already taken!`});
        }

        const UserPassword = await bcrypt.hash(req.body.password, 10);
        const result = await UserDB.create({
            Username : req.body.Username,
            password : UserPassword
        });

        return res.status(201).json({message : `Successfully Created a new user!`});

    }catch(err){
        res.status(500).json({error : `There has been an Error ${err.message}.`});
    }
}

const loginUser = async (req,res) => {
    if(!req.body || !req.body.Username || !req.body.password){
        return res.status(400).json({error : `Error Occurred! Username and Password ARE Required!`});
    }

    try{
        const findUser = await UserDB.findOne({Username : req.body.Username});

        if(!findUser){
            return res.status(401).json({error : `There are no users having Username ${req.body.Username}.`});
        }

        const comparePassword = await bcrypt.compare(req.body.password, findUser.password);

        if(!comparePassword){
            return res.status(401).json({error : `Wrong Password. Please Try Again.`});
        }

        const logined = {UserId : findUser._id, Username : findUser.Username};
        const JWT_Token = process.env.ACCESS_TOKEN_JWT;
        const log = JWT.sign(logined,JWT_Token,{expiresIn : '1h'});

        return res.status(200).json({message : `Successfully logged In!`});

    }catch(err){
        return res.status(500).json({error : `There was an error ${err.message}.`});
    }
};

module.exports = {registerUser, loginUser};