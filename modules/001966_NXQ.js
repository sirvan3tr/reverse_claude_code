var NXQ = U((qXQ) => {
    Object.defineProperty(qXQ, "__esModule", {
        value: !0
    });
    var $XQ = G6(),
        UXQ = rpA(),
        wXQ = "Automatic instrumentation of CronJob only supports crontab string";

    function vj4(A, Q) {
        let B = !1;
        return new Proxy(A, {
            construct(G, Z) {
                let [Y, J, X, I, W, ...K] = Z;
                if (typeof Y !== "string") throw Error(wXQ);
                if (B) throw Error(`A job named '${Q}' has already been scheduled`);
                B = !0;
                let V = UXQ.replaceCronNames(Y);

                function H(D, F) {
                    return $XQ.withMonitor(Q, () => {
                        return J(D, F)
                    }, {
                        schedule: {
                            type: "crontab",
                            value: V
                        },
                        timezone: W || void 0
                    })
                }
                return new G(Y, H, X, I, W, ...K)
            },
            get(G, Z) {
                if (Z === "from") return (Y) => {
                    let {
                        cronTime: J,
                        onTick: X,
                        timeZone: I
                    } = Y;
                    if (typeof J !== "string") throw Error(wXQ);
                    if (B) throw Error(`A job named '${Q}' has already been scheduled`);
                    B = !0;
                    let W = UXQ.replaceCronNames(J);
                    return Y.onTick = (K, V) => {
                        return $XQ.withMonitor(Q, () => {
                            return X(K, V)
                        }, {
                            schedule: {
                                type: "crontab",
                                value: W
                            },
                            timezone: I || void 0
                        })
                    }, G.from(Y)
                };
                else return G[Z]
            }
        })
    }
    qXQ.instrumentCron = vj4
});
