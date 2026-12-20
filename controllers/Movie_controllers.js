const MoviesDB = require('../models/Movies');

const getAllMovies = async (req,res,next) => {
    try{
        const movies = await MoviesDB.find({user : req.userid});
        return res.json(movies);
    }catch(err){
        next(err);
       return res.status(500).json({error : `There was an error ${err.message}`});
    }
};

const AddMovie = async (req,res) => {
    if(!req.body || !req.body.movie){
       return res.status(400).json({error : `Movie Title Required!`});
    }

    try{
        const movieAdd = await MoviesDB.create({
            user : req.userid,
            movie : req.body.movie
        });
        return res.status(201).json({message : `Successfully Added ${req.body.movie} movie!`});
    }catch(err){
        return res.status(500).json({error : `There was an Error ${err.message}.`});
    }
};

const DeleteMovie = async (req, res) => {

    try{
        const Del = await MoviesDB.findOneAndDelete({_id : req.params.id, user : req.userid});

        if(!Del){
            return res.status(404).json({error : `Error Occurred! Movie NOT Found.`});
        }
        return res.json({message : `Successfully Deleted ${Del.movie} from the DataBase.`});

    }catch(err){
        return res.status(500).json({error : `There was an error ${err.message}.`});
    }
};

const FlipWatched = async (req,res) => {
    try{
        const findMovie = await MoviesDB.findOne({_id : req.params.id, user : req.userid});

        if(!findMovie){
            return res.status(404).json({error : `Error Occurred! Could NOT find the ID.`});
        }

        findMovie.watched = !findMovie.watched;
        await findMovie.save();
        return res.status(200).json({message : `Successfully Toggled ${findMovie.movie}`});
    }catch(err){
        return res.status(500).json({error: `There was an Error ${err.message}.`});
    }
}

module.exports = {getAllMovies, AddMovie, DeleteMovie, FlipWatched};