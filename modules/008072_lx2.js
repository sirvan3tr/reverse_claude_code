var lx2 = U((lvZ, cx2) => {
    var {
        ParserError: Nh5
    } = YS(), Lh5 = /\.(txt|htm|html|md|xml|js|min|map|css|scss|less|svg)$/i;
    cx2.exports = {
        order: 300,
        allowEmpty: !0,
        encoding: "utf8",
        canParse(A) {
            return (typeof A.data === "string" || Buffer.isBuffer(A.data)) && Lh5.test(A.url)
        },
        parse(A) {
            if (typeof A.data === "string") return A.data;
            else if (Buffer.isBuffer(A.data)) return A.data.toString(this.encoding);
            else throw new Nh5("data is not text", A.url)
        }
    }
});
