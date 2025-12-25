var D62 = U((K3Z, H62) => {
    var E5 = d8();
    U7();
    H62.exports = E5.log = E5.log || {};
    E5.log.levels = ["none", "error", "warning", "info", "debug", "verbose", "max"];
    var _51 = {},
        yG0 = [],
        DPA = null;
    E5.log.LEVEL_LOCKED = 2;
    E5.log.NO_LEVEL_CHECK = 4;
    E5.log.INTERPOLATE = 8;
    for (gR = 0; gR < E5.log.levels.length; ++gR) M51 = E5.log.levels[gR], _51[M51] = {
        index: gR,
        name: M51.toUpperCase()
    };
    var M51, gR;
    E5.log.logMessage = function(A) {
        var Q = _51[A.level].index;
        for (var B = 0; B < yG0.length; ++B) {
            var G = yG0[B];
            if (G.flags & E5.log.NO_LEVEL_CHECK) G.f(A);
            else {
                var Z = _51[G.level].index;
                if (Q <= Z) G.f(G, A)
            }
        }
    };
    E5.log.prepareStandard = function(A) {
        if (!("standard" in A)) A.standard = _51[A.level].name + " [" + A.category + "] " + A.message
    };
    E5.log.prepareFull = function(A) {
        if (!("full" in A)) {
            var Q = [A.message];
            Q = Q.concat([]), A.full = E5.util.format.apply(this, Q)
        }
    };
    E5.log.prepareStandardFull = function(A) {
        if (!("standardFull" in A)) E5.log.prepareStandard(A), A.standardFull = A.standard
    };
    R51 = ["error", "warning", "info", "debug", "verbose"];
    for (gR = 0; gR < R51.length; ++gR)(function(Q) {
        E5.log[Q] = function(B, G) {
            var Z = Array.prototype.slice.call(arguments).slice(2),
                Y = {
                    timestamp: new Date,
                    level: Q,
                    category: B,
                    message: G,
                    arguments: Z
                };
            E5.log.logMessage(Y)
        }
    })(R51[gR]);
    var R51, gR;
    E5.log.makeLogger = function(A) {
        var Q = {
            flags: 0,
            f: A
        };
        return E5.log.setLevel(Q, "none"), Q
    };
    E5.log.setLevel = function(A, Q) {
        var B = !1;
        if (A && !(A.flags & E5.log.LEVEL_LOCKED))
            for (var G = 0; G < E5.log.levels.length; ++G) {
                var Z = E5.log.levels[G];
                if (Q == Z) {
                    A.level = Q, B = !0;
                    break
                }
            }
        return B
    };
    E5.log.lock = function(A, Q) {
        if (typeof Q > "u" || Q) A.flags |= E5.log.LEVEL_LOCKED;
        else A.flags &= ~E5.log.LEVEL_LOCKED
    };
    E5.log.addLogger = function(A) {
        yG0.push(A)
    };
    if (typeof console < "u" && "log" in console) {
        if (console.error && console.warn && console.info && console.debug) vG0 = {
            error: console.error,
            warning: console.warn,
            info: console.info,
            debug: console.debug,
            verbose: console.debug
        }, tWA = function(A, Q) {
            E5.log.prepareStandard(Q);
            var B = vG0[Q.level],
                G = [Q.standard];
            G = G.concat(Q.arguments.slice()), B.apply(console, G)
        }, H2A = E5.log.makeLogger(tWA);
        else tWA = function(Q, B) {
            E5.log.prepareStandardFull(B), console.log(B.standardFull)
        }, H2A = E5.log.makeLogger(tWA);
        E5.log.setLevel(H2A, "debug"), E5.log.addLogger(H2A), DPA = H2A
    } else console = {
        log: function() {}
    };
    var H2A, vG0, tWA;
    if (DPA !== null && typeof window < "u" && window.location) {
        if (sWA = new URL(window.location.href).searchParams, sWA.has("console.level")) E5.log.setLevel(DPA, sWA.get("console.level").slice(-1)[0]);
        if (sWA.has("console.lock")) {
            if (kG0 = sWA.get("console.lock").slice(-1)[0], kG0 == "true") E5.log.lock(DPA)
        }
    }
    var sWA, kG0;
    E5.log.consoleLogger = DPA
});
