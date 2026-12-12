const UserDB = require('../models/Users');
const bcrypt = require('bcrypt');

const registerUser = async (req,res) => {
    if(!req.body || !req.body.Username || !req.body.password){
        return res.status(400).json({error : `Error Occurred! Username and Password ARE Required!`});
    }

    try{
        const findUser = await UserDB.findOne({Username : req.body.Username});

        if(findUser){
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

module.exports = {registerUser};