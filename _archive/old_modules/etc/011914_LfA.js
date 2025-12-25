var LfA = U((xX7) => {
    class fM0 extends Error {
        constructor(A, Q, B) {
            super(B);
            Error.captureStackTrace(this, this.constructor), this.name = this.constructor.name, this.code = Q, this.exitCode = A, this.nestedError = void 0
        }
    }
    class mK9 extends fM0 {
        constructor(A) {
            super(1, "commander.invalidArgument", A);
            Error.captureStackTrace(this, this.constructor), this.name = this.constructor.name
        }
    }
    xX7.CommanderError = fM0;
    xX7.InvalidArgumentError = mK9
});
