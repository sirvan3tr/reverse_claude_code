var wh = U((xb4) => {
    var Tb4 = $VQ();

    function Pb4(A) {
        return A
    }
    var UVQ = (A) => (Q) => async (B) => {
        if (!Tb4.HttpRequest.isInstance(B.request)) return Q(B);
        let {
            request: G
        } = B, {
            handlerProtocol: Z = ""
        } = A.requestHandler.metadata || {};
        if (Z.indexOf("h2") >= 0 && !G.headers[":authority"]) delete G.headers.host, G.headers[":authority"] = G.hostname + (G.port ? ":" + G.port : "");
        else if (!G.headers.host) {
            let Y = G.hostname;
            if (G.port != null) Y += `:${G.port}`;
            G.headers.host = Y
        }
        return Q(B)
    }, wVQ = {
        name: "hostHeaderMiddleware",
        step: "build",
        priority: "low",
        tags: ["HOST"],
        override: !0
    }, Sb4 = (A) => ({
        applyToStack: (Q) => {
            Q.add(UVQ(A), wVQ)
        }
    });
    xb4.getHostHeaderPlugin = Sb4;
    xb4.hostHeaderMiddleware = UVQ;
    xb4.hostHeaderMiddlewareOptions = wVQ;
    xb4.resolveHostHeaderConfig = Pb4
});
