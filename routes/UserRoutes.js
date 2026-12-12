const UserRouter = require('express').Router();
const Auth = require('../controllers/AuthControllers');

UserRouter.post('/', Auth.registerUser);

module.exports = UserRouter;