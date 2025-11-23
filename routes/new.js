const express = require ('express');
const router = express.Router();
const newController = require('../controller/new');


router.get ('/',newController.getNewMessage )
router.post ('/', newController.postNewMessage)



module.exports = router ; 