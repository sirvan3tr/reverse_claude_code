async function Bs() {
    if (cvA()) return "development";
    let [A] = WK9();
    if (DG()) {
        if (NW1()) return "package-manager";
        return "native"
    }
    if (bsQ()) return "npm-local";
    if (["/usr/local/lib/node_modules", "/usr/lib/node_modules", "/opt/homebrew/lib/node_modules", "/opt/homebrew/bin", "/usr/local/bin", "/.nvm/versions/node/"].some((G) => A.includes(G))) return "npm-global";
    if (A.includes("/npm/") || A.includes("/nvm/")) return "npm-global";
    let B = await ZzA("npm config get prefix");
    if (B && A.startsWith(B)) return "npm-global";
    return "unknown"
}
