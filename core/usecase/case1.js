
class UseCase {
    constructor(handler) {
        this.handler = handler;
    }

    execute(data1) {
        data1.token = "Token Update Now";
        data1.admin = "Wellington Alves Pereira";
        return `Method UseCase 1 - ${JSON.stringify(data1)}`;
    }

    case2() {
        return "Method UseCase 2"
    }
}

class UseCase2 {
    constructor(handle1, handle2, handle3) {
        this.handle1 = handle1;
        this.handle2 = handle2;
        this.handle3 = handle3
    }

    method1(data) {
        let resp   = "Class UseCase 2 / Method 1";
        data.token = resp;
        console.log(resp);
        return resp;
    }

    method2(data) {
        let resp   = "Class UseCase 2 / Method 2";
        data.token = `Token atualizado: ${resp} => ${data.token}`;
        console.log(resp);
        return resp;
    }

    method3(data) {
        let resp   = "Method 3 ==> ";
        data.token = `${resp} => ${data.token}`;
        console.log(resp);
        return resp;
    }
}

module.exports = {
    UseCase,
    UseCase2,
    
};

