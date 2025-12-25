var TD1 = U((fX7) => {
    var {
        InvalidArgumentError: kX7
    } = LfA();
    class dK9 {
        constructor(A, Q) {
            switch (this.description = Q || "", this.variadic = !1, this.parseArg = void 0, this.defaultValue = void 0, this.defaultValueDescription = void 0, this.argChoices = void 0, A[0]) {
                case "<":
                    this.required = !0, this._name = A.slice(1, -1);
                    break;
                case "[":
                    this.required = !1, this._name = A.slice(1, -1);
                    break;
                default:
                    this.required = !0, this._name = A;
                    break
            }
            if (this._name.length > 3 && this._name.slice(-3) === "...") this.variadic = !0, this._name = this._name.slice(0, -3)
        }
        name() {
            return this._name
        }
        _concatValue(A, Q) {
            if (Q === this.defaultValue || !Array.isArray(Q)) return [A];
            return Q.concat(A)
        }
        default (A, Q) {
            return this.defaultValue = A, this.defaultValueDescription = Q, this
        }
        argParser(A) {
            return this.parseArg = A, this
        }
        choices(A) {
            return this.argChoices = A.slice(), this.parseArg = (Q, B) => {
                if (!this.argChoices.includes(Q)) throw new kX7(`Allowed choices are ${this.argChoices.join(", ")}.`);
                if (this.variadic) return this._concatValue(Q, B);
                return Q
            }, this
        }
        argRequired() {
            return this.required = !0, this
        }
        argOptional() {
            return this.required = !1, this
        }
    }

    function bX7(A) {
        let Q = A.name() + (A.variadic === !0 ? "..." : "");
        return A.required ? "<" + Q + ">" : "[" + Q + "]"
    }
    fX7.Argument = dK9;
    fX7.humanReadableArgName = bX7
});
