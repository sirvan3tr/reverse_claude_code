function _J7() {
    try {
        if (process.stdin.isTTY && typeof process.stdin.setRawMode === "function") process.stdin.setRawMode(!1), process.stdin.unref()
    } catch {}
}

