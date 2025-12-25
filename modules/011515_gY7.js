async function gY7() {
    try {
        let {
            stdout: A
        } = await WQ("uname", ["-sr"], {
            preserveOutputOnError: !1
        });
        return A.trim()
    } catch {
        return "unknown"
    }
}
