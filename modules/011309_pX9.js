function pX9(A) {
    if (!A) return {
        type: "menu"
    };
    let Q = A.trim().split(/\s+/);
    switch (Q[0]?.toLowerCase()) {
        case "help":
        case "--help":
        case "-h":
            return {
                type: "help"
            };
        case "install":
        case "i": {
            let G = Q[1];
            if (!G) return {
                type: "install"
            };
            if (G.includes("@")) {
                let [Y, J] = G.split("@");
                return {
                    type: "install",
                    plugin: Y,
                    marketplace: J
                }
            }
            if (G.startsWith("http://") || G.startsWith("https://") || G.startsWith("file://") || G.includes("/") || G.includes("\\")) return {
                type: "install",
                marketplace: G
            };
            return {
                type: "install",
                plugin: G
            }
        }
        case "manage":
            return {
                type: "manage"
            };
        case "uninstall":
            return {
                type: "uninstall", plugin: Q[1]
            };
        case "enable":
            return {
                type: "enable", plugin: Q[1]
            };
        case "disable":
            return {
                type: "disable", plugin: Q[1]
            };
        case "validate":
            return {
                type: "validate", path: Q.slice(1).join(" ").trim() || void 0
            };
        case "marketplace":
        case "market": {
            let G = Q[1]?.toLowerCase(),
                Z = Q.slice(2).join(" ");
            switch (G) {
                case "add":
                    return {
                        type: "marketplace", action: "add", target: Z
                    };
                case "remove":
                case "rm":
                    return {
                        type: "marketplace", action: "remove", target: Z
                    };
                case "update":
                    return {
                        type: "marketplace", action: "update", target: Z
                    };
                case "list":
                    return {
                        type: "marketplace", action: "list"
                    };
                default:
                    return {
                        type: "marketplace"
                    }
            }
        }
        default:
            return {
                type: "menu"
            }
    }
}

