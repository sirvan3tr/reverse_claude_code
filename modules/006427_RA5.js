async function RA5(A, Q) {
    if (Q) {
        let G = await g6("git", ["-c", "credential.helper=", "fetch", "origin", Q], {
            cwd: A,
            timeout: 30000,
            stdin: "ignore",
            env: {
                ...process.env,
                ...gTA
            }
        });
        if (G.code !== 0) return G;
        let Z = await g6("git", ["-c", "credential.helper=", "checkout", Q], {
            cwd: A,
            timeout: 30000,
            stdin: "ignore",
            env: {
                ...process.env,
                ...gTA
            }
        });
        if (Z.code !== 0) return Z;
        let Y = await g6("git", ["-c", "credential.helper=", "pull", "origin", "HEAD"], {
            cwd: A,
            timeout: 30000,
            stdin: "ignore",
            env: {
                ...process.env,
                ...gTA
            }
        });
        return ZQ2(Y)
    }
    let B = await g6("git", ["-c", "credential.helper=", "pull", "origin", "HEAD"], {
        cwd: A,
        timeout: 30000,
        stdin: "ignore",
        env: {
            ...process.env,
            ...gTA
        }
    });
    return ZQ2(B)
}

