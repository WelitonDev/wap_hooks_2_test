const Pipeline = require("../engine/pipeline");

class FakeHook {
    async execute(ctx, next) {
        ctx.step1 = true;
        await next();
    }
}

class FakeHook2 {
    async execute(ctx, next) {
        ctx.step2 = true;
        await next();
    }
}

(async () => {
    const ctx = {};
    const pipe = new PipeLine([
        new FackHook(),
        new FackHook2()
    ]);

    await pipe.run(ctx, () => {
        ctx.final = true;
    })

    if(!ctx.step1 || !ctx.step2 || !ctx.final) {
        console.error("❌ Pipeline quebrou");
        process.exit(1);
    }

    console.log("✅ Pipeline funcionando");
})();