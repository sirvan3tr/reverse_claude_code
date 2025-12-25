async function eA2(A, Q, B) {
    let G = kBA();
    if (!G) return k("No session token available for session persistence"), V3("error", "session_persist_fail_jwt_no_token"), !1;
    let Z = {
        Authorization: `Bearer ${G}`,
        "Content-Type": "application/json"
    };
    return await tA2(A)(Q, B, Z)
}
