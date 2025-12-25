function ve2(A, Q) {
    let [B, G] = mL.useState(null), Z = mL.useRef(new Set), Y = mL.useRef(null), J = mL.useCallback(async (H) => {
        let D = await jJ1();
        n("tengu_post_compact_survey_event", {
            event_type: "appeared",
            appearance_id: H,
            session_memory_compaction_enabled: D
        })
    }, []), X = mL.useCallback(async (H, D) => {
        let F = await jJ1();
        n("tengu_post_compact_survey_event", {
            event_type: "responded",
            appearance_id: H,
            response: D,
            session_memory_compaction_enabled: F
        })
    }, []), {
        state: I,
        open: W,
        handleSelect: K
    } = ZV1({
        hideThanksAfterMs: O07,
        onOpen: J,
        onSelect: X
    });
    mL.useEffect(() => {
        $X(M07).then(G)
    }, []);
    let V = mL.useMemo(() => new Set(A.filter((H) => Xm(H)).map((H) => H.uuid)), [A]);
    return mL.useEffect(() => {
        if (I !== "closed" || Q) return;
        if (B !== !0) return;
        if (YW()) return;
        if (F0(process.env.CLAUDE_CODE_DISABLE_FEEDBACK_SURVEY)) return;
        if (Y.current !== null) {
            if (_07(A, Y.current)) {
                if (Y.current = null, Math.random() < R07) W();
                return
            }
        }
        let H = Array.from(V).filter((D) => !Z.current.has(D));
        if (H.length > 0) Z.current = new Set(V), Y.current = H[H.length - 1]
    }, [V, I, Q, B, A, W]), {
        state: I,
        handleSelect: K
    }
}
