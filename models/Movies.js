const mongose = require('mongoose');

const Schema = new mongose.Schema(
    {
        movie : {
            type: String,
            required : true
        },
        watched : {
            type : Boolean,
            default : false
        } 
    }
);

const model = mongose.model('Movie',Schema);
module.exports = { model};