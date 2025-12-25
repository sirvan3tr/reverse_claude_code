function $t2({
    pastedContents: A,
    isSelected: Q = !1,
    selectedIndex: B = 0
}) {
    let G = Object.values(A).filter((Y) => Y.type === "image");
    if (G.length === 0) return null;
    let Z = Q ? G.length > 1 ? "(←/→ select · backspace remove · ↓ cancel)" : "(backspace remove · ↓ cancel)" : "(↑ to select)";
    return P4A.createElement(T, {
        flexDirection: "row",
        gap: 1,
        paddingX: 1,
        flexWrap: "wrap"
    }, G.map((Y, J) => P4A.createElement(zt2, {
        key: Y.id,
        imageId: Y.id,
        isSelected: Q && J === B
    })), P4A.createElement(C, {
        dimColor: !0
    }, Z))
}
