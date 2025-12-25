function RB7() {
    if (dhA() === "remote") return {
        commit: "",
        pr: ""
    };
    let A = elQ(p3()),
        Q = `\uD83E\uDD16 Generated with [Claude Code](${k99})`,
        B = `${Q}

   Co-Authored-By: ${A} <noreply@anthropic.com>`,
        G = v5();
    if (G.attribution) return {
        commit: G.attribution.commit ?? B,
        pr: G.attribution.pr ?? Q
    };
    if (G.includeCoAuthoredBy === !1) return {
        commit: "",
        pr: ""
    };
    return {
        commit: B,
        pr: Q
    }
}

