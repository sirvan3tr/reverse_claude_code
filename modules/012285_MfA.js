class MfA extends Error {
    constructor(A) {
        super(A);
        this.name = "ConnectionFailedError"
    }
}
