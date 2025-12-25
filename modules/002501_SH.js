function SH(A) {
    if (A < 60000) {
        if (A === 0) return "0s";
        if (A < 1) return `${(A/1000).toFixed(1)}s`;
        return `${Math.round(A/1000).toString()}s`
    }
    let Q = Math.floor(A / 86400000),
        B = Math.floor(A % 86400000 / 3600000),
        G = Math.floor(A % 3600000 / 60000),
        Z = Math.round(A % 60000 / 1000);
    if (Z === 60) Z = 0, G++;
    if (G === 60) G = 0, B++;
    if (B === 24) B = 0, Q++;
    if (Q > 0) return `${Q}d ${B}h ${G}m`;
    if (B > 0) return `${B}h ${G}m ${Z}s`;
    if (G > 0) return `${G}m ${Z}s`;
    return `${Z}s`
}

