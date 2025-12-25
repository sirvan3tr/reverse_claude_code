function oC0(A) {
    let Q = jA(),
        B = [];
    if (!Q.existsSync(A)) return B;
    try {
        let G = Q.readdirStringSync(A).filter((Z) => Z.endsWith(".lock"));
        for (let Z of G) {
            let Y = Kp2(A, Z),
                J = X4A(Y);
            if (J) B.push({
                version: J.version,
                pid: J.pid,
                isProcessRunning: EW1(J.pid),
                execPath: J.execPath,
                acquiredAt: new Date(J.acquiredAt),
                lockFilePath: Y
            })
        }
    } catch (G) {
        t(G instanceof Error ? G : Error(`Failed to get lock info: ${G}`))
    }
    return B
}

