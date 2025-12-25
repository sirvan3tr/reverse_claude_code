function uU0() {
    let Q = dG().reactVulnerabilityCache;
    if (!Q) return null;
    return {
        detected: Q.detected,
        package: Q.package,
        packageName: Q.packageName,
        version: Q.version,
        packageManager: Q.packageManager,
        lockFilePath: null
    }
}
