function vp2({
    isUpdating: A,
    onChangeIsUpdating: Q,
    onAutoUpdaterResult: B,
    autoUpdaterResult: G,
    showSuccessMessage: Z,
    verbose: Y
}) {
    let [J, X] = yL.useState(null), [I, W] = yL.useState(null), [K, V] = yL.useState(null);
    if (yL.useEffect(() => {
            async function D() {
                let F = await Bs(),
                    E = F === "native",
                    z = F === "package-manager";
                if (k(`AutoUpdaterWrapper: Installation type: ${F}`), X(E), W(z), !E && !z) {
                    let $ = await OW1();
                    V($)
                } else V(!1)
            }
            D()
        }, []), J === null || K === null || I === null) return null;
    if (I) return yL.createElement(Tp2, {
        verbose: Y,
        onAutoUpdaterResult: B,
        autoUpdaterResult: G,
        isUpdating: A,
        onChangeIsUpdating: Q,
        showSuccessMessage: Z
    });
    if (!J && K) return yL.createElement(xp2, {
        onMigrationComplete: async () => {
            try {
                let F = await Bs() === "native";
                X(F), V(!1)
            } catch (D) {
                k(`Error checking installation type after migration: ${D}`), X(!0), V(!1)
            }
        },
        onChangeIsUpdating: Q,
        onAutoUpdaterResult: B,
        verbose: Y
    });
    return yL.createElement(J ? Mp2 : Lp2, {
        verbose: Y,
        onAutoUpdaterResult: B,
        autoUpdaterResult: G,
        isUpdating: A,
        onChangeIsUpdating: Q,
        showSuccessMessage: Z
    })
}
