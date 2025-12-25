function uC3(A) {
    var Q, B, G, Z, Y, J, X;
    let I = {
        cache: {},
        broker: {
            isEnabled: (B = (Q = A.brokerOptions) === null || Q === void 0 ? void 0 : Q.enabled) !== null && B !== void 0 ? B : !1,
            enableMsaPassthrough: (Z = (G = A.brokerOptions) === null || G === void 0 ? void 0 : G.legacyEnableMsaPassthrough) !== null && Z !== void 0 ? Z : !1,
            parentWindowHandle: (Y = A.brokerOptions) === null || Y === void 0 ? void 0 : Y.parentWindowHandle
        }
    };
    if ((J = A.tokenCachePersistenceOptions) === null || J === void 0 ? void 0 : J.enabled) {
        if (Ut1 === void 0) throw Error(["Persistent token caching was requested, but no persistence provider was configured.", "You must install the identity-cache-persistence plugin package (`npm install --save @azure/identity-cache-persistence`)", "and enable it by importing `useIdentityPlugin` from `@azure/identity` and calling", "`useIdentityPlugin(cachePersistencePlugin)` before using `tokenCachePersistenceOptions`."].join(" "));
        let W = A.tokenCachePersistenceOptions.name || kSB;
        I.cache.cachePlugin = Ut1(Object.assign({
            name: `${W}.${vSB}`
        }, A.tokenCachePersistenceOptions)), I.cache.cachePluginCae = Ut1(Object.assign({
            name: `${W}.${ySB}`
        }, A.tokenCachePersistenceOptions))
    }
    if ((X = A.brokerOptions) === null || X === void 0 ? void 0 : X.enabled) {
        if (bSB === void 0) throw Error(["Broker for WAM was requested to be enabled, but no native broker was configured.", "You must install the identity-broker plugin package (`npm install --save @azure/identity-broker`)", "and enable it by importing `useIdentityPlugin` from `@azure/identity` and calling", "`useIdentityPlugin(createNativeBrokerPlugin())` before using `enableBroker`."].join(" "));
        I.broker.nativeBrokerPlugin = bSB.broker
    }
    return I
}
