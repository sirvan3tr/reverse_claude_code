var Le = U((ud7, gc) => {
    var K5A = F2Q(),
        {
            toPromise: rmA,
            toSync: smA,
            toSyncOptions: Tq1
        } = z2Q();
    async function C2Q(A, Q) {
        let B = await rmA(K5A.lock)(A, Q);
        return rmA(B)
    }

    function m24(A, Q) {
        let B = smA(K5A.lock)(A, Tq1(Q));
        return smA(B)
    }

    function d24(A, Q) {
        return rmA(K5A.unlock)(A, Q)
    }

    function p24(A, Q) {
        return smA(K5A.unlock)(A, Tq1(Q))
    }

    function c24(A, Q) {
        return rmA(K5A.check)(A, Q)
    }

    function l24(A, Q) {
        return smA(K5A.check)(A, Tq1(Q))
    }
    gc.exports = C2Q;
    gc.exports.lock = C2Q;
    gc.exports.unlock = d24;
    gc.exports.lockSync = m24;
    gc.exports.unlockSync = p24;
    gc.exports.check = c24;
    gc.exports.checkSync = l24
});
