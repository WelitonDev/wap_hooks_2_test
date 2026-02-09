
const Hook = require("../ports/hooks");

class HookLogger_1 extends Hook {

    async execute(ctx, next) {
        console.log("LoggeHooks 1 - OK");

        await next();
    }
}

module.exports = HookLogger_1;