class IWA {
    wslDistroName;
    constructor(A) {
        this.wslDistroName = A
    }
    toLocalPath(A) {
        if (!A) return A;
        if (this.wslDistroName) {
            let Q = A.match(/^\\\\wsl(?:\.localhost|\$)\\([^\\]+)(.*)$/);
            if (Q && Q[1] !== this.wslDistroName) return A
        }
        try {
            return NA2("wslpath", ["-u", A], {
                encoding: "utf8",
                stdio: ["pipe", "pipe", "ignore"]
            }).trim()
        } catch {
            return A.replace(/\\/g, "/").replace(/^([A-Z]):/i, (Q, B) => `/mnt/${B.toLowerCase()}`)
        }
    }
    toIDEPath(A) {
        if (!A) return A;
        try {
            return NA2("wslpath", ["-w", A], {
                encoding: "utf8",
                stdio: ["pipe", "pipe", "ignore"]
            }).trim()
        } catch {
            return A
        }
    }
}

