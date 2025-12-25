var K92 = U((R8Z, W92) => {
    var eQ5 = ["B", "kB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"],
        AB5 = ["B", "kiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"],
        QB5 = ["b", "kbit", "Mbit", "Gbit", "Tbit", "Pbit", "Ebit", "Zbit", "Ybit"],
        BB5 = ["b", "kibit", "Mibit", "Gibit", "Tibit", "Pibit", "Eibit", "Zibit", "Yibit"],
        I92 = (A, Q, B) => {
            let G = A;
            if (typeof Q === "string" || Array.isArray(Q)) G = A.toLocaleString(Q, B);
            else if (Q === !0 || B !== void 0) G = A.toLocaleString(void 0, B);
            return G
        };
    W92.exports = (A, Q) => {
        if (!Number.isFinite(A)) throw TypeError(`Expected a finite number, got ${typeof A}: ${A}`);
        Q = Object.assign({
            bits: !1,
            binary: !1
        }, Q);
        let B = Q.bits ? Q.binary ? BB5 : QB5 : Q.binary ? AB5 : eQ5;
        if (Q.signed && A === 0) return ` 0 ${B[0]}`;
        let G = A < 0,
            Z = G ? "-" : Q.signed ? "+" : "";
        if (G) A = -A;
        let Y;
        if (Q.minimumFractionDigits !== void 0) Y = {
            minimumFractionDigits: Q.minimumFractionDigits
        };
        if (Q.maximumFractionDigits !== void 0) Y = Object.assign({
            maximumFractionDigits: Q.maximumFractionDigits
        }, Y);
        if (A < 1) {
            let W = I92(A, Q.locale, Y);
            return Z + W + " " + B[0]
        }
        let J = Math.min(Math.floor(Q.binary ? Math.log(A) / Math.log(1024) : Math.log10(A) / 3), B.length - 1);
        if (A /= Math.pow(Q.binary ? 1024 : 1000, J), !Y) A = A.toPrecision(3);
        let X = I92(Number(A), Q.locale, Y),
            I = B[J];
        return Z + X + " " + I
    }
});
