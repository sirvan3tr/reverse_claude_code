var px2 = U((cvZ, dx2) => {
    var {
        ParserError: Uh5
    } = YS(), wh5 = BF0(), {
        JSON_SCHEMA: qh5
    } = BF0();
    dx2.exports = {
        order: 200,
        allowEmpty: !0,
        canParse: [".yaml", ".yml", ".json"],
        async parse(A) {
            let Q = A.data;
            if (Buffer.isBuffer(Q)) Q = Q.toString();
            if (typeof Q === "string") try {
                return wh5.load(Q, {
                    schema: qh5
                })
            } catch (B) {
                throw new Uh5(B.message, A.url)
            } else return Q
        }
    }
});
