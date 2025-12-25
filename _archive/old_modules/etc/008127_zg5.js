function zg5(A, Q) {
    let B = Eg5(A);
    if (!B) return "";
    let G = Q > A.length ? `
<!-- Showing ${A.length} of ${Q} skills due to token limits -->` : "";
    return `${B}${G}`
}
