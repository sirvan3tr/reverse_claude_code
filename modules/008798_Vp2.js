async function Vp2(A, Q) {
    let B = jA(),
        G = aa5(A);
    if (hvA(Q)) {
        let Y = X4A(Q);
        return k(`Cannot acquire lock for ${G} - held by PID ${Y?.pid}`), null
    }
    let Z = {
        pid: process.pid,
        version: G,
        execPath: process.execPath,
        acquiredAt: Date.now()
    };
    try {
        if (sa5(Q, Z), X4A(Q)?.pid !== process.pid) return null;
        return k(`Acquired PID lock for ${G} (PID ${process.pid})`), () => {
            try {
                if (X4A(Q)?.pid === process.pid) B.unlinkSync(Q), k(`Released PID lock for ${G}`)
            } catch (J) {
                k(`Failed to release lock for ${G}: ${J}`)
            }
        }
    } catch (Y) {
        return k(`Failed to acquire lock for ${G}: ${Y}`), null
    }
}
