var vuB = () => {
        if (kuB.platform !== "linux") return !1;
        if (hj3.release().toLowerCase().includes("microsoft")) {
            if (rXA()) return !1;
            return !0
        }
        try {
            return gj3.readFileSync("/proc/version", "utf8").toLowerCase().includes("microsoft") ? !rXA() : !1
        } catch {
            return !1
        }
    },
    Qa;
