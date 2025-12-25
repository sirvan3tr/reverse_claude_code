function lv2({
    onChange: A,
    toolUseContext: Q,
    filePath: B,
    edits: G,
    editMode: Z
}) {
    let Y = wd.useRef(!1),
        [J, X] = wd.useState(!1),
        I = wd.useMemo(() => Lu5().slice(0, 6), []),
        W = wd.useMemo(() => `✻ [Claude Code] ${Ou5(B)} (${I}) ⧉`, [B, I]),
        K = b81(Q.options.mcpClients) && b1().diffTool === "auto" && !B.endsWith(".ipynb"),
        V = f81(Q.options.mcpClients) ?? "IDE";
    async function H() {
        if (!K) return;
        try {
            n("tengu_ext_will_show_diff", {});
            let {
                oldContent: D,
                newContent: F
            } = await Ru5(B, G, Q, W);
            if (Y.current) return;
            n("tengu_ext_diff_accepted", {});
            let E = Mu5(B, D, F, Z);
            if (E.length === 0) {
                n("tengu_ext_diff_rejected", {});
                let z = jw(Q.options.mcpClients);
                if (z) await sF0(W, z);
                A({
                    type: "reject"
                }, {
                    file_path: B,
                    edits: G
                });
                return
            }
            A({
                type: "accept-once"
            }, {
                file_path: B,
                edits: E
            })
        } catch (D) {
            t(D), X(!0)
        }
    }
    return wd.useEffect(() => {
        return H(), () => {
            Y.current = !0
        }
    }, []), {
        closeTabInIDE() {
            let D = jw(Q.options.mcpClients);
            if (!D) return Promise.resolve();
            return sF0(W, D)
        },
        showingDiffInIDE: K && !J,
        ideName: V,
        hasError: J
    }
}

