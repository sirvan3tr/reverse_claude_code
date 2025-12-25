var v79 = U((_67) => {
    var SbA = new Uint8Array(512),
        RH1 = new Uint8Array(256);
    (function() {
        let Q = 1;
        for (let B = 0; B < 255; B++)
            if (SbA[B] = Q, RH1[Q] = B, Q <<= 1, Q & 256) Q ^= 285;
        for (let B = 255; B < 512; B++) SbA[B] = SbA[B - 255]
    })();
    _67.log = function(Q) {
        if (Q < 1) throw Error("log(" + Q + ")");
        return RH1[Q]
    };
    _67.exp = function(Q) {
        return SbA[Q]
    };
    _67.mul = function(Q, B) {
        if (Q === 0 || B === 0) return 0;
        return SbA[RH1[Q] + RH1[B]]
    }
});
