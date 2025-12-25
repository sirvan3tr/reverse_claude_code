function Kc1(A) {
    function Q(Z, Y, J) {
        let X = Z[Y];
        Z[Y] = function() {
            for (var I = arguments.length, W = Array(I), K = 0; K < I; K++) W[K] = arguments[K];
            return J.call(this, X, ...W)
        }
    }
    for (let Z of ["setPosition", "setMargin", "setFlexBasis", "setWidth", "setHeight", "setMinWidth", "setMinHeight", "setMaxWidth", "setMaxHeight", "setPadding", "setGap"]) {
        let Y = {
            [tj.Point]: A.Node.prototype[Z],
            [tj.Percent]: A.Node.prototype[`${Z}Percent`],
            [tj.Auto]: A.Node.prototype[`${Z}Auto`]
        };
        Q(A.Node.prototype, Z, function(J) {
            for (var X = arguments.length, I = Array(X > 1 ? X - 1 : 0), W = 1; W < X; W++) I[W - 1] = arguments[W];
            let K = I.pop(),
                V, H;
            if (K === "auto") V = tj.Auto, H = void 0;
            else if (typeof K === "object") V = K.unit, H = K.valueOf();
            else if (V = typeof K === "string" && K.endsWith("%") ? tj.Percent : tj.Point, H = parseFloat(K), K !== void 0 && !Number.isNaN(K) && Number.isNaN(H)) throw Error(`Invalid value ${K} for ${Z}`);
            if (!Y[V]) throw Error(`Failed to execute "${Z}": Unsupported unit '${K}'`);
            if (H !== void 0) return Y[V].call(this, ...I, H);
            else return Y[V].call(this, ...I)
        })
    }

    function B(Z) {
        return A.MeasureCallback.implement({
            measure: function() {
                let {
                    width: Y,
                    height: J
                } = Z(...arguments);
                return {
                    width: Y ?? NaN,
                    height: J ?? NaN
                }
            }
        })
    }
    Q(A.Node.prototype, "setMeasureFunc", function(Z, Y) {
        if (Y) return Z.call(this, B(Y));
        else return this.unsetMeasureFunc()
    });

    function G(Z) {
        return A.DirtiedCallback.implement({
            dirtied: Z
        })
    }
    return Q(A.Node.prototype, "setDirtiedFunc", function(Z, Y) {
        Z.call(this, G(Y))
    }), Q(A.Config.prototype, "free", function() {
        A.Config.destroy(this)
    }), Q(A.Node, "create", (Z, Y) => {
        return Y ? A.Node.createWithConfig(Y) : A.Node.createDefault()
    }), Q(A.Node.prototype, "free", function() {
        A.Node.destroy(this)
    }), Q(A.Node.prototype, "freeRecursive", function() {
        for (let Z = 0, Y = this.getChildCount(); Z < Y; ++Z) this.getChild(0).freeRecursive();
        this.free()
    }), Q(A.Node.prototype, "calculateLayout", function(Z) {
        let Y = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : NaN,
            J = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : NaN,
            X = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : m1A.LTR;
        return Z.call(this, Y, J, X)
    }), {
        Config: A.Config,
        Node: A.Node,
        ...EJB
    }
}
