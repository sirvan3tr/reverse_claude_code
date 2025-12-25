function _93() {
    if (!E8) return {
        allowOnly: LLA(),
        denyWithinAllow: []
    };
    let A = E8.filesystem.allowWrite.map((G) => NLA(G)).filter((G) => {
            if (uM() === "linux" && IT(G)) return FB(`Skipping glob pattern on Linux: ${G}`), !1;
            return !0
        }),
        Q = E8.filesystem.denyWrite.map((G) => NLA(G)).filter((G) => {
            if (uM() === "linux" && IT(G)) return FB(`Skipping glob pattern on Linux: ${G}`), !1;
            return !0
        });
    return {
        allowOnly: [...LLA(), ...A],
        denyWithinAllow: Q
    }
}

