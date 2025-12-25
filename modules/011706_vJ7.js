async function vJ7() {
    let A = DQ.isRunningWithBun(),
        Q = null;
    if (A) Q = await WQ("bun", ["pm", "bin", "-g"]);
    else Q = await WQ("npm", ["-g", "config", "get", "prefix"]);
    if (Q.code !== 0) return t(Error(`Failed to check ${A?"bun":"npm"} permissions`)), null;
    return Q.stdout.trim()
}
