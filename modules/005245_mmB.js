async function mmB(A) {
    if (!A) return 0;
    return J_A([{
        role: "user",
        content: A
    }], [])
}
