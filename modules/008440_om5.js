function om5(A) {
    switch (A.length) {
        case 0:
            return "";
        case 1:
            return BY.default.createElement(C, {
                bold: !0
            }, A[0]);
        case 2:
            return BY.default.createElement(C, null, BY.default.createElement(C, {
                bold: !0
            }, A[0]), " and ", BY.default.createElement(C, {
                bold: !0
            }, A[1]));
        default:
            return BY.default.createElement(C, null, BY.default.createElement(C, {
                bold: !0
            }, A.slice(0, -1).join(", ")), ", and", " ", BY.default.createElement(C, {
                bold: !0
            }, A.slice(-1)[0]))
    }
}

