var jE1 = U((PS0) => {
    Object.defineProperty(PS0, "__esModule", {
        value: !0
    });
    PS0.reportUnhandledError = void 0;
    var lq9 = u8A(),
        iq9 = _E1();

    function nq9(A) {
        iq9.timeoutProvider.setTimeout(function() {
            var Q = lq9.config.onUnhandledError;
            if (Q) Q(A);
            else throw A
        })
    }
    PS0.reportUnhandledError = nq9
});
