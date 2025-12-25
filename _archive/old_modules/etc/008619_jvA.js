function jvA(A, Q) {
    A((B) => {
        let G = {
            ...B.sessionHooks
        };
        return delete G[Q], {
            ...B,
            sessionHooks: G
        }
    }), k(`Cleared all session hooks for session ${Q}`)
}
