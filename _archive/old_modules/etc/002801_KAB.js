var KAB = U((IAB) => {
    Object.defineProperty(IAB, "__esModule", {
        value: !0
    });
    IAB.DiagConsoleLogger = void 0;
    var em1 = [{
        n: "error",
        c: "error"
    }, {
        n: "warn",
        c: "warn"
    }, {
        n: "info",
        c: "info"
    }, {
        n: "debug",
        c: "debug"
    }, {
        n: "verbose",
        c: "trace"
    }];
    class XAB {
        constructor() {
            function A(Q) {
                return function(...B) {
                    if (console) {
                        let G = console[Q];
                        if (typeof G !== "function") G = console.log;
                        if (typeof G === "function") return G.apply(console, B)
                    }
                }
            }
            for (let Q = 0; Q < em1.length; Q++) this[em1[Q].n] = A(em1[Q].c)
        }
    }
    IAB.DiagConsoleLogger = XAB
});
