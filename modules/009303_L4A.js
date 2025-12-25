function L4A({
    addMargin: A,
    param: Q,
    verbose: B,
    thinkingMetadata: G
}) {
    if (Q.text.trim() === XL) return null;
    if (Q.text.startsWith("<bash-stdout") || Q.text.startsWith("<bash-stderr")) return FJ.createElement(To2, {
        content: Q.text,
        verbose: B
    });
    if (Q.text.startsWith("<background-task-output>")) return FJ.createElement(yo2, {
        content: Q.text
    });
    if (Q.text.startsWith("<local-command-stdout") || Q.text.startsWith("<local-command-stderr")) return FJ.createElement(So2, {
        content: Q.text
    });
    if (Q.text === wDA || Q.text === X_) return FJ.createElement(k0, {
        height: 1
    }, FJ.createElement(tv, null));
    if (Q.text.includes("<bash-input>")) return FJ.createElement(HK1, {
        addMargin: A,
        param: Q
    });
    if (Q.text.includes("<background-task-input>")) return FJ.createElement(q4A, {
        addMargin: A,
        param: Q
    });
    if (Q.text.includes("<command-message>")) return FJ.createElement(zo2, {
        addMargin: A,
        param: Q
    });
    if (Q.text.includes("<user-memory-input>")) return FJ.createElement(Ro2, {
        addMargin: A,
        text: Q.text
    });
    if (Q.text.includes("<agent-notification")) return FJ.createElement(jU0, {
        addMargin: A,
        param: Q
    });
    if (Q.text.includes("<bash-notification")) return FJ.createElement(jU0, {
        addMargin: A,
        param: Q
    });
    return FJ.createElement(qo2, {
        addMargin: A,
        param: Q,
        thinkingMetadata: G
    })
}
