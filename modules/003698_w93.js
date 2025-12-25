function w93() {
    let A = process.env.TMPDIR;
    if (!A) return [];
    if (!A.match(/^\/(private\/)?var\/folders\/[^/]{2}\/[^/]+\/T\/?$/)) return [];
    let B = A.replace(/\/T\/?$/, "");
    if (B.startsWith("/private/var/")) return [B, B.replace("/private", "")];
    else if (B.startsWith("/var/")) return [B, "/private" + B];
    return [B]
}

