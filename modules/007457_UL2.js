var UL2 = U((CL2) => {
    Object.defineProperty(CL2, "__esModule", {
        value: !0
    });
    CL2.RandomIdGenerator = void 0;
    var sj5 = 8,
        EL2 = 16;
    class zL2 {
        generateTraceId = FL2(EL2);
        generateSpanId = FL2(sj5)
    }
    CL2.RandomIdGenerator = zL2;
    var LY1 = Buffer.allocUnsafe(EL2);

    function FL2(A) {
        return function() {
            for (let B = 0; B < A / 4; B++) LY1.writeUInt32BE(Math.random() * 4294967296 >>> 0, B * 4);
            for (let B = 0; B < A; B++)
                if (LY1[B] > 0) break;
                else if (B === A - 1) LY1[A - 1] = 1;
            return LY1.toString("hex", 0, A)
        }
    }
});
