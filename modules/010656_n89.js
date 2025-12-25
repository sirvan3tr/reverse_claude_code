function n89(A, Q = null, B) {
    let G = A?.find((Z) => Z.name === "ide");
    if (Q) {
        let Z = oH(Q.ideType),
            Y = XP(Q.ideType) ? "plugin" : "extension";
        if (Q.error) return [{
            label: "IDE",
            value: i4A.createElement(C, null, sQ("error", B)(G1.cross), " Error installing ", Z, " ", Y, ": ", Q.error, `
`, "Please restart your IDE and try again.")
        }];
        if (Q.installed)
            if (G && G.type === "connected")
                if (Q.installedVersion !== G.serverInfo?.version) return [{
                    label: "IDE",
                    value: `Connected to ${Z} ${Y} version ${Q.installedVersion} (server version: ${G.serverInfo?.version})`
                }];
                else return [{
                    label: "IDE",
                    value: `Connected to ${Z} ${Y} version ${Q.installedVersion}`
                }];
        else return [{
            label: "IDE",
            value: `Installed ${Z} ${Y}`
        }]
    } else if (G) {
        let Z = B50(G) ?? "IDE";
        if (G.type === "connected") return [{
            label: "IDE",
            value: `Connected to ${Z} extension`
        }];
        else return [{
            label: "IDE",
            value: `${sQ("error",B)(G1.cross)} Not connected to ${Z}`
        }]
    }
    return []
}

