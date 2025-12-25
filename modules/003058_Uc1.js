function Uc1(A) {
    let Q = "";
    for (let B of A.childNodes) {
        if (B === void 0) continue;
        if (B.nodeName === "#text") Q += B.nodeValue;
        else if (B.nodeName === "ink-text" || B.nodeName === "ink-virtual-text") Q += Uc1(B);
        else if (B.nodeName === "ink-link") Q += Uc1(B)
    }
    return Q
}
