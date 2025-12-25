var E3Q = U((F3Q) => {
    Object.defineProperty(F3Q, "__esModule", {
        value: !0
    });
    var D3Q = TdA();

    function zD4(A, Q, B = [Q], G = "npm") {
        let Z = A._metadata || {};
        if (!Z.sdk) Z.sdk = {
            name: `sentry.javascript.${Q}`,
            packages: B.map((Y) => ({
                name: `${G}:@sentry/${Y}`,
                version: D3Q.SDK_VERSION
            })),
            version: D3Q.SDK_VERSION
        };
        A._metadata = Z
    }
    F3Q.applySdkMetadata = zD4
});
