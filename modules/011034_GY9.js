function GY9({
    onExit: A,
    commands: Q
}) {
    let B = eL0.useMemo(() => {
            return Q.filter((X) => X.type === "prompt" && (X.loadedFrom === "skills" || X.loadedFrom === "plugin"))
        }, [Q]),
        G = eL0.useMemo(() => {
            let X = {
                policySettings: [],
                userSettings: [],
                projectSettings: [],
                localSettings: [],
                flagSettings: [],
                plugin: []
            };
            for (let I of B) {
                let W = I.source;
                if (W in X) X[W].push(I)
            }
            return X
        }, [B]),
        Z = () => {
            A("Skills dialog dismissed", {
                display: "system"
            })
        };
    if (B.length === 0) return YG.createElement(I6, {
        title: "Skills",
        subtitle: "No skills found",
        onCancel: Z,
        hideInputGuide: !0
    }, YG.createElement(C, {
        dimColor: !0
    }, "Create skills in .claude/skills/ or ~/.claude/skills/"), YG.createElement(C, {
        dimColor: !0,
        italic: !0
    }, YG.createElement(M0, {
        shortcut: "Esc",
        action: "close"
    })));
    let Y = (X) => {
            let I = X.contentLength ? Math.ceil(X.contentLength / 4) : void 0,
                W = I ? zY2(I) : "";
            return YG.createElement(T, {
                key: `${X.name}-${X.source}`
            }, YG.createElement(C, null, X.userFacingName()), W && YG.createElement(C, {
                dimColor: !0
            }, " · ", W, " tokens"))
        },
        J = (X) => {
            let I = G[X];
            if (I.length === 0) return null;
            let W = v77(X),
                K = eZ9(X);
            return YG.createElement(T, {
                flexDirection: "column",
                key: X
            }, YG.createElement(T, null, YG.createElement(C, {
                bold: !0,
                dimColor: !0
            }, W), K && YG.createElement(C, {
                dimColor: !0
            }, " (", K, ")")), I.map((V) => Y(V)))
        };
    return YG.createElement(I6, {
        title: "Skills",
        subtitle: `${B.length} skill${B.length===1?"":"s"}`,
        onCancel: Z,
        hideInputGuide: !0
    }, YG.createElement(T, {
        flexDirection: "column"
    }, J("policySettings"), J("userSettings"), J("projectSettings"), J("plugin")), YG.createElement(C, {
        dimColor: !0,
        italic: !0
    }, YG.createElement(M0, {
        shortcut: "Esc",
        action: "close"
    })))
}
