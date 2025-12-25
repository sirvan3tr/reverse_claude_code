function Sr2({
    agentDefinitions: A
} = {}) {
    let Q = z_.useRef(!1),
        B = b1(),
        G = Y3()?.organizationUuid,
        Y = (G ? B.s1mAccessCache?.[G] : void 0)?.hasAccessNotAsDefault,
        J = G && B.hasShownS1MWelcomeV2?.[G],
        X = zB() && Y && !J,
        W = !(G && B.hasShownOpus45Notice?.[G]),
        K = {
            config: B,
            showSonnet1MNotice: X,
            showOpus45Notice: W,
            agentDefinitions: A
        },
        V = Tr2(K);
    if (z_.useEffect(() => {
            if (!G) return;
            let H = V.some((F) => F.id === "sonnet-1m-welcome"),
                D = V.some((F) => F.id === "opus-4.5-available");
            if (H) n("tengu_sonnet_1m_notice_shown", {});
            if (D) n("tengu_opus_45_notice_shown", {});
            if (H || D) d0((F) => ({
                ...F,
                ...H && {
                    hasShownS1MWelcomeV2: {
                        ...F.hasShownS1MWelcomeV2,
                        [G]: !0
                    }
                },
                ...D && {
                    hasShownOpus45Notice: {
                        ...F.hasShownOpus45Notice,
                        [G]: !0
                    }
                }
            }))
        }, [V, B, G]), z_.useEffect(() => {
            if (Q.current) return;
            if (V.some((D) => D.id === "react-vulnerability")) Q.current = !0, n("tengu_react_vulnerability_notice_shown", {}), hZ((D) => ({
                ...D,
                reactVulnerabilityWarningCount: (D.reactVulnerabilityWarningCount ?? 0) + 1
            }))
        }, [V]), V.length === 0) return null;
    return z_.createElement(T, {
        flexDirection: "column",
        paddingLeft: 1
    }, V.map((H) => z_.createElement(z_.Fragment, {
        key: H.id
    }, H.render(K))))
}
