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
        },
        user : {
            type : mongose.Schema.ObjectId,
            ref : 'User',
            required : true
        }
    }
);

const model = mongose.model('Movie',Schema);
module.exports = model;