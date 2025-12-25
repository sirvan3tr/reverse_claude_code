function cG7(A) {
    if (A.type === "manage-plugins") return "installed";
    if (A.type === "manage-marketplaces") return "marketplaces";
    if (A.type === "plugin-errors") return "errors";
    return "discover"
}

