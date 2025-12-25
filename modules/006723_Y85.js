function Y85() {
    try {
        return G85().username || "default"
    } catch {
        return process.env.USER || process.env.USERNAME || "default"
    }
}
