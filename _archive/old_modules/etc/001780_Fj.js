var Fj = U((x2Q) => {
    Object.defineProperty(x2Q, "__esModule", {
        value: !0
    });
    var e94 = mx(),
        vq1 = LE(),
        A44 = "Sentry Logger ",
        kq1 = ["debug", "info", "warn", "error", "log", "assert", "trace"],
        bq1 = {};

    function S2Q(A) {
        if (!("console" in vq1.GLOBAL_OBJ)) return A();
        let Q = vq1.GLOBAL_OBJ.console,
            B = {},
            G = Object.keys(bq1);
        G.forEach((Z) => {
            let Y = bq1[Z];
            B[Z] = Q[Z], Q[Z] = Y
        });
        try {
            return A()
        } finally {
            G.forEach((Z) => {
                Q[Z] = B[Z]
            })
        }
    }

    function Q44() {
        let A = !1,
            Q = {
                enable: () => {
                    A = !0
                },
                disable: () => {
                    A = !1
                },
                isEnabled: () => A
            };
        if (e94.DEBUG_BUILD) kq1.forEach((B) => {
            Q[B] = (...G) => {
                if (A) S2Q(() => {
                    vq1.GLOBAL_OBJ.console[B](`${A44}[${B}]:`, ...G)
                })
            }
        });
        else kq1.forEach((B) => {
            Q[B] = () => {
                return
            }
        });
        return Q
    }
    var B44 = Q44();
    x2Q.CONSOLE_LEVELS = kq1;
    x2Q.consoleSandbox = S2Q;
    x2Q.logger = B44;
    x2Q.originalConsoleMethods = bq1
});
