var vgB = U((ihG, ygB) => {
    var O_3 = "[object String]",
        M_3 = Object.prototype,
        R_3 = M_3.toString,
        __3 = Array.isArray;

    function j_3(A) {
        return !!A && typeof A == "object"
    }

    function T_3(A) {
        return typeof A == "string" || !__3(A) && j_3(A) && R_3.call(A) == O_3
    }
    ygB.exports = T_3
});
