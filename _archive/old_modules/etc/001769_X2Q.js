var X2Q = U((hd7, W5A) => {
    var xJ = global.process,
        we = function(A) {
            return A && typeof A === "object" && typeof A.removeListener === "function" && typeof A.emit === "function" && typeof A.reallyExit === "function" && typeof A.listeners === "function" && typeof A.kill === "function" && typeof A.pid === "number" && typeof A.on === "function"
        };
    if (!we(xJ)) W5A.exports = function() {
        return function() {}
    };
    else {
        if (wq1 = LA("assert"), qe = J2Q(), qq1 = /^win/i.test(xJ.platform), I5A = LA("events"), typeof I5A !== "function") I5A = I5A.EventEmitter;
        if (xJ.__signal_exit_emitter__) FV = xJ.__signal_exit_emitter__;
        else FV = xJ.__signal_exit_emitter__ = new I5A, FV.count = 0, FV.emitted = {};
        if (!FV.infinite) FV.setMaxListeners(1 / 0), FV.infinite = !0;
        W5A.exports = function(A, Q) {
            if (!we(global.process)) return function() {};
            if (wq1.equal(typeof A, "function", "a callback must be provided for exit handler"), Ne === !1) nmA();
            var B = "exit";
            if (Q && Q.alwaysLast) B = "afterexit";
            var G = function() {
                if (FV.removeListener(B, A), FV.listeners("exit").length === 0 && FV.listeners("afterexit").length === 0) izA()
            };
            return FV.on(B, A), G
        }, izA = function() {
            if (!Ne || !we(global.process)) return;
            Ne = !1, qe.forEach(function(Q) {
                try {
                    xJ.removeListener(Q, nzA[Q])
                } catch (B) {}
            }), xJ.emit = azA, xJ.reallyExit = amA, FV.count -= 1
        }, W5A.exports.unload = izA, hc = function(Q, B, G) {
            if (FV.emitted[Q]) return;
            FV.emitted[Q] = !0, FV.emit(Q, B, G)
        }, nzA = {}, qe.forEach(function(A) {
            nzA[A] = function() {
                if (!we(global.process)) return;
                var B = xJ.listeners(A);
                if (B.length === FV.count) {
                    if (izA(), hc("exit", null, A), hc("afterexit", null, A), qq1 && A === "SIGHUP") A = "SIGINT";
                    xJ.kill(xJ.pid, A)
                }
            }
        }), W5A.exports.signals = function() {
            return qe
        }, Ne = !1, nmA = function() {
            if (Ne || !we(global.process)) return;
            Ne = !0, FV.count += 1, qe = qe.filter(function(Q) {
                try {
                    return xJ.on(Q, nzA[Q]), !0
                } catch (B) {
                    return !1
                }
            }), xJ.emit = Lq1, xJ.reallyExit = Nq1
        }, W5A.exports.load = nmA, amA = xJ.reallyExit, Nq1 = function(Q) {
            if (!we(global.process)) return;
            xJ.exitCode = Q || 0, hc("exit", xJ.exitCode, null), hc("afterexit", xJ.exitCode, null), amA.call(xJ, xJ.exitCode)
        }, azA = xJ.emit, Lq1 = function(Q, B) {
            if (Q === "exit" && we(global.process)) {
                if (B !== void 0) xJ.exitCode = B;
                var G = azA.apply(this, arguments);
                return hc("exit", xJ.exitCode, null), hc("afterexit", xJ.exitCode, null), G
            } else return azA.apply(this, arguments)
        }
    }
    var wq1, qe, qq1, I5A, FV, izA, hc, nzA, Ne, nmA, amA, Nq1, azA, Lq1
});
