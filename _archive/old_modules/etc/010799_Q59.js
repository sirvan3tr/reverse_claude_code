function Q59({
    onSelect: A,
    onCancel: Q,
    title: B,
    renderDetails: G
}) {
    let Z = xV(),
        Y = e39(vQ(), "CLAUDE.md"),
        J = e39(nQ(), "CLAUDE.md"),
        X = Z.some(($) => $.path === Y),
        I = Z.some(($) => $.path === J),
        W = [...Z.map(($) => ({
            ...$,
            exists: !0
        })), ...X ? [] : [{
            path: Y,
            type: "User",
            content: "",
            exists: !1
        }], ...I ? [] : [{
            path: J,
            type: "Project",
            content: "",
            exists: !1
        }]],
        K = new Map,
        V = W.map(($) => {
            let L = r3($.path),
                N = $.exists ? "" : " (new)",
                M = $.parent ? (K.get($.parent) ?? 0) + 1 : 0;
            K.set($.path, M);
            let R = M > 0 ? "  ".repeat(M - 1) : "",
                j;
            if ($.type === "User" && !$.isNested && $.path === Y) j = "User memory";
            else if ($.type === "Project" && !$.isNested && $.path === J) j = "Project memory";
            else if (M > 0) j = `${R}L ${L}${N}`;
            else j = `${L}`;
            let P, b = s39(nQ());
            if ($.type === "User" && !$.isNested) P = "Saved in ~/.claude/CLAUDE.md";
            else if ($.type === "Project" && !$.isNested && $.path === J) P = `${b?"Checked in at":"Saved in"} ./CLAUDE.md`;
            else if ($.type, $.parent) P = "@-imported";
            else if ($.isNested) P = "dynamically loaded";
            else P = "";
            return {
                label: j,
                value: $.path,
                description: P
            }
        }),
        H = zH1 && V.some(($) => $.value === zH1) ? zH1 : V[0]?.value || "",
        [D, F] = A59.useState(H),
        z = W.find(($) => $.path === D)?.type;
    return xQ(), x1(($, L) => {
        if (L.escape) Q()
    }), iL.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderColor: "remember",
        padding: 1,
        width: "100%"
    }, iL.createElement(T, {
        marginBottom: 1,
        flexDirection: "row",
        justifyContent: "space-between"
    }, iL.createElement(C, {
        color: "remember",
        bold: !0
    }, B || "Select memory file to edit:")), iL.createElement(T, {
        flexDirection: "column",
        paddingX: 1
    }, iL.createElement(x0, {
        defaultFocusValue: H,
        options: V,
        onFocus: ($) => F($),
        onChange: ($) => {
            zH1 = $, A($)
        },
        onCancel: Q
    })), G && iL.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, G(D, z)))
}
