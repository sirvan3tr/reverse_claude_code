var D_B = U((V_B) => {
    Object.defineProperty(V_B, "__esModule", {
        value: !0
    });
    V_B.default = void 0;
    var MH3 = RH3(LA("crypto"));

    function RH3(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function _H3(A) {
        if (Array.isArray(A)) A = Buffer.from(A);
        else if (typeof A === "string") A = Buffer.from(A, "utf8");
        return MH3.default.createHash("sha1").update(A).digest()
    }
    var jH3 = _H3;
    V_B.default = jH3
});
