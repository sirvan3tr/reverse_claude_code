async function t89() {
    let A = await n4A(),
        Q = [],
        {
            errors: B
        } = VS();
    if (B.length > 0) {
        let Z = Array.from(new Set(B.map((Y) => Y.file))).join(", ");
        Q.push(`Found invalid settings files: ${Z}. They will be ignored.`)
    }
    if (A.multipleInstallations.length > 1) Q.push(`Multiple installations detected (${A.multipleInstallations.length} found)`);
    if (A.warnings.forEach((G) => {
            Q.push(G.issue)
        }), A.hasUpdatePermissions === !1) Q.push("No write permissions for auto-updates (requires sudo)");
    if (A.configInstallMethod !== "not set") {
        let Z = {
            "npm-local": "local",
            "npm-global": "global",
            native: "native",
            development: "development",
            unknown: "unknown"
        } [A.installationType];
        if (Z && Z !== A.configInstallMethod) Q.push(`Installation config mismatch: running ${A.installationType} but config says ${A.configInstallMethod}`)
    }
    return Q
}

