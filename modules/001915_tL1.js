var tL1 = U((bGQ) => {
    Object.defineProperty(bGQ, "__esModule", {
        value: !0
    });
    var pq4 = LA("os"),
        cq4 = LA("util"),
        vGQ = G6();
    class kGQ extends vGQ.ServerRuntimeClient {
        constructor(A) {
            vGQ.applySdkMetadata(A, "node"), A.transportOptions = {
                textEncoder: new cq4.TextEncoder,
                ...A.transportOptions
            };
            let Q = {
                ...A,
                platform: "node",
                runtime: {
                    name: "node",
                    version: global.process.version
                },
                serverName: A.serverName || global.process.env.SENTRY_NAME || pq4.hostname()
            };
            super(Q)
        }
    }
    bGQ.NodeClient = kGQ
});
