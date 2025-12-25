var _I0 = U((wCZ, Dz2) => {
    Dz2.exports = yU5;
    var SU5 = cP(),
        nm = I9A(),
        Hz2 = XD();

    function xU5(A) {
        return "missing required '" + A.name + "'"
    }

    function yU5(A) {
        var Q = Hz2.codegen(["r", "l", "e"], A.name + "$decode")("if(!(r instanceof Reader))")("r=Reader.create(r)")("var c=l===undefined?r.len:r.pos+l,m=new this.ctor" + (A.fieldsArray.filter(function(X) {
                return X.map
            }).length ? ",k,value" : ""))("while(r.pos<c){")("var t=r.uint32()")("if(t===e)")("break")("switch(t>>>3){"),
            B = 0;
        for (; B < A.fieldsArray.length; ++B) {
            var G = A._fieldsArray[B].resolve(),
                Z = G.resolvedType instanceof SU5 ? "int32" : G.type,
                Y = "m" + Hz2.safeProp(G.name);
            if (Q("case %i: {", G.id), G.map) {
                if (Q("if(%s===util.emptyObject)", Y)("%s={}", Y)("var c2 = r.uint32()+r.pos"), nm.defaults[G.keyType] !== void 0) Q("k=%j", nm.defaults[G.keyType]);
                else Q("k=null");
                if (nm.defaults[Z] !== void 0) Q("value=%j", nm.defaults[Z]);
                else Q("value=null");
                if (Q("while(r.pos<c2){")("var tag2=r.uint32()")("switch(tag2>>>3){")("case 1: k=r.%s(); break", G.keyType)("case 2:"), nm.basic[Z] === void 0) Q("value=types[%i].decode(r,r.uint32())", B);
                else Q("value=r.%s()", Z);
                if (Q("break")("default:")("r.skipType(tag2&7)")("break")("}")("}"), nm.long[G.keyType] !== void 0) Q('%s[typeof k==="object"?util.longToHash(k):k]=value', Y);
                else Q("%s[k]=value", Y)
            } else if (G.repeated) {
                if (Q("if(!(%s&&%s.length))", Y, Y)("%s=[]", Y), nm.packed[Z] !== void 0) Q("if((t&7)===2){")("var c2=r.uint32()+r.pos")("while(r.pos<c2)")("%s.push(r.%s())", Y, Z)("}else");
                if (nm.basic[Z] === void 0) Q(G.delimited ? "%s.push(types[%i].decode(r,undefined,((t&~7)|4)))" : "%s.push(types[%i].decode(r,r.uint32()))", Y, B);
                else Q("%s.push(r.%s())", Y, Z)
            } else if (nm.basic[Z] === void 0) Q(G.delimited ? "%s=types[%i].decode(r,undefined,((t&~7)|4))" : "%s=types[%i].decode(r,r.uint32())", Y, B);
            else Q("%s=r.%s()", Y, Z);
            Q("break")("}")
        }
        Q("default:")("r.skipType(t&7)")("break")("}")("}");
        for (B = 0; B < A._fieldsArray.length; ++B) {
            var J = A._fieldsArray[B];
            if (J.required) Q("if(!m.hasOwnProperty(%j))", J.name)("throw util.ProtocolError(%j,{instance:m})", xU5(J))
        }
        return Q("return m")
    }
});
