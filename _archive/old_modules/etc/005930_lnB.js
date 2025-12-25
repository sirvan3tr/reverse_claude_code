var lnB = U((cnB) => {
    Object.defineProperty(cnB, "__esModule", {
        value: !0
    });

    function pnB(A) {
        let Q = A.length,
            B = 0,
            G = 0,
            Z;
        while (G < Q)
            if (B++, Z = A.charCodeAt(G++), Z >= 55296 && Z <= 56319 && G < Q) {
                if (Z = A.charCodeAt(G), (Z & 64512) === 56320) G++
            } return B
    }
    cnB.default = pnB;
    pnB.code = 'require("ajv/dist/runtime/ucs2length").default'
});
