var nV9 = O(() => {
    HQ();
    aN();
    lV9();
    fyA();
    xyA();
    IL();
    EB();
    aN();
    WW7 = /^#\s*MAGIC\s+DOC:\s*(.+)$/im, KW7 = /^[_*](.+?)[_*]\s*$/m, mD1 = new Map;
    W$J = Gi(async function(A) {
        let {
            messages: Q,
            querySource: B
        } = A;
        if (B !== "repl_main_thread") return;
        if (EbA(Q)) return;
        if (mD1.size === 0) return;
        for (let Y of Array.from(mD1.values())) await DW7(Y, A)
    })
});

