function Xj2({
    onStashAndContinue: A,
    onCancel: Q
}) {
    let [B, G] = eG.useState(null), Z = B !== null ? [...B.tracked, ...B.untracked] : [], [Y, J] = eG.useState(!0), [X, I] = eG.useState(!1), [W, K] = eG.useState(null);
    eG.useEffect(() => {
        (async () => {
            try {
                let E = await pn1();
                G(E)
            } catch (E) {
                let z = E instanceof Error ? E.message : String(E);
                k(`Error getting changed files: ${z}`, {
                    level: "error"
                }), K("Failed to get changed files")
            } finally {
                J(!1)
            }
        })()
    }, []);
    let V = async () => {
        I(!0);
        try {
            if (k("Stashing changes before teleport..."), await ezB("Teleport auto-stash")) k("Successfully stashed changes"), A();
            else K("Failed to stash changes")
        } catch (F) {
            let E = F instanceof Error ? F.message : String(F);
            k(`Error stashing changes: ${E}`, {
                level: "error"
            }), K("Failed to stash changes")
        } finally {
            I(!1)
        }
    }, H = (F) => {
        if (F === "stash") V();
        else Q()
    };
    if (Y) return eG.default.createElement(T, {
        flexDirection: "column",
        padding: 1
    }, eG.default.createElement(T, {
        marginBottom: 1
    }, eG.default.createElement(b9, null), eG.default.createElement(C, null, " Checking git status", G1.ellipsis)));
    if (W) return eG.default.createElement(T, {
        flexDirection: "column",
        padding: 1
    }, eG.default.createElement(C, {
        bold: !0,
        color: "error"
    }, "Error: ", W), eG.default.createElement(T, {
        marginTop: 1
    }, eG.default.createElement(C, {
        dimColor: !0
    }, "Press "), eG.default.createElement(C, {
        bold: !0
    }, "Escape"), eG.default.createElement(C, {
        dimColor: !0
    }, " to cancel")));
    let D = Z.length > 8;
    return eG.default.createElement(I6, {
        title: "Working Directory Has Changes",
        onCancel: Q,
        borderDimColor: !0
    }, eG.default.createElement(C, null, "Teleport will switch git branches. The following changes were found:"), eG.default.createElement(T, {
        flexDirection: "column",
        paddingLeft: 2
    }, Z.length > 0 ? D ? eG.default.createElement(C, null, Z.length, " files changed") : Z.map((F, E) => eG.default.createElement(C, {
        key: E
    }, F)) : eG.default.createElement(C, {
        dimColor: !0
    }, "No changes detected")), eG.default.createElement(C, null, "Would you like to stash these changes and continue with teleport?"), X ? eG.default.createElement(T, null, eG.default.createElement(b9, null), eG.default.createElement(C, null, " Stashing changes...")) : eG.default.createElement(x0, {
        options: [{
            label: "Stash changes and continue",
            value: "stash"
        }, {
            label: "Exit",
            value: "exit"
        }],
        onChange: H,
        onCancel: () => Q()
    }))
}
