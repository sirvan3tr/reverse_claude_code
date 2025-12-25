async function gBA(A) {
    let B = (await gs3(A)).filter((G) => a81(G));
    return f8A(B).map((G, Z) => ({
        ...G,
        value: Z
    }))
}
