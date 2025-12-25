function Ne2(A, Q) {
    let B = BV1.useRef(null);
    BV1.useEffect(() => {
        let G = $07();
        if (!G.enabled) return;
        if (A || Q === 0) {
            if (B.current) B.current.abort(), B.current = null;
            return
        }
        let Z = 0,
            Y = null,
            J = async () => {
                let I = phA();
                if (!I) {
                    k("Cache warming: No previous API request to replay");
                    return
                }
                if (B.current) B.current.abort();
                B.current = r9();
                try {
                    k(`Cache warming: Sending request ${Z+1}/${G.maxRequests}`);
                    let W = {
                            ...I,
                            messages: [...I.messages, {
                                role: "user",
                                content: 'Reply with just "OK"'
                            }],
                            max_tokens: 10
                        },
                        V = (await oC({
                            maxRetries: 0,
                            model: I.model
                        })).beta.messages.stream(W, {
                            signal: B.current.signal
                        });
                    for await (let F of V) if (B.current?.signal.aborted) break;
                    let D = (await V.finalMessage()).usage;
                    if (k("Cache warming: Request completed"), n("tengu_cache_warming_request", {
                            warmup_number: Z + 1,
                            cache_read_tokens: D.cache_read_input_tokens ?? 0,
                            cache_creation_tokens: D.cache_creation_input_tokens ?? 0,
                            input_tokens: D.input_tokens,
                            output_tokens: D.output_tokens
                        }), Z++, Z < G.maxRequests) X(G.subsequentWarmupIntervalMs)
                } catch (W) {
                    if (W instanceof Error) t(W)
                } finally {
                    B.current = null
                }
            }, X = (I) => {
                Y = setTimeout(() => {
                    J()
                }, I)
            };
        return X(G.idleThresholdMs), () => {
            if (Y) clearTimeout(Y);
            if (B.current) B.current.abort(), B.current = null
        }
    }, [A, Q])
}
