class PipeLine {

    constructor(hook = []) {
        this.hook = hook;
    }

    async run(ctx, findHandler) {
        let index = -1;

        const dispach = async (i) => {
            if(i <= index) throw new Error("Next chamado duas vezes");
            index = i;
                        
            let fn = this.hook[i];
            if(!fn) return;
            if(i <= this.hook.length) {
                await fn.execute(ctx, () => dispach(i + 1));
            }
        }

        await dispach(0);
        return findHandler(ctx);
    }
}

module.exports = PipeLine




