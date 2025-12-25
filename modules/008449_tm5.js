function tm5(A) {
    if (!A) return [];
    return A.flatMap((Q) => {
        switch (Q.type) {
            case "addDirectories":
                return Q.directories;
            default:
                return []
        }
    })
}

