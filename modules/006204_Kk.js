var Kk = O(() => {
    cY();
    V2();
    K5();
    AN();
    c1();
    Q0();
    fBA();
    o2();
    nA2 = [2000, 4000, 8000, 16000], I50 = nA2.length;
    Ls3 = d2.object({
        id: d2.string(),
        title: d2.string(),
        description: d2.string(),
        status: d2.enum(["idle", "working", "waiting", "completed", "archived", "cancelled", "rejected"]),
        repo: d2.object({
            name: d2.string(),
            owner: d2.object({
                login: d2.string()
            }),
            default_branch: d2.string().optional()
        }).nullable(),
        turns: d2.array(d2.string()),
        created_at: d2.string(),
        updated_at: d2.string()
    }), rBZ = d2.array(Ls3)
});
