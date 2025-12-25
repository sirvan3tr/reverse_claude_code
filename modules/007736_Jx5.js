async function Jx5(A) {
    let {
        code: Q
    } = await WQ("git", ["rev-parse", "--abbrev-ref", `${A}@{upstream}`]);
    if (Q === 0) {
        k(`Branch '${A}' already has upstream set`);
        return
    }
    let {
        code: B
    } = await WQ("git", ["rev-parse", "--verify", `origin/${A}`]);
    if (B === 0) {
        k(`Setting upstream for '${A}' to 'origin/${A}'`);
        let {
            code: G,
            stderr: Z
        } = await WQ("git", ["branch", "--set-upstream-to", `origin/${A}`, A]);
        if (G !== 0) k(`Failed to set upstream for '${A}': ${Z}`);
        else k(`Successfully set upstream for '${A}'`)
    } else k(`Remote branch 'origin/${A}' does not exist, skipping upstream setup`)
}
