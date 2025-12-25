function $o5(A) {
    if (A.includes("timeout")) return "timeout";
    if (A.includes("Checksum mismatch")) return "checksum_mismatch";
    if (A.includes("ENOENT") || A.includes("not found")) return "not_found";
    if (A.includes("EACCES") || A.includes("permission")) return "permission_denied";
    if (A.includes("ENOSPC")) return "disk_full";
    if (A.includes("npm")) return "npm_error";
    if (A.includes("network") || A.includes("ECONNREFUSED") || A.includes("ENOTFOUND")) return "network_error";
    return "unknown"
}

