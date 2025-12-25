function fTA(A) {
    switch (A.source) {
        case "github":
            return A.repo;
        case "url":
            return A.url;
        case "git":
            return A.url;
        case "directory":
            return A.path;
        case "file":
            return A.path;
        default:
            return "Unknown source"
    }
}

