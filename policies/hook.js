
const authHook = require("./tools/authHook");
const logger   = require('./tools/loggerHook');
const logger1  = require('./tools/loggerHook4');
const logger2  = require('./tools/loggerHook2');
const logger3  = require('./tools/loggerHook3');

const Hooks = {
            "auth":    new authHook(),
            "logger":  new logger(),
            "logger1": new logger1(),
            "logger2": new logger2(),
            "logger3": new logger3()

}
    
module.exports = Hooks;




