const Hook = require("../ports/hooks");

class HookLogger extends Hook {

    async execute(ctx, next) {
        console.log("LoggeHooks - OK");

        await next();
    }
}

module.exports = HookLogger;
