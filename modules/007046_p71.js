var p71 = O(() => {
    jv();
    c1();
    J9();
    WK();
    V2();
    N0();
    nR();
    Sm1();
    QSA();
    EB();
    gKA();
    AB();
    _o = class _o extends Error {
        originalError;
        retryContext;
        constructor(A, Q) {
            let B = A instanceof Error ? A.message : String(A);
            super(B);
            this.originalError = A;
            this.retryContext = Q;
            if (this.name = "RetryError", A instanceof Error && A.stack) this.stack = A.stack
        }
    };
    m71 = class m71 extends Error {
        originalModel;
        fallbackModel;
        constructor(A, Q) {
            super(`Model fallback triggered: ${A} -> ${Q}`);
            this.originalModel = A;
            this.fallbackModel = Q;
            this.name = "FallbackTriggeredError"
        }
    }
});

