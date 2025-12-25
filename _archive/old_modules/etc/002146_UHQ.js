var UHQ = U(($HQ) => {
    Object.defineProperty($HQ, "__esModule", {
        value: !0
    });
    $HQ.createChecksumStream = qg4;
    var $g4 = Zl(),
        Ug4 = wR1(),
        wg4 = CHQ();

    function qg4(A) {
        if (typeof ReadableStream === "function" && (0, $g4.isReadableStream)(A.source)) return (0, wg4.createChecksumStream)(A);
        return new Ug4.ChecksumStream(A)
    }
});
