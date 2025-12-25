function DZ7(A) {
    let Q = A.getFullYear(),
        B = String(A.getMonth() + 1).padStart(2, "0"),
        G = String(A.getDate()).padStart(2, "0"),
        Z = String(A.getHours()).padStart(2, "0"),
        Y = String(A.getMinutes()).padStart(2, "0"),
        J = String(A.getSeconds()).padStart(2, "0");
    return `${Q}-${B}-${G}-${Z}${Y}${J}`
}

