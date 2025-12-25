function Ye8(A) {
    if (A.length < 2) return "unknown";
    if (A.charCodeAt(0) !== Yv.ESC) return "unknown";
    let Q = A.charCodeAt(1);
    if (Q === 91) return "csi";
    if (Q === 93) return "osc";
    if (Q === 79) return "ss3";
    return "esc"
}
