function lm5(A) {
    let Q = A.trim();
    if (!Q) return !1;
    if (/[^\x01-\x7F]/.test(Q)) return !0;
    if (Q.includes("{") || Q.includes("}")) return !0;
    if (Q.includes(`
`)) return !0;
    let B = Q.indexOf("#");
    if (B !== -1 && !(B > 0 && Q[B - 1] === "s")) return !0;
    if (/^!/.test(Q) || /[/\d$]!/.test(Q)) return !0;
    if (/\d\s*~\s*\d|,\s*~\s*\d|\$\s*~\s*\d/.test(Q)) return !0;
    if (/^,/.test(Q)) return !0;
    if (/,\s*[+-]/.test(Q)) return !0;
    if (/s\\/.test(Q) || /\\[|#%@]/.test(Q)) return !0;
    if (/\\\/.*[wW]/.test(Q)) return !0;
    if (/\/[^/]*\s+[wWeE]/.test(Q)) return !0;
    if (/^s\//.test(Q) && !/^s\/[^/]*\/[^/]*\/[^/]*$/.test(Q)) return !0;
    if (/^s./.test(Q) && /[wWeE]$/.test(Q)) {
        if (!/^s([^\\\n]).*?\1.*?\1[^wWeE]*$/.test(Q)) return !0
    }
    if (/^[wW]\s*\S+/.test(Q) || /^\d+\s*[wW]\s*\S+/.test(Q) || /^\$\s*[wW]\s*\S+/.test(Q) || /^\/[^/]*\/[IMim]*\s*[wW]\s*\S+/.test(Q) || /^\d+,\d+\s*[wW]\s*\S+/.test(Q) || /^\d+,\$\s*[wW]\s*\S+/.test(Q) || /^\/[^/]*\/[IMim]*,\/[^/]*\/[IMim]*\s*[wW]\s*\S+/.test(Q)) return !0;
    if (/^e/.test(Q) || /^\d+\s*e/.test(Q) || /^\$\s*e/.test(Q) || /^\/[^/]*\/[IMim]*\s*e/.test(Q) || /^\d+,\d+\s*e/.test(Q) || /^\d+,\$\s*e/.test(Q) || /^\/[^/]*\/[IMim]*,\/[^/]*\/[IMim]*\s*e/.test(Q)) return !0;
    let G = Q.match(/s([^\\\n]).*?\1.*?\1(.*?)$/);
    if (G) {
        let Y = G[2] || "";
        if (Y.includes("w") || Y.includes("W")) return !0;
        if (Y.includes("e") || Y.includes("E")) return !0
    }
    if (Q.match(/y([^\\\n])/)) {
        if (/[wWeE]/.test(Q)) return !0
    }
    return !1
}

