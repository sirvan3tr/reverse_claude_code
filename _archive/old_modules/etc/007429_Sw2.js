var Sw2 = U((Pw2) => {
    Object.defineProperty(Pw2, "__esModule", {
        value: !0
    });
    Pw2.setup = rM5;
    var aM5 = mP(),
        oM5 = Z9A();
    class Tw2 {
        constructor(A, Q, B) {
            this.listener = Q, this.hasReturnedResult = !1, this.endpoints = [];
            let G;
            if (A.authority === "") G = "/" + A.path;
            else G = A.path;
            this.endpoints = [{
                addresses: [{
                    path: G
                }]
            }]
        }
        updateResolution() {
            if (!this.hasReturnedResult) this.hasReturnedResult = !0, process.nextTick(this.listener, (0, oM5.statusOrFromValue)(this.endpoints), {}, null, "")
        }
        destroy() {
            this.hasReturnedResult = !1
        }
        static getDefaultAuthority(A) {
            return "localhost"
        }
    }

    function rM5() {
        (0, aM5.registerResolver)("unix", Tw2)
    }
});
