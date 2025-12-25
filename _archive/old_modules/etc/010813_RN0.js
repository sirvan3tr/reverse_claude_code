function RN0({
    commands: A,
    maxHeight: Q,
    title: B,
    onCancel: G,
    emptyMessage: Z
}) {
    let Y = Math.max(1, Math.floor((Q - 6) / 2)),
        J = W59.useMemo(() => [...A].sort((X, I) => X.name.localeCompare(I.name)).map((X) => ({
            label: `/${X.name}`,
            value: X.name,
            description: X.description
        })), [A]);
    return bz.createElement(T, {
        flexDirection: "column",
        paddingY: 1
    }, A.length === 0 && Z ? bz.createElement(C, {
        dimColor: !0
    }, Z) : bz.createElement(bz.Fragment, null, bz.createElement(C, null, B), bz.createElement(T, {
        marginTop: 1
    }, bz.createElement(x0, {
        options: J,
        visibleOptionCount: Y,
        onCancel: G,
        disableSelection: !0,
        hideIndexes: !0
    }))))
}
