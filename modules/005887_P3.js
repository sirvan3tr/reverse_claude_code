var P3 = U((ww) => {
    Object.defineProperty(ww, "__esModule", {
        value: !0
    });
    ww.or = ww.and = ww.not = ww.CodeGen = ww.operators = ww.varKinds = ww.ValueScopeName = ww.ValueScope = ww.Scope = ww.Name = ww.regexpCode = ww.stringify = ww.getProperty = ww.nil = ww.strConcat = ww.str = ww._ = void 0;
    var T5 = LjA(),
        rT = b60(),
        Ea = LjA();
    Object.defineProperty(ww, "_", {
        enumerable: !0,
        get: function() {
            return Ea._
        }
    });
    Object.defineProperty(ww, "str", {
        enumerable: !0,
        get: function() {
            return Ea.str
        }
    });
    Object.defineProperty(ww, "strConcat", {
        enumerable: !0,
        get: function() {
            return Ea.strConcat
        }
    });
    Object.defineProperty(ww, "nil", {
        enumerable: !0,
        get: function() {
            return Ea.nil
        }
    });
    Object.defineProperty(ww, "getProperty", {
        enumerable: !0,
        get: function() {
            return Ea.getProperty
        }
    });
    Object.defineProperty(ww, "stringify", {
        enumerable: !0,
        get: function() {
            return Ea.stringify
        }
    });
    Object.defineProperty(ww, "regexpCode", {
        enumerable: !0,
        get: function() {
            return Ea.regexpCode
        }
    });
    Object.defineProperty(ww, "Name", {
        enumerable: !0,
        get: function() {
            return Ea.Name
        }
    });
    var s41 = b60();
    Object.defineProperty(ww, "Scope", {
        enumerable: !0,
        get: function() {
            return s41.Scope
        }
    });
    Object.defineProperty(ww, "ValueScope", {
        enumerable: !0,
        get: function() {
            return s41.ValueScope
        }
    });
    Object.defineProperty(ww, "ValueScopeName", {
        enumerable: !0,
        get: function() {
            return s41.ValueScopeName
        }
    });
    Object.defineProperty(ww, "varKinds", {
        enumerable: !0,
        get: function() {
            return s41.varKinds
        }
    });
    ww.operators = {
        GT: new T5._Code(">"),
        GTE: new T5._Code(">="),
        LT: new T5._Code("<"),
        LTE: new T5._Code("<="),
        EQ: new T5._Code("==="),
        NEQ: new T5._Code("!=="),
        NOT: new T5._Code("!"),
        OR: new T5._Code("||"),
        AND: new T5._Code("&&"),
        ADD: new T5._Code("+")
    };
    class za {
        optimizeNodes() {
            return this
        }
        optimizeNames(A, Q) {
            return this
        }
    }
    class ElB extends za {
        constructor(A, Q, B) {
            super();
            this.varKind = A, this.name = Q, this.rhs = B
        }
        render({
            es5: A,
            _n: Q
        }) {
            let B = A ? rT.varKinds.var : this.varKind,
                G = this.rhs === void 0 ? "" : ` = ${this.rhs}`;
            return `${B} ${this.name}${G};` + Q
        }
        optimizeNames(A, Q) {
            if (!A[this.name.str]) return;
            if (this.rhs) this.rhs = PIA(this.rhs, A, Q);
            return this
        }
        get names() {
            return this.rhs instanceof T5._CodeOrName ? this.rhs.names : {}
        }
    }
    class g60 extends za {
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
            if (this.lhs instanceof T5.Name && !A[this.lhs.str] && !this.sideEffects) return;
            return this.rhs = PIA(this.rhs, A, Q), this
        }
        get names() {
            let A = this.lhs instanceof T5.Name ? {} : {
                ...this.lhs.names
            };
            return r41(A, this.rhs)
        }
    }
    class zlB extends g60 {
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
    class ClB extends za {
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
    class $lB extends za {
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
    class UlB extends za {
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
    class wlB extends za {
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
            return this.code = PIA(this.code, A, Q), this
        }
        get names() {
            return this.code instanceof T5._CodeOrName ? this.code.names : {}
        }
    }
    class t41 extends za {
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
                Uk3(A, Z.names), B.splice(G, 1)
            }
            return B.length > 0 ? this : void 0
        }
        get names() {
            return this.nodes.reduce((A, Q) => qBA(A, Q.names), {})
        }
    }
    class Ca extends t41 {
        render(A) {
            return "{" + A._n + super.render(A) + "}" + A._n
        }
    }
    class qlB extends t41 {}
    class OjA extends Ca {}
    OjA.kind = "else";
    class nu extends Ca {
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
                Q = this.else = Array.isArray(B) ? new OjA(B) : B
            }
            if (Q) {
                if (A === !1) return Q instanceof nu ? Q : Q.nodes;
                if (this.nodes.length) return this;
                return new nu(RlB(A), Q instanceof nu ? [Q] : Q.nodes)
            }
            if (A === !1 || !this.nodes.length) return;
            return this
        }
        optimizeNames(A, Q) {
            var B;
            if (this.else = (B = this.else) === null || B === void 0 ? void 0 : B.optimizeNames(A, Q), !(super.optimizeNames(A, Q) || this.else)) return;
            return this.condition = PIA(this.condition, A, Q), this
        }
        get names() {
            let A = super.names;
            if (r41(A, this.condition), this.else) qBA(A, this.else.names);
            return A
        }
    }
    nu.kind = "if";
    class TIA extends Ca {}
    TIA.kind = "for";
    class NlB extends TIA {
        constructor(A) {
            super();
            this.iteration = A
        }
        render(A) {
            return `for(${this.iteration})` + super.render(A)
        }
        optimizeNames(A, Q) {
            if (!super.optimizeNames(A, Q)) return;
            return this.iteration = PIA(this.iteration, A, Q), this
        }
        get names() {
            return qBA(super.names, this.iteration.names)
        }
    }
    class LlB extends TIA {
        constructor(A, Q, B, G) {
            super();
            this.varKind = A, this.name = Q, this.from = B, this.to = G
        }
        render(A) {
            let Q = A.es5 ? rT.varKinds.var : this.varKind,
                {
                    name: B,
                    from: G,
                    to: Z
                } = this;
            return `for(${Q} ${B}=${G}; ${B}<${Z}; ${B}++)` + super.render(A)
        }
        get names() {
            let A = r41(super.names, this.from);
            return r41(A, this.to)
        }
    }
    class f60 extends TIA {
        constructor(A, Q, B, G) {
            super();
            this.loop = A, this.varKind = Q, this.name = B, this.iterable = G
        }
        render(A) {
            return `for(${this.varKind} ${this.name} ${this.loop} ${this.iterable})` + super.render(A)
        }
        optimizeNames(A, Q) {
            if (!super.optimizeNames(A, Q)) return;
            return this.iterable = PIA(this.iterable, A, Q), this
        }
        get names() {
            return qBA(super.names, this.iterable.names)
        }
    }
    class i41 extends Ca {
        constructor(A, Q, B) {
            super();
            this.name = A, this.args = Q, this.async = B
        }
        render(A) {
            return `${this.async?"async ":""}function ${this.name}(${this.args})` + super.render(A)
        }
    }
    i41.kind = "func";
    class n41 extends t41 {
        render(A) {
            return "return " + super.render(A)
        }
    }
    n41.kind = "return";
    class OlB extends Ca {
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
            if (this.catch) qBA(A, this.catch.names);
            if (this.finally) qBA(A, this.finally.names);
            return A
        }
    }
    class a41 extends Ca {
        constructor(A) {
            super();
            this.error = A
        }
        render(A) {
            return `catch(${this.error})` + super.render(A)
        }
    }
    a41.kind = "catch";
    class o41 extends Ca {
        render(A) {
            return "finally" + super.render(A)
        }
    }
    o41.kind = "finally";
    class MlB {
        constructor(A, Q = {}) {
            this._values = {}, this._blockStarts = [], this._constants = {}, this.opts = {
                ...Q,
                _n: Q.lines ? `
` : ""
            }, this._extScope = A, this._scope = new rT.Scope({
                parent: A
            }), this._nodes = [new qlB]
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
            return this._leafNode(new ElB(A, Z, B)), Z
        }
        const (A, Q, B) {
            return this._def(rT.varKinds.const, A, Q, B)
        }
        let (A, Q, B) {
            return this._def(rT.varKinds.let, A, Q, B)
        }
        var (A, Q, B) {
            return this._def(rT.varKinds.var, A, Q, B)
        }
        assign(A, Q, B) {
            return this._leafNode(new g60(A, Q, B))
        }
        add(A, Q) {
            return this._leafNode(new zlB(A, ww.operators.ADD, Q))
        }
        code(A) {
            if (typeof A == "function") A();
            else if (A !== T5.nil) this._leafNode(new wlB(A));
            return this
        }
        object(...A) {
            let Q = ["{"];
            for (let [B, G] of A) {
                if (Q.length > 1) Q.push(",");
                if (Q.push(B), B !== G || this.opts.es5) Q.push(":"), (0, T5.addCodeArg)(Q, G)
            }
            return Q.push("}"), new T5._Code(Q)
        }
        if (A, Q, B) {
            if (this._blockNode(new nu(A)), Q && B) this.code(Q).else().code(B).endIf();
            else if (Q) this.code(Q).endIf();
            else if (B) throw Error('CodeGen: "else" body without "then" body');
            return this
        }
        elseIf(A) {
            return this._elseNode(new nu(A))
        } else() {
            return this._elseNode(new OjA)
        }
        endIf() {
            return this._endBlockNode(nu, OjA)
        }
        _for(A, Q) {
            if (this._blockNode(A), Q) this.code(Q).endFor();
            return this
        }
        for (A, Q) {
            return this._for(new NlB(A), Q)
        }
        forRange(A, Q, B, G, Z = this.opts.es5 ? rT.varKinds.var : rT.varKinds.let) {
            let Y = this._scope.toName(A);
            return this._for(new LlB(Z, Y, Q, B), () => G(Y))
        }
        forOf(A, Q, B, G = rT.varKinds.const) {
            let Z = this._scope.toName(A);
            if (this.opts.es5) {
                let Y = Q instanceof T5.Name ? Q : this.var("_arr", Q);
                return this.forRange("_i", 0, T5._`${Y}.length`, (J) => {
                    this.var(Z, T5._`${Y}[${J}]`), B(Z)
                })
            }
            return this._for(new f60("of", G, Z, Q), () => B(Z))
        }
        forIn(A, Q, B, G = this.opts.es5 ? rT.varKinds.var : rT.varKinds.const) {
            if (this.opts.ownProperties) return this.forOf(A, T5._`Object.keys(${Q})`, B);
            let Z = this._scope.toName(A);
            return this._for(new f60("in", G, Z, Q), () => B(Z))
        }
        endFor() {
            return this._endBlockNode(TIA)
        }
        label(A) {
            return this._leafNode(new ClB(A))
        }
        break (A) {
            return this._leafNode(new $lB(A))
        }
        return (A) {
            let Q = new n41;
            if (this._blockNode(Q), this.code(A), Q.nodes.length !== 1) throw Error('CodeGen: "return" should have one node');
            return this._endBlockNode(n41)
        }
        try (A, Q, B) {
            if (!Q && !B) throw Error('CodeGen: "try" without "catch" and "finally"');
            let G = new OlB;
            if (this._blockNode(G), this.code(A), Q) {
                let Z = this.name("e");
                this._currNode = G.catch = new a41(Z), Q(Z)
            }
            if (B) this._currNode = G.finally = new o41, this.code(B);
            return this._endBlockNode(a41, o41)
        }
        throw (A) {
            return this._leafNode(new UlB(A))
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
        func(A, Q = T5.nil, B, G) {
            if (this._blockNode(new i41(A, Q, B)), G) this.code(G).endFunc();
            return this
        }
        endFunc() {
            return this._endBlockNode(i41)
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
            if (!(Q instanceof nu)) throw Error('CodeGen: "else" without "if"');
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
    ww.CodeGen = MlB;

    function qBA(A, Q) {
        for (let B in Q) A[B] = (A[B] || 0) + (Q[B] || 0);
        return A
    }

    function r41(A, Q) {
        return Q instanceof T5._CodeOrName ? qBA(A, Q.names) : A
    }

    function PIA(A, Q, B) {
        if (A instanceof T5.Name) return G(A);
        if (!Z(A)) return A;
        return new T5._Code(A._items.reduce((Y, J) => {
            if (J instanceof T5.Name) J = G(J);
            if (J instanceof T5._Code) Y.push(...J._items);
            else Y.push(J);
            return Y
        }, []));

        function G(Y) {
            let J = B[Y.str];
            if (J === void 0 || Q[Y.str] !== 1) return Y;
            return delete Q[Y.str], J
        }

        function Z(Y) {
            return Y instanceof T5._Code && Y._items.some((J) => J instanceof T5.Name && Q[J.str] === 1 && B[J.str] !== void 0)
        }
    }

    function Uk3(A, Q) {
        for (let B in Q) A[B] = (A[B] || 0) - (Q[B] || 0)
    }

    function RlB(A) {
        return typeof A == "boolean" || typeof A == "number" || A === null ? !A : T5._`!${h60(A)}`
    }
    ww.not = RlB;
    var wk3 = _lB(ww.operators.AND);

    function qk3(...A) {
        return A.reduce(wk3)
    }
    ww.and = qk3;
    var Nk3 = _lB(ww.operators.OR);

    function Lk3(...A) {
        return A.reduce(Nk3)
    }
    ww.or = Lk3;

    function _lB(A) {
        return (Q, B) => Q === T5.nil ? B : B === T5.nil ? Q : T5._`${h60(Q)} ${A} ${h60(B)}`
    }

    function h60(A) {
        return A instanceof T5.Name ? A : T5._`(${A})`
    }
});
