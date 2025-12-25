function UP5(A) {
    let Q = $V0(A),
        B = JSON.stringify(Q);
    return `sha256:${DP5("sha256").update(B).digest("hex")}`
}

