const jwt = require('jsonwebtoken');

const jwtVerify = (req,res,next) => {
    const Header = req.headers.authorization || req.headers.Authorization;

    if(!Header?.startsWith('Bearer ')){
        return res.status(401).json({error : `Unauthorized, Access Denied.`});
    }

    const Token = Header.split(' ')[1];

    const verifyToken = jwt.verify(Token, process.env.ACCESS_TOKEN_JWT, (error, decoded) =>{
        if(error){
            return res.status(403).json({error : `Time is UP!`});
        }

        req.userid = decoded.UserId;
        req.Username = decoded.Username;

        next();
    });

};

module.exports = jwtVerify;