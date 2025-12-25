function ssA(A, Q) {
    let B = A.lastIndexOf(" -");
    if (B > 0) {
        let G = A.substring(0, B),
            Z = A.substring(B + 1);
        return `${t6([G])} ${Z} ${t6([Q])}`
    } else return `${t6([A])} ${t6([Q])}`
}
