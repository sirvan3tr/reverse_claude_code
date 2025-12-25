async function ZFB(A) {
    if (xi1 || Pg.length === 0) return;
    if (A > 5) return;
    xi1 = !0;
    try {
        await GFB()
    } finally {
        if (xi1 = !1, Pg.length > 0) await new Promise((Q) => setTimeout(Q, 500)), ZFB(A + 1)
    }
}
