function kj3() {
    try {
        return xuB.readFileSync("/proc/self/cgroup", "utf8").includes("docker")
    } catch {
        return !1
    }
}

