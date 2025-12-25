var _g2 = O(() => {
    K5();
    l5A();
    CZ();
    N0();
    SJ();
    c1();
    DB();
    ez0();
    Im();
    Ng2 = l(wg2(), 1);
    AC0 = class AC0 extends Error {
        constructor(A) {
            super(`Claude Code is unable to fetch from ${A}`);
            this.name = "DomainBlockedError"
        }
    };
    QC0 = class QC0 extends Error {
        constructor(A) {
            super(`Unable to verify if domain ${A} is safe to fetch. This may be due to network restrictions or enterprise security policies blocking claude.ai.`);
            this.name = "DomainCheckFailedError"
        }
    };
    qg2 = new hO({
        maxSize: Di5,
        sizeCalculation: (A) => Buffer.byteLength(A.content),
        ttl: Hi5
    })
});

