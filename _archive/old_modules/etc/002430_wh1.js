var wh1 = U((uAG, PmQ) => {
    var {
        UndiciError: RX8
    } = o7();
    class Uh1 extends RX8 {
        constructor(A) {
            super(A);
            Error.captureStackTrace(this, Uh1), this.name = "MockNotMatchedError", this.message = A || "The request does not match any registered mock dispatches", this.code = "UND_MOCK_ERR_MOCK_NOT_MATCHED"
        }
    }
    PmQ.exports = {
        MockNotMatchedError: Uh1
    }
});
