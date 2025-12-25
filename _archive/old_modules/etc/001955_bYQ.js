var bYQ = U((kYQ) => {
    Object.defineProperty(kYQ, "__esModule", {
        value: !0
    });
    var vYQ = CQ();

    function mM4(A, Q) {
        return vYQ.extractRequestData(A, {
            include: Q
        })
    }

    function dM4(A, Q, B = {}) {
        return vYQ.addRequestDataToEvent(A, Q, {
            include: B
        })
    }
    kYQ.extractRequestData = mM4;
    kYQ.parseRequest = dM4
});
