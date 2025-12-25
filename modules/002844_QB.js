var _QB = U((MQB) => {
    Object.defineProperty(MQB, "__esModule", {
        value: !0
    });
    MQB.getStringListFromEnv = MQB.getBooleanFromEnv = MQB.getStringFromEnv = MQB.getNumberFromEnv = void 0;
    var NQB = y9(),
        LQB = LA("util");

    function Av8(A) {
        let Q = process.env[A];
        if (Q == null || Q.trim() === "") return;
        let B = Number(Q);
        if (isNaN(B)) {
            NQB.diag.warn(`Unknown value ${(0,LQB.inspect)(Q)} for ${A}, expected a number, using defaults`);
            return
        }
        return B
    }
    MQB.getNumberFromEnv = Av8;

    function OQB(A) {
        let Q = process.env[A];
        if (Q == null || Q.trim() === "") return;
        return Q
    }
    MQB.getStringFromEnv = OQB;

    function Qv8(A) {
        let Q = process.env[A]?.trim().toLowerCase();
        if (Q == null || Q === "") return !1;
        if (Q === "true") return !0;
        else if (Q === "false") return !1;
        else return NQB.diag.warn(`Unknown value ${(0,LQB.inspect)(Q)} for ${A}, expected 'true' or 'false', falling back to 'false' (default)`), !1
    }
    MQB.getBooleanFromEnv = Qv8;

    function Bv8(A) {
        return OQB(A)?.split(",").map((Q) => Q.trim()).filter((Q) => Q !== "")
    }
    MQB.getStringListFromEnv = Bv8
});
