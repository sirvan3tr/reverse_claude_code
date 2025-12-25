async function tI9() {
    let A = rI9();
    if (A.length === 0) return;
    await pO0(async () => {
        let Q = cO0(),
            B = lO0();
        if (Q.lastComputedDate === B) {
            k("Stats cache is up to date");
            return
        }
        if (!Q.lastComputedDate) {
            k("Stats cache empty, processing all historical data in background");
            let G = await ZfA(A, {
                toDate: B
            });
            if (G.sessionStats.length > 0) {
                let Z = GfA(Q, G, B);
                X6A(Z), k(`Stats cache updated with ${G.sessionStats.length} sessions`)
            }
        } else if (wFA(Q.lastComputedDate, B)) {
            let G = eI9(Q.lastComputedDate);
            k(`Stats cache stale (${Q.lastComputedDate}), processing ${G} to ${B} in background`);
            let Z = await ZfA(A, {
                fromDate: G,
                toDate: B
            });
            if (Z.sessionStats.length > 0 || Z.dailyActivity.length > 0) {
                let Y = GfA(Q, Z, B);
                X6A(Y), k(`Stats cache updated with ${Z.sessionStats.length} new sessions`)
            } else {
                let Y = {
                    ...Q,
                    lastComputedDate: B
                };
                X6A(Y), k("Stats cache lastComputedDate updated (no new data)")
            }
        }
    })
}

