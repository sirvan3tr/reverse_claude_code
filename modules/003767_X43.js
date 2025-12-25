function X43(A, Q) {
    let B = (A.toString().split(".")[1] || "").length,
        G = (Q.toString().split(".")[1] || "").length,
        Z = B > G ? B : G,
        Y = Number.parseInt(A.toFixed(Z).replace(".", "")),
        J = Number.parseInt(Q.toFixed(Z).replace(".", ""));
    return Y % J / 10 ** Z
}

