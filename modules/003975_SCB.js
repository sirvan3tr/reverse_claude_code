var SCB = () => {
        return typeof window < "u" && typeof window.document < "u" && typeof navigator < "u"
    },
    A83 = () => {
        let A = e63();
        if (A === "deno") return {
            "X-Stainless-Lang": "js",
            "X-Stainless-Package-Version": Zn,
            "X-Stainless-OS": TCB(Deno.build.os),
            "X-Stainless-Arch": jCB(Deno.build.arch),
            "X-Stainless-Runtime": "deno",
            "X-Stainless-Runtime-Version": typeof Deno.version === "string" ? Deno.version : Deno.version?.deno ?? "unknown"
        };
        if (typeof EdgeRuntime < "u") return {
            "X-Stainless-Lang": "js",
            "X-Stainless-Package-Version": Zn,
            "X-Stainless-OS": "Unknown",
            "X-Stainless-Arch": `other:${EdgeRuntime}`,
            "X-Stainless-Runtime": "edge",
            "X-Stainless-Runtime-Version": globalThis.process.version
        };
        if (A === "node") return {
            "X-Stainless-Lang": "js",
            "X-Stainless-Package-Version": Zn,
            "X-Stainless-OS": TCB(globalThis.process.platform ?? "unknown"),
            "X-Stainless-Arch": jCB(globalThis.process.arch ?? "unknown"),
            "X-Stainless-Runtime": "node",
            "X-Stainless-Runtime-Version": globalThis.process.version ?? "unknown"
        };
        let Q = Q83();
        if (Q) return {
            "X-Stainless-Lang": "js",
            "X-Stainless-Package-Version": Zn,
            "X-Stainless-OS": "Unknown",
            "X-Stainless-Arch": "unknown",
            "X-Stainless-Runtime": `browser:${Q.browser}`,
            "X-Stainless-Runtime-Version": Q.version
        };
        return {
            "X-Stainless-Lang": "js",
            "X-Stainless-Package-Version": Zn,
            "X-Stainless-OS": "Unknown",
            "X-Stainless-Arch": "unknown",
            "X-Stainless-Runtime": "unknown",
            "X-Stainless-Runtime-Version": "unknown"
        }
    },
    jCB = (A) => {
        if (A === "x32") return "x32";
        if (A === "x86_64" || A === "x64") return "x64";
        if (A === "arm") return "arm";
        if (A === "aarch64" || A === "arm64") return "arm64";
        if (A) return `other:${A}`;
        return "unknown"
    },
    TCB = (A) => {
        if (A = A.toLowerCase(), A.includes("ios")) return "iOS";
        if (A === "android") return "Android";
        if (A === "darwin") return "MacOS";
        if (A === "win32") return "Windows";
        if (A === "freebsd") return "FreeBSD";
        if (A === "openbsd") return "OpenBSD";
        if (A === "linux") return "Linux";
        if (A) return `Other:${A}`;
        return "Unknown"
    },
    PCB, xCB = () => {
        return PCB ?? (PCB = A83())
    };
