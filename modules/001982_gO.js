function gO(A, Q = globalThis.Deno ? globalThis.Deno.args : RO1.argv) {
    let B = A.startsWith("-") ? "" : A.length === 1 ? "-" : "--",
        G = Q.indexOf(B + A),
        Z = Q.indexOf("--");
    return G !== -1 && (Z === -1 || G < Z)
}

