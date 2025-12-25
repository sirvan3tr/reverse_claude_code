function W11() {
    let A = new Date,
        Q = A.getFullYear(),
        B = String(A.getMonth() + 1).padStart(2, "0"),
        G = String(A.getDate()).padStart(2, "0");
    return `${Q}-${B}-${G}`
}

