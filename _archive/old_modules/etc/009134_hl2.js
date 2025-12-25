function hl2({
    messages: A
}) {
    let Q = xb.useRef(void 0),
        [{
            toolPermissionContext: B,
            statusLineText: G
        }, Z] = LQ(),
        Y = U$(),
        [J, X] = z4A.useState(!1);
    xb.useEffect(() => {}, []);
    let I = xb.useRef({
            messageId: null,
            exceeds200kTokens: !1,
            permissionMode: B.mode
        }),
        W = xb.useCallback(async (H) => {
            Q.current?.abort();
            let D = new AbortController;
            Q.current = D;
            try {
                let F = I.current.exceeds200kTokens;
                if (H !== void 0) {
                    let $ = H.filter((M) => M.type === "assistant"),
                        L = $[$.length - 1],
                        N = L?.uuid || L?.message?.id || null;
                    if (N !== I.current.messageId) F = c71(H), I.current.messageId = N, I.current.exceeds200kTokens = F
                }
                let E = ps5(I.current.permissionMode, F, Y, H ?? []),
                    z = await u$0(E, D.signal);
                if (!D.signal.aborted) Z(($) => ({
                    ...$,
                    statusLineText: z
                }))
            } catch {}
        }, [Z, Y]),
        K = RYA(() => W(A), 300);
    xb.useEffect(() => {
        let H = A.filter((E) => E.type === "assistant"),
            D = H[H.length - 1],
            F = D?.uuid || D?.message?.id || null;
        if (F !== I.current.messageId || B.mode !== I.current.permissionMode) I.current.messageId = F, I.current.permissionMode = B.mode, K()
    }, [A, B.mode, K]), xb.useEffect(() => {
        let H = Y?.statusLine;
        if (H) {
            if (n("tengu_status_line_mount", {
                    command_length: H.command.length,
                    padding: H.padding
                }), Y.disableAllHooks === !0) k("Status line is configured but disableAllHooks is true", {
                level: "warn"
            })
        }
    }, []), xb.useEffect(() => {
        return W(), () => {
            Q.current?.abort()
        }
    }, []);
    let V = Y?.statusLine?.padding ?? 0;
    return z4A.createElement(T, {
        paddingX: V,
        gap: 2
    }, G && z4A.createElement(C, {
        dimColor: !0
    }, G), !1)
}
