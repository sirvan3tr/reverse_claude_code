function Xe8(A) {
    let Q = {};
    if (A.bold) Q.bold = !0;
    if (A.dim) Q.dim = !0;
    if (A.italic) Q.italic = !0;
    if (A.underline !== "none") Q.underline = !0;
    if (A.strikethrough) Q.strikethrough = !0;
    if (A.inverse) Q.inverse = !0;
    let B = KKB(A.fg);
    if (B) Q.color = B;
    let G = KKB(A.bg);
    if (G) Q.backgroundColor = G;
    return Q
}

