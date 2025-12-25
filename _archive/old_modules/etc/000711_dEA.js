var dEA = U((uv0) => {
    Object.defineProperty(uv0, "__esModule", {
        value: !0
    });
    uv0.timeout = uv0.TimeoutError = void 0;
    var rM9 = WU(),
        sM9 = qgA(),
        tM9 = L2(),
        eM9 = D8(),
        AR9 = Gc(),
        QR9 = H9(),
        BR9 = cf();
    uv0.TimeoutError = AR9.createErrorClass(function(A) {
        return function(B) {
            if (B === void 0) B = null;
            A(this), this.message = "Timeout has occurred", this.name = "TimeoutError", this.info = B
        }
    });

    function GR9(A, Q) {
        var B = sM9.isValidDate(A) ? {
                first: A
            } : typeof A === "number" ? {
                each: A
            } : A,
            G = B.first,
            Z = B.each,
            Y = B.with,
            J = Y === void 0 ? ZR9 : Y,
            X = B.scheduler,
            I = X === void 0 ? Q !== null && Q !== void 0 ? Q : rM9.asyncScheduler : X,
            W = B.meta,
            K = W === void 0 ? null : W;
        if (G == null && Z == null) throw TypeError("No timeout provided.");
        return tM9.operate(function(V, H) {
            var D, F, E = null,
                z = 0,
                $ = function(L) {
                    F = BR9.executeSchedule(H, I, function() {
                        try {
                            D.unsubscribe(), eM9.innerFrom(J({
                                meta: K,
                                lastValue: E,
                                seen: z
                            })).subscribe(H)
                        } catch (N) {
                            H.error(N)
                        }
                    }, L)
                };
            D = V.subscribe(QR9.createOperatorSubscriber(H, function(L) {
                F === null || F === void 0 || F.unsubscribe(), z++, H.next(E = L), Z > 0 && $(Z)
            }, void 0, void 0, function() {
                if (!(F === null || F === void 0 ? void 0 : F.closed)) F === null || F === void 0 || F.unsubscribe();
                E = null
            })), !z && $(G != null ? typeof G === "number" ? G : +G - I.now() : Z)
        })
    }
    uv0.timeout = GR9;

    function ZR9(A) {
        throw new uv0.TimeoutError(A)
    }
});
