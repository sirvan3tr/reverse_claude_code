function QY9(A, Q) {
    let B = Q.endsWith(tZ9) ? Q.slice(0, -1) : Q;
    if (A === B) return "";
    let G = A.slice(B.length + 1);
    return G ? G.split(tZ9).join(":") : ""
}

