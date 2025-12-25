function hD9(A) {
    let Q = process.env.CLAUDE_CODE_EXIT_AFTER_STOP_DELAY,
        B = Q ? parseInt(Q, 10) : null,
        G = B && !isNaN(B) && B > 0,
        Z = null,
        Y = 0;
    return {
        start() {
            if (Z) clearTimeout(Z), Z = null;
            if (G) Y = Date.now(), Z = setTimeout(() => {
                let J = Date.now() - Y;
                if (A() && J >= B) k(`Exiting after ${B}ms of idle time`), c6()
            }, B)
        },
        stop() {
            if (Z) clearTimeout(Z), Z = null
        }
    }
}
