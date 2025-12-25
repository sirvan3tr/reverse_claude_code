async function o65(A, Q, B) {
    if (!/^[a-zA-Z0-9-_.]+\/[a-zA-Z0-9-_.]+$/.test(A)) throw Error(`Invalid GitHub repository format: ${A}. Expected format: owner/repo`);
    let G = `git@github.com:${A}.git`;
    return K82(G, Q, B)
}
