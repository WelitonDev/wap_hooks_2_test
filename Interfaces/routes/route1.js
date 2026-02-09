const express = require("express");
const router = express.Router();

module.exports =  (handler) => {
    
    router.use('/hook1', handler.control1);
    router.get('/hook2', handler.control2);
    router.get('/hook3', handler.control3);
    
    return router;

}
    



