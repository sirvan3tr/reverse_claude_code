var bm0 = U((Td9, Z$1) => {
    var G$1 = /([()\][%!^"`<>&|;, *?])/g;

    function _d9(A) {
        return A = A.replace(G$1, "^$1"), A
    }

    function jd9(A, Q) {
        if (A = `${A}`, A = A.replace(/(?=(\\+?)?)\1"/g, "$1$1\\\""), A = A.replace(/(?=(\\+?)?)\1$/, "$1$1"), A = `"${A}"`, A = A.replace(G$1, "^$1"), Q) A = A.replace(G$1, "^$1");
        return A
    }
    Td9.command = _d9;
    Td9.argument = jd9
});
