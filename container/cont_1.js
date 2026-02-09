const Use = require("../core/usecase/case1");

const UseCase = {
    "UseCase":  new Use.UseCase("text"),
    "UseCase2": new Use.UseCase2("par1", "par2", "par3"),
}

const Hooks      = require("../policies/hook");
const PipeLine   = require("../engine/pipeline");
const Controller = require("../Interfaces/controllers/control1");
const control    = new Controller(UseCase, PipeLine, Hooks);

const routers = require("../Interfaces/routes/route1");
const resp    = routers(control); 

module.exports = resp;


