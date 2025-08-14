const express= require('express');
const router = express.Router();

//import controller 
const {gettest} = require('../controllers/test');


router.get('/test', gettest); 

module.exports = router;