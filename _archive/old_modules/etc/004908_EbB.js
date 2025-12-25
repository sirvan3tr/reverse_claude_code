var EbB = U((DbB) => {
    Object.defineProperty(DbB, "__esModule", {
        value: !0
    });
    DbB.default = void 0;
    var mq3 = dq3(LA("crypto"));

    function dq3(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function pq3(A) {
        if (Array.isArray(A)) A = Buffer.from(A);
        else if (typeof A === "string") A = Buffer.from(A, "utf8");
        return mq3.default.createHash("sha1").update(A).digest()
    }
    var cq3 = pq3;
    DbB.default = cq3
});
