var JA = U((oS4) => {
    var pO1 = Symbol.for("react.transitional.element"),
        yS4 = Symbol.for("react.portal"),
        vS4 = Symbol.for("react.fragment"),
        kS4 = Symbol.for("react.strict_mode"),
        bS4 = Symbol.for("react.profiler"),
        fS4 = Symbol.for("react.consumer"),
        hS4 = Symbol.for("react.context"),
        gS4 = Symbol.for("react.forward_ref"),
        uS4 = Symbol.for("react.suspense"),
        mS4 = Symbol.for("react.memo"),
        LIQ = Symbol.for("react.lazy"),
        dS4 = Symbol.for("react.activity"),
        UIQ = Symbol.iterator;

    function pS4(A) {
        if (A === null || typeof A !== "object") return null;
        return A = UIQ && A[UIQ] || A["@@iterator"], typeof A === "function" ? A : null
    }
    var OIQ = {
            isMounted: function() {
                return !1
            },
            enqueueForceUpdate: function() {},
            enqueueReplaceState: function() {},
            enqueueSetState: function() {}
        },
        MIQ = Object.assign,
        RIQ = {};

    function s5A(A, Q, B) {
        this.props = A, this.context = Q, this.refs = RIQ, this.updater = B || OIQ
    }
    s5A.prototype.isReactComponent = {};
    s5A.prototype.setState = function(A, Q) {
        if (typeof A !== "object" && typeof A !== "function" && A != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, A, Q, "setState")
    };
    s5A.prototype.forceUpdate = function(A) {
        this.updater.enqueueForceUpdate(this, A, "forceUpdate")
    };

    function _IQ() {}
    _IQ.prototype = s5A.prototype;

    function cO1(A, Q, B) {
        this.props = A, this.context = Q, this.refs = RIQ, this.updater = B || OIQ
    }
    var lO1 = cO1.prototype = new _IQ;
    lO1.constructor = cO1;
    MIQ(lO1, s5A.prototype);
    lO1.isPureReactComponent = !0;
    var wIQ = Array.isArray;

    function dO1() {}
    var iY = {
            H: null,
            A: null,
            T: null,
            S: null
        },
        jIQ = Object.prototype.hasOwnProperty;

    function iO1(A, Q, B) {
        var G = B.ref;
        return {
            $$typeof: pO1,
            type: A,
            key: Q,
            ref: G !== void 0 ? G : null,
            props: B
        }
    }

    function cS4(A, Q) {
        return iO1(A.type, Q, A.props)
    }

    function nO1(A) {
        return typeof A === "object" && A !== null && A.$$typeof === pO1
    }

    function lS4(A) {
        var Q = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + A.replace(/[=:]/g, function(B) {
            return Q[B]
        })
    }
    var qIQ = /\/+/g;

    function mO1(A, Q) {
        return typeof A === "object" && A !== null && A.key != null ? lS4("" + A.key) : Q.toString(36)
    }

    function iS4(A) {
        switch (A.status) {
            case "fulfilled":
                return A.value;
            case "rejected":
                throw A.reason;
            default:
                switch (typeof A.status === "string" ? A.then(dO1, dO1) : (A.status = "pending", A.then(function(Q) {
                        A.status === "pending" && (A.status = "fulfilled", A.value = Q)
                    }, function(Q) {
                        A.status === "pending" && (A.status = "rejected", A.reason = Q)
                    })), A.status) {
                    case "fulfilled":
                        return A.value;
                    case "rejected":
                        throw A.reason
                }
        }
        throw A
    }

    function r5A(A, Q, B, G, Z) {
        var Y = typeof A;
        if (Y === "undefined" || Y === "boolean") A = null;
        var J = !1;
        if (A === null) J = !0;
        else switch (Y) {
            case "bigint":
            case "string":
            case "number":
                J = !0;
                break;
            case "object":
                switch (A.$$typeof) {
                    case pO1:
                    case yS4:
                        J = !0;
                        break;
                    case LIQ:
                        return J = A._init, r5A(J(A._payload), Q, B, G, Z)
                }
        }
        if (J) return Z = Z(A), J = G === "" ? "." + mO1(A, 0) : G, wIQ(Z) ? (B = "", J != null && (B = J.replace(qIQ, "$&/") + "/"), r5A(Z, Q, B, "", function(W) {
            return W
        })) : Z != null && (nO1(Z) && (Z = cS4(Z, B + (Z.key == null || A && A.key === Z.key ? "" : ("" + Z.key).replace(qIQ, "$&/") + "/") + J)), Q.push(Z)), 1;
        J = 0;
        var X = G === "" ? "." : G + ":";
        if (wIQ(A))
            for (var I = 0; I < A.length; I++) G = A[I], Y = X + mO1(G, I), J += r5A(G, Q, B, Y, Z);
        else if (I = pS4(A), typeof I === "function")
            for (A = I.call(A), I = 0; !(G = A.next()).done;) G = G.value, Y = X + mO1(G, I++), J += r5A(G, Q, B, Y, Z);
        else if (Y === "object") {
            if (typeof A.then === "function") return r5A(iS4(A), Q, B, G, Z);
            throw Q = String(A), Error("Objects are not valid as a React child (found: " + (Q === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : Q) + "). If you meant to render a collection of children, use an array instead.")
        }
        return J
    }

    function VcA(A, Q, B) {
        if (A == null) return A;
        var G = [],
            Z = 0;
        return r5A(A, G, "", "", function(Y) {
            return Q.call(B, Y, Z++)
        }), G
    }

    function nS4(A) {
        if (A._status === -1) {
            var Q = A._result;
            Q = Q(), Q.then(function(B) {
                if (A._status === 0 || A._status === -1) A._status = 1, A._result = B
            }, function(B) {
                if (A._status === 0 || A._status === -1) A._status = 2, A._result = B
            }), A._status === -1 && (A._status = 0, A._result = Q)
        }
        if (A._status === 1) return A._result.default;
        throw A._result
    }
    var NIQ = typeof reportError === "function" ? reportError : function(A) {
            if (typeof window === "object" && typeof window.ErrorEvent === "function") {
                var Q = new window.ErrorEvent("error", {
                    bubbles: !0,
                    cancelable: !0,
                    message: typeof A === "object" && A !== null && typeof A.message === "string" ? String(A.message) : String(A),
                    error: A
                });
                if (!window.dispatchEvent(Q)) return
            } else if (typeof process === "object" && typeof process.emit === "function") {
                process.emit("uncaughtException", A);
                return
            }
            console.error(A)
        },
        aS4 = {
            map: VcA,
            forEach: function(A, Q, B) {
                VcA(A, function() {
                    Q.apply(this, arguments)
                }, B)
            },
            count: function(A) {
                var Q = 0;
                return VcA(A, function() {
                    Q++
                }), Q
            },
            toArray: function(A) {
                return VcA(A, function(Q) {
                    return Q
                }) || []
            },
            only: function(A) {
                if (!nO1(A)) throw Error("React.Children.only expected to receive a single React element child.");
                return A
            }
        };
    oS4.Activity = dS4;
    oS4.Children = aS4;
    oS4.Component = s5A;
    oS4.Fragment = vS4;
    oS4.Profiler = bS4;
    oS4.PureComponent = cO1;
    oS4.StrictMode = kS4;
    oS4.Suspense = uS4;
    oS4.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = iY;
    oS4.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(A) {
            return iY.H.useMemoCache(A)
        }
    };
    oS4.cache = function(A) {
        return function() {
            return A.apply(null, arguments)
        }
    };
    oS4.cacheSignal = function() {
        return null
    };
    oS4.cloneElement = function(A, Q, B) {
        if (A === null || A === void 0) throw Error("The argument must be a React element, but you passed " + A + ".");
        var G = MIQ({}, A.props),
            Z = A.key;
        if (Q != null)
            for (Y in Q.key !== void 0 && (Z = "" + Q.key), Q) !jIQ.call(Q, Y) || Y === "key" || Y === "__self" || Y === "__source" || Y === "ref" && Q.ref === void 0 || (G[Y] = Q[Y]);
        var Y = arguments.length - 2;
        if (Y === 1) G.children = B;
        else if (1 < Y) {
            for (var J = Array(Y), X = 0; X < Y; X++) J[X] = arguments[X + 2];
            G.children = J
        }
        return iO1(A.type, Z, G)
    };
    oS4.createContext = function(A) {
        return A = {
            $$typeof: hS4,
            _currentValue: A,
            _currentValue2: A,
            _threadCount: 0,
            Provider: null,
            Consumer: null
        }, A.Provider = A, A.Consumer = {
            $$typeof: fS4,
            _context: A
        }, A
    };
    oS4.createElement = function(A, Q, B) {
        var G, Z = {},
            Y = null;
        if (Q != null)
            for (G in Q.key !== void 0 && (Y = "" + Q.key), Q) jIQ.call(Q, G) && G !== "key" && G !== "__self" && G !== "__source" && (Z[G] = Q[G]);
        var J = arguments.length - 2;
        if (J === 1) Z.children = B;
        else if (1 < J) {
            for (var X = Array(J), I = 0; I < J; I++) X[I] = arguments[I + 2];
            Z.children = X
        }
        if (A && A.defaultProps)
            for (G in J = A.defaultProps, J) Z[G] === void 0 && (Z[G] = J[G]);
        return iO1(A, Y, Z)
    };
    oS4.createRef = function() {
        return {
            current: null
        }
    };
    oS4.forwardRef = function(A) {
        return {
            $$typeof: gS4,
            render: A
        }
    };
    oS4.isValidElement = nO1;
    oS4.lazy = function(A) {
        return {
            $$typeof: LIQ,
            _payload: {
                _status: -1,
                _result: A
            },
            _init: nS4
        }
    };
    oS4.memo = function(A, Q) {
        return {
            $$typeof: mS4,
            type: A,
            compare: Q === void 0 ? null : Q
        }
    };
    oS4.startTransition = function(A) {
        var Q = iY.T,
            B = {};
        iY.T = B;
        try {
            var G = A(),
                Z = iY.S;
            Z !== null && Z(B, G), typeof G === "object" && G !== null && typeof G.then === "function" && G.then(dO1, NIQ)
        } catch (Y) {
            NIQ(Y)
        } finally {
            Q !== null && B.types !== null && (Q.types = B.types), iY.T = Q
        }
    };
    oS4.unstable_useCacheRefresh = function() {
        return iY.H.useCacheRefresh()
    };
    oS4.use = function(A) {
        return iY.H.use(A)
    };
    oS4.useActionState = function(A, Q, B) {
        return iY.H.useActionState(A, Q, B)
    };
    oS4.useCallback = function(A, Q) {
        return iY.H.useCallback(A, Q)
    };
    oS4.useContext = function(A) {
        return iY.H.useContext(A)
    };
    oS4.useDebugValue = function() {};
    oS4.useDeferredValue = function(A, Q) {
        return iY.H.useDeferredValue(A, Q)
    };
    oS4.useEffect = function(A, Q) {
        return iY.H.useEffect(A, Q)
    };
    oS4.useEffectEvent = function(A) {
        return iY.H.useEffectEvent(A)
    };
    oS4.useId = function() {
        return iY.H.useId()
    };
    oS4.useImperativeHandle = function(A, Q, B) {
        return iY.H.useImperativeHandle(A, Q, B)
    };
    oS4.useInsertionEffect = function(A, Q) {
        return iY.H.useInsertionEffect(A, Q)
    };
    oS4.useLayoutEffect = function(A, Q) {
        return iY.H.useLayoutEffect(A, Q)
    };
    oS4.useMemo = function(A, Q) {
        return iY.H.useMemo(A, Q)
    };
    oS4.useOptimistic = function(A, Q) {
        return iY.H.useOptimistic(A, Q)
    };
    oS4.useReducer = function(A, Q, B) {
        return iY.H.useReducer(A, Q, B)
    };
    oS4.useRef = function(A) {
        return iY.H.useRef(A)
    };
    oS4.useState = function(A) {
        return iY.H.useState(A)
    };
    oS4.useSyncExternalStore = function(A, Q, B) {
        return iY.H.useSyncExternalStore(A, Q, B)
    };
    oS4.useTransition = function() {
        return iY.H.useTransition()
    };
    oS4.version = "19.2.0"
});
