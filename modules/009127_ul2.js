var ul2 = O(() => {
    bA();
    c4();
    S$ = l(JA(), 1), m$0 = l(JA(), 1), cs5 = m$0.memo(function({
        item: Q,
        maxColumnWidth: B,
        isSelected: G
    }) {
        let Z = KB().columns,
            Y = B ?? Q.displayText.length + 5,
            J = Z < 80 || Q.description && Y * 2 > Z,
            X = Q.color || (G ? "suggestion" : void 0),
            I = !G;
        return S$.createElement(T, {
            key: Q.id,
            flexDirection: J ? "column" : "row"
        }, S$.createElement(T, {
            width: J ? void 0 : Y
        }, S$.createElement(C, {
            color: X,
            dimColor: I
        }, Q.displayText)), Q.description && S$.createElement(T, {
            width: Z - (J ? 4 : Y + 4),
            paddingLeft: J ? 4 : 0
        }, S$.createElement(C, {
            color: G ? "suggestion" : void 0,
            dimColor: !G,
            wrap: "wrap-trim"
        }, Q.description)))
    });
    rBY = m$0.memo(d$0)
});

