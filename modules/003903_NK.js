var NK = O(() => {
    e2();
    u6();
    Q0();
    K2();
    N0();
    gN = W0(async () => {
        let {
            code: A
        } = await WQ("git", ["rev-parse", "--is-inside-work-tree"]);
        return A === 0
    })
});

