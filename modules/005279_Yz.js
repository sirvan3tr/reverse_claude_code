function Yz({
    content: A,
    verbose: Q,
    isError: B,
    isWarning: G
}) {
    let {
        columns: Z
    } = KB(), Y = rmB.useMemo(() => {
        if (Q) return J91(omB(A));
        else return J91(amB(omB(A), Z))
    }, [A, Q, Z]);
    return XBA.createElement(k0, null, XBA.createElement(C, {
        color: B ? "error" : G ? "warning" : void 0
    }, XBA.createElement(_3, null, Y)))
}

