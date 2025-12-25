function IYA() {
    let A = "ground",
        Q = "";
    return {
        feed(B) {
            let G = sJB(B, A, Q, !1);
            return A = G.state.state, Q = G.state.buffer, G.tokens
        },
        flush() {
            let B = sJB("", A, Q, !0);
            return A = B.state.state, Q = B.state.buffer, B.tokens
        },
        reset() {
            A = "ground", Q = ""
        },
        buffer() {
            return Q
        }
    }
}

