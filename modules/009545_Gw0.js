var Gw0 = O(() => {
    FQ();
    n5();
    K2();
    CZ();
    u6();
    c1();
    e2();
    guA();
    NK();
    rs2 = W0(() => {
        let A = dG(),
            Q = A.exampleFiles?.length ? Je(A.exampleFiles) : "<filepath>",
            B = ["fix lint errors", "fix typecheck errors", `how does ${Q} work?`, `refactor ${Q}`, "how do I log an error?", `edit ${Q} to...`, `write a test for ${Q}`, "create a util logging.py that..."];
        return `Try "${Je(B)}"`
    }), ss2 = W0(async () => {
        let A = dG(),
            Q = Date.now(),
            B = A.exampleFilesGeneratedAt ?? 0;
        if (Q - B > h17) A.exampleFiles = [];
        if (!A.exampleFiles?.length) f17().then((G) => {
            if (G.length) hZ((Z) => ({
                ...Z,
                exampleFiles: G,
                exampleFilesGeneratedAt: Date.now()
            }))
        })
    })
});

