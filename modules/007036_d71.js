async function* d71(A, Q, B) {
    let G = yX5(B),
        Z = {
            model: B.model,
            maxThinkingTokens: B.maxThinkingTokens
        },
        Y = null,
        J = 0,
        X;
    for (let I = 1; I <= G + 1; I++) {
        if (B.signal?.aborted) throw new LX;
        try {
            if (Y === null || X instanceof F9 && X.status === 401 || HY2(X)) Y = await A();
            return await Q(Y, I, Z)
        } catch (W) {
            if (X = W, PX5(W) && (process.env.FALLBACK_FOR_ALL_PRIMARY_MODELS || !zB() && UZA(B.model))) {
                if (J++, J >= _X5) {
                    if (B.fallbackModel) throw n("tengu_api_opus_fallback_triggered", {
                        original_model: B.model,
                        fallback_model: B.fallbackModel,
                        provider: wj()
                    }), new m71(B.model, B.fallbackModel);
                    if (!process.env.IS_SANDBOX) throw n("tengu_api_custom_529_overloaded_error", {}), new _o(Error(pY0), Z)
                }
            }
            if (I > G) throw new _o(W, Z);
            if (!SX5(W) && (!(W instanceof F9) || !xX5(W))) throw new _o(W, Z);
            if (W instanceof F9) {
                let D = VY2(W);
                if (D) {
                    let {
                        inputTokens: F,
                        contextLimit: E
                    } = D, z = 1000, $ = Math.max(0, E - F - 1000);
                    if ($ < lY0) throw t(Error(`availableContext ${$} is less than FLOOR_OUTPUT_TOKENS ${lY0}`)), W;
                    let L = (Z.maxThinkingTokens || 0) + 1,
                        N = Math.max(lY0, $, L);
                    Z.maxTokensOverride = N, n("tengu_max_tokens_context_overflow_adjustment", {
                        inputTokens: F,
                        contextLimit: E,
                        adjustedMaxTokens: N,
                        attempt: I
                    });
                    continue
                }
            }
            let V = TX5(W),
                H = iY0(I, V);
            if (W instanceof F9) yield DY2(W, H, I, G);
            n("tengu_api_retry", {
                attempt: I,
                delayMs: H,
                error: W.message,
                status: W.status,
                provider: wj()
            }), await k71(H, B.signal)
        }
    }
    throw new _o(X, Z)
}

