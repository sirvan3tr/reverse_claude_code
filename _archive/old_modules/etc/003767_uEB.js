var uEB = O(() => {
    (function(A) {
        A.errToObj = (Q) => typeof Q === "string" ? {
            message: Q
        } : Q || {}, A.toString = (Q) => typeof Q === "string" ? Q : Q?.message
    })(W9 || (W9 = {}))
});
