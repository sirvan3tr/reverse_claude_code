var $M1 = U((lWQ) => {
    Object.defineProperty(lWQ, "__esModule", {
        value: !0
    });
    lWQ.createMemoKey = lWQ.MemoPrefix = void 0;
    lWQ.MemoPrefix = {
        _gate: "g",
        _dynamicConfig: "c",
        _experiment: "e",
        _layer: "l",
        _paramStore: "p"
    };
    var Hv4 = new Set([]),
        Dv4 = new Set(["userPersistedValues"]);

    function Fv4(A, Q, B) {
        let G = `${A}|${Q}`;
        if (!B) return G;
        for (let Z of Object.keys(B)) {
            if (Dv4.has(Z)) return;
            if (Hv4.has(Z)) G += `|${Z}=true`;
            else G += `|${Z}=${B[Z]}`
        }
        return G
    }
    lWQ.createMemoKey = Fv4
});
