class Hook {
    async execute(ctx, next) {
        await next();
    }
}

module.exports = Hook;