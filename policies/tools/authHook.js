const Hook = require("../ports/hooks");

class AuthHook extends Hook {

    async execute(ctx, next) {
        console.log("AuthHook - OK");
        await next();
    }
}


module.exports = AuthHook;