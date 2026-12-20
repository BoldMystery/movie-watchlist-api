const errorHandling = (err,req,res,next) => {
    console.log(err.stack);

    if(res.statusCode >= 400){
        const status = res.statusCode >= 400 ? res.statusCode : 500;
        return res.status(status).json({error : err.message || `Internal Server Error!`});
    }

    next(err);
};

module.exports = errorHandling;