function zMA(A) {
    let {
        namespace: Q,
        packageName: B,
        packageVersion: G
    } = A;

    function Z(W, K, V) {
        var H;
        let D = EMA().startSpan(W, Object.assign(Object.assign({}, V), {
                packageName: B,
                packageVersion: G,
                tracingContext: (H = K === null || K === void 0 ? void 0 : K.tracingOptions) === null || H === void 0 ? void 0 : H.tracingContext
            })),
            F = D.tracingContext,
            E = D.span;
        if (!F.getValue($XA.namespace)) F = F.setValue($XA.namespace, Q);
        E.setAttribute("az.namespace", F.getValue($XA.namespace));
        let z = Object.assign({}, K, {
            tracingOptions: Object.assign(Object.assign({}, K === null || K === void 0 ? void 0 : K.tracingOptions), {
                tracingContext: F
            })
        });
        return {
            span: E,
            updatedOptions: z
        }
    }
    async function Y(W, K, V, H) {
        let {
            span: D,
            updatedOptions: F
        } = Z(W, K, H);
        try {
            let E = await J(F.tracingOptions.tracingContext, () => Promise.resolve(V(F, D)));
            return D.setStatus({
                status: "success"
            }), E
        } catch (E) {
            throw D.setStatus({
                status: "error",
                error: E
            }), E
        } finally {
            D.end()
        }
    }

    function J(W, K, ...V) {
        return EMA().withContext(W, K, ...V)
    }

    function X(W) {
        return EMA().parseTraceparentHeader(W)
    }

    function I(W) {
        return EMA().createRequestHeaders(W)
    }
    return {
        startSpan: Z,
        withSpan: Y,
        withContext: J,
        parseTraceparentHeader: X,
        createRequestHeaders: I
    }
}
