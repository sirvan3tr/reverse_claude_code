function CFA(A, Q) {
    let B = [{
        label: "Install for you (user scope)",
        action: "install-user"
    }, {
        label: "Install for all collaborators on this repository (project scope)",
        action: "install-project"
    }, {
        label: "Install for you, in this repo only (local scope)",
        action: "install-local"
    }];
    if (A) B.push({
        label: "Open homepage",
        action: "homepage"
    });
    if (Q) B.push({
        label: "View on GitHub",
        action: "github"
    });
    return B.push({
        label: "Back to plugin list",
        action: "back"
    }), B
}

