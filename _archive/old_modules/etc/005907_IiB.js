var IiB = U((JiB) => {
    Object.defineProperty(JiB, "__esModule", {
        value: !0
    });
    JiB.assignDefaults = void 0;
    var xIA = P3(),
        lb3 = C7();

    function ib3(A, Q) {
        let {
            properties: B,
            items: G
        } = A.schema;
        if (Q === "object" && B)
            for (let Z in B) YiB(A, Z, B[Z].default);
        else if (Q === "array" && Array.isArray(G)) G.forEach((Z, Y) => YiB(A, Y, Z.default))
    }
    JiB.assignDefaults = ib3;

    function YiB(A, Q, B) {
        let {
            gen: G,
            compositeRule: Z,
            data: Y,
            opts: J
        } = A;
        if (B === void 0) return;
        let X = xIA._`${Y}${(0,xIA.getProperty)(Q)}`;
        if (Z) {
            (0, lb3.checkStrictMode)(A, `default is ignored for: ${X}`);
            return
        }
        let I = xIA._`${X} === undefined`;
        if (J.useDefaults === "empty") I = xIA._`${I} || ${X} === null || ${X} === ""`;
        G.if(I, xIA._`${X} = ${(0,xIA.stringify)(B)}`)
    }
});
