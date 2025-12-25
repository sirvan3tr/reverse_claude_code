var dwA = U((kAG, GmQ) => {
    var {
        addAbortListener: rJ8
    } = N3(), {
        RequestAbortedError: sJ8
    } = o7(), iGA = Symbol("kListener"), uy = Symbol("kSignal");

    function QmQ(A) {
        if (A.abort) A.abort(A[uy]?.reason);
        else A.reason = A[uy]?.reason ?? new sJ8;
        BmQ(A)
    }

    function tJ8(A, Q) {
        if (A.reason = null, A[uy] = null, A[iGA] = null, !Q) return;
        if (Q.aborted) {
            QmQ(A);
            return
        }
        A[uy] = Q, A[iGA] = () => {
            QmQ(A)
        }, rJ8(A[uy], A[iGA])
    }

    function BmQ(A) {
        if (!A[uy]) return;
        if ("removeEventListener" in A[uy]) A[uy].removeEventListener("abort", A[iGA]);
        else A[uy].removeListener("abort", A[iGA]);
        A[uy] = null, A[iGA] = null
    }
    GmQ.exports = {
        addSignal: tJ8,
        removeSignal: BmQ
    }
});
