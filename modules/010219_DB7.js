async function DB7() {
    if (zB()) return null;
    let A = await ZcA();
    if (!A) return null;
    if (A.account.has_claude_max) return "Max";
    if (A.account.has_claude_pro) return "Pro";
    return null
}
