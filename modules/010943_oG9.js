var oG9 = U((NtY, aG9) => {
    var iG9 = !0,
        nG9 = LA("zlib"),
        g37 = dG9();
    if (!nG9.deflateSync) iG9 = !1;
    var u37 = jL0(),
        m37 = lG9(),
        d37 = LL0(),
        p37 = OL0(),
        c37 = ML0();
    aG9.exports = function(A, Q) {
        if (!iG9) throw Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");
        let B;

        function G(M) {
            B = M
        }
        let Z;

        function Y(M) {
            Z = M
        }

        function J(M) {
            Z.transColor = M
        }

        function X(M) {
            Z.palette = M
        }

        function I() {
            Z.alpha = !0
        }
        let W;

        function K(M) {
            W = M
        }
        let V = [];

        function H(M) {
            V.push(M)
        }
        let D = new u37(A);
        if (new d37(Q, {
                read: D.read.bind(D),
                error: G,
                metadata: Y,
                gamma: K,
                palette: X,
                transColor: J,
                inflateData: H,
                simpleTransparency: I
            }).start(), D.process(), B) throw B;
        let E = Buffer.concat(V);
        V.length = 0;
        let z;
        if (Z.interlace) z = nG9.inflateSync(E);
        else {
            let R = ((Z.width * Z.bpp * Z.depth + 7 >> 3) + 1) * Z.height;
            z = g37(E, {
                chunkSize: R,
                maxLength: R
            })
        }
        if (E = null, !z || !z.length) throw Error("bad png - invalid inflate data response");
        let $ = m37.process(z, Z);
        E = null;
        let L = p37.dataToBitMap($, Z);
        $ = null;
        let N = c37(L, Z);
        return Z.data = N, Z.gamma = W || 0, Z
    }
});
