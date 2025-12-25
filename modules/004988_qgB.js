var qgB = U((dhG, wgB) => {
    var pR3 = "[object Boolean]",
        cR3 = Object.prototype,
        lR3 = cR3.toString;

    function iR3(A) {
        return A === !0 || A === !1 || nR3(A) && lR3.call(A) == pR3
    }

    function nR3(A) {
        return !!A && typeof A == "object"
    }
    wgB.exports = iR3
});
