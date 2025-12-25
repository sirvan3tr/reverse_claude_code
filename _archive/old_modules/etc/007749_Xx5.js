async function Xx5(A) {
    let {
        code: Q,
        stderr: B
    } = await WQ("git", ["checkout", A]);
    if (Q !== 0) {
        k(`Local checkout failed, trying to checkout from origin: ${B}`);
        let G = await WQ("git", ["checkout", "-b", A, "--track", `origin/${A}`]);
        if (Q = G.code, B = G.stderr, Q !== 0) {
            k(`Remote checkout with -b failed, trying without -b: ${B}`);
            let Z = await WQ("git", ["checkout", "--track", `origin/${A}`]);
            Q = Z.code, B = Z.stderr
        }
    }
    if (Q !== 0) throw n("tengu_teleport_error_branch_checkout_failed", {}), new DV(`Failed to checkout branch '${A}': ${B}`, V1.red(`Failed to checkout branch '${A}'
`));
    await Jx5(A)
}
