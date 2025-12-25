var jgB = U((chG, _gB) => {
    var W_3 = "[object Number]",
        K_3 = Object.prototype,
        V_3 = K_3.toString;

    function H_3(A) {
        return !!A && typeof A == "object"
    }

    function D_3(A) {
        return typeof A == "number" || H_3(A) && V_3.call(A) == W_3
    }
    _gB.exports = D_3
});
