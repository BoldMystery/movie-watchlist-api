require('dotenv').config();
const mongoose = require('mongoose');
const Movie = require('./models/Movies');
const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URL).then(() => {
    console.log(`MongoDB is connected to the server!`);
}).catch((err) => {
    console.log(`Error in connecting MongoDB. ${err.message} is the cause.`);
});


app.use(express.json());

app.get('/movies', async (req,res) =>{
    try{
        const movies = await Movie.find();
        res.json(movies);
    }catch(err){
        res.status(400).json({error : `There was a ${err.message} Problem!`});
    }
});

app.post('/movies', async (req,res) =>{
    if(!req.body || !req.body.movie){
        return res.status(400).json({error : `Error Occurred! Movie Title is Required!`});
    }
    try{
        const MovieAdd = await Movie.create({
            movie : req.body.movie
        });
        return res.json({message : `Successfully Added ${req.body.movie} movie!`});
    }catch(err){
        res.status(400).json({error : `There was an Error. ${err.message}`});
    }

});

app.delete('/movies/:id', async (req,res) => {
    
    try{
        const MovieDel = await Movie.findByIdAndDelete(req.params.id);
        if(!MovieDel){
            return res.status(500).json({error : `Error Occurred! Movie NOT Found.`});
        }
        return res.json({message : `Successfully Deleted ${MovieDel.movie} from the DataBase.`});
    }catch(err){
        return res.status(500).json({error : `There was an error ${err.message}.`});
    }
});

app.patch('/movies/:id', async (req,res) => {
    try{
        const FoundMovie = await Movie.findById(req.params.id);

        if(!FoundMovie){
            return res.status(404).json({error : `Error Occurred! Could NOT find the ID.`});
        }

        FoundMovie.watched = !FoundMovie.watched;
        await FoundMovie.save();
        return res.status(200).json({message : `Successfully Toggled ${FoundMovie.movie}`});
    }catch (err){
        return res.status(401).json({error: `There was an Error ${err.message}.`});
    }

});

app.get('/',(req, res) => {
    res.json({message : `API is running.\n`});
});


app.listen(PORT,() =>{
    console.log(`\nServer in currently PORT ${PORT}.\n`);
});