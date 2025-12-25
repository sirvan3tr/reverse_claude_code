var eG9 = U((LtY, tG9) => {
    var rG9 = !0,
        sG9 = LA("zlib");
    if (!sG9.deflateSync) rG9 = !1;
    var l37 = XFA(),
        i37 = _L0();
    tG9.exports = function(A, Q) {
        if (!rG9) throw Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");
        let G = new i37(Q || {}),
            Z = [];
        if (Z.push(Buffer.from(l37.PNG_SIGNATURE)), Z.push(G.packIHDR(A.width, A.height)), A.gamma) Z.push(G.packGAMA(A.gamma));
        let Y = G.filterData(A.data, A.width, A.height),
            J = sG9.deflateSync(Y, G.getDeflateOptions());
        if (Y = null, !J || !J.length) throw Error("bad png - invalid compressed data response");
        return Z.push(G.packIDAT(J)), Z.push(G.packIEND()), Buffer.concat(Z)
    }
});
