var xVQ = U((PVQ) => {
    Object.defineProperty(PVQ, "__esModule", {
        value: !0
    });
    PVQ.recursionDetectionMiddleware = void 0;
    var Hf4 = OVQ(),
        Df4 = TVQ(),
        aM1 = "X-Amzn-Trace-Id",
        Ff4 = "AWS_LAMBDA_FUNCTION_NAME",
        Ef4 = "_X_AMZN_TRACE_ID",
        zf4 = () => (A) => async (Q) => {
            let {
                request: B
            } = Q;
            if (!Df4.HttpRequest.isInstance(B)) return A(Q);
            let G = Object.keys(B.headers ?? {}).find((K) => K.toLowerCase() === aM1.toLowerCase()) ?? aM1;
            if (B.headers.hasOwnProperty(G)) return A(Q);
            let Z = process.env[Ff4],
                Y = process.env[Ef4],
                I = (await Hf4.InvokeStore.getInstanceAsync())?.getXRayTraceId() ?? Y,
                W = (K) => typeof K === "string" && K.length > 0;
            if (W(Z) && W(I)) B.headers[aM1] = I;
            return A({
                ...Q,
                request: B
            })
        };
    PVQ.recursionDetectionMiddleware = zf4
});
