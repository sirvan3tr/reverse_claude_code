function ss3(A) {
    let Q = A;
    if (Q.code) switch (Q.code) {
        case "ENOENT":
            return `Directory not found: ${Q.path??"unknown path"}`;
        case "EACCES":
            return `Permission denied: ${Q.path??"unknown path"}`;
        case "ENOSPC":
            return "No space left on device";
        case "EROFS":
            return "Read-only file system";
        case "EMFILE":
            return "Too many open files";
        case "EEXIST":
            return `File already exists: ${Q.path??"unknown path"}`;
        default:
            return `${Q.code}: ${Q.message}`
    }
    return A.message
}

