async function eS5() {
    try {
        let A = await WQ("git", ["config", "--get", "user.email"], {
            useCwd: !1,
            timeout: 5000
        });
        if (A.code === 0 && A.stdout.trim()) return A.stdout.trim();
        return null
    } catch (A) {
        return null
    }
}
