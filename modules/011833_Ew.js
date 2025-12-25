function Ew(A) {
    let Q = jA();
    return Math.ceil(Q.statSync(A).mtimeMs)
}

