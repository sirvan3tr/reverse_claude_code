var TS2 = U((LvZ, jS2) => {
    var {
        ParserError: xk5
    } = YS();
    jS2.exports = {
        order: 100,
        allowEmpty: !0,
        canParse: ".json",
        async parse(A) {
            let Q = A.data;
            if (Buffer.isBuffer(Q)) Q = Q.toString();
            if (typeof Q === "string")
                if (Q.trim().length === 0) return;
                else try {
                    return JSON.parse(Q)
                } catch (B) {
                    throw new xk5(B.message, A.url)
                } else return Q
        }
    }
});
