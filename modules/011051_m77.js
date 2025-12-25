function m77({
    onDone: A
}) {
    let [Q, B] = A2();
    return ld.createElement(T, {
        flexDirection: "column"
    }, ld.createElement($8, {
        dividerColor: "permission",
        dividerDimColor: !0
    }), ld.createElement(oDA, {
        initialTheme: Q,
        onThemeSelect: (G) => {
            B(G), A(`Theme set to ${G}`)
        },
        onCancel: () => {
            A("Theme picker dismissed", {
                display: "system"
            })
        },
        skipExitHandling: !0
    }))
}
