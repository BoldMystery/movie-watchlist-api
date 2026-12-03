const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

const movies = [{
    id: 1,
    movie: "Inception",
    watched: false
},
{
    id: 2,
    movie: "Interstellar",
    watched: true
}];

app.use(express.json());

app.get('/movies', (req,res) =>{
    res.json(movies);
});

app.get('/',(req, res) => {
    res.json({message : `API is running.\n`});
})


app.listen(PORT,() =>{
    console.log(`\nServer in currently PORT ${PORT}.\n`);
});