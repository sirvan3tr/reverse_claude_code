async function Q12(A, Q) {
    let B = kBA();
    if (!B) return k("No session token available for fetching session logs"), V3("error", "session_get_fail_no_token"), null;
    let G = {
            Authorization: `Bearer ${B}`
        },
        Z = await G12(A, Q, G);
    if (Z && Z.length > 0) {
        let Y = Z[Z.length - 1];
        if (Y && "uuid" in Y && Y.uuid) K50.set(A, Y.uuid)
    }
    return Z
}
