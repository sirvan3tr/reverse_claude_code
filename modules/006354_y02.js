var y02 = U((EWA, F31) => {
    var T02 = y50(),
        P02 = v50(),
        S02 = j02();

    function x02(A, Q) {
        var B = new S02(Q);
        return B.process(A)
    }
    EWA = F31.exports = x02;
    EWA.filterXSS = x02;
    EWA.FilterXSS = S02;
    (function() {
        for (var A in T02) EWA[A] = T02[A];
        for (var Q in P02) EWA[Q] = P02[Q]
    })();
    if (typeof window < "u") window.filterXSS = F31.exports;

    function Re3() {
        return typeof self < "u" && typeof DedicatedWorkerGlobalScope < "u" && self instanceof DedicatedWorkerGlobalScope
    }
    if (Re3()) self.filterXSS = F31.exports
});
