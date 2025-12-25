function HkB(A, Q) {
    if (!A.state || !Q) throw A.state ? YQ(bn, "Cached State") : YQ(bn, "Server State");
    let B, G;
    try {
        B = decodeURIComponent(A.state)
    } catch (Z) {
        throw YQ(uT, A.state)
    }
    try {
        G = decodeURIComponent(Q)
    } catch (Z) {
        throw YQ(uT, A.state)
    }
    if (B !== G) throw YQ(XQA);
    if (A.error || A.error_description || A.suberror) {
        let Z = gw3(A);
        if (iB1(A.error, A.error_description, A.suberror)) throw new cN(A.error || "", A.error_description, A.suberror, A.timestamp || "", A.trace_id || "", A.correlation_id || "", A.claims || "", Z);
        throw new cC(A.error || "", A.error_description, A.suberror, Z)
    }
}

