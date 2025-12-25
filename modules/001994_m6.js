var m6 = O(() => {
    uXQ();
    cXQ();
    ({
        stdout: nXQ,
        stderr: aXQ
    } = pXQ), _O1 = Symbol("GENERATOR"), i5A = Symbol("STYLER"), nCA = Symbol("IS_EMPTY"), oXQ = ["ansi", "ansi", "ansi256", "ansi16m"], n5A = Object.create(null);
    Object.setPrototypeOf(aCA.prototype, Function.prototype);
    for (let [A, Q] of Object.entries(Uj)) n5A[A] = {
        get() {
            let B = BcA(this, TO1(Q.open, Q.close, this[i5A]), this[nCA]);
            return Object.defineProperty(this, A, {
                value: B
            }), B
        }
    };
    n5A.visible = {
        get() {
            let A = BcA(this, this[i5A], !0);
            return Object.defineProperty(this, "visible", {
                value: A
            }), A
        }
    };
    NS4 = ["rgb", "hex", "ansi256"];
    for (let A of NS4) {
        n5A[A] = {
            get() {
                let {
                    level: B
                } = this;
                return function(...G) {
                    let Z = TO1(jO1(A, oXQ[B], "color", ...G), Uj.color.close, this[i5A]);
                    return BcA(this, Z, this[nCA])
                }
            }
        };
        let Q = "bg" + A[0].toUpperCase() + A.slice(1);
        n5A[Q] = {
            get() {
                let {
                    level: B
                } = this;
                return function(...G) {
                    let Z = TO1(jO1(A, oXQ[B], "bgColor", ...G), Uj.bgColor.close, this[i5A]);
                    return BcA(this, Z, this[nCA])
                }
            }
        }
    }
    LS4 = Object.defineProperties(() => {}, {
        ...n5A,
        level: {
            enumerable: !0,
            get() {
                return this[_O1].level
            },
            set(A) {
                this[_O1].level = A
            }
        }
    });
    Object.defineProperties(aCA.prototype, n5A);
    MS4 = aCA(), di7 = aCA({
        level: aXQ ? aXQ.level : 0
    }), V1 = MS4
});

