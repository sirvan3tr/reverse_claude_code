function Gl1(A) {
    if (ftA.has(A)) return A;
    if (Ql1.has(A)) return Ql1.get(A);
    if (A.startsWith(htA)) return ss8;
    if (A = A.slice(2), A.startsWith("38")) return JW.color.close;
    else if (A.startsWith("48")) return JW.bgColor.close;
    let Q = JW.codes.get(parseInt(A, 10));
    if (Q) return JW.color.ansi(Q);
    else return JW.reset.open
}

