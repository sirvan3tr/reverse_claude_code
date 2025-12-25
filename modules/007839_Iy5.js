function Iy5(A) {
    let Q = vm(A);
    if (Q.length === 0) return null;
    return Q4({
        type: "todo",
        content: Q,
        itemCount: Q.length,
        context: "post-compact"
    })
}

