var pKQ = U((mKQ) => {
    Object.defineProperty(mKQ, "__esModule", {
        value: !0
    });
    mKQ.UPDATE_DETAIL_ERROR_MESSAGES = mKQ.createUpdateDetails = void 0;
    var Nk4 = (A, Q, B, G, Z, Y) => {
        return {
            duration: B,
            source: Q,
            success: A,
            error: G,
            sourceUrl: Z,
            warnings: Y
        }
    };
    mKQ.createUpdateDetails = Nk4;
    mKQ.UPDATE_DETAIL_ERROR_MESSAGES = {
        NO_NETWORK_DATA: "No data was returned from the network. This may be due to a network timeout if a timeout value was specified in the options or ad blocker error."
    }
});
