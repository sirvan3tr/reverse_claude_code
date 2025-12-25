var rAQ = U((hb7, oAQ) => {
    oAQ.exports = _14;

    function _14(A) {
        var Q = typeof setImmediate == "function" ? setImmediate : typeof process == "object" && typeof process.nextTick == "function" ? process.nextTick : null;
        if (Q) Q(A);
        else setTimeout(A, 0)
    }
});
