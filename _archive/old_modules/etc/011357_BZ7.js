async function BZ7(A, Q, B) {
    let Z = zQ().theme || "light";
    if (!_B.isSupportedPlatform(kQ())) {
        let J = sQ("error", Z)("Error: Sandboxing is currently only supported on macOS and Linux");
        return A(J), null
    }
    if (!_B.checkDependencies()) {
        let X = kQ() === "linux" ? "Error: Sandbox requires socat and bubblewrap. Please install these packages." : "Error: Sandbox dependencies are not available on this system.",
            I = sQ("error", Z)(X);
        return A(I), null
    }
    if (_B.areSandboxSettingsLockedByPolicy()) {
        let J = sQ("error", Z)("Error: Sandbox settings are overridden by a higher-priority configuration and cannot be changed locally.");
        return A(J), null
    }
    let Y = B?.trim() || "";
    if (!Y) return VI9.default.createElement(II9, {
        onComplete: A
    });
    if (Y) {
        let X = Y.split(" ")[0];
        if (X === "exclude") {
            let I = Y.slice(8).trim();
            if (!I) {
                let D = sQ("error", Z)('Error: Please provide a command pattern to exclude (e.g., /sandbox exclude "npm run test:*")');
                return A(D), null
            }
            let W = I.replace(/^["']|["']$/g, "");
            DzB(W);
            let K = PC("localSettings"),
                V = K ? KI9.relative(M8A(), K) : ".claude/settings.local.json",
                H = sQ("success", Z)(`Added "${W}" to excluded commands in ${V}`);
            return A(H), null
        } else {
            let I = sQ("error", Z)(`Error: Unknown subcommand "${X}". Available subcommand: exclude`);
            return A(I), null
        }
    }
    return null
}
