var Hg1 = U((j1G, DlQ) => {
    function yH8(A) {
        return A.indexOf("\x00") === -1
    }

    function vH8(A) {
        if (A.length === 0) return !1;
        for (let Q = 0; Q < A.length; Q++)
            if (A.charCodeAt(Q) < 48 || A.charCodeAt(Q) > 57) return !1;
        return !0
    }

    function kH8(A) {
        return new Promise((Q) => {
            setTimeout(Q, A).unref()
        })
    }
    DlQ.exports = {
        isValidLastEventId: yH8,
        isASCIINumber: vH8,
        delay: kH8
    }
});
