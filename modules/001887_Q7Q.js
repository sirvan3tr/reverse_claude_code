var Q7Q = U((A7Q, lc) => {
    Object.defineProperty(A7Q, "__esModule", {
        value: !0
    });
    var ye = CQ(),
        pC4 = [() => {
            return new(ye.dynamicRequire(lc, "./apollo")).Apollo
        }, () => {
            return new(ye.dynamicRequire(lc, "./apollo")).Apollo({
                useNestjs: !0
            })
        }, () => {
            return new(ye.dynamicRequire(lc, "./graphql")).GraphQL
        }, () => {
            return new(ye.dynamicRequire(lc, "./mongo")).Mongo
        }, () => {
            return new(ye.dynamicRequire(lc, "./mongo")).Mongo({
                mongoose: !0
            })
        }, () => {
            return new(ye.dynamicRequire(lc, "./mysql")).Mysql
        }, () => {
            return new(ye.dynamicRequire(lc, "./postgres")).Postgres
        }];
    A7Q.lazyLoadedNodePerformanceMonitoringIntegrations = pC4
});
