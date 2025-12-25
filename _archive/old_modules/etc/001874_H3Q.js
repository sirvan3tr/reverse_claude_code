var H3Q = U((V3Q) => {
    Object.defineProperty(V3Q, "__esModule", {
        value: !0
    });

    function FD4(A, ...Q) {
        let B = new String(String.raw(A, ...Q));
        return B.__sentry_template_string__ = A.join("\x00").replace(/%/g, "%%").replace(/\0/g, "%s"), B.__sentry_template_values__ = Q, B
    }
    V3Q.parameterize = FD4
});
