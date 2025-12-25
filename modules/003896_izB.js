async function izB() {
    let {
        stdout: A,
        code: Q
    } = await WQ("git", ["rev-parse", "--git-dir"]);
    return Q === 0 ? A.trim() : null
}

