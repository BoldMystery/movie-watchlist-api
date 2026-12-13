const UserRouter = require('express').Router();
const Auth = require('../controllers/AuthControllers');

UserRouter.post('/register', Auth.registerUser);

UserRouter.post('/login', Auth.loginUser);

module.exports = UserRouter;