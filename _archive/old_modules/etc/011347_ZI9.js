function ZI9() {
    if (!_B.isSandboxingEnabled()) return H6.createElement(T, {
        flexDirection: "column",
        paddingY: 1
    }, H6.createElement(C, {
        color: "subtle"
    }, "Sandbox is not enabled"));
    let Q = _B.getFsReadConfig(),
        B = _B.getFsWriteConfig(),
        G = _B.getNetworkRestrictionConfig(),
        Z = _B.getAllowUnixSockets(),
        Y = _B.getExcludedCommands(),
        J = _B.getLinuxGlobPatternWarnings();
    return H6.createElement(T, {
        flexDirection: "column",
        paddingY: 1
    }, H6.createElement(T, {
        flexDirection: "column"
    }, H6.createElement(C, {
        bold: !0,
        color: "permission"
    }, "Excluded Commands:"), H6.createElement(C, {
        dimColor: !0
    }, Y.length > 0 ? Y.join(", ") : "None")), Q.denyOnly.length > 0 && H6.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, H6.createElement(C, {
        bold: !0,
        color: "permission"
    }, "Filesystem Read Restrictions:"), H6.createElement(C, {
        dimColor: !0
    }, "Denied: ", Q.denyOnly.join(", "))), B.allowOnly.length > 0 && H6.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, H6.createElement(C, {
        bold: !0,
        color: "permission"
    }, "Filesystem Write Restrictions:"), H6.createElement(C, {
        dimColor: !0
    }, "Allowed: ", B.allowOnly.join(", ")), B.denyWithinAllow.length > 0 && H6.createElement(C, {
        dimColor: !0
    }, "Denied within allowed: ", B.denyWithinAllow.join(", "))), (G.allowedHosts && G.allowedHosts.length > 0 || G.deniedHosts && G.deniedHosts.length > 0) && H6.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, H6.createElement(C, {
        bold: !0,
        color: "permission"
    }, "Network Restrictions:"), G.allowedHosts && G.allowedHosts.length > 0 && H6.createElement(C, {
        dimColor: !0
    }, "Allowed: ", G.allowedHosts.join(", ")), G.deniedHosts && G.deniedHosts.length > 0 && H6.createElement(C, {
        dimColor: !0
    }, "Denied: ", G.deniedHosts.join(", "))), Z && Z.length > 0 && H6.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, H6.createElement(C, {
        bold: !0,
        color: "permission"
    }, "Allowed Unix Sockets:"), H6.createElement(C, {
        dimColor: !0
    }, Z.join(", "))), J.length > 0 && H6.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, H6.createElement(C, {
        bold: !0,
        color: "warning"
    }, "⚠ Warning: Glob patterns not fully supported on Linux"), H6.createElement(C, {
        dimColor: !0
    }, "The following patterns will be ignored:", " ", J.slice(0, 3).join(", "), J.length > 3 && ` (${J.length-3} more)`)))
}
