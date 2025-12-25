async function Od2(A, Q, B, G, Z, Y, J, X, I) {
    let W = Ld2(A);
    if (!W) return n("tengu_input_slash_missing", {}), {
        messages: [nF(), ...G, f0({
            content: PL({
                inputString: "Commands are in the form `/command [args]`",
                precedingInputBlocks: Q
            })
        })],
        shouldQuery: !1
    };
    let {
        commandName: K,
        args: V,
        isMcp: H
    } = W, D = H ? "mcp" : !va().has(K) ? "custom" : K;
    if (!Y4A(K, Z.options.commands)) {
        let j = jA().existsSync(`/${K}`);
        if (La5(K) && !j) {
            n("tengu_input_slash_invalid", {
                input: K
            });
            let P = `Unknown slash command: ${K}`;
            return {
                messages: [nF(), ...G, f0({
                    content: PL({
                        inputString: P,
                        precedingInputBlocks: Q
                    })
                })],
                shouldQuery: !1
            }
        }
        return n("tengu_input_prompt", {}), VD("user_prompt", {
            prompt_length: String(A.length),
            prompt: PY1(A)
        }), {
            messages: [f0({
                content: PL({
                    inputString: A,
                    precedingInputBlocks: Q
                }),
                uuid: X
            }), ...G],
            shouldQuery: !0
        }
    }
    Y(!0), v9("slash-commands");
    let {
        messages: F,
        shouldQuery: E,
        allowedTools: z,
        maxThinkingTokens: $,
        model: L,
        command: N
    } = await Oa5(K, V, J, Z, Q, B, I);
    if (F.length === 0) {
        let j = {
            input: D
        };
        if (N.type === "prompt" && N.pluginInfo) {
            let {
                pluginManifest: P,
                repository: b
            } = N.pluginInfo;
            if (j.plugin_repository = b, j.plugin_name = P.name, P.version) j.plugin_version = P.version
        }
        return n("tengu_input_command", j), {
            messages: [],
            shouldQuery: !1,
            maxThinkingTokens: $,
            model: L
        }
    }
    if (F.length === 2 && F[1].type === "user" && typeof F[1].message.content === "string" && F[1].message.content.startsWith("Unknown command:")) {
        if (!(A.startsWith("/var") || A.startsWith("/tmp") || A.startsWith("/private"))) n("tengu_input_slash_invalid", {
            input: K
        });
        return {
            messages: [nF(), ...F],
            shouldQuery: E,
            allowedTools: z,
            maxThinkingTokens: $,
            model: L
        }
    }
    let M = {
        input: D
    };
    if (N.type === "prompt" && N.pluginInfo) {
        let {
            pluginManifest: j,
            repository: P
        } = N.pluginInfo;
        if (M.plugin_repository = P, M.plugin_name = j.name, j.version) M.plugin_version = j.version
    }
    n("tengu_input_command", M);
    let R = F.length > 0 && F[0] && Xm(F[0]);
    return {
        messages: E || F.every(_d2) || R ? F : [nF(), ...F],
        shouldQuery: E,
        allowedTools: z,
        maxThinkingTokens: $,
        model: L
    }
}
