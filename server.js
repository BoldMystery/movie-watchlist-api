require('dotenv').config();
const mongoose = require('mongoose');
const Movie = require('./models/Movies');
const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;
const logger = require('./middleware/Logger');
const VerifyJWT = require('./middleware/verifyJWT');

app.use(logger);

mongoose.connect(process.env.MONGO_URL).then(() => {
    console.log(`MongoDB is connected to the server!`);
}).catch((err) => {
    console.log(`Error in connecting MongoDB. ${err.message} is the cause.`);
});

app.use(express.json());
app.use('/movies', require('./routes/routes'));
app.use('/auth',require('./routes/UserRoutes'));
app.use('/movies', VerifyJWT, require('./routes/routes'));

app.get('/',(req, res) => {
    res.json({message : `API is running.\n`});
});


app.listen(PORT,() =>{
    console.log(`\nServer in currently PORT ${PORT}.\n`);
});