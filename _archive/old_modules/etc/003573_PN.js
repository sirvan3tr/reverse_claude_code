var PN, ki1, HFB = "READDIRP_RECURSIVE_ERROR",
    uB3, WFB, mB3, dB3, pB3 = (A) => uB3.has(A.code),
    cB3, KFB = (A) => !0,
    VFB = (A) => {
        if (A === void 0) return KFB;
        if (typeof A === "function") return A;
        if (typeof A === "string") {
            let Q = A.trim();
            return (B) => B.basename === Q
        }
        if (Array.isArray(A)) {
            let Q = A.map((B) => B.trim());
            return (B) => Q.some((G) => B.basename === G)
        }
        return KFB
    },
    DFB;
