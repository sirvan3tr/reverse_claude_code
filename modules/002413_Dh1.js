var Dh1 = U((yAG, suQ) => {
    var cJ8 = LA("node:assert"),
        {
            ResponseStatusCodeError: nuQ
        } = o7(),
        {
            chunksDecode: auQ
        } = Hh1();
    async function lJ8({
        callback: A,
        body: Q,
        contentType: B,
        statusCode: G,
        statusMessage: Z,
        headers: Y
    }) {
        cJ8(Q);
        let J = [],
            X = 0;
        try {
            for await (let V of Q) if (J.push(V), X += V.length, X > 131072) {
                J = [], X = 0;
                break
            }
        } catch {
            J = [], X = 0
        }
        let I = `Response status code ${G}${Z?`: ${Z}`:""}`;
        if (G === 204 || !B || !X) {
            queueMicrotask(() => A(new nuQ(I, G, Y)));
            return
        }
        let W = Error.stackTraceLimit;
        Error.stackTraceLimit = 0;
        let K;
        try {
            if (ouQ(B)) K = JSON.parse(auQ(J, X));
            else if (ruQ(B)) K = auQ(J, X)
        } catch {} finally {
            Error.stackTraceLimit = W
        }
        queueMicrotask(() => A(new nuQ(I, G, Y, K)))
    }
    var ouQ = (A) => {
            return A.length > 15 && A[11] === "/" && A[0] === "a" && A[1] === "p" && A[2] === "p" && A[3] === "l" && A[4] === "i" && A[5] === "c" && A[6] === "a" && A[7] === "t" && A[8] === "i" && A[9] === "o" && A[10] === "n" && A[12] === "j" && A[13] === "s" && A[14] === "o" && A[15] === "n"
        },
        ruQ = (A) => {
            return A.length > 4 && A[4] === "/" && A[0] === "t" && A[1] === "e" && A[2] === "x" && A[3] === "t"
        };
    suQ.exports = {
        getResolveErrorBodyCallback: lJ8,
        isContentTypeApplicationJson: ouQ,
        isContentTypeText: ruQ
    }
});
