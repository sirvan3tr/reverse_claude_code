function i65(A) {
    try {
        let Q = new URL(A);
        if (!["https:", "http:", "file:"].includes(Q.protocol)) {
            if (!/^git@[a-zA-Z0-9.-]+:/.test(A)) throw Error(`Invalid git URL protocol: ${Q.protocol}. Only HTTPS, HTTP, file:// and SSH (git@) URLs are supported.`)
        }
        return A
    } catch {
        if (/^git@[a-zA-Z0-9.-]+:/.test(A)) return A;
        throw Error(`Invalid git URL: ${A}`)
    }
}
