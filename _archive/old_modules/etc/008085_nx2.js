var nx2 = U((ivZ, ix2) => {
    var Oh5 = /\.(jpeg|jpg|gif|png|bmp|ico)$/i;
    ix2.exports = {
        order: 400,
        allowEmpty: !0,
        canParse(A) {
            return Buffer.isBuffer(A.data) && Oh5.test(A.url)
        },
        parse(A) {
            if (Buffer.isBuffer(A.data)) return A.data;
            else return Buffer.from(A.data)
        }
    }
});
