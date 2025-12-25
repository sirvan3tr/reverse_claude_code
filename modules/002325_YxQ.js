var YxQ = U((GxQ) => {
    Object.defineProperty(GxQ, "__esModule", {
        value: !0
    });
    GxQ.numToUint8 = void 0;

    function Wn6(A) {
        return new Uint8Array([(A & 4278190080) >> 24, (A & 16711680) >> 16, (A & 65280) >> 8, A & 255])
    }
    GxQ.numToUint8 = Wn6
});
