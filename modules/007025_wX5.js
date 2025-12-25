function wX5(A) {
    let Q = A.message;
    if (!Q) return "";
    if (Q.includes("<!DOCTYPE html") || Q.includes("<html")) {
        let B = Q.match(/<title>([^<]+)<\/title>/);
        if (B && B[1]) return B[1].trim();
        return ""
    }
    return A.message
}

