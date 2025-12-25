function yG7({
    reason: A
}) {
    switch (A) {
        case "git-not-installed":
            return B0.createElement(B0.Fragment, null, B0.createElement(C, {
                dimColor: !0
            }, "Git is required to install marketplaces."), B0.createElement(C, {
                dimColor: !0
            }, "Please install git and restart Claude Code."));
        case "all-blocked-by-policy":
            return B0.createElement(B0.Fragment, null, B0.createElement(C, {
                dimColor: !0
            }, "Your organization policy does not allow any external marketplaces."), B0.createElement(C, {
                dimColor: !0
            }, "Contact your administrator."));
        case "policy-restricts-sources":
            return B0.createElement(B0.Fragment, null, B0.createElement(C, {
                dimColor: !0
            }, "Your organization restricts which marketplaces can be added."), B0.createElement(C, {
                dimColor: !0
            }, "Switch to the Marketplaces tab to view allowed sources."));
        case "all-marketplaces-failed":
            return B0.createElement(B0.Fragment, null, B0.createElement(C, {
                dimColor: !0
            }, "Failed to load marketplace data."), B0.createElement(C, {
                dimColor: !0
            }, "Check your network connection."));
        case "all-plugins-installed":
            return B0.createElement(B0.Fragment, null, B0.createElement(C, {
                dimColor: !0
            }, "All available plugins are already installed."), B0.createElement(C, {
                dimColor: !0
            }, "Check for new plugins later or add more marketplaces."));
        case "no-marketplaces-configured":
        default:
            return B0.createElement(B0.Fragment, null, B0.createElement(C, {
                dimColor: !0
            }, "No plugins available."), B0.createElement(C, {
                dimColor: !0
            }, "Add a marketplace first using the Marketplaces tab."))
    }
}
