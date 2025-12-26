function d0(A) {
    try {
        zK9(lD(), RL, (Q) => {
            let B = A(Q);
            if (B === Q) return Q;
            return {
                ...B,
                projects: KK9(Q.projects)
            }
        }), Qp.config = null, Qp.mtime = 0
    } catch (Q) {
        k(`Failed to save config with lock: ${Q}`, {
            level: "error"
        });
        let B = ds(lD(), RL),
            G = A(B);
        if (G === B) return;
        EK9(lD(), {
            ...G,
            projects: KK9(B.projects)
        }, RL), Qp.config = null, Qp.mtime = 0
    }
}

