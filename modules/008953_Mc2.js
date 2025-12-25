async function Mc2(A, Q = {}) {
    let {
        basePath: B = t1(),
        maxResults: G = 10
    } = Q, {
        directory: Z,
        prefix: Y
    } = Fr5(A, B), J = Er5(Z), X = Y.toLowerCase();
    return J.filter((W) => W.name.toLowerCase().startsWith(X)).slice(0, G).map((W) => ({
        id: W.path,
        displayText: W.name + "/",
        description: "directory",
        type: "directory"
    }))
}
