function fg2({
    notebook_path: A,
    cell_id: Q,
    new_source: B,
    cell_type: G,
    edit_mode: Z = "replace",
    verbose: Y,
    width: J
}) {
    let X = OvA.useMemo(() => jA().existsSync(A), [A]),
        I = OvA.useMemo(() => {
            if (!X) return null;
            try {
                let H = WF(A);
                return R5(H)
            } catch (H) {
                return null
            }
        }, [A, X]),
        W = OvA.useMemo(() => {
            if (!I || !Q) return "";
            let H = AOA(Q);
            if (H !== void 0) {
                if (I.cells[H]) {
                    let F = I.cells[H].source;
                    return Array.isArray(F) ? F.join("") : F
                }
                return ""
            }
            let D = I.cells.find((F) => F.id === Q);
            if (!D) return "";
            return Array.isArray(D.source) ? D.source.join("") : D.source
        }, [I, Q]),
        K = OvA.useMemo(() => {
            if (!X || Z === "insert" || Z === "delete") return null;
            return oN({
                filePath: A,
                fileContents: W,
                edits: [{
                    old_string: W,
                    new_string: B,
                    replace_all: !1
                }],
                ignoreWhitespace: !1
            })
        }, [X, A, W, B, Z]),
        V;
    switch (Z) {
        case "insert":
            V = "Insert new cell";
            break;
        case "delete":
            V = "Delete cell";
            break;
        default:
            V = "Replace cell contents"
    }
    return DJ.createElement(T, {
        flexDirection: "column"
    }, DJ.createElement(T, {
        borderDimColor: !0,
        borderStyle: "round",
        flexDirection: "column",
        paddingX: 1
    }, DJ.createElement(T, {
        paddingBottom: 1,
        flexDirection: "column"
    }, DJ.createElement(C, {
        bold: !0
    }, Y ? A : Oi5(t1(), A)), DJ.createElement(C, {
        dimColor: !0
    }, V, " for cell ", Q, G ? ` (${G})` : "")), Z === "delete" ? DJ.createElement(T, {
        flexDirection: "column",
        paddingLeft: 2
    }, DJ.createElement(gw, {
        code: W,
        filePath: A
    })) : Z === "insert" ? DJ.createElement(T, {
        flexDirection: "column",
        paddingLeft: 2
    }, DJ.createElement(gw, {
        code: B,
        filePath: G === "markdown" ? "file.md" : A
    })) : K ? YL(K.map((H) => DJ.createElement(JL, {
        key: H.newStart,
        patch: H,
        dim: !1,
        width: J,
        filePath: A,
        firstLine: B.split(`
`)[0] ?? null
    })), (H) => DJ.createElement(C, {
        dimColor: !0,
        key: `ellipsis-${H}`
    }, "...")) : DJ.createElement(gw, {
        code: B,
        filePath: G === "markdown" ? "file.md" : A
    })))
}
