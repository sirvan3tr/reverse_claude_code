class RmB {
    constructor(A, Q) {
        this.credentialName = A, this.credentialUnavailableErrorMessage = Q
    }
    getToken() {
        return h00.getToken.info(`Skipping ${this.credentialName}, reason: ${this.credentialUnavailableErrorMessage}`), Promise.resolve(null)
    }
}
