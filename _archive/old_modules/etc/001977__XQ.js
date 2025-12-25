var _XQ = U((RXQ) => {
    Object.defineProperty(RXQ, "__esModule", {
        value: !0
    });
    var uj4 = G6(),
        mj4 = rpA();

    function dj4(A) {
        return new Proxy(A, {
            get(Q, B) {
                if (B === "scheduleJob") return new Proxy(Q.scheduleJob, {
                    apply(G, Z, Y) {
                        let [J, X] = Y;
                        if (typeof J !== "string" || typeof X !== "string") throw Error("Automatic instrumentation of 'node-schedule' requires the first parameter of 'scheduleJob' to be a job name string and the second parameter to be a crontab string");
                        let I = J,
                            W = X;
                        return uj4.withMonitor(I, () => {
                            return G.apply(Z, Y)
                        }, {
                            schedule: {
                                type: "crontab",
                                value: mj4.replaceCronNames(W)
                            }
                        })
                    }
                });
                return Q[B]
            }
        })
    }
    RXQ.instrumentNodeSchedule = dj4
});
