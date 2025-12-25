var W$Q = U((X$Q) => {
    Object.defineProperty(X$Q, "__esModule", {
        value: !0
    });
    X$Q.getSSOTokenFromFile = X$Q.tokenIntercept = void 0;
    var he4 = LA("fs/promises"),
        ge4 = oj1();
    X$Q.tokenIntercept = {};
    var ue4 = async (A) => {
        if (X$Q.tokenIntercept[A]) return X$Q.tokenIntercept[A];
        let Q = (0, ge4.getSSOTokenFilepath)(A),
            B = await (0, he4.readFile)(Q, "utf8");
        return JSON.parse(B)
    };
    X$Q.getSSOTokenFromFile = ue4
});
