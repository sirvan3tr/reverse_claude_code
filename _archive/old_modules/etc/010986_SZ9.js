function SZ9({
    nodes: A,
    onSelect: Q,
    onCancel: B,
    onFocus: G,
    focusNodeId: Z,
    visibleOptionCount: Y,
    layout: J = "expanded",
    isDisabled: X = !1,
    hideIndexes: I = !1,
    isNodeExpanded: W,
    onExpand: K,
    onCollapse: V,
    getParentPrefix: H,
    getChildPrefix: D,
    onUpFromFirstItem: F
}) {
    let [E, z] = hz.default.useState(new Set), $ = hz.default.useRef(!1), L = hz.default.useRef(null), N = hz.default.useCallback((e) => {
        if (W) return W(e);
        return E.has(e)
    }, [W, E]), M = hz.default.useMemo(() => {
        let e = [];

        function QA(TA, wA, zA) {
            let SA = !!TA.children && TA.children.length > 0,
                _A = N(TA.id);
            if (e.push({
                    node: TA,
                    depth: wA,
                    isExpanded: _A,
                    hasChildren: SA,
                    parentId: zA
                }), SA && _A && TA.children)
                for (let YA of TA.children) QA(YA, wA + 1, TA.id)
        }
        for (let TA of A) QA(TA, 0);
        return e
    }, [A, N]), R = hz.default.useCallback((e) => e ? "▼ " : "▶ ", []), j = hz.default.useCallback((e) => "  ▸ ", []), P = H ?? R, b = D ?? j, S = hz.default.useCallback((e) => {
        let QA = "";
        if (e.hasChildren) QA = P(e.isExpanded);
        else if (e.depth > 0) QA = b(e.depth);
        return QA + e.node.label
    }, [P, b]), u = hz.default.useMemo(() => {
        return M.map((e) => ({
            label: S(e),
            description: e.node.description,
            dimDescription: e.node.dimDescription ?? !0,
            value: e.node.id
        }))
    }, [M, S]), g = hz.default.useMemo(() => {
        let e = new Map;
        return M.forEach((QA) => e.set(QA.node.id, QA.node)), e
    }, [M]), s = hz.default.useCallback((e) => {
        return M.find((QA) => QA.node.id === e)
    }, [M]), c = hz.default.useCallback((e, QA) => {
        let TA = s(e);
        if (!TA || !TA.hasChildren) return;
        if (QA)
            if (K) K(e);
            else z((wA) => new Set([...wA, e]));
        else if (V) V(e);
        else z((wA) => {
            let zA = new Set(wA);
            return zA.delete(e), zA
        })
    }, [s, K, V]);
    x1((e, QA) => {
        if (!Z || X) return;
        let TA = s(Z);
        if (!TA) return;
        if (QA.rightArrow && TA.hasChildren) c(Z, !0);
        else if (QA.leftArrow) {
            if (TA.hasChildren && TA.isExpanded) c(Z, !1);
            else if (TA.parentId !== void 0) {
                if ($.current = !0, c(TA.parentId, !1), G) {
                    let wA = g.get(TA.parentId);
                    if (wA) G(wA)
                }
            }
        }
    }, {
        isActive: !X
    });
    let v = hz.default.useCallback((e) => {
            let QA = g.get(e);
            if (!QA) return;
            Q(QA)
        }, [g, Q]),
        d = hz.default.useCallback((e) => {
            if ($.current) {
                $.current = !1;
                return
            }
            if (L.current === e) return;
            if (L.current = e, G) {
                let QA = g.get(e);
                if (QA) G(QA)
            }
        }, [G, g]);
    return hz.default.createElement(x0, {
        options: u,
        onChange: v,
        onFocus: d,
        onCancel: B,
        defaultFocusValue: Z,
        visibleOptionCount: Y,
        layout: J,
        isDisabled: X,
        hideIndexes: I,
        onUpFromFirstItem: F
    })
}
