
const Hook = require("../ports/hooks");

class HookLogger_2 extends Hook {

    async execute(ctx, next) {
        console.log("LoggeHooks 2 - OK");

        await next();
    }
}

module.exports = HookLogger_2;