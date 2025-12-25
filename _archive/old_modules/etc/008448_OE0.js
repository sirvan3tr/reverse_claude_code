async function OE0(A, Q, B = hk2) {
    let G = await Q.getAppState(),
        Z = sI(A.command);
    if (!Z.success) {
        let M = {
            type: "other",
            reason: `Command contains malformed syntax that cannot be parsed: ${Z.error}`
        };
        return {
            behavior: "ask",
            decisionReason: M,
            message: iK(M9.name, M)
        }
    }
    if (_B.isSandboxingEnabled() && _B.isAutoAllowBashIfSandboxedEnabled() && mHA(A)) {
        let M = am5(A, G.toolPermissionContext);
        if (M.behavior !== "passthrough") return M
    }
    let Y = LE0(A, G.toolPermissionContext);
    if (Y.behavior === "deny") return Y;
    let J = await $k2(A, (M) => OE0(M, Q, B));
    if (J.behavior !== "passthrough") {
        if (J.behavior === "allow") {
            let M = qd(A.command);
            if (M.behavior !== "passthrough" && M.behavior !== "allow") return {
                behavior: "ask",
                message: iK(M9.name, {
                    type: "other",
                    reason: M.message ?? "Command contains patterns that require approval"
                }),
                decisionReason: {
                    type: "other",
                    reason: M.message ?? "Command contains patterns that require approval"
                }
            };
            G = await Q.getAppState();
            let R = gX1(A, t1(), G.toolPermissionContext, !1);
            if (R.behavior !== "passthrough") return R
        }
        return J
    }
    let X = fV(A.command).filter((M) => {
            if (M === `cd ${t1()}`) return !1;
            return !0
        }),
        I = X.filter((M) => M.startsWith("cd "));
    if (I.length > 1) {
        let M = {
            type: "other",
            reason: "Multiple directory changes in one command require approval for clarity"
        };
        return {
            behavior: "ask",
            decisionReason: M,
            message: iK(M9.name, M)
        }
    }
    let W = I.length > 0;
    G = await Q.getAppState();
    let K = X.map((M) => {
        let R = nm5(M, G.toolPermissionContext);
        if (R !== null) return R;
        return fk2({
            command: M
        }, G.toolPermissionContext, W)
    });
    if (K.find((M) => M.behavior === "deny") !== void 0) return {
        behavior: "deny",
        message: `Permission to use ${M9.name} with command ${A.command} has been denied.`,
        decisionReason: {
            type: "subcommandResults",
            reasons: new Map(K.map((M, R) => [X[R], M]))
        }
    };
    let H = gX1(A, t1(), G.toolPermissionContext, W);
    if (H.behavior !== "passthrough") return H;
    let D = K.find((M) => M.behavior === "ask");
    if (D !== void 0) return D;
    if (Y.behavior === "allow") return Y;
    let F = F0(process.env.CLAUDE_CODE_DISABLE_COMMAND_INJECTION_CHECK) ? !1 : X.some((M) => qd(M).behavior !== "passthrough");
    if (K.every((M) => M.behavior === "allow") && !F) return {
        behavior: "allow",
        updatedInput: A,
        decisionReason: {
            type: "subcommandResults",
            reasons: new Map(K.map((M, R) => [X[R], M]))
        }
    };
    let E = await B(A.command, Q.abortController.signal, Q.options.isNonInteractiveSession);
    if (Q.abortController.signal.aborted) throw new DX;
    if (G = await Q.getAppState(), X.length === 1) return bk2({
        command: X[0]
    }, G.toolPermissionContext, E, W);
    let z = new Map;
    for (let M of X) z.set(M, bk2({
        ...A,
        command: M
    }, G.toolPermissionContext, E?.subcommandPrefixes.get(M), W));
    if (X.every((M) => {
            return z.get(M)?.behavior === "allow"
        })) return {
        behavior: "allow",
        updatedInput: A,
        decisionReason: {
            type: "subcommandResults",
            reasons: z
        }
    };
    let $ = new Map;
    for (let M of z.values())
        if (M.behavior === "ask" || M.behavior === "passthrough") {
            let R = "suggestions" in M ? M.suggestions : void 0,
                j = nYA(R);
            for (let P of j) {
                let b = s5(P);
                $.set(b, P)
            }
        } let L = {
            type: "subcommandResults",
            reasons: z
        },
        N = $.size > 0 ? [{
            type: "addRules",
            rules: Array.from($.values()),
            behavior: "allow",
            destination: "localSettings"
        }] : void 0;
    return {
        behavior: "passthrough",
        message: iK(M9.name, L),
        decisionReason: L,
        suggestions: N
    }
}
