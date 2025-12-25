async function MEB(A, Q, B) {
    if (!E8) return FB("No config available, denying network request"), !1;
    for (let G of E8.network.deniedDomains)
        if (NEB(Q, G)) return FB(`Denied by config rule: ${Q}:${A}`), !1;
    for (let G of E8.network.allowedDomains)
        if (NEB(Q, G)) return FB(`Allowed by config rule: ${Q}:${A}`), !0;
    if (!B) return FB(`No matching config rule, denying: ${Q}:${A}`), !1;
    FB(`No matching config rule, asking user: ${Q}:${A}`);
    try {
        if (await B({
                host: Q,
                port: A
            })) return FB(`User allowed: ${Q}:${A}`), !0;
        else return FB(`User denied: ${Q}:${A}`), !1
    } catch (G) {
        return FB(`Error in permission callback: ${G}`, {
            level: "error"
        }), !1
    }
}
