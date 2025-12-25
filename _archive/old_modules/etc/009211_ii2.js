var ii2 = U((QU0) => {
    Object.defineProperty(QU0, "__esModule", {
        value: !0
    });
    QU0.EventFactory = void 0;
    var S3 = XZ();
    S3.__exportStar(a$0(), QU0);
    var ci2 = o$0(),
        Lt5 = Pi2(),
        Ot5 = AU0(),
        Mt5 = function() {
            function A(Q) {
                this.user = Q.user, this.createMessageId = Q.createMessageId
            }
            return A.prototype.track = function(Q, B, G, Z) {
                return this.normalize(S3.__assign(S3.__assign({}, this.baseEvent()), {
                    event: Q,
                    type: "track",
                    properties: B !== null && B !== void 0 ? B : {},
                    options: S3.__assign({}, G),
                    integrations: S3.__assign({}, Z)
                }))
            }, A.prototype.page = function(Q, B, G, Z, Y) {
                var J, X = {
                    type: "page",
                    properties: S3.__assign({}, G),
                    options: S3.__assign({}, Z),
                    integrations: S3.__assign({}, Y)
                };
                if (Q !== null) X.category = Q, X.properties = (J = X.properties) !== null && J !== void 0 ? J : {}, X.properties.category = Q;
                if (B !== null) X.name = B;
                return this.normalize(S3.__assign(S3.__assign({}, this.baseEvent()), X))
            }, A.prototype.screen = function(Q, B, G, Z, Y) {
                var J = {
                    type: "screen",
                    properties: S3.__assign({}, G),
                    options: S3.__assign({}, Z),
                    integrations: S3.__assign({}, Y)
                };
                if (Q !== null) J.category = Q;
                if (B !== null) J.name = B;
                return this.normalize(S3.__assign(S3.__assign({}, this.baseEvent()), J))
            }, A.prototype.identify = function(Q, B, G, Z) {
                return this.normalize(S3.__assign(S3.__assign({}, this.baseEvent()), {
                    type: "identify",
                    userId: Q,
                    traits: B !== null && B !== void 0 ? B : {},
                    options: S3.__assign({}, G),
                    integrations: Z
                }))
            }, A.prototype.group = function(Q, B, G, Z) {
                return this.normalize(S3.__assign(S3.__assign({}, this.baseEvent()), {
                    type: "group",
                    traits: B !== null && B !== void 0 ? B : {},
                    options: S3.__assign({}, G),
                    integrations: S3.__assign({}, Z),
                    groupId: Q
                }))
            }, A.prototype.alias = function(Q, B, G, Z) {
                var Y = {
                    userId: Q,
                    type: "alias",
                    options: S3.__assign({}, G),
                    integrations: S3.__assign({}, Z)
                };
                if (B !== null) Y.previousId = B;
                if (Q === void 0) return this.normalize(S3.__assign(S3.__assign({}, Y), this.baseEvent()));
                return this.normalize(S3.__assign(S3.__assign({}, this.baseEvent()), Y))
            }, A.prototype.baseEvent = function() {
                var Q = {
                    integrations: {},
                    options: {}
                };
                if (!this.user) return Q;
                var B = this.user;
                if (B.id()) Q.userId = B.id();
                if (B.anonymousId()) Q.anonymousId = B.anonymousId();
                return Q
            }, A.prototype.context = function(Q) {
                var B, G = ["userId", "anonymousId", "timestamp"];
                delete Q.integrations;
                var Z = Object.keys(Q),
                    Y = (B = Q.context) !== null && B !== void 0 ? B : {},
                    J = {};
                return Z.forEach(function(X) {
                    if (X === "context") return;
                    if (G.includes(X))(0, ci2.dset)(J, X, Q[X]);
                    else(0, ci2.dset)(Y, X, Q[X])
                }), [Y, J]
            }, A.prototype.normalize = function(Q) {
                var B, G, Z = Object.keys((B = Q.integrations) !== null && B !== void 0 ? B : {}).reduce(function(D, F) {
                    var E, z;
                    return S3.__assign(S3.__assign({}, D), (E = {}, E[F] = Boolean((z = Q.integrations) === null || z === void 0 ? void 0 : z[F]), E))
                }, {});
                Q.options = (0, Lt5.pickBy)(Q.options || {}, function(D, F) {
                    return F !== void 0
                });
                var Y = S3.__assign(S3.__assign({}, Z), (G = Q.options) === null || G === void 0 ? void 0 : G.integrations),
                    J = Q.options ? this.context(Q.options) : [],
                    X = J[0],
                    I = J[1],
                    W = Q.options,
                    K = S3.__rest(Q, ["options"]),
                    V = S3.__assign(S3.__assign(S3.__assign({
                        timestamp: new Date
                    }, K), {
                        integrations: Y,
                        context: X
                    }), I),
                    H = S3.__assign(S3.__assign({}, V), {
                        messageId: this.createMessageId()
                    });
                return (0, Ot5.validateEvent)(H), H
            }, A
        }();
    QU0.EventFactory = Mt5
});
