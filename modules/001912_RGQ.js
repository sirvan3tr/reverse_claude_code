var RGQ = U((MGQ, fCA) => {
    Object.defineProperty(MGQ, "__esModule", {
        value: !0
    });
    var OGQ = G6(),
        f5A = CQ();

    function aw4() {
        let A = OGQ.getMainCarrier();
        if (!A.__SENTRY__) return;
        let Q = {
                mongodb() {
                    return new(f5A.dynamicRequire(fCA, "./node/integrations/mongo")).Mongo
                },
                mongoose() {
                    return new(f5A.dynamicRequire(fCA, "./node/integrations/mongo")).Mongo
                },
                mysql() {
                    return new(f5A.dynamicRequire(fCA, "./node/integrations/mysql")).Mysql
                },
                pg() {
                    return new(f5A.dynamicRequire(fCA, "./node/integrations/postgres")).Postgres
                }
            },
            B = Object.keys(Q).filter((G) => !!f5A.loadModule(G)).map((G) => {
                try {
                    return Q[G]()
                } catch (Z) {
                    return
                }
            }).filter((G) => G);
        if (B.length > 0) A.__SENTRY__.integrations = [...A.__SENTRY__.integrations || [], ...B]
    }

    function ow4() {
        if (OGQ.addTracingExtensions(), f5A.isNodeEnv()) aw4()
    }
    MGQ.addExtensionMethods = ow4
});
