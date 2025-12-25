var O4Q = U((L4Q) => {
    Object.defineProperty(L4Q, "__esModule", {
        value: !0
    });
    var K74 = ON1(),
        V74 = UN1();

    function H74(A, Q, B) {
        let G = [{
            type: "client_report"
        }, {
            timestamp: B || V74.dateTimestampInSeconds(),
            discarded_events: A
        }];
        return K74.createEnvelope(Q ? {
            dsn: Q
        } : {}, [G])
    }
    L4Q.createClientReportEnvelope = H74
});
