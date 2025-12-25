async function jA5(A, Q, B) {
    let G = ["-c", "credential.helper=", "-c", "core.sshCommand=ssh -o BatchMode=yes -o StrictHostKeyChecking=accept-new", "clone", "--depth", "1"];
    if (B) G.push("--branch", B);
    G.push(A, Q);
    let Z = await WQ("git", G, {
        timeout: 30000,
        stdin: "ignore",
        env: {
            ...process.env,
            ...gTA
        }
    });
    if (Z.code !== 0 && Z.stderr) {
        if (Z.stderr.includes("Permission denied (publickey)") || Z.stderr.includes("Could not read from remote repository")) return {
            ...Z,
            stderr: `SSH authentication failed. Please ensure your SSH keys are configured for GitHub, or use an HTTPS URL instead.

Original error: ${Z.stderr}`
        };
        if (Z.stderr.includes("Authentication failed") || Z.stderr.includes("could not read Username")) return {
            ...Z,
            stderr: `HTTPS authentication failed. You may need to configure credentials, or use an SSH URL for GitHub repositories.

Original error: ${Z.stderr}`
        };
        if (Z.stderr.includes("timed out") || Z.stderr.includes("timeout") || Z.stderr.includes("Could not resolve host")) return {
            ...Z,
            stderr: `Network error or timeout while cloning repository. Please check your internet connection and try again.

Original error: ${Z.stderr}`
        }
    }
    return Z
}

