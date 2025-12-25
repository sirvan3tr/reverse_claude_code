var tRB = U((rRB) => {
    Object.defineProperty(rRB, "__esModule", {
        value: !0
    });
    rRB.default = void 0;
    var KH3 = VH3(LA("crypto"));

    function VH3(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function HH3(A) {
        if (Array.isArray(A)) A = Buffer.from(A);
        else if (typeof A === "string") A = Buffer.from(A, "utf8");
        return KH3.default.createHash("md5").update(A).digest()
    }
    var DH3 = HH3;
    rRB.default = DH3
});
