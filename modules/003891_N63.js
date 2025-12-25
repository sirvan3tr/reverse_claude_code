function N63(A, Q) {
    let G = [4, 7, 20].map((J) => A[J] || "0").join(""),
        Z = `${w63}${G}${Q}`;
    return U63("sha256").update(Z).digest("hex").slice(0, 3)
}

