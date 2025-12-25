var a8Q = U((n8Q) => {
    Object.defineProperty(n8Q, "__esModule", {
        value: !0
    });
    var l8Q = CQ(),
        hH4 = XK(),
        gH4 = vO(),
        uH4 = cx();

    function mH4(A, Q) {
        if (Q.debug === !0)
            if (hH4.DEBUG_BUILD) l8Q.logger.enable();
            else l8Q.consoleSandbox(() => {
                console.warn("[Sentry] Cannot initialize SDK with `debug` option using a non-debug bundle.")
            });
        gH4.getCurrentScope().update(Q.initialScope);
        let G = new A(Q);
        i8Q(G), dH4(G)
    }

    function i8Q(A) {
        let B = uH4.getCurrentHub().getStackTop();
        B.client = A, B.scope.setClient(A)
    }

    function dH4(A) {
        if (A.init) A.init();
        else if (A.setupIntegrations) A.setupIntegrations()
    }
    n8Q.initAndBind = mH4;
    n8Q.setCurrentClient = i8Q
});
