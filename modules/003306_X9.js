function X9({
    children: A,
    url: Q,
    fallback: B
}) {
    let G = A ?? Q;
    if (Vv()) return DeA.default.createElement(iU, null, DeA.default.createElement("ink-link", {
        href: Q
    }, G));
    return DeA.default.createElement(iU, null, B ?? G)
}
