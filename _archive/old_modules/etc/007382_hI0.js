var hI0 = U((xCZ, kz2) => {
    kz2.exports = Jw5;
    var Yw5 = cP(),
        iI0 = I9A(),
        nI0 = XD();

    function vz2(A, Q, B, G) {
        return Q.delimited ? A("types[%i].encode(%s,w.uint32(%i)).uint32(%i)", B, G, (Q.id << 3 | 3) >>> 0, (Q.id << 3 | 4) >>> 0) : A("types[%i].encode(%s,w.uint32(%i).fork()).ldelim()", B, G, (Q.id << 3 | 2) >>> 0)
    }

    function Jw5(A) {
        var Q = nI0.codegen(["m", "w"], A.name + "$encode")("if(!w)")("w=Writer.create()"),
            B, G, Z = A.fieldsArray.slice().sort(nI0.compareFieldsById);
        for (var B = 0; B < Z.length; ++B) {
            var Y = Z[B].resolve(),
                J = A._fieldsArray.indexOf(Y),
                X = Y.resolvedType instanceof Yw5 ? "int32" : Y.type,
                I = iI0.basic[X];
            if (G = "m" + nI0.safeProp(Y.name), Y.map) {
                if (Q("if(%s!=null&&Object.hasOwnProperty.call(m,%j)){", G, Y.name)("for(var ks=Object.keys(%s),i=0;i<ks.length;++i){", G)("w.uint32(%i).fork().uint32(%i).%s(ks[i])", (Y.id << 3 | 2) >>> 0, 8 | iI0.mapKey[Y.keyType], Y.keyType), I === void 0) Q("types[%i].encode(%s[ks[i]],w.uint32(18).fork()).ldelim().ldelim()", J, G);
                else Q(".uint32(%i).%s(%s[ks[i]]).ldelim()", 16 | I, X, G);
                Q("}")("}")
            } else if (Y.repeated) {
                if (Q("if(%s!=null&&%s.length){", G, G), Y.packed && iI0.packed[X] !== void 0) Q("w.uint32(%i).fork()", (Y.id << 3 | 2) >>> 0)("for(var i=0;i<%s.length;++i)", G)("w.%s(%s[i])", X, G)("w.ldelim()");
                else if (Q("for(var i=0;i<%s.length;++i)", G), I === void 0) vz2(Q, Y, J, G + "[i]");
                else Q("w.uint32(%i).%s(%s[i])", (Y.id << 3 | I) >>> 0, X, G);
                Q("}")
            } else {
                if (Y.optional) Q("if(%s!=null&&Object.hasOwnProperty.call(m,%j))", G, Y.name);
                if (I === void 0) vz2(Q, Y, J, G);
                else Q("w.uint32(%i).%s(%s)", (Y.id << 3 | I) >>> 0, X, G)
            }
        }
        return Q("return w")
    }
});
