var d$B = U((u$B) => {
    Object.defineProperty(u$B, "__esModule", {
        value: !0
    });
    u$B.numToUint8 = void 0;

    function g83(A) {
        return new Uint8Array([(A & 4278190080) >> 24, (A & 16711680) >> 16, (A & 65280) >> 8, A & 255])
    }
    u$B.numToUint8 = g83
});
