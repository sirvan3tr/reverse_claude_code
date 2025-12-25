function Ob() {
    let A = DQ.platform,
        Q = process.arch === "x64" ? "x64" : process.arch === "arm64" ? "arm64" : null;
    if (!Q) {
        let B = Error(`Unsupported architecture: ${process.arch}`);
        throw k(`Native installer does not support architecture: ${process.arch}`, {
            level: "error"
        }), B
    }
    if (A === "linux" && wU.isMuslEnvironment()) return `linux-${Q}-musl`;
    return `${A}-${Q}`
}

