var p89 = O(() => {
    IS();
    zz();
    XyA();
    j9A();
    PJ1();
    WyA();
    c1();
    m6();
    _W1();
    AB();
    KZ();
    K47 = {
        type: "local",
        name: "compact",
        description: "Clear conversation history but keep a summary in context. Optional: /compact [instructions for summarization]",
        isEnabled: () => !F0(process.env.DISABLE_COMPACT),
        isHidden: !1,
        supportsNonInteractive: !0,
        argumentHint: "<optional custom summarization instructions>",
        async call(A, Q) {
            v9("compact");
            let {
                abortController: B,
                messages: G
            } = Q;
            if (G.length === 0) throw Error("No messages to compact");
            let Z = A.trim();
            try {
                if (!Z) {
                    let K = await TJ1(G, Q.agentId);
                    if (K) {
                        lK.cache.clear?.(), xV.cache.clear?.();
                        let V = K4A("tip"),
                            H = [...Q.options.verbose ? [] : ["(ctrl+o to see full summary)"], ...V ? [V] : []];
                        return {
                            type: "compact",
                            compactionResult: K,
                            displayText: V1.dim("Compacted " + H.join(`
`))
                        }
                    }
                }
                let J = (await Vd(G, void 0, Q)).messages,
                    X = await NJ1(J, Q, !1, Z);
                $HA(void 0), lK.cache.clear?.(), xV.cache.clear?.();
                let I = K4A("tip"),
                    W = [...Q.options.verbose ? [] : ["(ctrl+o to see full summary)"], ...X.userDisplayMessage ? [X.userDisplayMessage] : [], ...I ? [I] : []];
                return {
                    type: "compact",
                    compactionResult: X,
                    displayText: V1.dim("Compacted " + W.join(`
`))
                }
            } catch (Y) {
                if (B.signal.aborted) throw Error("Compaction canceled.");
                else if (Y instanceof Error && Y.message === YyA) throw Error(YyA);
                else throw t(Y instanceof Error ? Y : Error(String(Y))), Error(`Error during compaction: ${Y}`)
            }
        },
        userFacingName() {
            return "compact"
        }
    }, d89 = K47
});

