function Ww0({
    issue: A,
    branchName: Q,
    onDone: B,
    color: G = "permission",
    loadingState: Z
}) {
    let {
        hasUncommitted: Y,
        hasUnpushed: J
    } = A, X = "";
    if (Y && J) X = `Uncommitted changes and unpushed commits detected on ${Q}`;
    else if (Y) X = "Uncommitted changes detected";
    else X = `Unpushed commits detected on ${Q}`;

    function I(V) {
        B(V)
    }
    let W = Y ? "Commit and push my changes" : "Push my changes",
        K = Z === "committing" ? "Committing…" : Z === "pushing" ? "Pushing…" : null;
    return kW.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderColor: G,
        borderLeft: !1,
        borderRight: !1,
        borderBottom: !1,
        marginTop: 1
    }, kW.createElement(T, {
        paddingX: 1
    }, kW.createElement(C, {
        color: G,
        bold: !0
    }, "Include local changes in the remote task?")), kW.createElement(T, {
        flexDirection: "column",
        paddingX: 1
    }, kW.createElement(C, {
        dimColor: !0
    }, X), kW.createElement(T, {
        marginTop: 1
    }, K ? kW.createElement(T, {
        flexDirection: "row"
    }, kW.createElement(b9, null), kW.createElement(C, null, K)) : kW.createElement(x0, {
        options: [{
            label: W,
            value: "commit-push"
        }, {
            label: "Run remote task without my local changes",
            value: "continue"
        }, {
            label: "Cancel",
            value: "cancel"
        }],
        onChange: I,
        onCancel: () => I("cancel"),
        layout: "compact-vertical"
    }))))
}
