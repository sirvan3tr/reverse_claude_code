function RWA(A) {
    switch (A.source) {
        case "github":
            return `github:${A.repo}${A.ref?`@${A.ref}`:""}`;
        case "url":
            return A.url;
        case "git":
            return `git:${A.url}${A.ref?`@${A.ref}`:""}`;
        case "npm":
            return `npm:${A.package}`;
        case "file":
            return `file:${A.path}`;
        case "directory":
            return `dir:${A.path}`;
        default:
            return "unknown source"
    }
}
