function QvA(A) {
    if (A.length === 0) return "";
    let Q = A.map((B) => B.split("/").pop() || B);
    if (Q.length === 1) return BY.default.createElement(C, null, BY.default.createElement(C, {
        bold: !0
    }, Q[0]), hr.sep);
    if (Q.length === 2) return BY.default.createElement(C, null, BY.default.createElement(C, {
        bold: !0
    }, Q[0]), hr.sep, " and ", BY.default.createElement(C, {
        bold: !0
    }, Q[1]), hr.sep);
    return BY.default.createElement(C, null, BY.default.createElement(C, {
        bold: !0
    }, Q[0]), hr.sep, ", ", BY.default.createElement(C, {
        bold: !0
    }, Q[1]), hr.sep, " and ", A.length - 2, " more")
}

