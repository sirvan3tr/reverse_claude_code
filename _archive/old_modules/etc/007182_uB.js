function uB({
    children: A
}) {
    let Q = hk.Children.toArray(A);
    if (Q.length === 0) return null;
    return hk.default.createElement(hk.default.Fragment, null, Q.map((B, G) => hk.default.createElement(hk.default.Fragment, {
        key: hk.isValidElement(B) ? B.key ?? G : G
    }, G > 0 && hk.default.createElement(C, {
        dimColor: !0
    }, " · "), B)))
}
