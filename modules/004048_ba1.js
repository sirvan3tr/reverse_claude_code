var ba1 = U((x$B) => {
    Object.defineProperty(x$B, "__esModule", {
        value: !0
    });
    x$B.toUtf8 = x$B.fromUtf8 = void 0;
    var P$B = R$B(),
        S$B = T$B(),
        x83 = (A) => typeof TextEncoder === "function" ? (0, S$B.fromUtf8)(A) : (0, P$B.fromUtf8)(A);
    x$B.fromUtf8 = x83;
    var y83 = (A) => typeof TextDecoder === "function" ? (0, S$B.toUtf8)(A) : (0, P$B.toUtf8)(A);
    x$B.toUtf8 = y83
});
