var XD = U((RCZ, Oz2) => {
    var qW = Oz2.exports = dk(),
        Lz2 = CX0(),
        dI0, pI0;
    qW.codegen = tE2();
    qW.fetch = Az2();
    qW.path = Gz2();
    qW.fs = qW.inquire("fs");
    qW.toArray = function(Q) {
        if (Q) {
            var B = Object.keys(Q),
                G = Array(B.length),
                Z = 0;
            while (Z < B.length) G[Z] = Q[B[Z++]];
            return G
        }
        return []
    };
    qW.toObject = function(Q) {
        var B = {},
            G = 0;
        while (G < Q.length) {
            var Z = Q[G++],
                Y = Q[G++];
            if (Y !== void 0) B[Z] = Y
        }
        return B
    };
    var aU5 = /\\/g,
        oU5 = /"/g;
    qW.isReserved = function(Q) {
        return /^(?:do|if|in|for|let|new|try|var|case|else|enum|eval|false|null|this|true|void|with|break|catch|class|const|super|throw|while|yield|delete|export|import|public|return|static|switch|typeof|default|extends|finally|package|private|continue|debugger|function|arguments|interface|protected|implements|instanceof)$/.test(Q)
    };
    qW.safeProp = function(Q) {
        if (!/^[$\w_]+$/.test(Q) || qW.isReserved(Q)) return '["' + Q.replace(aU5, "\\\\").replace(oU5, "\\\"") + '"]';
        return "." + Q
    };
    qW.ucFirst = function(Q) {
        return Q.charAt(0).toUpperCase() + Q.substring(1)
    };
    var rU5 = /_([a-z])/g;
    qW.camelCase = function(Q) {
        return Q.substring(0, 1) + Q.substring(1).replace(rU5, function(B, G) {
            return G.toUpperCase()
        })
    };
    qW.compareFieldsById = function(Q, B) {
        return Q.id - B.id
    };
    qW.decorateType = function(Q, B) {
        if (Q.$type) {
            if (B && Q.$type.name !== B) qW.decorateRoot.remove(Q.$type), Q.$type.name = B, qW.decorateRoot.add(Q.$type);
            return Q.$type
        }
        if (!dI0) dI0 = zZ1();
        var G = new dI0(B || Q.name);
        return qW.decorateRoot.add(G), G.ctor = Q, Object.defineProperty(Q, "$type", {
            value: G,
            enumerable: !1
        }), Object.defineProperty(Q.prototype, "$type", {
            value: G,
            enumerable: !1
        }), G
    };
    var sU5 = 0;
    qW.decorateEnum = function(Q) {
        if (Q.$type) return Q.$type;
        if (!pI0) pI0 = cP();
        var B = new pI0("Enum" + sU5++, Q);
        return qW.decorateRoot.add(B), Object.defineProperty(Q, "$type", {
            value: B,
            enumerable: !1
        }), B
    };
    qW.setProperty = function(Q, B, G, Z) {
        function Y(J, X, I) {
            var W = X.shift();
            if (W === "__proto__" || W === "prototype") return J;
            if (X.length > 0) J[W] = Y(J[W] || {}, X, I);
            else {
                var K = J[W];
                if (K && Z) return J;
                if (K) I = [].concat(K).concat(I);
                J[W] = I
            }
            return J
        }
        if (typeof Q !== "object") throw TypeError("dst must be an object");
        if (!B) throw TypeError("path must be specified");
        return B = B.split("."), Y(Q, B, G)
    };
    Object.defineProperty(qW, "decorateRoot", {
        get: function() {
            return Lz2.decorated || (Lz2.decorated = new(wZ1()))
        }
    })
});
