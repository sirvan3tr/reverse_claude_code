function pD1({
    isDisabled: A = !1,
    visibleOptionCount: Q = 5,
    highlightText: B,
    options: G,
    defaultValue: Z,
    onChange: Y,
    onSubmit: J
}) {
    let X = BH9({
        visibleOptionCount: Q,
        options: G,
        defaultValue: Z,
        onChange: Y,
        onSubmit: J
    });
    return ZH9({
        isDisabled: A,
        state: X
    }), kFA.default.createElement(T, {
        flexDirection: "column"
    }, X.visibleOptions.map((I) => {
        let W = I.label;
        if (B && I.label.includes(B)) {
            let K = I.label.indexOf(B);
            W = kFA.default.createElement(kFA.default.Fragment, null, I.label.slice(0, K), kFA.default.createElement(C, {
                bold: !0
            }, B), I.label.slice(K + B.length))
        }
        return kFA.default.createElement(sV9, {
            key: I.value,
            isFocused: !A && X.focusedValue === I.value,
            isSelected: X.value.includes(I.value)
        }, W)
    }))
}
