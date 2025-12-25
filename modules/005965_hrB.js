var hrB = U((brB) => {
    Object.defineProperty(brB, "__esModule", {
        value: !0
    });
    brB.assignDefaults = void 0;
    var dIA = m8(),
        ic3 = $7();

    function nc3(A, Q) {
        let {
            properties: B,
            items: G
        } = A.schema;
        if (Q === "object" && B)
            for (let Z in B) krB(A, Z, B[Z].default);
        else if (Q === "array" && Array.isArray(G)) G.forEach((Z, Y) => krB(A, Y, Z.default))
    }
    brB.assignDefaults = nc3;

    function krB(A, Q, B) {
        let {
            gen: G,
            compositeRule: Z,
            data: Y,
            opts: J
        } = A;
        if (B === void 0) return;
        let X = dIA._`${Y}${(0,dIA.getProperty)(Q)}`;
        if (Z) {
            (0, ic3.checkStrictMode)(A, `default is ignored for: ${X}`);
            return
        }
        let I = dIA._`${X} === undefined`;
        if (J.useDefaults === "empty") I = dIA._`${I} || ${X} === null || ${X} === ""`;
        G.if(I, dIA._`${X} = ${(0,dIA.stringify)(B)}`)
    }
});
