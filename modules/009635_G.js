function _G(A) {
    if (!hkA) return;
    let Q = Ew0();
    if (Q.mark(A), Fw0.set(A, process.memoryUsage()), A === "query_first_chunk_received" && Dw0 === null) {
        let B = Q.getEntriesByType("mark");
        if (B.length > 0) Dw0 = B[B.length - 1]?.startTime ?? 0
    }
}

