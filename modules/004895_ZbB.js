var ZbB = U((BbB) => {
    Object.defineProperty(BbB, "__esModule", {
        value: !0
    });
    BbB.default = void 0;
    var Tq3 = Pq3(LA("crypto"));

    function Pq3(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function Sq3(A) {
        if (Array.isArray(A)) A = Buffer.from(A);
        else if (typeof A === "string") A = Buffer.from(A, "utf8");
        return Tq3.default.createHash("md5").update(A).digest()
    }
    var xq3 = Sq3;
    BbB.default = xq3
});
