function pG7(A) {
    switch (A.type) {
        case "help":
            return {
                type: "help"
            };
        case "validate":
            return {
                type: "validate", path: A.path
            };
        case "install":
            if (A.marketplace) return {
                type: "browse-marketplace",
                targetMarketplace: A.marketplace,
                targetPlugin: A.plugin
            };
            if (A.plugin) return {
                type: "discover-plugins",
                targetPlugin: A.plugin
            };
            return {
                type: "discover-plugins"
            };
        case "manage":
            return {
                type: "manage-plugins"
            };
        case "uninstall":
            return {
                type: "manage-plugins", targetPlugin: A.plugin, action: "uninstall"
            };
        case "enable":
            return {
                type: "manage-plugins", targetPlugin: A.plugin, action: "enable"
            };
        case "disable":
            return {
                type: "manage-plugins", targetPlugin: A.plugin, action: "disable"
            };
        case "marketplace":
            if (A.action === "list") return {
                type: "marketplace-list"
            };
            if (A.action === "add") return {
                type: "add-marketplace",
                initialValue: A.target
            };
            if (A.action === "remove") return {
                type: "manage-marketplaces",
                targetMarketplace: A.target,
                action: "remove"
            };
            if (A.action === "update") return {
                type: "manage-marketplaces",
                targetMarketplace: A.target,
                action: "update"
            };
            return {
                type: "marketplace-menu"
            };
        case "menu":
        default:
            return {
                type: "discover-plugins"
            }
    }
}

