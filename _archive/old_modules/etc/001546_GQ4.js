function GQ4(A, Q, B) {
    if (!o1.isObject(A)) throw TypeError("target must be an object");
    Q = Q || new($mA || FormData), B = o1.toFlatObject(B, {
        metaTokens: !0,
        dots: !1,
        indexes: !1
    }, !1, function(E, z) {
        return !o1.isUndefined(z[E])
    });
    let G = B.metaTokens,
        Z = B.visitor || K,
        Y = B.dots,
        J = B.indexes,
        I = (B.Blob || typeof Blob < "u" && Blob) && o1.isSpecCompliantForm(Q);
    if (!o1.isFunction(Z)) throw TypeError("visitor must be a function");

    function W(F) {
        if (F === null) return "";
        if (o1.isDate(F)) return F.toISOString();
        if (!I && o1.isBlob(F)) throw new Y2("Blob is not supported. Use a Buffer instead.");
        if (o1.isArrayBuffer(F) || o1.isTypedArray(F)) return I && typeof Blob === "function" ? new Blob([F]) : Buffer.from(F);
        return F
    }

    function K(F, E, z) {
        let $ = F;
        if (F && !z && typeof F === "object") {
            if (o1.endsWith(E, "{}")) E = G ? E : E.slice(0, -2), F = JSON.stringify(F);
            else if (o1.isArray(F) && QQ4(F) || (o1.isFileList(F) || o1.endsWith(E, "[]")) && ($ = o1.toArray(F))) return E = u0Q(E), $.forEach(function(N, M) {
                !(o1.isUndefined(N) || N === null) && Q.append(J === !0 ? g0Q([E], M, Y) : J === null ? E : E + "[]", W(N))
            }), !1
        }
        if (zw1(F)) return !0;
        return Q.append(g0Q(z, E, Y), W(F)), !1
    }
    let V = [],
        H = Object.assign(BQ4, {
            defaultVisitor: K,
            convertValue: W,
            isVisitable: zw1
        });

    function D(F, E) {
        if (o1.isUndefined(F)) return;
        if (V.indexOf(F) !== -1) throw Error("Circular reference detected in " + E.join("."));
        V.push(F), o1.forEach(F, function($, L) {
            if ((!(o1.isUndefined($) || $ === null) && Z.call(Q, $, o1.isString(L) ? L.trim() : L, E, H)) === !0) D($, E ? E.concat(L) : [L])
        }), V.pop()
    }
    if (!o1.isObject(A)) throw TypeError("data must be an object");
    return D(A), Q
}
