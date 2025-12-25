function VH1({
    errors: A
}) {
    let [Q] = A2();
    if (A.length === 0) return null;
    let B = A.reduce((Z, Y) => {
            let J = Y.file || "(file not specified)";
            if (!Z[J]) Z[J] = [];
            return Z[J].push(Y), Z
        }, {}),
        G = Object.keys(B).sort();
    return pV.createElement(T, {
        flexDirection: "column"
    }, G.map((Z) => {
        let Y = B[Z] || [];
        Y.sort((W, K) => {
            if (!W.path && K.path) return -1;
            if (W.path && !K.path) return 1;
            return (W.path || "").localeCompare(K.path || "")
        });
        let J = O47(Y),
            X = new Map;
        Y.forEach((W) => {
            if (W.suggestion || W.docLink) {
                let K = `${W.suggestion||""}|${W.docLink||""}`;
                if (!X.has(K)) X.set(K, {
                    suggestion: W.suggestion,
                    docLink: W.docLink
                })
            }
        });
        let I = b39(J, {
            showValues: !0,
            themeName: Q,
            treeCharColors: {
                treeChar: "inactive",
                key: "text",
                value: "inactive"
            }
        });
        return pV.createElement(T, {
            key: Z,
            flexDirection: "column"
        }, pV.createElement(C, null, Z), pV.createElement(T, {
            marginLeft: 1
        }, pV.createElement(C, {
            dimColor: !0
        }, I)), X.size > 0 && pV.createElement(T, {
            flexDirection: "column",
            marginTop: 1
        }, Array.from(X.values()).map((W, K) => pV.createElement(T, {
            key: `suggestion-pair-${K}`,
            flexDirection: "column",
            marginBottom: 1
        }, W.suggestion && pV.createElement(C, {
            dimColor: !0,
            wrap: "wrap"
        }, W.suggestion), W.docLink && pV.createElement(C, {
            dimColor: !0,
            wrap: "wrap"
        }, "Learn more: ", W.docLink)))))
    }))
}
