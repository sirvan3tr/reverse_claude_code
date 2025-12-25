var i9 = O(() => {
    c1();
    Q0();
    FY();
    N0();
    HS0();
    yx();
    K2();
    e2();
    HQ();
    ws0();
    NY();
    G3();
    lY();
    vK9 = l(EU1(), 1);
    fZ2 = W0(async () => {
        let A = r9();
        setTimeout(() => {
            A.abort()
        }, 1000);
        let Q = await Dp0(t1(), A.signal, 15),
            B = 0;
        for (let G of Q)
            if (x2A(G) === "CRLF") B++;
        return B > 3 ? "CRLF" : "LF"
    });
    MD1 = LE1("claude-cli");
    Mx = {
        baseLogs: () => xFA(MD1.cache, RD1(jA().cwd())),
        errors: () => xFA(MD1.cache, RD1(jA().cwd()), "errors"),
        messages: () => xFA(MD1.cache, RD1(jA().cwd()), "messages"),
        mcpLogs: (A) => xFA(MD1.cache, RD1(jA().cwd()), `mcp-logs-${bc(A)}`)
    }
});
