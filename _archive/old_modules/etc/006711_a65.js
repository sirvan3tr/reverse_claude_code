async function a65(A, Q, B) {
    let G = ["clone", "--depth", "1"];
    if (B) G.push("--branch", B);
    G.push(A, Q);
    let Z = await WQ("git", G);
    if (Z.code !== 0) throw Error(`Failed to clone repository: ${Z.stderr}`)
}
