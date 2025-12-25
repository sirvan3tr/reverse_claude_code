var KgA = U((hS0) => {
    Object.defineProperty(hS0, "__esModule", {
        value: !0
    });
    hS0.captureError = hS0.errorContext = void 0;
    var fS0 = u8A(),
        lt = null;

    function AN9(A) {
        if (fS0.config.useDeprecatedSynchronousErrorHandling) {
            var Q = !lt;
            if (Q) lt = {
                errorThrown: !1,
                error: null
            };
            if (A(), Q) {
                var B = lt,
                    G = B.errorThrown,
                    Z = B.error;
                if (lt = null, G) throw Z
            }
        } else A()
    }
    hS0.errorContext = AN9;

    function QN9(A) {
        if (fS0.config.useDeprecatedSynchronousErrorHandling && lt) lt.errorThrown = !0, lt.error = A
    }
    hS0.captureError = QN9
});
