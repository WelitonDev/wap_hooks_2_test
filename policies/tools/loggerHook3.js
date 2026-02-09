
const Hook = require("../ports/hooks");

class HookLogger_3 extends Hook {

    async execute(ctx, next) {
        console.log("LoggeHooks 3 - OK");

        await next();
    }
}


module.exports = HookLogger_3;