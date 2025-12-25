var hqA = U((o2G, hsQ) => {
    var r_8 = typeof process === "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...A) => console.error("SEMVER", ...A) : () => {};
    hsQ.exports = r_8
});
