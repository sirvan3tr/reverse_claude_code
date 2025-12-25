function uT3(A) {
    if (A.type === "stream_event") return;
    let Q = A.message.model,
        B = A.message.usage,
        G = zrA(Q, B);
    HrA(G, B, Q)
}

