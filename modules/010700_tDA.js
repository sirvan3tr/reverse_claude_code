function tDA({
    onClose: A,
    context: Q,
    defaultTab: B
}) {
    let [G, Z] = IH1.useState(!1), [Y, J] = IH1.useState(!1), [X, I] = IH1.useState(!1);
    return x1((K, V) => {
        if (G) return;
        if (V.escape || V.ctrl && (K === "c" || K === "d")) A("Status dialog dismissed", {
            display: "system"
        })
    }), gW.createElement(T, {
        flexDirection: "column"
    }, gW.createElement($8, {
        dividerColor: Y ? "warning" : "permission",
        dividerDimColor: !Y
    }), gW.createElement(T, {
        marginX: X ? 0 : 1
    }, gW.createElement(w_, {
        title: "Settings:",
        color: "permission",
        defaultTab: B,
        hidden: G
    }, [gW.createElement(fX, {
        key: "status",
        title: "Status"
    }, gW.createElement(Z39, {
        context: Q
    })), gW.createElement(fX, {
        key: "config",
        title: "Config"
    }, gW.createElement(W39, {
        context: Q,
        onClose: A,
        setTabsHidden: Z,
        setIsWarning: J,
        setHideMargin: I
    })), gW.createElement(fX, {
        key: "usage",
        title: "Usage"
    }, gW.createElement(D39, null))])))
}
