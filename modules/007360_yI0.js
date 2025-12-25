var yI0 = U((zz2) => {
    var Ez2 = zz2,
        oSA = cP(),
        ak = XD();

    function SI0(A, Q, B, G) {
        var Z = !1;
        if (Q.resolvedType)
            if (Q.resolvedType instanceof oSA) {
                A("switch(d%s){", G);
                for (var Y = Q.resolvedType.values, J = Object.keys(Y), X = 0; X < J.length; ++X) {
                    if (Y[J[X]] === Q.typeDefault && !Z) {
                        if (A("default:")('if(typeof(d%s)==="number"){m%s=d%s;break}', G, G, G), !Q.repeated) A("break");
                        Z = !0
                    }
                    A("case%j:", J[X])("case %i:", Y[J[X]])("m%s=%j", G, Y[J[X]])("break")
                }
                A("}")
            } else A('if(typeof d%s!=="object")', G)("throw TypeError(%j)", Q.fullName + ": object expected")("m%s=types[%i].fromObject(d%s)", G, B, G);
        else {
            var I = !1;
            switch (Q.type) {
                case "double":
                case "float":
                    A("m%s=Number(d%s)", G, G);
                    break;
                case "uint32":
                case "fixed32":
                    A("m%s=d%s>>>0", G, G);
                    break;
                case "int32":
                case "sint32":
                case "sfixed32":
                    A("m%s=d%s|0", G, G);
                    break;
                case "uint64":
                    I = !0;
                case "int64":
                case "sint64":
                case "fixed64":
                case "sfixed64":
                    A("if(util.Long)")("(m%s=util.Long.fromValue(d%s)).unsigned=%j", G, G, I)('else if(typeof d%s==="string")', G)("m%s=parseInt(d%s,10)", G, G)('else if(typeof d%s==="number")', G)("m%s=d%s", G, G)('else if(typeof d%s==="object")', G)("m%s=new util.LongBits(d%s.low>>>0,d%s.high>>>0).toNumber(%s)", G, G, G, I ? "true" : "");
                    break;
                case "bytes":
                    A('if(typeof d%s==="string")', G)("util.base64.decode(d%s,m%s=util.newBuffer(util.base64.length(d%s)),0)", G, G, G)("else if(d%s.length >= 0)", G)("m%s=d%s", G, G);
                    break;
                case "string":
                    A("m%s=String(d%s)", G, G);
                    break;
                case "bool":
                    A("m%s=Boolean(d%s)", G, G);
                    break
            }
        }
        return A
    }
    Ez2.fromObject = function(Q) {
        var B = Q.fieldsArray,
            G = ak.codegen(["d"], Q.name + "$fromObject")("if(d instanceof this.ctor)")("return d");
        if (!B.length) return G("return new this.ctor");
        G("var m=new this.ctor");
        for (var Z = 0; Z < B.length; ++Z) {
            var Y = B[Z].resolve(),
                J = ak.safeProp(Y.name);
            if (Y.map) G("if(d%s){", J)('if(typeof d%s!=="object")', J)("throw TypeError(%j)", Y.fullName + ": object expected")("m%s={}", J)("for(var ks=Object.keys(d%s),i=0;i<ks.length;++i){", J), SI0(G, Y, Z, J + "[ks[i]]")("}")("}");
            else if (Y.repeated) G("if(d%s){", J)("if(!Array.isArray(d%s))", J)("throw TypeError(%j)", Y.fullName + ": array expected")("m%s=[]", J)("for(var i=0;i<d%s.length;++i){", J), SI0(G, Y, Z, J + "[i]")("}")("}");
            else {
                if (!(Y.resolvedType instanceof oSA)) G("if(d%s!=null){", J);
                if (SI0(G, Y, Z, J), !(Y.resolvedType instanceof oSA)) G("}")
            }
        }
        return G("return m")
    };

    function xI0(A, Q, B, G) {
        if (Q.resolvedType)
            if (Q.resolvedType instanceof oSA) A("d%s=o.enums===String?(types[%i].values[m%s]===undefined?m%s:types[%i].values[m%s]):m%s", G, B, G, G, B, G, G);
            else A("d%s=types[%i].toObject(m%s,o)", G, B, G);
        else {
            var Z = !1;
            switch (Q.type) {
                case "double":
                case "float":
                    A("d%s=o.json&&!isFinite(m%s)?String(m%s):m%s", G, G, G, G);
                    break;
                case "uint64":
                    Z = !0;
                case "int64":
                case "sint64":
                case "fixed64":
                case "sfixed64":
                    A('if(typeof m%s==="number")', G)("d%s=o.longs===String?String(m%s):m%s", G, G, G)("else")("d%s=o.longs===String?util.Long.prototype.toString.call(m%s):o.longs===Number?new util.LongBits(m%s.low>>>0,m%s.high>>>0).toNumber(%s):m%s", G, G, G, G, Z ? "true" : "", G);
                    break;
                case "bytes":
                    A("d%s=o.bytes===String?util.base64.encode(m%s,0,m%s.length):o.bytes===Array?Array.prototype.slice.call(m%s):m%s", G, G, G, G, G);
                    break;
                default:
                    A("d%s=m%s", G, G);
                    break
            }
        }
        return A
    }
    Ez2.toObject = function(Q) {
        var B = Q.fieldsArray.slice().sort(ak.compareFieldsById);
        if (!B.length) return ak.codegen()("return {}");
        var G = ak.codegen(["m", "o"], Q.name + "$toObject")("if(!o)")("o={}")("var d={}"),
            Z = [],
            Y = [],
            J = [],
            X = 0;
        for (; X < B.length; ++X)
            if (!B[X].partOf)(B[X].resolve().repeated ? Z : B[X].map ? Y : J).push(B[X]);
        if (Z.length) {
            G("if(o.arrays||o.defaults){");
            for (X = 0; X < Z.length; ++X) G("d%s=[]", ak.safeProp(Z[X].name));
            G("}")
        }
        if (Y.length) {
            G("if(o.objects||o.defaults){");
            for (X = 0; X < Y.length; ++X) G("d%s={}", ak.safeProp(Y[X].name));
            G("}")
        }
        if (J.length) {
            G("if(o.defaults){");
            for (X = 0; X < J.length; ++X) {
                var I = J[X],
                    W = ak.safeProp(I.name);
                if (I.resolvedType instanceof oSA) G("d%s=o.enums===String?%j:%j", W, I.resolvedType.valuesById[I.typeDefault], I.typeDefault);
                else if (I.long) G("if(util.Long){")("var n=new util.Long(%i,%i,%j)", I.typeDefault.low, I.typeDefault.high, I.typeDefault.unsigned)("d%s=o.longs===String?n.toString():o.longs===Number?n.toNumber():n", W)("}else")("d%s=o.longs===String?%j:%i", W, I.typeDefault.toString(), I.typeDefault.toNumber());
                else if (I.bytes) {
                    var K = "[" + Array.prototype.slice.call(I.typeDefault).join(",") + "]";
                    G("if(o.bytes===String)d%s=%j", W, String.fromCharCode.apply(String, I.typeDefault))("else{")("d%s=%s", W, K)("if(o.bytes!==Array)d%s=util.newBuffer(d%s)", W, W)("}")
                } else G("d%s=%j", W, I.typeDefault)
            }
            G("}")
        }
        var V = !1;
        for (X = 0; X < B.length; ++X) {
            var I = B[X],
                H = Q._fieldsArray.indexOf(I),
                W = ak.safeProp(I.name);
            if (I.map) {
                if (!V) V = !0, G("var ks2");
                G("if(m%s&&(ks2=Object.keys(m%s)).length){", W, W)("d%s={}", W)("for(var j=0;j<ks2.length;++j){"), xI0(G, I, H, W + "[ks2[j]]")("}")
            } else if (I.repeated) G("if(m%s&&m%s.length){", W, W)("d%s=[]", W)("for(var j=0;j<m%s.length;++j){", W), xI0(G, I, H, W + "[j]")("}");
            else if (G("if(m%s!=null&&m.hasOwnProperty(%j)){", W, I.name), xI0(G, I, H, W), I.partOf) G("if(o.oneofs)")("d%s=%j", ak.safeProp(I.partOf.name), I.name);
            G("}")
        }
        return G("return d")
    }
});
