function iW1({
    inputState: A,
    children: Q,
    terminalFocus: B,
    ...G
}) {
    let {
        onInput: Z,
        renderedValue: Y
    } = A, {
        wrappedOnInput: J,
        isPasting: X
    } = Dl2({
        onPaste: G.onPaste,
        onInput: (E, z) => {
            if (X && z.return) return;
            Z(E, z)
        },
        onImagePaste: G.onImagePaste
    }), {
        onIsPastingChange: I
    } = G;
    Js.default.useEffect(() => {
        if (I) I(X)
    }, [X, I]);
    let {
        showPlaceholder: W,
        renderedPlaceholder: K
    } = El2({
        placeholder: G.placeholder,
        value: G.value,
        showCursor: G.showCursor,
        focus: G.focus,
        terminalFocus: B
    });
    x1(J, {
        isActive: G.focus
    });
    let V = G.value && G.value.trim().indexOf(" ") === -1 || G.value && G.value.endsWith(" "),
        H = Boolean(G.argumentHint && G.value && V && G.value.startsWith("/")),
        D = G.showCursor && G.highlights ? G.highlights.filter((E) => G.cursorOffset < E.start || G.cursorOffset >= E.end) : G.highlights,
        F = D && D.length > 0;
    return Js.default.createElement(T, null, Js.default.createElement(C, {
        wrap: "truncate-end",
        dimColor: G.dimColor
    }, W && K ? Js.default.createElement(_3, null, K) : F ? Js.default.createElement(ql2, {
        text: Y,
        highlights: D
    }) : Js.default.createElement(_3, null, Y), H && Js.default.createElement(C, {
        dimColor: !0
    }, G.value?.endsWith(" ") ? "" : " ", G.argumentHint), Q))
}
