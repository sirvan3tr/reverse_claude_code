var dQQ = O(() => {
    Hj();
    mQQ = x7.hasStandardBrowserEnv ? ((A, Q) => (B) => {
        return B = new URL(B, x7.origin), A.protocol === B.protocol && A.host === B.host && (Q || A.port === B.port)
    })(new URL(x7.origin), x7.navigator && /(msie|trident)/i.test(x7.navigator.userAgent)) : () => !0
});
