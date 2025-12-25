function MK9() {
    if (!yY()) return;
    B3(async () => {
        try {
            let A = OD1();
            await LK9(A, {
                force: !0
            });
            let Q = Bp();
            if ((await eJ7(Q)).length === 0) await LK9(Q, {
                recursive: !0,
                force: !0
            })
        } catch {}
    })
}

