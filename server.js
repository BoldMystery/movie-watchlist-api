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

app.delete('/movies',(req,res) => {
    if(!req.body || !req.body.movie){
        return res.status(400).json({error : `Error Occurred! Movie Title is Required!`});
    }
    const movieIndex = movies.findIndex(m => m.movie === req.body.movie);
    if(movieIndex == -1){
        return res.status(400).json({error : `No movie named ${req.body.movie} found!`});
    }
    movies.splice(movieIndex,1);
    return res.status(201).json({message : `Successfully removed movie ${req.body.movie}`});
});

app.patch('/movies/:id',(req,res) => {
    const FoundMovie = movies.find((m) => m.id === Number(req.params.id));

    if(!FoundMovie){
        return res.status(404).json({error : `Error Occurred! Could NOT find the ID.`});
    }
    FoundMovie.watched = !FoundMovie.watched;
    return res.status(200).json({message : `Successfully Toggled ${FoundMovie.movie}`});
});

app.get('/',(req, res) => {
    res.json({message : `API is running.\n`});
});


app.listen(PORT,() =>{
    console.log(`\nServer in currently PORT ${PORT}.\n`);
});