var m8 = U((Ow) => {
    Object.defineProperty(Ow, "__esModule", {
        value: !0
    });
    Ow.or = Ow.and = Ow.not = Ow.CodeGen = Ow.operators = Ow.varKinds = Ow.ValueScopeName = Ow.ValueScope = Ow.Scope = Ow.Name = Ow.regexpCode = Ow.stringify = Ow.getProperty = Ow.nil = Ow.strConcat = Ow.str = Ow._ = void 0;
    var P5 = ljA(),
        QP = v80(),
        Na = ljA();
    Object.defineProperty(Ow, "_", {
        enumerable: !0,
        get: function() {
            return Na._
        }
    });
    Object.defineProperty(Ow, "str", {
        enumerable: !0,
        get: function() {
            return Na.str
        }
    });
    Object.defineProperty(Ow, "strConcat", {
        enumerable: !0,
        get: function() {
            return Na.strConcat
        }
    });
    Object.defineProperty(Ow, "nil", {
        enumerable: !0,
        get: function() {
            return Na.nil
        }
    });
    Object.defineProperty(Ow, "getProperty", {
        enumerable: !0,
        get: function() {
            return Na.getProperty
        }
    });
    Object.defineProperty(Ow, "stringify", {
        enumerable: !0,
        get: function() {
            return Na.stringify
        }
    });
    Object.defineProperty(Ow, "regexpCode", {
        enumerable: !0,
        get: function() {
            return Na.regexpCode
        }
    });
    Object.defineProperty(Ow, "Name", {
        enumerable: !0,
        get: function() {
            return Na.Name
        }
    });
    var y61 = v80();
    Object.defineProperty(Ow, "Scope", {
        enumerable: !0,
        get: function() {
            return y61.Scope
        }
    });
    Object.defineProperty(Ow, "ValueScope", {
        enumerable: !0,
        get: function() {
            return y61.ValueScope
        }
    });
    Object.defineProperty(Ow, "ValueScopeName", {
        enumerable: !0,
        get: function() {
            return y61.ValueScopeName
        }
    });
    Object.defineProperty(Ow, "varKinds", {
        enumerable: !0,
        get: function() {
            return y61.varKinds
        }
    });
    Ow.operators = {
        GT: new P5._Code(">"),
        GTE: new P5._Code(">="),
        LT: new P5._Code("<"),
        LTE: new P5._Code("<="),
        EQ: new P5._Code("==="),
        NEQ: new P5._Code("!=="),
        NOT: new P5._Code("!"),
        OR: new P5._Code("||"),
        AND: new P5._Code("&&"),
        ADD: new P5._Code("+")
    };
    class La {
        optimizeNodes() {
            return this
        }
        optimizeNames(A, Q) {
            return this
        }
    }
    class loB extends La {
        constructor(A, Q, B) {
            super();
            this.varKind = A, this.name = Q, this.rhs = B
        }
        render({
            es5: A,
            _n: Q
        }) {
            let B = A ? QP.varKinds.var : this.varKind,
                G = this.rhs === void 0 ? "" : ` = ${this.rhs}`;
            return `${B} ${this.name}${G};` + Q
        }
        optimizeNames(A, Q) {
            if (!A[this.name.str]) return;
            if (this.rhs) this.rhs = uIA(this.rhs, A, Q);
            return this
        }
        get names() {
            return this.rhs instanceof P5._CodeOrName ? this.rhs.names : {}
        }
    }
    class f80 extends La {
        constructor(A, Q, B) {
            super();
            this.lhs = A, this.rhs = Q, this.sideEffects = B
        }
        render({
            _n: A
        }) {
            return `${this.lhs} = ${this.rhs};` + A
        }
        optimizeNames(A, Q) {
            if (this.lhs instanceof P5.Name && !A[this.lhs.str] && !this.sideEffects) return;
            return this.rhs = uIA(this.rhs, A, Q), this
        }
        get names() {
            let A = this.lhs instanceof P5.Name ? {} : {
                ...this.lhs.names
            };
            return x61(A, this.rhs)
        }
    }
    class ioB extends f80 {
        constructor(A, Q, B, G) {
            super(A, B, G);
            this.op = Q
        }
        render({
            _n: A
        }) {
            return `${this.lhs} ${this.op}= ${this.rhs};` + A
        }
    }
    class noB extends La {
        constructor(A) {
            super();
            this.label = A, this.names = {}
        }
        render({
            _n: A
        }) {
            return `${this.label}:` + A
        }
    }
    class aoB extends La {
        constructor(A) {
            super();
            this.label = A, this.names = {}
        }
        render({
            _n: A
        }) {
            return `break${this.label?` ${this.label}`:""};` + A
        }
    }
    class ooB extends La {
        constructor(A) {
            super();
            this.error = A
        }
        render({
            _n: A
        }) {
            return `throw ${this.error};` + A
        }
        get names() {
            return this.error.names
        }
    }
    class roB extends La {
        constructor(A) {
            super();
            this.code = A
        }
        render({
            _n: A
        }) {
            return `${this.code};` + A
        }
        optimizeNodes() {
            return `${this.code}` ? this : void 0
        }
        optimizeNames(A, Q) {
            return this.code = uIA(this.code, A, Q), this
        }
        get names() {
            return this.code instanceof P5._CodeOrName ? this.code.names : {}
        }
    }
    class v61 extends La {
        constructor(A = []) {
            super();
            this.nodes = A
        }
        render(A) {
            return this.nodes.reduce((Q, B) => Q + B.render(A), "")
        }
        optimizeNodes() {
            let {
                nodes: A
            } = this, Q = A.length;
            while (Q--) {
                let B = A[Q].optimizeNodes();
                if (Array.isArray(B)) A.splice(Q, 1, ...B);
                else if (B) A[Q] = B;
                else A.splice(Q, 1)
            }
            return A.length > 0 ? this : void 0
        }
        optimizeNames(A, Q) {
            let {
                nodes: B
            } = this, G = B.length;
            while (G--) {
                let Z = B[G];
                if (Z.optimizeNames(A, Q)) continue;
                wp3(A, Z.names), B.splice(G, 1)
            }
            return B.length > 0 ? this : void 0
        }
        get names() {
            return this.nodes.reduce((A, Q) => _BA(A, Q.names), {})
        }
    }
    class Oa extends v61 {
        render(A) {
            return "{" + A._n + super.render(A) + "}" + A._n
        }
    }
    class soB extends v61 {}
    class ijA extends Oa {}
    ijA.kind = "else";
    class tu extends Oa {
        constructor(A, Q) {
            super(Q);
            this.condition = A
        }
        render(A) {
            let Q = `if(${this.condition})` + super.render(A);
            if (this.else) Q += "else " + this.else.render(A);
            return Q
        }
        optimizeNodes() {
            super.optimizeNodes();
            let A = this.condition;
            if (A === !0) return this.nodes;
            let Q = this.else;
            if (Q) {
                let B = Q.optimizeNodes();
                Q = this.else = Array.isArray(B) ? new ijA(B) : B
            }
            if (Q) {
                if (A === !1) return Q instanceof tu ? Q : Q.nodes;
                if (this.nodes.length) return this;
                return new tu(BrB(A), Q instanceof tu ? [Q] : Q.nodes)
            }
            if (A === !1 || !this.nodes.length) return;
            return this
        }
        optimizeNames(A, Q) {
            var B;
            if (this.else = (B = this.else) === null || B === void 0 ? void 0 : B.optimizeNames(A, Q), !(super.optimizeNames(A, Q) || this.else)) return;
            return this.condition = uIA(this.condition, A, Q), this
        }
        get names() {
            let A = super.names;
            if (x61(A, this.condition), this.else) _BA(A, this.else.names);
            return A
        }
    }
    tu.kind = "if";
    class gIA extends Oa {}
    gIA.kind = "for";
    class toB extends gIA {
        constructor(A) {
            super();
            this.iteration = A
        }
        render(A) {
            return `for(${this.iteration})` + super.render(A)
        }
        optimizeNames(A, Q) {
            if (!super.optimizeNames(A, Q)) return;
            return this.iteration = uIA(this.iteration, A, Q), this
        }
        get names() {
            return _BA(super.names, this.iteration.names)
        }
    }
    class eoB extends gIA {
        constructor(A, Q, B, G) {
            super();
            this.varKind = A, this.name = Q, this.from = B, this.to = G
        }
        render(A) {
            let Q = A.es5 ? QP.varKinds.var : this.varKind,
                {
                    name: B,
                    from: G,
                    to: Z
                } = this;
            return `for(${Q} ${B}=${G}; ${B}<${Z}; ${B}++)` + super.render(A)
        }
        get names() {
            let A = x61(super.names, this.from);
            return x61(A, this.to)
        }
    }
    class k80 extends gIA {
        constructor(A, Q, B, G) {
            super();
            this.loop = A, this.varKind = Q, this.name = B, this.iterable = G
        }
        render(A) {
            return `for(${this.varKind} ${this.name} ${this.loop} ${this.iterable})` + super.render(A)
        }
        optimizeNames(A, Q) {
            if (!super.optimizeNames(A, Q)) return;
            return this.iterable = uIA(this.iterable, A, Q), this
        }
        get names() {
            return _BA(super.names, this.iterable.names)
        }
    }
    class j61 extends Oa {
        constructor(A, Q, B) {
            super();
            this.name = A, this.args = Q, this.async = B
        }
        render(A) {
            return `${this.async?"async ":""}function ${this.name}(${this.args})` + super.render(A)
        }
    }
    j61.kind = "func";
    class T61 extends v61 {
        render(A) {
            return "return " + super.render(A)
        }
    }
    T61.kind = "return";
    class ArB extends Oa {
        render(A) {
            let Q = "try" + super.render(A);
            if (this.catch) Q += this.catch.render(A);
            if (this.finally) Q += this.finally.render(A);
            return Q
        }
        optimizeNodes() {
            var A, Q;
            return super.optimizeNodes(), (A = this.catch) === null || A === void 0 || A.optimizeNodes(), (Q = this.finally) === null || Q === void 0 || Q.optimizeNodes(), this
        }
        optimizeNames(A, Q) {
            var B, G;
            return super.optimizeNames(A, Q), (B = this.catch) === null || B === void 0 || B.optimizeNames(A, Q), (G = this.finally) === null || G === void 0 || G.optimizeNames(A, Q), this
        }
        get names() {
            let A = super.names;
            if (this.catch) _BA(A, this.catch.names);
            if (this.finally) _BA(A, this.finally.names);
            return A
        }
    }
    class P61 extends Oa {
        constructor(A) {
            super();
            this.error = A
        }
        render(A) {
            return `catch(${this.error})` + super.render(A)
        }
    }
    P61.kind = "catch";
    class S61 extends Oa {
        render(A) {
            return "finally" + super.render(A)
        }
    }
    S61.kind = "finally";
    class QrB {
        constructor(A, Q = {}) {
            this._values = {}, this._blockStarts = [], this._constants = {}, this.opts = {
                ...Q,
                _n: Q.lines ? `
` : ""
            }, this._extScope = A, this._scope = new QP.Scope({
                parent: A
            }), this._nodes = [new soB]
        }
        toString() {
            return this._root.render(this.opts)
        }
        name(A) {
            return this._scope.name(A)
        }
        scopeName(A) {
            return this._extScope.name(A)
        }
        scopeValue(A, Q) {
            let B = this._extScope.value(A, Q);
            return (this._values[B.prefix] || (this._values[B.prefix] = new Set)).add(B), B
        }
        getScopeValue(A, Q) {
            return this._extScope.getValue(A, Q)
        }
        scopeRefs(A) {
            return this._extScope.scopeRefs(A, this._values)
        }
        scopeCode() {
            return this._extScope.scopeCode(this._values)
        }
        _def(A, Q, B, G) {
            let Z = this._scope.toName(Q);
            if (B !== void 0 && G) this._constants[Z.str] = B;
            return this._leafNode(new loB(A, Z, B)), Z
        }
        const (A, Q, B) {
            return this._def(QP.varKinds.const, A, Q, B)
        }
        let (A, Q, B) {
            return this._def(QP.varKinds.let, A, Q, B)
        }
        var (A, Q, B) {
            return this._def(QP.varKinds.var, A, Q, B)
        }
        assign(A, Q, B) {
            return this._leafNode(new f80(A, Q, B))
        }
        add(A, Q) {
            return this._leafNode(new ioB(A, Ow.operators.ADD, Q))
        }
        code(A) {
            if (typeof A == "function") A();
            else if (A !== P5.nil) this._leafNode(new roB(A));
            return this
        }
        object(...A) {
            let Q = ["{"];
            for (let [B, G] of A) {
                if (Q.length > 1) Q.push(",");
                if (Q.push(B), B !== G || this.opts.es5) Q.push(":"), (0, P5.addCodeArg)(Q, G)
            }
            return Q.push("}"), new P5._Code(Q)
        }
        if (A, Q, B) {
            if (this._blockNode(new tu(A)), Q && B) this.code(Q).else().code(B).endIf();
            else if (Q) this.code(Q).endIf();
            else if (B) throw Error('CodeGen: "else" body without "then" body');
            return this
        }
        elseIf(A) {
            return this._elseNode(new tu(A))
        } else() {
            return this._elseNode(new ijA)
        }
        endIf() {
            return this._endBlockNode(tu, ijA)
        }
        _for(A, Q) {
            if (this._blockNode(A), Q) this.code(Q).endFor();
            return this
        }
        for (A, Q) {
            return this._for(new toB(A), Q)
        }
        forRange(A, Q, B, G, Z = this.opts.es5 ? QP.varKinds.var : QP.varKinds.let) {
            let Y = this._scope.toName(A);
            return this._for(new eoB(Z, Y, Q, B), () => G(Y))
        }
        forOf(A, Q, B, G = QP.varKinds.const) {
            let Z = this._scope.toName(A);
            if (this.opts.es5) {
                let Y = Q instanceof P5.Name ? Q : this.var("_arr", Q);
                return this.forRange("_i", 0, P5._`${Y}.length`, (J) => {
                    this.var(Z, P5._`${Y}[${J}]`), B(Z)
                })
            }
            return this._for(new k80("of", G, Z, Q), () => B(Z))
        }
        forIn(A, Q, B, G = this.opts.es5 ? QP.varKinds.var : QP.varKinds.const) {
            if (this.opts.ownProperties) return this.forOf(A, P5._`Object.keys(${Q})`, B);
            let Z = this._scope.toName(A);
            return this._for(new k80("in", G, Z, Q), () => B(Z))
        }
        endFor() {
            return this._endBlockNode(gIA)
        }
        label(A) {
            return this._leafNode(new noB(A))
        }
        break (A) {
            return this._leafNode(new aoB(A))
        }
        return (A) {
            let Q = new T61;
            if (this._blockNode(Q), this.code(A), Q.nodes.length !== 1) throw Error('CodeGen: "return" should have one node');
            return this._endBlockNode(T61)
        }
        try (A, Q, B) {
            if (!Q && !B) throw Error('CodeGen: "try" without "catch" and "finally"');
            let G = new ArB;
            if (this._blockNode(G), this.code(A), Q) {
                let Z = this.name("e");
                this._currNode = G.catch = new P61(Z), Q(Z)
            }
            if (B) this._currNode = G.finally = new S61, this.code(B);
            return this._endBlockNode(P61, S61)
        }
        throw (A) {
            return this._leafNode(new ooB(A))
        }
        block(A, Q) {
            if (this._blockStarts.push(this._nodes.length), A) this.code(A).endBlock(Q);
            return this
        }
        endBlock(A) {
            let Q = this._blockStarts.pop();
            if (Q === void 0) throw Error("CodeGen: not in self-balancing block");
            let B = this._nodes.length - Q;
            if (B < 0 || A !== void 0 && B !== A) throw Error(`CodeGen: wrong number of nodes: ${B} vs ${A} expected`);
            return this._nodes.length = Q, this
        }
        func(A, Q = P5.nil, B, G) {
            if (this._blockNode(new j61(A, Q, B)), G) this.code(G).endFunc();
            return this
        }
        endFunc() {
            return this._endBlockNode(j61)
        }
        optimize(A = 1) {
            while (A-- > 0) this._root.optimizeNodes(), this._root.optimizeNames(this._root.names, this._constants)
        }
        _leafNode(A) {
            return this._currNode.nodes.push(A), this
        }
        _blockNode(A) {
            this._currNode.nodes.push(A), this._nodes.push(A)
        }
        _endBlockNode(A, Q) {
            let B = this._currNode;
            if (B instanceof A || Q && B instanceof Q) return this._nodes.pop(), this;
            throw Error(`CodeGen: not in block "${Q?`${A.kind}/${Q.kind}`:A.kind}"`)
        }
        _elseNode(A) {
            let Q = this._currNode;
            if (!(Q instanceof tu)) throw Error('CodeGen: "else" without "if"');
            return this._currNode = Q.else = A, this
        }
        get _root() {
            return this._nodes[0]
        }
        get _currNode() {
            let A = this._nodes;
            return A[A.length - 1]
        }
        set _currNode(A) {
            let Q = this._nodes;
            Q[Q.length - 1] = A
        }
    }
    Ow.CodeGen = QrB;

    function _BA(A, Q) {
        for (let B in Q) A[B] = (A[B] || 0) + (Q[B] || 0);
        return A
    }

    function x61(A, Q) {
        return Q instanceof P5._CodeOrName ? _BA(A, Q.names) : A
    }

    function uIA(A, Q, B) {
        if (A instanceof P5.Name) return G(A);
        if (!Z(A)) return A;
        return new P5._Code(A._items.reduce((Y, J) => {
            if (J instanceof P5.Name) J = G(J);
            if (J instanceof P5._Code) Y.push(...J._items);
            else Y.push(J);
            return Y
        }, []));

        function G(Y) {
            let J = B[Y.str];
            if (J === void 0 || Q[Y.str] !== 1) return Y;
            return delete Q[Y.str], J
        }

        function Z(Y) {
            return Y instanceof P5._Code && Y._items.some((J) => J instanceof P5.Name && Q[J.str] === 1 && B[J.str] !== void 0)
        }
    }

    function wp3(A, Q) {
        for (let B in Q) A[B] = (A[B] || 0) - (Q[B] || 0)
    }

    function BrB(A) {
        return typeof A == "boolean" || typeof A == "number" || A === null ? !A : P5._`!${b80(A)}`
    }
    Ow.not = BrB;
    var qp3 = GrB(Ow.operators.AND);

    function Np3(...A) {
        return A.reduce(qp3)
    }
    Ow.and = Np3;
    var Lp3 = GrB(Ow.operators.OR);

    function Op3(...A) {
        return A.reduce(Lp3)
    }
    Ow.or = Op3;

    function GrB(A) {
        return (Q, B) => Q === P5.nil ? B : B === P5.nil ? Q : P5._`${b80(Q)} ${A} ${b80(B)}`
    }

    function b80(A) {
        return A instanceof P5.Name ? A : P5._`(${A})`
    }
});
