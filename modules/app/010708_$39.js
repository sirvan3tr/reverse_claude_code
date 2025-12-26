function $39({
    data: A
}) {
    let {
        categories: Q,
        totalTokens: B,
        rawMaxTokens: G,
        percentage: Z,
        gridRows: Y,
        model: J,
        memoryFiles: X,
        mcpTools: I,
        agents: W,
        skills: K,
        messageBreakdown: V
    } = A, {
        columns: H
    } = KB(), D = H < 80, F = Q.filter(($) => $.tokens > 0 && $.name !== "Free space" && $.name !== KH1 && !$.isDeferred), E = Q.some(($) => $.isDeferred && $.name.includes("MCP")), z = Q.find(($) => $.name === KH1);
    return GQ.createElement(T, {
        flexDirection: "column",
        padding: D ? 0 : 1
    }, GQ.createElement(C, {
        bold: !0
    }, "Context Usage"), GQ.createElement(T, {
        flexDirection: "row",
        gap: 2
    }, GQ.createElement(T, {
        flexDirection: "column",
        flexShrink: 0
    }, Y.map(($, L) => GQ.createElement(T, {
        key: L,
        flexDirection: "row",
        marginLeft: -1
    }, $.map((N, M) => {
        if (N.categoryName === "Free space") return GQ.createElement(C, {
            key: M,
            dimColor: !0
        }, "⛶ ");
        if (N.categoryName === KH1) return GQ.createElement(C, {
            key: M,
            color: N.color
        }, "⛝ ");
        return GQ.createElement(C, {
            key: M,
            color: N.color
        }, N.squareFullness >= 0.7 ? "⛁ " : "⛀ ")
    })))), GQ.createElement(T, {
        flexDirection: "column",
        gap: 0,
        flexShrink: 0
    }, GQ.createElement(C, {
        dimColor: !0
    }, J, " · ", Math.round(B / 1000), "k/", Math.round(G / 1000), "k tokens (", Z, "%)"), GQ.createElement(C, null, " "), F.map(($, L) => {
        let N = $.tokens < 1000 ? `${$.tokens}` : `${($.tokens/1000).toFixed(1)}k`,
            M = $.isDeferred ? "N/A" : `${($.tokens/G*100).toFixed(1)}%`,
            R = $.name === KH1,
            j = $.name,
            P = $.isDeferred ? " " : R ? "⛝" : "⛁";
        return GQ.createElement(T, {
            key: L
        }, GQ.createElement(C, {
            color: $.color
        }, P), GQ.createElement(C, null, " ", j, ": "), GQ.createElement(C, {
            dimColor: !0
        }, N, " tokens (", M, ")"))
    }), (Q.find(($) => $.name === "Free space")?.tokens ?? 0) > 0 && GQ.createElement(T, null, GQ.createElement(C, {
        dimColor: !0
    }, "⛶"), GQ.createElement(C, null, " Free space: "), GQ.createElement(C, {
        dimColor: !0
    }, U47(Q.find(($) => $.name === "Free space")?.tokens || 0), " ", "(", ((Q.find(($) => $.name === "Free space")?.tokens || 0) / G * 100).toFixed(1), "%)")), z && z.tokens > 0 && GQ.createElement(T, null, GQ.createElement(C, {
        color: z.color
    }, "⛝"), GQ.createElement(C, {
        dimColor: !0
    }, " ", z.name, ": "), GQ.createElement(C, {
        dimColor: !0
    }, z.tokens < 1000 ? `${z.tokens}` : `${(z.tokens/1000).toFixed(1)}k`, " ", "tokens (", (z.tokens / G * 100).toFixed(1), "%)")))), GQ.createElement(T, {
        flexDirection: "column",
        marginLeft: -1
    }, I.length > 0 && GQ.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, GQ.createElement(T, null, GQ.createElement(C, {
        bold: !0
    }, "MCP tools"), GQ.createElement(C, {
        dimColor: !0
    }, " ", "· /mcp", E ? " (loaded on-demand)" : "")), I.some(($) => $.isLoaded) && GQ.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, GQ.createElement(C, {
        dimColor: !0
    }, "Loaded"), I.filter(($) => $.isLoaded).map(($, L) => GQ.createElement(T, {
        key: L
    }, GQ.createElement(C, null, "└ ", $.name, ": "), GQ.createElement(C, {
        dimColor: !0
    }, LbA($.tokens), " tokens")))), E && I.some(($) => !$.isLoaded) && GQ.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, GQ.createElement(C, {
        dimColor: !0
    }, "Available"), I.filter(($) => !$.isLoaded).map(($, L) => GQ.createElement(T, {
        key: L
    }, GQ.createElement(C, {
        dimColor: !0
    }, "└ ", $.name)))), !E && I.map(($, L) => GQ.createElement(T, {
        key: L
    }, GQ.createElement(C, null, "└ ", $.name, ": "), GQ.createElement(C, {
        dimColor: !0
    }, LbA($.tokens), " tokens")))), W.length > 0 && GQ.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, GQ.createElement(T, null, GQ.createElement(C, {
        bold: !0
    }, "Custom agents"), GQ.createElement(C, {
        dimColor: !0
    }, " · /agents")), Array.from(C39(W).entries()).map(([$, L]) => GQ.createElement(T, {
        key: $,
        flexDirection: "column",
        marginTop: 1
    }, GQ.createElement(C, {
        dimColor: !0
    }, $), L.map((N, M) => GQ.createElement(T, {
        key: M
    }, GQ.createElement(C, null, "└ ", N.agentType, ": "), GQ.createElement(C, {
        dimColor: !0
    }, LbA(N.tokens), " tokens")))))), X.length > 0 && GQ.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, GQ.createElement(T, null, GQ.createElement(C, {
        bold: !0
    }, "Memory files"), GQ.createElement(C, {
        dimColor: !0
    }, " · /memory")), X.map(($, L) => GQ.createElement(T, {
        key: L
    }, GQ.createElement(C, null, "└ ", r3($.path), ": "), GQ.createElement(C, {
        dimColor: !0
    }, LbA($.tokens), " tokens")))), K && K.tokens > 0 && GQ.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, GQ.createElement(T, null, GQ.createElement(C, {
        bold: !0
    }, "Skills and slash commands"), GQ.createElement(C, {
        dimColor: !0
    }, " · /skills")), Array.from(C39(K.skillDetails).entries()).map(([$, L]) => GQ.createElement(T, {
        key: $,
        flexDirection: "column",
        marginTop: 1
    }, GQ.createElement(C, {
        dimColor: !0
    }, $), L.map((N, M) => GQ.createElement(T, {
        key: M
    }, GQ.createElement(C, null, "└ ", N.name, ": "), GQ.createElement(C, {
        dimColor: !0
    }, LbA(N.tokens), " tokens")))))), V && !1))
}
