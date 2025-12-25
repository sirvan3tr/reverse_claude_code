var EM1 = U((LWQ) => {
    Object.defineProperty(LWQ, "__esModule", {
        value: !0
    });
    LWQ._typedJsonParse = void 0;
    var Gv4 = jE();

    function Zv4(A, Q, B) {
        try {
            let G = JSON.parse(A);
            if (G && typeof G === "object" && Q in G) return G
        } catch (G) {}
        return Gv4.Log.error(`Failed to parse ${B}`), null
    }
    LWQ._typedJsonParse = Zv4
});
