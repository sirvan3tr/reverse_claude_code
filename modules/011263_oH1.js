function oH1(A) {
    if (A < 1000) return String(A);
    if (A < 1e6) {
        let Z = (A / 1000).toFixed(1);
        return Z.endsWith(".0") ? `${Z.slice(0,-2)}K` : `${Z}K`
    }
    let B = (A / 1e6).toFixed(1);
    return B.endsWith(".0") ? `${B.slice(0,-2)}M` : `${B}M`
}
