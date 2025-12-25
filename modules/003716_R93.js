function R93() {
    if (!E8) return {
        denyOnly: []
    };
    return {
        denyOnly: E8.filesystem.denyRead.map((Q) => NLA(Q)).filter((Q) => {
            if (uM() === "linux" && IT(Q)) return FB(`Skipping glob pattern on Linux: ${Q}`), !1;
            return !0
        })
    }
}

