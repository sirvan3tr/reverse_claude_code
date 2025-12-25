function oI1(A, Q) {
    if (A.includes("$ARGUMENTS")) return A.replaceAll("$ARGUMENTS", Q);
    return A + `

ARGUMENTS: ${Q}`
}

