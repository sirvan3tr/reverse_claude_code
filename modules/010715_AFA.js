function AFA({
    children: A,
    onComplete: Q
}) {
    let B = o4A.useContext(nU),
        G = o4A.useRef(!1);
    if (o4A.useLayoutEffect(() => {
            if (G.current) return;
            G.current = !0, w39(A).then((Z) => {
                Q(Z)
            })
        }, [A, Q]), B) return N_.createElement(N_.Fragment, null, A);
    return null
}
