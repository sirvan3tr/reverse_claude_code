function y89(A) {
    let Q = A.split(`
`)[0] || "";
    if (Q.length <= 60 && Q.length > 5) return Q;
    let B = Q.slice(0, 60);
    if (Q.length > 60) {
        let G = B.lastIndexOf(" ");
        if (G > 30) B = B.slice(0, G);
        B += "..."
    }
    return B.length < 10 ? "Bug Report" : B
}

