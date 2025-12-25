function ds5({
    mode: A,
    toolPermissionContext: Q,
    showHint: B,
    tasksSelected: G,
    teamsSelected: Z,
    diffSelected: Y
}) {
    let {
        columns: J
    } = KB(), [{
        tasks: X,
        teamContext: I
    }] = LQ(), W = kl2.useMemo(() => Object.values(X).filter((M) => M.type === "remote_agent" || M.status === "running").length, [X]), K = yl2(), V = null, H = I !== void 0;
    if (A === "bash") return z3.createElement(C, {
        color: "bashBorder"
    }, "! for bash mode");
    if (A === "background") return z3.createElement(C, {
        color: "background"
    }, "& to background");
    let D = Q?.mode,
        F = !EzB(D),
        E = W > 0,
        z = (F ? 1 : 0) + (E ? 1 : 0) + (H ? 1 : 0),
        $ = null,
        L = z < 2,
        N = [...D && F ? [z3.createElement(C, {
            color: pM(D),
            key: "mode"
        }, zzB(D), " ", fg(D).toLowerCase(), " on", L && z3.createElement(C, {
            dimColor: !0
        }, " ", z3.createElement(M0, {
            shortcut: jC.displayText,
            action: "cycle",
            parens: !0
        })))] : [], ...E ? [z3.createElement(_l2, {
            key: "tasks",
            tasksSelected: G,
            showHint: B && !H
        })] : [], ...[], ...$ ? [z3.createElement(C, {
            key: "code-changes",
            dimColor: !Y,
            inverse: Y,
            color: Y ? "background" : void 0
        }, null.filesCount, " ", null.filesCount === 1 ? "file" : "files", " ", z3.createElement(C, {
            color: "diffAddedWord"
        }, "+", null.linesAdded), " ", z3.createElement(C, {
            color: "diffRemovedWord"
        }, "-", null.linesRemoved), Y && B && z3.createElement(C, {
            dimColor: !0
        }, " · Enter to view"))] : []];
    if (N.length) return z3.createElement(T, null, z3.createElement(uB, null, N));
    if (!B) return null;
    return z3.createElement(C, {
        dimColor: !0
    }, "? for shortcuts")
}
