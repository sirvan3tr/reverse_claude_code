function L89({
    onExit: A,
    getToolPermissionContext: Q,
    onRequestAddDirectory: B,
    onRequestRemoveDirectory: G
}) {
    let Z = Q(),
        Y = Fq.useMemo(() => {
            return Array.from(Z.additionalWorkingDirectories.keys()).map((I) => ({
                path: I,
                isCurrent: !1,
                isDeletable: !0
            }))
        }, [Z.additionalWorkingDirectories]),
        J = N89.useCallback((I) => {
            if (I === "add-directory") {
                B();
                return
            }
            let W = Y.find((K) => K.path === I);
            if (W && W.isDeletable) G(W.path)
        }, [Y, B, G]),
        X = Fq.useMemo(() => {
            let I = Y.map((W) => ({
                label: W.path,
                value: W.path
            }));
            return I.push({
                label: `Add directory${G1.ellipsis}`,
                value: "add-directory"
            }), I
        }, [Y]);
    return Fq.createElement(T, {
        flexDirection: "column",
        marginBottom: 1
    }, Fq.createElement(T, {
        flexDirection: "row",
        marginTop: 1,
        marginLeft: 2,
        gap: 1
    }, Fq.createElement(C, null, `-  ${nQ()}`), Fq.createElement(C, {
        dimColor: !0
    }, "(Original working directory)")), Fq.createElement(x0, {
        options: X,
        onChange: J,
        onCancel: () => A("Workspace dialog dismissed", {
            display: "system"
        }),
        visibleOptionCount: Math.min(10, X.length)
    }))
}
