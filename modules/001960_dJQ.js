var dJQ = U((mJQ) => {
    Object.defineProperty(mJQ, "__esModule", {
        value: !0
    });
    var hJQ = G6(),
        gJQ = "SessionTiming",
        x_4 = () => {
            let A = Date.now();
            return {
                name: gJQ,
                setupOnce() {},
                processEvent(Q) {
                    let B = Date.now();
                    return {
                        ...Q,
                        extra: {
                            ...Q.extra,
                            ["session:start"]: A,
                            ["session:duration"]: B - A,
                            ["session:end"]: B
                        }
                    }
                }
            }
        },
        uJQ = hJQ.defineIntegration(x_4),
        y_4 = hJQ.convertIntegrationFnToClass(gJQ, uJQ);
    mJQ.SessionTiming = y_4;
    mJQ.sessionTimingIntegration = uJQ
});
