function Fr2({
    message: A,
    resolvedToolUseIDs: Q,
    erroredToolUseIDs: B,
    inProgressToolUseIDs: G,
    shouldAnimate: Z,
    verbose: Y,
    tools: J,
    normalizedMessages: X,
    isActiveGroup: I
}) {
    let {
        searchCount: W,
        readCount: K,
        messages: V
    } = A, [H] = A2(), D = yU0(A).some((E) => B.has(E));
    if (Y) {
        let E = [];
        for (let z of V)
            if (z.type === "assistant") E.push(z);
            else if (z.type === "grouped_tool_use") E.push(...z.messages);
        return vW.default.createElement(T, {
            flexDirection: "column"
        }, E.map((z) => {
            let $ = z.message.content[0];
            if ($?.type !== "tool_use") return null;
            return vW.default.createElement(pA7, {
                key: $.id,
                content: $,
                tools: J,
                normalizedMessages: X,
                resolvedToolUseIDs: Q,
                erroredToolUseIDs: B,
                inProgressToolUseIDs: G,
                shouldAnimate: Z,
                theme: H
            })
        }))
    }
    let F = [];
    if (W > 0) {
        let E = I ? "Searching for" : "Searched for";
        F.push(vW.default.createElement(C, {
            key: "search"
        }, E, " ", vW.default.createElement(C, {
            bold: !0
        }, W), " ", W === 1 ? "pattern" : "patterns"))
    }
    if (K > 0) {
        let E = I ? F.length === 0 ? "Reading" : "reading" : F.length === 0 ? "Read" : "read";
        if (F.length > 0) F.push(vW.default.createElement(C, {
            key: "comma"
        }, ", "));
        F.push(vW.default.createElement(C, {
            key: "read"
        }, E, " ", vW.default.createElement(C, {
            bold: !0
        }, K), " ", K === 1 ? "file" : "files"))
    }
    if (I) F.push(vW.default.createElement(C, {
        key: "ellipsis"
    }, "…"));
    return vW.default.createElement(T, {
        flexDirection: "row",
        marginTop: 1
    }, vW.default.createElement(C4A, {
        shouldAnimate: !!I,
        isUnresolved: !!I,
        isError: D
    }), vW.default.createElement(C, null, F, " ", vW.default.createElement(nT, null)))
}
