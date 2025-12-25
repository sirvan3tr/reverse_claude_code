var hqB = U((bqB) => {
    Object.defineProperty(bqB, "__esModule", {
        value: !0
    });
    bqB.numToUint8 = void 0;

    function NG3(A) {
        return new Uint8Array([(A & 4278190080) >> 24, (A & 16711680) >> 16, (A & 65280) >> 8, A & 255])
    }
    bqB.numToUint8 = NG3
});
