var l01 = U((VNG, zMB) => {
    var DW3 = new TextEncoder,
        FW3 = new TextDecoder("utf-8", {
            ignoreBOM: !0
        });

    function EW3(A) {
        return DW3.encode(A)
    }

    function zW3(A) {
        return FW3.decode(A)
    }
    zMB.exports = {
        utf8Encode: EW3,
        utf8DecodeWithoutBOM: zW3
    }
});
