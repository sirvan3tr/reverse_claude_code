var MXQ = U((OXQ) => {
    var {
        _optionalChain: LXQ
    } = CQ();
    Object.defineProperty(OXQ, "__esModule", {
        value: !0
    });
    var bj4 = G6(),
        fj4 = rpA();

    function hj4(A) {
        return new Proxy(A, {
            get(Q, B) {
                if (B === "schedule" && Q.schedule) return new Proxy(Q.schedule, {
                    apply(G, Z, Y) {
                        let [J, , X] = Y;
                        if (!LXQ([X, "optionalAccess", (I) => I.name])) throw Error('Missing "name" for scheduled job. A name is required for Sentry check-in monitoring.');
                        return bj4.withMonitor(X.name, () => {
                            return G.apply(Z, Y)
                        }, {
                            schedule: {
                                type: "crontab",
                                value: fj4.replaceCronNames(J)
                            },
                            timezone: LXQ([X, "optionalAccess", (I) => I.timezone])
                        })
                    }
                });
                else return Q[B]
            }
        })
    }
    OXQ.instrumentNodeCron = hj4
});
