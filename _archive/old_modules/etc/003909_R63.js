async function R63() {
    let A = await dn1(),
        {
            stdout: Q,
            code: B
        } = await WQ("git", ["rev-list", "--count", `${A}..HEAD`]);
    if (B !== 0) return null;
    return parseInt(Q.trim(), 10) || 0
}
