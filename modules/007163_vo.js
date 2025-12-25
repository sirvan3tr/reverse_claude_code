async function vo(A, Q) {
    try {
        let B = null,
            G = null,
            Z;
        if (A === void 0) B = await $12(0);
        else if (Q) {
            G = [];
            for (let J of await kc(Q)) {
                if (J.type === "assistant" || J.type === "user") {
                    let X = fI5(J);
                    if (X) G.push(X)
                }
                Z = J.session_id
            }
        } else if (typeof A === "string") B = await U50(A), Z = A;
        else B = A;
        if (!B && !G) return null;
        if (B) {
            if (RR(B)) B = await HP(B);
            if (o71(B), I91(B), V71(B), !Z) Z = rJ(B);
            G = B.messages
        }
        G = zSA(G);
        let Y = await KL("resume", Z);
        return G.push(...Y), {
            messages: G,
            fileHistorySnapshots: B?.fileHistorySnapshots,
            sessionId: Z
        }
    } catch (B) {
        throw t(B), B
    }
}

