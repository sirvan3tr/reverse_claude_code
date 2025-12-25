function a12(A) {
    if (!A.uri || !A.server) return null;
    return `Read resource "${A.uri}" from server "${A.server}"`
}

