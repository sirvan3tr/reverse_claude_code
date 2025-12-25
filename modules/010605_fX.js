function fX({
    title: A,
    id: Q,
    children: B
}) {
    let {
        selectedTab: G,
        width: Z
    } = LD.useContext(AN0);
    if (G !== (Q ?? A)) return null;
    return LD.default.createElement(T, {
        width: Z
    }, B)
}

