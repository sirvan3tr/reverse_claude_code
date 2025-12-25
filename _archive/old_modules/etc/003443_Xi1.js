var Xi1 = U((zKG, _HB) => {
    var {
        spawnSync: meA
    } = LA("node:child_process"), {
        createHash: T13
    } = LA("node:crypto"), qHB = uVB(), P13 = Ai1(), S13 = CHB(), $HB = xeA(), {
        config: x13,
        engines: UHB,
        optionalDependencies: y13
    } = Yi1(), v13 = process.env.npm_package_config_libvips || x13.libvips, NHB = qHB(v13).version, k13 = ["darwin-arm64", "darwin-x64", "linux-arm", "linux-arm64", "linux-s390x", "linux-x64", "linuxmusl-arm64", "linuxmusl-x64", "win32-ia32", "win32-x64"], deA = {
        encoding: "utf8",
        shell: !0
    }, b13 = (A) => {
        if (A instanceof Error) console.error(`sharp: Installation error: ${A.message}`);
        else console.log(`sharp: ${A}`)
    }, LHB = () => $HB.isNonGlibcLinuxSync() ? $HB.familySync() : "", f13 = () => `${process.platform}${LHB()}-${process.arch}`, xYA = () => {
        if (OHB()) return "wasm32";
        let {
            npm_config_arch: A,
            npm_config_platform: Q,
            npm_config_libc: B
        } = process.env, G = typeof B === "string" ? B : LHB();
        return `${Q||process.platform}${G}-${A||process.arch}`
    }, h13 = () => {
        try {
            return LA(`@img/sharp-libvips-dev-${xYA()}/include`)
        } catch {
            try {
                return (() => {
                    throw new Error("Cannot require module " + "@img/sharp-libvips-dev/include");
                })()
            } catch {}
        }
        return ""
    }, g13 = () => {
        try {
            return (() => {
                throw new Error("Cannot require module " + "@img/sharp-libvips-dev/cplusplus");
            })()
        } catch {}
        return ""
    }, u13 = () => {
        try {
            return LA(`@img/sharp-libvips-dev-${xYA()}/lib`)
        } catch {
            try {
                return LA(`@img/sharp-libvips-${xYA()}/lib`)
            } catch {}
        }
        return ""
    }, m13 = () => {
        if (process.release?.name === "node" && process.versions) {
            if (!S13(process.versions.node, UHB.node)) return {
                found: process.versions.node,
                expected: UHB.node
            }
        }
    }, OHB = () => {
        let {
            CC: A
        } = process.env;
        return Boolean(A && A.endsWith("/emcc"))
    }, d13 = () => {
        if (process.platform === "darwin" && process.arch === "x64") return (meA("sysctl sysctl.proc_translated", deA).stdout || "").trim() === "sysctl.proc_translated: 1";
        return !1
    }, wHB = (A) => T13("sha512").update(A).digest("hex"), p13 = () => {
        try {
            let A = wHB(`imgsharp-libvips-${xYA()}`),
                Q = qHB(y13[`@img/sharp-libvips-${xYA()}`]).version;
            return wHB(`${A}npm:${Q}`).slice(0, 10)
        } catch {}
        return ""
    }, c13 = () => meA(`node-gyp rebuild --directory=src ${OHB()?"--nodedir=emscripten":""}`, {
        ...deA,
        stdio: "inherit"
    }).status, MHB = () => {
        if (process.platform !== "win32") return (meA("pkg-config --modversion vips-cpp", {
            ...deA,
            env: {
                ...process.env,
                PKG_CONFIG_PATH: RHB()
            }
        }).stdout || "").trim();
        else return ""
    }, RHB = () => {
        if (process.platform !== "win32") return [(meA('which brew >/dev/null 2>&1 && brew environment --plain | grep PKG_CONFIG_LIBDIR | cut -d" " -f2', deA).stdout || "").trim(), process.env.PKG_CONFIG_PATH, "/usr/local/lib/pkgconfig", "/usr/lib/pkgconfig", "/usr/local/libdata/pkgconfig", "/usr/libdata/pkgconfig"].filter(Boolean).join(":");
        else return ""
    }, Ji1 = (A, Q, B) => {
        if (B) B(`Detected ${Q}, skipping search for globally-installed libvips`);
        return A
    }, l13 = (A) => {
        if (Boolean(process.env.SHARP_IGNORE_GLOBAL_LIBVIPS) === !0) return Ji1(!1, "SHARP_IGNORE_GLOBAL_LIBVIPS", A);
        if (Boolean(process.env.SHARP_FORCE_GLOBAL_LIBVIPS) === !0) return Ji1(!0, "SHARP_FORCE_GLOBAL_LIBVIPS", A);
        if (d13()) return Ji1(!1, "Rosetta", A);
        let Q = MHB();
        return !!Q && P13(Q, NHB)
    };
    _HB.exports = {
        minimumLibvipsVersion: NHB,
        prebuiltPlatforms: k13,
        buildPlatformArch: xYA,
        buildSharpLibvipsIncludeDir: h13,
        buildSharpLibvipsCPlusPlusDir: g13,
        buildSharpLibvipsLibDir: u13,
        isUnsupportedNodeRuntime: m13,
        runtimePlatformArch: f13,
        log: b13,
        yarnLocator: p13,
        spawnRebuild: c13,
        globalLibvipsVersion: MHB,
        pkgConfigPath: RHB,
        useGlobalLibvips: l13
    }
});
