async function WP() {
    let A = t1();
    if (MTA.has(A)) return MTA.get(A) ?? null;
    try {
        let Q = await H11();
        if (k(`Git remote URL: ${Q}`), !Q) return k("No git remote URL found"), MTA.set(A, null), null;
        let B = bBA(Q);
        return k(`Parsed repository: ${B} from URL: ${Q}`), MTA.set(A, B), B
    } catch (Q) {
        return k(`Error detecting repository: ${Q}`), MTA.set(A, null), null
    }
}

