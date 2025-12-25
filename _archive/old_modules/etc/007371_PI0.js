var PI0 = U((qCZ, Fz2) => {
    Fz2.exports = bU5;
    var vU5 = cP(),
        jI0 = XD();

    function tR(A, Q) {
        return A.name + ": " + Q + (A.repeated && Q !== "array" ? "[]" : A.map && Q !== "object" ? "{k:" + A.keyType + "}" : "") + " expected"
    }

    function TI0(A, Q, B, G) {
        if (Q.resolvedType)
            if (Q.resolvedType instanceof vU5) {
                A("switch(%s){", G)("default:")("return%j", tR(Q, "enum value"));
                for (var Z = Object.keys(Q.resolvedType.values), Y = 0; Y < Z.length; ++Y) A("case %i:", Q.resolvedType.values[Z[Y]]);
                A("break")("}")
            } else A("{")("var e=types[%i].verify(%s);", B, G)("if(e)")("return%j+e", Q.name + ".")("}");
        else switch (Q.type) {
            case "int32":
            case "uint32":
            case "sint32":
            case "fixed32":
            case "sfixed32":
                A("if(!util.isInteger(%s))", G)("return%j", tR(Q, "integer"));
                break;
            case "int64":
            case "uint64":
            case "sint64":
            case "fixed64":
            case "sfixed64":
                A("if(!util.isInteger(%s)&&!(%s&&util.isInteger(%s.low)&&util.isInteger(%s.high)))", G, G, G, G)("return%j", tR(Q, "integer|Long"));
                break;
            case "float":
            case "double":
                A('if(typeof %s!=="number")', G)("return%j", tR(Q, "number"));
                break;
            case "bool":
                A('if(typeof %s!=="boolean")', G)("return%j", tR(Q, "boolean"));
                break;
            case "string":
                A("if(!util.isString(%s))", G)("return%j", tR(Q, "string"));
                break;
            case "bytes":
                A('if(!(%s&&typeof %s.length==="number"||util.isString(%s)))', G, G, G)("return%j", tR(Q, "buffer"));
                break
        }
        return A
    }

    function kU5(A, Q, B) {
        switch (Q.keyType) {
            case "int32":
            case "uint32":
            case "sint32":
            case "fixed32":
            case "sfixed32":
                A("if(!util.key32Re.test(%s))", B)("return%j", tR(Q, "integer key"));
                break;
            case "int64":
            case "uint64":
            case "sint64":
            case "fixed64":
            case "sfixed64":
                A("if(!util.key64Re.test(%s))", B)("return%j", tR(Q, "integer|Long key"));
                break;
            case "bool":
                A("if(!util.key2Re.test(%s))", B)("return%j", tR(Q, "boolean key"));
                break
        }
        return A
    }

    function bU5(A) {
        var Q = jI0.codegen(["m"], A.name + "$verify")('if(typeof m!=="object"||m===null)')("return%j", "object expected"),
            B = A.oneofsArray,
            G = {};
        if (B.length) Q("var p={}");
        for (var Z = 0; Z < A.fieldsArray.length; ++Z) {
            var Y = A._fieldsArray[Z].resolve(),
                J = "m" + jI0.safeProp(Y.name);
            if (Y.optional) Q("if(%s!=null&&m.hasOwnProperty(%j)){", J, Y.name);
            if (Y.map) Q("if(!util.isObject(%s))", J)("return%j", tR(Y, "object"))("var k=Object.keys(%s)", J)("for(var i=0;i<k.length;++i){"), kU5(Q, Y, "k[i]"), TI0(Q, Y, Z, J + "[k[i]]")("}");
            else if (Y.repeated) Q("if(!Array.isArray(%s))", J)("return%j", tR(Y, "array"))("for(var i=0;i<%s.length;++i){", J), TI0(Q, Y, Z, J + "[i]")("}");
            else {
                if (Y.partOf) {
                    var X = jI0.safeProp(Y.partOf.name);
                    if (G[Y.partOf.name] === 1) Q("if(p%s===1)", X)("return%j", Y.partOf.name + ": multiple values");
                    G[Y.partOf.name] = 1, Q("p%s=1", X)
                }
                TI0(Q, Y, Z, J)
            }
            if (Y.optional) Q("}")
        }
        return Q("return null")
    }
});
