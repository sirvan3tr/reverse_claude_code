async function jr2() {
    let A = await tA7();
    return hZ((Q) => ({
        ...Q,
        reactVulnerabilityCache: {
            detected: A.detected,
            package: A.package,
            packageName: A.packageName,
            version: A.version,
            packageManager: A.packageManager
        }
    })), A
}
