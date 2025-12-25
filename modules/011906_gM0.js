var gM0 = U((iX7) => {
    var {
        InvalidArgumentError: pX7
    } = LfA();
    class cK9 {
        constructor(A, Q) {
            this.flags = A, this.description = Q || "", this.required = A.includes("<"), this.optional = A.includes("["), this.variadic = /\w\.\.\.[>\]]$/.test(A), this.mandatory = !1;
            let B = lX7(A);
            if (this.short = B.shortFlag, this.long = B.longFlag, this.negate = !1, this.long) this.negate = this.long.startsWith("--no-");
            this.defaultValue = void 0, this.defaultValueDescription = void 0, this.presetArg = void 0, this.envVar = void 0, this.parseArg = void 0, this.hidden = !1, this.argChoices = void 0, this.conflictsWith = [], this.implied = void 0
        }
        default (A, Q) {
            return this.defaultValue = A, this.defaultValueDescription = Q, this
        }
        preset(A) {
            return this.presetArg = A, this
        }
        conflicts(A) {
            return this.conflictsWith = this.conflictsWith.concat(A), this
        }
        implies(A) {
            let Q = A;
            if (typeof A === "string") Q = {
                [A]: !0
            };
            return this.implied = Object.assign(this.implied || {}, Q), this
        }
        env(A) {
            return this.envVar = A, this
        }
        argParser(A) {
            return this.parseArg = A, this
        }
        makeOptionMandatory(A = !0) {
            return this.mandatory = !!A, this
        }
        hideHelp(A = !0) {
            return this.hidden = !!A, this
        }
        _concatValue(A, Q) {
            if (Q === this.defaultValue || !Array.isArray(Q)) return [A];
            return Q.concat(A)
        }
        choices(A) {
            return this.argChoices = A.slice(), this.parseArg = (Q, B) => {
                if (!this.argChoices.includes(Q)) throw new pX7(`Allowed choices are ${this.argChoices.join(", ")}.`);
                if (this.variadic) return this._concatValue(Q, B);
                return Q
            }, this
        }
        name() {
            if (this.long) return this.long.replace(/^--/, "");
            return this.short.replace(/^-/, "")
        }
        attributeName() {
            return cX7(this.name().replace(/^no-/, ""))
        }
        is(A) {
            return this.short === A || this.long === A
        }
        isBoolean() {
            return !this.required && !this.optional && !this.negate
        }
    }
    class lK9 {
        constructor(A) {
            this.positiveOptions = new Map, this.negativeOptions = new Map, this.dualOptions = new Set, A.forEach((Q) => {
                if (Q.negate) this.negativeOptions.set(Q.attributeName(), Q);
                else this.positiveOptions.set(Q.attributeName(), Q)
            }), this.negativeOptions.forEach((Q, B) => {
                if (this.positiveOptions.has(B)) this.dualOptions.add(B)
            })
        }
        valueFromOption(A, Q) {
            let B = Q.attributeName();
            if (!this.dualOptions.has(B)) return !0;
            let G = this.negativeOptions.get(B).presetArg,
                Z = G !== void 0 ? G : !1;
            return Q.negate === (Z === A)
        }
    }

    function cX7(A) {
        return A.split("-").reduce((Q, B) => {
            return Q + B[0].toUpperCase() + B.slice(1)
        })
    }

    function lX7(A) {
        let Q, B, G = A.split(/[ |,]+/);
        if (G.length > 1 && !/^[[<]/.test(G[1])) Q = G.shift();
        if (B = G.shift(), !Q && /^-[^-]$/.test(B)) Q = B, B = void 0;
        return {
            shortFlag: Q,
            longFlag: B
        }
    }
    iX7.Option = cK9;
    iX7.DualOptions = lK9
});
