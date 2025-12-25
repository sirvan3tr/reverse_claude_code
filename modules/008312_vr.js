function vr({
    toolUseConfirm: A,
    toolUseContext: Q,
    onDone: B,
    onReject: G,
    title: Z,
    subtitle: Y,
    question: J = "Do you want to proceed?",
    content: X,
    completionType: I = "tool_use_single",
    languageName: W = "none",
    path: K,
    parseInput: V,
    operationType: H = "write",
    ideDiffSupport: D
}) {
    let F = _z.useMemo(() => ({
        completion_type: I,
        language_name: W
    }), [I, W]);
    I_(A, F);
    let [E, z] = _z.useState(""), $ = pv2({
        filePath: K || "",
        completionType: I,
        languageName: W,
        toolUseConfirm: A,
        onDone: B,
        onReject: G,
        parseInput: V,
        operationType: H,
        onRejectFeedbackChange: z
    }), {
        options: L,
        acceptFeedback: N,
        focusedOption: M,
        setFocusedOption: R,
        handleInputModeToggle: j,
        acceptFeedbackEnabled: P
    } = $, b = V(A.input), S = D ? D.getConfig(b) : null, u = S ? {
        onChange: (d, e) => {
            let QA = D.applyChanges(b, e.edits);
            $.onChange(d, QA)
        },
        toolUseContext: Q,
        filePath: S.filePath,
        edits: (S.edits || []).map((d) => ({
            old_string: d.old_string,
            new_string: d.new_string,
            replace_all: d.replace_all || !1
        })),
        editMode: S.editMode || "single"
    } : {
        onChange: () => {},
        toolUseContext: Q,
        filePath: "",
        edits: [],
        editMode: "single"
    }, {
        closeTabInIDE: g,
        showingDiffInIDE: s,
        ideName: c
    } = lv2(u), v = (d, e) => {
        g?.(), $.onChange(d, b, e?.trim())
    };
    if (s && S && K) return _z.default.createElement(nv2, {
        onChange: (d, e, QA) => v(d, QA),
        options: L,
        filePath: K,
        input: b,
        ideName: c,
        onRejectFeedbackChange: z
    });
    return _z.default.createElement(_z.default.Fragment, null, _z.default.createElement(WJ, {
        title: Z,
        subtitle: Y,
        innerPaddingX: 0
    }, X, _z.default.createElement(T, {
        flexDirection: "column",
        paddingX: 1
    }, _z.default.createElement(T, {
        flexDirection: "row",
        gap: 1
    }, typeof J === "string" ? _z.default.createElement(C, null, J) : J, P && (M === "yes" || M === "no") && _z.default.createElement(C, {
        dimColor: !0
    }, "(Tab to add further instructions)")), _z.default.createElement(x0, {
        options: L,
        inlineDescriptions: P,
        onChange: (d) => {
            let e = L.find((QA) => QA.value === d);
            if (e) {
                if (e.option.type === "reject") {
                    let QA = E.trim();
                    if (!P && !QA) return;
                    v(e.option, QA || void 0);
                    return
                }
                if (e.option.type === "accept-once") {
                    let QA = N.trim();
                    v(e.option, QA || void 0);
                    return
                }
                v(e.option)
            }
        },
        onCancel: () => v({
            type: "reject"
        }),
        onFocus: (d) => R(d),
        onInputModeToggle: j
    }))), _z.default.createElement(T, {
        paddingX: 1,
        marginTop: 1
    }, _z.default.createElement(C, {
        dimColor: !0
    }, "Esc to cancel")))
}
