
class Controller {

    constructor(handle, pipeline, hooks) {
        this.handle  = handle;
        this.pipeline = pipeline;
        this.hooks    = hooks;
    }
    
    control1 = async (req, res) => {
        const ctx = {
            token: req.body.token,
            data:  req.body
        }

        const hooklist = [
            this.hooks['auth'],
            this.hooks['logger'],
            this.hooks['logger2'],
            this.hooks['logger1'],
            this.hooks['logger3'],
        ];
        const pipeline = new this.pipeline(hooklist);
        
        try {
           await pipeline.run(ctx, () => this.handle.UseCase.execute(ctx));
           res.status(200).send(ctx);

        } catch(err) {
            res.status(400).json({ error: err.message })
        }
    }

    control2 = async (req, res) => {
        
        const ctx = {
            "token": req.body.token,
            "data":  req.body
        }
        
        const hooks = [
            this.hooks['auth'],
            this.hooks['logger1'],
            this.hooks['logger3']
        ];
        
        try {
            const pipe = new this.pipeline(hooks);
            await pipe.run(ctx, () => this.handle.UseCase2.method1(ctx));
    
            this.handle.UseCase2.method2(ctx);
            this.handle.UseCase2.method3(ctx);
            res.status(200).send(ctx);
        }
        catch(err) {
            res.status(400).send("Proccess not run...")
        }
    }
    

    control3 = (req, res) => {
        const resp = this.handle.execute("data01", "data02");
        res.status(200).json({
            "Resp": resp,
            "Name class": "Controller"
        });
    }
}

module.exports = Controller;


