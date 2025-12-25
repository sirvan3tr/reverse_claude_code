var LJQ = U((NJQ, wO1) => {
    /*!
        localForage -- Offline Storage, Improved
        Version 1.10.0
        https://localforage.github.io/localForage
        (c) 2013-2017 Mozilla, Apache License 2.0
    */
    (function(A) {
        if (typeof NJQ === "object" && typeof wO1 < "u") wO1.exports = A();
        else if (typeof define === "function" && define.amd) define([], A);
        else {
            var Q;
            if (typeof window < "u") Q = window;
            else if (typeof global < "u") Q = global;
            else if (typeof self < "u") Q = self;
            else Q = this;
            Q.localforage = A()
        }
    })(function() {
        var A, Q, B;
        return function G(Z, Y, J) {
            function X(K, V) {
                if (!Y[K]) {
                    if (!Z[K]) {
                        var H = LA;
                        if (!V && H) return H(K, !0);
                        if (I) return I(K, !0);
                        var D = Error("Cannot find module '" + K + "'");
                        throw D.code = "MODULE_NOT_FOUND", D
                    }
                    var F = Y[K] = {
                        exports: {}
                    };
                    Z[K][0].call(F.exports, function(E) {
                        var z = Z[K][1][E];
                        return X(z ? z : E)
                    }, F, F.exports, G, Z, Y, J)
                }
                return Y[K].exports
            }
            var I = LA;
            for (var W = 0; W < J.length; W++) X(J[W]);
            return X
        }({
            1: [function(G, Z, Y) {
                (function(J) {
                    var X = J.MutationObserver || J.WebKitMutationObserver,
                        I;
                    if (X) {
                        var W = 0,
                            K = new X(E),
                            V = J.document.createTextNode("");
                        K.observe(V, {
                            characterData: !0
                        }), I = function() {
                            V.data = W = ++W % 2
                        }
                    } else if (!J.setImmediate && typeof J.MessageChannel < "u") {
                        var H = new J.MessageChannel;
                        H.port1.onmessage = E, I = function() {
                            H.port2.postMessage(0)
                        }
                    } else if ("document" in J && "onreadystatechange" in J.document.createElement("script")) I = function() {
                        var $ = J.document.createElement("script");
                        $.onreadystatechange = function() {
                            E(), $.onreadystatechange = null, $.parentNode.removeChild($), $ = null
                        }, J.document.documentElement.appendChild($)
                    };
                    else I = function() {
                        setTimeout(E, 0)
                    };
                    var D, F = [];

                    function E() {
                        D = !0;
                        var $, L, N = F.length;
                        while (N) {
                            L = F, F = [], $ = -1;
                            while (++$ < N) L[$]();
                            N = F.length
                        }
                        D = !1
                    }
                    Z.exports = z;

                    function z($) {
                        if (F.push($) === 1 && !D) I()
                    }
                }).call(this, typeof global < "u" ? global : typeof self < "u" ? self : typeof window < "u" ? window : {})
            }, {}],
            2: [function(G, Z, Y) {
                var J = G(1);

                function X() {}
                var I = {},
                    W = ["REJECTED"],
                    K = ["FULFILLED"],
                    V = ["PENDING"];
                Z.exports = H;

                function H(j) {
                    if (typeof j !== "function") throw TypeError("resolver must be a function");
                    if (this.state = V, this.queue = [], this.outcome = void 0, j !== X) z(this, j)
                }
                H.prototype.catch = function(j) {
                    return this.then(null, j)
                }, H.prototype.then = function(j, P) {
                    if (typeof j !== "function" && this.state === K || typeof P !== "function" && this.state === W) return this;
                    var b = new this.constructor(X);
                    if (this.state !== V) {
                        var S = this.state === K ? j : P;
                        F(b, S, this.outcome)
                    } else this.queue.push(new D(b, j, P));
                    return b
                };

                function D(j, P, b) {
                    if (this.promise = j, typeof P === "function") this.onFulfilled = P, this.callFulfilled = this.otherCallFulfilled;
                    if (typeof b === "function") this.onRejected = b, this.callRejected = this.otherCallRejected
                }
                D.prototype.callFulfilled = function(j) {
                    I.resolve(this.promise, j)
                }, D.prototype.otherCallFulfilled = function(j) {
                    F(this.promise, this.onFulfilled, j)
                }, D.prototype.callRejected = function(j) {
                    I.reject(this.promise, j)
                }, D.prototype.otherCallRejected = function(j) {
                    F(this.promise, this.onRejected, j)
                };

                function F(j, P, b) {
                    J(function() {
                        var S;
                        try {
                            S = P(b)
                        } catch (u) {
                            return I.reject(j, u)
                        }
                        if (S === j) I.reject(j, TypeError("Cannot resolve promise with itself"));
                        else I.resolve(j, S)
                    })
                }
                I.resolve = function(j, P) {
                    var b = $(E, P);
                    if (b.status === "error") return I.reject(j, b.value);
                    var S = b.value;
                    if (S) z(j, S);
                    else {
                        j.state = K, j.outcome = P;
                        var u = -1,
                            g = j.queue.length;
                        while (++u < g) j.queue[u].callFulfilled(P)
                    }
                    return j
                }, I.reject = function(j, P) {
                    j.state = W, j.outcome = P;
                    var b = -1,
                        S = j.queue.length;
                    while (++b < S) j.queue[b].callRejected(P);
                    return j
                };

                function E(j) {
                    var P = j && j.then;
                    if (j && (typeof j === "object" || typeof j === "function") && typeof P === "function") return function() {
                        P.apply(j, arguments)
                    }
                }

                function z(j, P) {
                    var b = !1;

                    function S(c) {
                        if (b) return;
                        b = !0, I.reject(j, c)
                    }

                    function u(c) {
                        if (b) return;
                        b = !0, I.resolve(j, c)
                    }

                    function g() {
                        P(u, S)
                    }
                    var s = $(g);
                    if (s.status === "error") S(s.value)
                }

                function $(j, P) {
                    var b = {};
                    try {
                        b.value = j(P), b.status = "success"
                    } catch (S) {
                        b.status = "error", b.value = S
                    }
                    return b
                }
                H.resolve = L;

                function L(j) {
                    if (j instanceof this) return j;
                    return I.resolve(new this(X), j)
                }
                H.reject = N;

                function N(j) {
                    var P = new this(X);
                    return I.reject(P, j)
                }
                H.all = M;

                function M(j) {
                    var P = this;
                    if (Object.prototype.toString.call(j) !== "[object Array]") return this.reject(TypeError("must be an array"));
                    var b = j.length,
                        S = !1;
                    if (!b) return this.resolve([]);
                    var u = Array(b),
                        g = 0,
                        s = -1,
                        c = new this(X);
                    while (++s < b) v(j[s], s);
                    return c;

                    function v(d, e) {
                        P.resolve(d).then(QA, function(TA) {
                            if (!S) S = !0, I.reject(c, TA)
                        });

                        function QA(TA) {
                            if (u[e] = TA, ++g === b && !S) S = !0, I.resolve(c, u)
                        }
                    }
                }
                H.race = R;

                function R(j) {
                    var P = this;
                    if (Object.prototype.toString.call(j) !== "[object Array]") return this.reject(TypeError("must be an array"));
                    var b = j.length,
                        S = !1;
                    if (!b) return this.resolve([]);
                    var u = -1,
                        g = new this(X);
                    while (++u < b) s(j[u]);
                    return g;

                    function s(c) {
                        P.resolve(c).then(function(v) {
                            if (!S) S = !0, I.resolve(g, v)
                        }, function(v) {
                            if (!S) S = !0, I.reject(g, v)
                        })
                    }
                }
            }, {
                "1": 1
            }],
            3: [function(G, Z, Y) {
                (function(J) {
                    if (typeof J.Promise !== "function") J.Promise = G(2)
                }).call(this, typeof global < "u" ? global : typeof self < "u" ? self : typeof window < "u" ? window : {})
            }, {
                "2": 2
            }],
            4: [function(G, Z, Y) {
                var J = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function(aA) {
                    return typeof aA
                } : function(aA) {
                    return aA && typeof Symbol === "function" && aA.constructor === Symbol && aA !== Symbol.prototype ? "symbol" : typeof aA
                };

                function X(aA, XA) {
                    if (!(aA instanceof XA)) throw TypeError("Cannot call a class as a function")
                }

                function I() {
                    try {
                        if (typeof indexedDB < "u") return indexedDB;
                        if (typeof webkitIndexedDB < "u") return webkitIndexedDB;
                        if (typeof mozIndexedDB < "u") return mozIndexedDB;
                        if (typeof OIndexedDB < "u") return OIndexedDB;
                        if (typeof msIndexedDB < "u") return msIndexedDB
                    } catch (aA) {
                        return
                    }
                }
                var W = I();

                function K() {
                    try {
                        if (!W || !W.open) return !1;
                        var aA = typeof openDatabase < "u" && /(Safari|iPhone|iPad|iPod)/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) && !/BlackBerry/.test(navigator.platform),
                            XA = typeof fetch === "function" && fetch.toString().indexOf("[native code") !== -1;
                        return (!aA || XA) && typeof indexedDB < "u" && typeof IDBKeyRange < "u"
                    } catch (GA) {
                        return !1
                    }
                }

                function V(aA, XA) {
                    aA = aA || [], XA = XA || {};
                    try {
                        return new Blob(aA, XA)
                    } catch (dA) {
                        if (dA.name !== "TypeError") throw dA;
                        var GA = typeof BlobBuilder < "u" ? BlobBuilder : typeof MSBlobBuilder < "u" ? MSBlobBuilder : typeof MozBlobBuilder < "u" ? MozBlobBuilder : WebKitBlobBuilder,
                            vA = new GA;
                        for (var uA = 0; uA < aA.length; uA += 1) vA.append(aA[uA]);
                        return vA.getBlob(XA.type)
                    }
                }
                if (typeof Promise > "u") G(3);
                var H = Promise;

                function D(aA, XA) {
                    if (XA) aA.then(function(GA) {
                        XA(null, GA)
                    }, function(GA) {
                        XA(GA)
                    })
                }

                function F(aA, XA, GA) {
                    if (typeof XA === "function") aA.then(XA);
                    if (typeof GA === "function") aA.catch(GA)
                }

                function E(aA) {
                    if (typeof aA !== "string") console.warn(aA + " used as a key, but it is not a string."), aA = String(aA);
                    return aA
                }

                function z() {
                    if (arguments.length && typeof arguments[arguments.length - 1] === "function") return arguments[arguments.length - 1]
                }
                var $ = "local-forage-detect-blob-support",
                    L = void 0,
                    N = {},
                    M = Object.prototype.toString,
                    R = "readonly",
                    j = "readwrite";

                function P(aA) {
                    var XA = aA.length,
                        GA = new ArrayBuffer(XA),
                        vA = new Uint8Array(GA);
                    for (var uA = 0; uA < XA; uA++) vA[uA] = aA.charCodeAt(uA);
                    return GA
                }

                function b(aA) {
                    return new H(function(XA) {
                        var GA = aA.transaction($, j),
                            vA = V([""]);
                        GA.objectStore($).put(vA, "key"), GA.onabort = function(uA) {
                            uA.preventDefault(), uA.stopPropagation(), XA(!1)
                        }, GA.oncomplete = function() {
                            var uA = navigator.userAgent.match(/Chrome\/(\d+)/),
                                dA = navigator.userAgent.match(/Edge\//);
                            XA(dA || !uA || parseInt(uA[1], 10) >= 43)
                        }
                    }).catch(function() {
                        return !1
                    })
                }

                function S(aA) {
                    if (typeof L === "boolean") return H.resolve(L);
                    return b(aA).then(function(XA) {
                        return L = XA, L
                    })
                }

                function u(aA) {
                    var XA = N[aA.name],
                        GA = {};
                    if (GA.promise = new H(function(vA, uA) {
                            GA.resolve = vA, GA.reject = uA
                        }), XA.deferredOperations.push(GA), !XA.dbReady) XA.dbReady = GA.promise;
                    else XA.dbReady = XA.dbReady.then(function() {
                        return GA.promise
                    })
                }

                function g(aA) {
                    var XA = N[aA.name],
                        GA = XA.deferredOperations.pop();
                    if (GA) return GA.resolve(), GA.promise
                }

                function s(aA, XA) {
                    var GA = N[aA.name],
                        vA = GA.deferredOperations.pop();
                    if (vA) return vA.reject(XA), vA.promise
                }

                function c(aA, XA) {
                    return new H(function(GA, vA) {
                        if (N[aA.name] = N[aA.name] || YA(), aA.db)
                            if (XA) u(aA), aA.db.close();
                            else return GA(aA.db);
                        var uA = [aA.name];
                        if (XA) uA.push(aA.version);
                        var dA = W.open.apply(W, uA);
                        if (XA) dA.onupgradeneeded = function(N1) {
                            var v1 = dA.result;
                            try {
                                if (v1.createObjectStore(aA.storeName), N1.oldVersion <= 1) v1.createObjectStore($)
                            } catch (u1) {
                                if (u1.name === "ConstraintError") console.warn('The database "' + aA.name + '" has been upgraded from version ' + N1.oldVersion + " to version " + N1.newVersion + ', but the storage "' + aA.storeName + '" already exists.');
                                else throw u1
                            }
                        };
                        dA.onerror = function(N1) {
                            N1.preventDefault(), vA(dA.error)
                        }, dA.onsuccess = function() {
                            var N1 = dA.result;
                            N1.onversionchange = function(v1) {
                                v1.target.close()
                            }, GA(N1), g(aA)
                        }
                    })
                }

                function v(aA) {
                    return c(aA, !1)
                }

                function d(aA) {
                    return c(aA, !0)
                }

                function e(aA, XA) {
                    if (!aA.db) return !0;
                    var GA = !aA.db.objectStoreNames.contains(aA.storeName),
                        vA = aA.version < aA.db.version,
                        uA = aA.version > aA.db.version;
                    if (vA) {
                        if (aA.version !== XA) console.warn('The database "' + aA.name + `" can't be downgraded from version ` + aA.db.version + " to version " + aA.version + ".");
                        aA.version = aA.db.version
                    }
                    if (uA || GA) {
                        if (GA) {
                            var dA = aA.db.version + 1;
                            if (dA > aA.version) aA.version = dA
                        }
                        return !0
                    }
                    return !1
                }

                function QA(aA) {
                    return new H(function(XA, GA) {
                        var vA = new FileReader;
                        vA.onerror = GA, vA.onloadend = function(uA) {
                            var dA = btoa(uA.target.result || "");
                            XA({
                                __local_forage_encoded_blob: !0,
                                data: dA,
                                type: aA.type
                            })
                        }, vA.readAsBinaryString(aA)
                    })
                }

                function TA(aA) {
                    var XA = P(atob(aA.data));
                    return V([XA], {
                        type: aA.type
                    })
                }

                function wA(aA) {
                    return aA && aA.__local_forage_encoded_blob
                }

                function zA(aA) {
                    var XA = this,
                        GA = XA._initReady().then(function() {
                            var vA = N[XA._dbInfo.name];
                            if (vA && vA.dbReady) return vA.dbReady
                        });
                    return F(GA, aA, aA), GA
                }

                function SA(aA) {
                    u(aA);
                    var XA = N[aA.name],
                        GA = XA.forages;
                    for (var vA = 0; vA < GA.length; vA++) {
                        var uA = GA[vA];
                        if (uA._dbInfo.db) uA._dbInfo.db.close(), uA._dbInfo.db = null
                    }
                    return aA.db = null, v(aA).then(function(dA) {
                        if (aA.db = dA, e(aA)) return d(aA);
                        return dA
                    }).then(function(dA) {
                        aA.db = XA.db = dA;
                        for (var N1 = 0; N1 < GA.length; N1++) GA[N1]._dbInfo.db = dA
                    }).catch(function(dA) {
                        throw s(aA, dA), dA
                    })
                }

                function _A(aA, XA, GA, vA) {
                    if (vA === void 0) vA = 1;
                    try {
                        var uA = aA.db.transaction(aA.storeName, XA);
                        GA(null, uA)
                    } catch (dA) {
                        if (vA > 0 && (!aA.db || dA.name === "InvalidStateError" || dA.name === "NotFoundError")) return H.resolve().then(function() {
                            if (!aA.db || dA.name === "NotFoundError" && !aA.db.objectStoreNames.contains(aA.storeName) && aA.version <= aA.db.version) {
                                if (aA.db) aA.version = aA.db.version + 1;
                                return d(aA)
                            }
                        }).then(function() {
                            return SA(aA).then(function() {
                                _A(aA, XA, GA, vA - 1)
                            })
                        }).catch(GA);
                        GA(dA)
                    }
                }

                function YA() {
                    return {
                        forages: [],
                        db: null,
                        dbReady: null,
                        deferredOperations: []
                    }
                }

                function RA(aA) {
                    var XA = this,
                        GA = {
                            db: null
                        };
                    if (aA)
                        for (var vA in aA) GA[vA] = aA[vA];
                    var uA = N[GA.name];
                    if (!uA) uA = YA(), N[GA.name] = uA;
                    if (uA.forages.push(XA), !XA._initReady) XA._initReady = XA.ready, XA.ready = zA;
                    var dA = [];

                    function N1() {
                        return H.resolve()
                    }
                    for (var v1 = 0; v1 < uA.forages.length; v1++) {
                        var u1 = uA.forages[v1];
                        if (u1 !== XA) dA.push(u1._initReady().catch(N1))
                    }
                    var H1 = uA.forages.slice(0);
                    return H.all(dA).then(function() {
                        return GA.db = uA.db, v(GA)
                    }).then(function(D1) {
                        if (GA.db = D1, e(GA, XA._defaultConfig.version)) return d(GA);
                        return D1
                    }).then(function(D1) {
                        GA.db = uA.db = D1, XA._dbInfo = GA;
                        for (var j1 = 0; j1 < H1.length; j1++) {
                            var a0 = H1[j1];
                            if (a0 !== XA) a0._dbInfo.db = GA.db, a0._dbInfo.version = GA.version
                        }
                    })
                }

                function EA(aA, XA) {
                    var GA = this;
                    aA = E(aA);
                    var vA = new H(function(uA, dA) {
                        GA.ready().then(function() {
                            _A(GA._dbInfo, R, function(N1, v1) {
                                if (N1) return dA(N1);
                                try {
                                    var u1 = v1.objectStore(GA._dbInfo.storeName),
                                        H1 = u1.get(aA);
                                    H1.onsuccess = function() {
                                        var D1 = H1.result;
                                        if (D1 === void 0) D1 = null;
                                        if (wA(D1)) D1 = TA(D1);
                                        uA(D1)
                                    }, H1.onerror = function() {
                                        dA(H1.error)
                                    }
                                } catch (D1) {
                                    dA(D1)
                                }
                            })
                        }).catch(dA)
                    });
                    return D(vA, XA), vA
                }

                function xA(aA, XA) {
                    var GA = this,
                        vA = new H(function(uA, dA) {
                            GA.ready().then(function() {
                                _A(GA._dbInfo, R, function(N1, v1) {
                                    if (N1) return dA(N1);
                                    try {
                                        var u1 = v1.objectStore(GA._dbInfo.storeName),
                                            H1 = u1.openCursor(),
                                            D1 = 1;
                                        H1.onsuccess = function() {
                                            var j1 = H1.result;
                                            if (j1) {
                                                var a0 = j1.value;
                                                if (wA(a0)) a0 = TA(a0);
                                                var KQ = aA(a0, j1.key, D1++);
                                                if (KQ !== void 0) uA(KQ);
                                                else j1.continue()
                                            } else uA()
                                        }, H1.onerror = function() {
                                            dA(H1.error)
                                        }
                                    } catch (j1) {
                                        dA(j1)
                                    }
                                })
                            }).catch(dA)
                        });
                    return D(vA, XA), vA
                }

                function DA(aA, XA, GA) {
                    var vA = this;
                    aA = E(aA);
                    var uA = new H(function(dA, N1) {
                        var v1;
                        vA.ready().then(function() {
                            if (v1 = vA._dbInfo, M.call(XA) === "[object Blob]") return S(v1.db).then(function(u1) {
                                if (u1) return XA;
                                return QA(XA)
                            });
                            return XA
                        }).then(function(u1) {
                            _A(vA._dbInfo, j, function(H1, D1) {
                                if (H1) return N1(H1);
                                try {
                                    var j1 = D1.objectStore(vA._dbInfo.storeName);
                                    if (u1 === null) u1 = void 0;
                                    var a0 = j1.put(u1, aA);
                                    D1.oncomplete = function() {
                                        if (u1 === void 0) u1 = null;
                                        dA(u1)
                                    }, D1.onabort = D1.onerror = function() {
                                        var KQ = a0.error ? a0.error : a0.transaction.error;
                                        N1(KQ)
                                    }
                                } catch (KQ) {
                                    N1(KQ)
                                }
                            })
                        }).catch(N1)
                    });
                    return D(uA, GA), uA
                }

                function mA(aA, XA) {
                    var GA = this;
                    aA = E(aA);
                    var vA = new H(function(uA, dA) {
                        GA.ready().then(function() {
                            _A(GA._dbInfo, j, function(N1, v1) {
                                if (N1) return dA(N1);
                                try {
                                    var u1 = v1.objectStore(GA._dbInfo.storeName),
                                        H1 = u1.delete(aA);
                                    v1.oncomplete = function() {
                                        uA()
                                    }, v1.onerror = function() {
                                        dA(H1.error)
                                    }, v1.onabort = function() {
                                        var D1 = H1.error ? H1.error : H1.transaction.error;
                                        dA(D1)
                                    }
                                } catch (D1) {
                                    dA(D1)
                                }
                            })
                        }).catch(dA)
                    });
                    return D(vA, XA), vA
                }

                function AA(aA) {
                    var XA = this,
                        GA = new H(function(vA, uA) {
                            XA.ready().then(function() {
                                _A(XA._dbInfo, j, function(dA, N1) {
                                    if (dA) return uA(dA);
                                    try {
                                        var v1 = N1.objectStore(XA._dbInfo.storeName),
                                            u1 = v1.clear();
                                        N1.oncomplete = function() {
                                            vA()
                                        }, N1.onabort = N1.onerror = function() {
                                            var H1 = u1.error ? u1.error : u1.transaction.error;
                                            uA(H1)
                                        }
                                    } catch (H1) {
                                        uA(H1)
                                    }
                                })
                            }).catch(uA)
                        });
                    return D(GA, aA), GA
                }

                function WA(aA) {
                    var XA = this,
                        GA = new H(function(vA, uA) {
                            XA.ready().then(function() {
                                _A(XA._dbInfo, R, function(dA, N1) {
                                    if (dA) return uA(dA);
                                    try {
                                        var v1 = N1.objectStore(XA._dbInfo.storeName),
                                            u1 = v1.count();
                                        u1.onsuccess = function() {
                                            vA(u1.result)
                                        }, u1.onerror = function() {
                                            uA(u1.error)
                                        }
                                    } catch (H1) {
                                        uA(H1)
                                    }
                                })
                            }).catch(uA)
                        });
                    return D(GA, aA), GA
                }

                function qA(aA, XA) {
                    var GA = this,
                        vA = new H(function(uA, dA) {
                            if (aA < 0) {
                                uA(null);
                                return
                            }
                            GA.ready().then(function() {
                                _A(GA._dbInfo, R, function(N1, v1) {
                                    if (N1) return dA(N1);
                                    try {
                                        var u1 = v1.objectStore(GA._dbInfo.storeName),
                                            H1 = !1,
                                            D1 = u1.openKeyCursor();
                                        D1.onsuccess = function() {
                                            var j1 = D1.result;
                                            if (!j1) {
                                                uA(null);
                                                return
                                            }
                                            if (aA === 0) uA(j1.key);
                                            else if (!H1) H1 = !0, j1.advance(aA);
                                            else uA(j1.key)
                                        }, D1.onerror = function() {
                                            dA(D1.error)
                                        }
                                    } catch (j1) {
                                        dA(j1)
                                    }
                                })
                            }).catch(dA)
                        });
                    return D(vA, XA), vA
                }

                function $A(aA) {
                    var XA = this,
                        GA = new H(function(vA, uA) {
                            XA.ready().then(function() {
                                _A(XA._dbInfo, R, function(dA, N1) {
                                    if (dA) return uA(dA);
                                    try {
                                        var v1 = N1.objectStore(XA._dbInfo.storeName),
                                            u1 = v1.openKeyCursor(),
                                            H1 = [];
                                        u1.onsuccess = function() {
                                            var D1 = u1.result;
                                            if (!D1) {
                                                vA(H1);
                                                return
                                            }
                                            H1.push(D1.key), D1.continue()
                                        }, u1.onerror = function() {
                                            uA(u1.error)
                                        }
                                    } catch (D1) {
                                        uA(D1)
                                    }
                                })
                            }).catch(uA)
                        });
                    return D(GA, aA), GA
                }

                function KA(aA, XA) {
                    XA = z.apply(this, arguments);
                    var GA = this.config();
                    if (aA = typeof aA !== "function" && aA || {}, !aA.name) aA.name = aA.name || GA.name, aA.storeName = aA.storeName || GA.storeName;
                    var vA = this,
                        uA;
                    if (!aA.name) uA = H.reject("Invalid arguments");
                    else {
                        var dA = aA.name === GA.name && vA._dbInfo.db,
                            N1 = dA ? H.resolve(vA._dbInfo.db) : v(aA).then(function(v1) {
                                var u1 = N[aA.name],
                                    H1 = u1.forages;
                                u1.db = v1;
                                for (var D1 = 0; D1 < H1.length; D1++) H1[D1]._dbInfo.db = v1;
                                return v1
                            });
                        if (!aA.storeName) uA = N1.then(function(v1) {
                            u(aA);
                            var u1 = N[aA.name],
                                H1 = u1.forages;
                            v1.close();
                            for (var D1 = 0; D1 < H1.length; D1++) {
                                var j1 = H1[D1];
                                j1._dbInfo.db = null
                            }
                            var a0 = new H(function(KQ, aB) {
                                var eB = W.deleteDatabase(aA.name);
                                eB.onerror = function() {
                                    var N2 = eB.result;
                                    if (N2) N2.close();
                                    aB(eB.error)
                                }, eB.onblocked = function() {
                                    console.warn('dropInstance blocked for database "' + aA.name + '" until all open connections are closed')
                                }, eB.onsuccess = function() {
                                    var N2 = eB.result;
                                    if (N2) N2.close();
                                    KQ(N2)
                                }
                            });
                            return a0.then(function(KQ) {
                                u1.db = KQ;
                                for (var aB = 0; aB < H1.length; aB++) {
                                    var eB = H1[aB];
                                    g(eB._dbInfo)
                                }
                            }).catch(function(KQ) {
                                throw (s(aA, KQ) || H.resolve()).catch(function() {}), KQ
                            })
                        });
                        else uA = N1.then(function(v1) {
                            if (!v1.objectStoreNames.contains(aA.storeName)) return;
                            var u1 = v1.version + 1;
                            u(aA);
                            var H1 = N[aA.name],
                                D1 = H1.forages;
                            v1.close();
                            for (var j1 = 0; j1 < D1.length; j1++) {
                                var a0 = D1[j1];
                                a0._dbInfo.db = null, a0._dbInfo.version = u1
                            }
                            var KQ = new H(function(aB, eB) {
                                var N2 = W.open(aA.name, u1);
                                N2.onerror = function(q6) {
                                    var M7 = N2.result;
                                    M7.close(), eB(q6)
                                }, N2.onupgradeneeded = function() {
                                    var q6 = N2.result;
                                    q6.deleteObjectStore(aA.storeName)
                                }, N2.onsuccess = function() {
                                    var q6 = N2.result;
                                    q6.close(), aB(q6)
                                }
                            });
                            return KQ.then(function(aB) {
                                H1.db = aB;
                                for (var eB = 0; eB < D1.length; eB++) {
                                    var N2 = D1[eB];
                                    N2._dbInfo.db = aB, g(N2._dbInfo)
                                }
                            }).catch(function(aB) {
                                throw (s(aA, aB) || H.resolve()).catch(function() {}), aB
                            })
                        })
                    }
                    return D(uA, XA), uA
                }
                var CA = {
                    _driver: "asyncStorage",
                    _initStorage: RA,
                    _support: K(),
                    iterate: xA,
                    getItem: EA,
                    setItem: DA,
                    removeItem: mA,
                    clear: AA,
                    length: WA,
                    key: qA,
                    keys: $A,
                    dropInstance: KA
                };

                function kA() {
                    return typeof openDatabase === "function"
                }
                var fA = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
                    Q1 = "~~local_forage_type~",
                    W1 = /^~~local_forage_type~([^~]+)~/,
                    MA = "__lfsc__:",
                    tA = MA.length,
                    m1 = "arbf",
                    _1 = "blob",
                    H0 = "si08",
                    AQ = "ui08",
                    l0 = "uic8",
                    XQ = "si16",
                    k1 = "si32",
                    MQ = "ur16",
                    F1 = "ui32",
                    $1 = "fl32",
                    a1 = "fl64",
                    z0 = tA + m1.length,
                    m0 = Object.prototype.toString;

                function j0(aA) {
                    var XA = aA.length * 0.75,
                        GA = aA.length,
                        vA, uA = 0,
                        dA, N1, v1, u1;
                    if (aA[aA.length - 1] === "=") {
                        if (XA--, aA[aA.length - 2] === "=") XA--
                    }
                    var H1 = new ArrayBuffer(XA),
                        D1 = new Uint8Array(H1);
                    for (vA = 0; vA < GA; vA += 4) dA = fA.indexOf(aA[vA]), N1 = fA.indexOf(aA[vA + 1]), v1 = fA.indexOf(aA[vA + 2]), u1 = fA.indexOf(aA[vA + 3]), D1[uA++] = dA << 2 | N1 >> 4, D1[uA++] = (N1 & 15) << 4 | v1 >> 2, D1[uA++] = (v1 & 3) << 6 | u1 & 63;
                    return H1
                }

                function FA(aA) {
                    var XA = new Uint8Array(aA),
                        GA = "",
                        vA;
                    for (vA = 0; vA < XA.length; vA += 3) GA += fA[XA[vA] >> 2], GA += fA[(XA[vA] & 3) << 4 | XA[vA + 1] >> 4], GA += fA[(XA[vA + 1] & 15) << 2 | XA[vA + 2] >> 6], GA += fA[XA[vA + 2] & 63];
                    if (XA.length % 3 === 2) GA = GA.substring(0, GA.length - 1) + "=";
                    else if (XA.length % 3 === 1) GA = GA.substring(0, GA.length - 2) + "==";
                    return GA
                }

                function OA(aA, XA) {
                    var GA = "";
                    if (aA) GA = m0.call(aA);
                    if (aA && (GA === "[object ArrayBuffer]" || aA.buffer && m0.call(aA.buffer) === "[object ArrayBuffer]")) {
                        var vA, uA = MA;
                        if (aA instanceof ArrayBuffer) vA = aA, uA += m1;
                        else if (vA = aA.buffer, GA === "[object Int8Array]") uA += H0;
                        else if (GA === "[object Uint8Array]") uA += AQ;
                        else if (GA === "[object Uint8ClampedArray]") uA += l0;
                        else if (GA === "[object Int16Array]") uA += XQ;
                        else if (GA === "[object Uint16Array]") uA += MQ;
                        else if (GA === "[object Int32Array]") uA += k1;
                        else if (GA === "[object Uint32Array]") uA += F1;
                        else if (GA === "[object Float32Array]") uA += $1;
                        else if (GA === "[object Float64Array]") uA += a1;
                        else XA(Error("Failed to get type for BinaryArray"));
                        XA(uA + FA(vA))
                    } else if (GA === "[object Blob]") {
                        var dA = new FileReader;
                        dA.onload = function() {
                            var N1 = Q1 + aA.type + "~" + FA(this.result);
                            XA(MA + _1 + N1)
                        }, dA.readAsArrayBuffer(aA)
                    } else try {
                        XA(JSON.stringify(aA))
                    } catch (N1) {
                        console.error("Couldn't convert value into a JSON string: ", aA), XA(null, N1)
                    }
                }

                function X1(aA) {
                    if (aA.substring(0, tA) !== MA) return JSON.parse(aA);
                    var XA = aA.substring(z0),
                        GA = aA.substring(tA, z0),
                        vA;
                    if (GA === _1 && W1.test(XA)) {
                        var uA = XA.match(W1);
                        vA = uA[1], XA = XA.substring(uA[0].length)
                    }
                    var dA = j0(XA);
                    switch (GA) {
                        case m1:
                            return dA;
                        case _1:
                            return V([dA], {
                                type: vA
                            });
                        case H0:
                            return new Int8Array(dA);
                        case AQ:
                            return new Uint8Array(dA);
                        case l0:
                            return new Uint8ClampedArray(dA);
                        case XQ:
                            return new Int16Array(dA);
                        case MQ:
                            return new Uint16Array(dA);
                        case k1:
                            return new Int32Array(dA);
                        case F1:
                            return new Uint32Array(dA);
                        case $1:
                            return new Float32Array(dA);
                        case a1:
                            return new Float64Array(dA);
                        default:
                            throw Error("Unkown type: " + GA)
                    }
                }
                var O1 = {
                    serialize: OA,
                    deserialize: X1,
                    stringToBuffer: j0,
                    bufferToString: FA
                };

                function C1(aA, XA, GA, vA) {
                    aA.executeSql("CREATE TABLE IF NOT EXISTS " + XA.storeName + " (id INTEGER PRIMARY KEY, key unique, value)", [], GA, vA)
                }

                function z1(aA) {
                    var XA = this,
                        GA = {
                            db: null
                        };
                    if (aA)
                        for (var vA in aA) GA[vA] = typeof aA[vA] !== "string" ? aA[vA].toString() : aA[vA];
                    var uA = new H(function(dA, N1) {
                        try {
                            GA.db = openDatabase(GA.name, String(GA.version), GA.description, GA.size)
                        } catch (v1) {
                            return N1(v1)
                        }
                        GA.db.transaction(function(v1) {
                            C1(v1, GA, function() {
                                XA._dbInfo = GA, dA()
                            }, function(u1, H1) {
                                N1(H1)
                            })
                        }, N1)
                    });
                    return GA.serializer = O1, uA
                }

                function Y0(aA, XA, GA, vA, uA, dA) {
                    aA.executeSql(GA, vA, uA, function(N1, v1) {
                        if (v1.code === v1.SYNTAX_ERR) N1.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name = ?", [XA.storeName], function(u1, H1) {
                            if (!H1.rows.length) C1(u1, XA, function() {
                                u1.executeSql(GA, vA, uA, dA)
                            }, dA);
                            else dA(u1, v1)
                        }, dA);
                        else dA(N1, v1)
                    }, dA)
                }

                function Z0(aA, XA) {
                    var GA = this;
                    aA = E(aA);
                    var vA = new H(function(uA, dA) {
                        GA.ready().then(function() {
                            var N1 = GA._dbInfo;
                            N1.db.transaction(function(v1) {
                                Y0(v1, N1, "SELECT * FROM " + N1.storeName + " WHERE key = ? LIMIT 1", [aA], function(u1, H1) {
                                    var D1 = H1.rows.length ? H1.rows.item(0).value : null;
                                    if (D1) D1 = N1.serializer.deserialize(D1);
                                    uA(D1)
                                }, function(u1, H1) {
                                    dA(H1)
                                })
                            })
                        }).catch(dA)
                    });
                    return D(vA, XA), vA
                }

                function J0(aA, XA) {
                    var GA = this,
                        vA = new H(function(uA, dA) {
                            GA.ready().then(function() {
                                var N1 = GA._dbInfo;
                                N1.db.transaction(function(v1) {
                                    Y0(v1, N1, "SELECT * FROM " + N1.storeName, [], function(u1, H1) {
                                        var D1 = H1.rows,
                                            j1 = D1.length;
                                        for (var a0 = 0; a0 < j1; a0++) {
                                            var KQ = D1.item(a0),
                                                aB = KQ.value;
                                            if (aB) aB = N1.serializer.deserialize(aB);
                                            if (aB = aA(aB, KQ.key, a0 + 1), aB !== void 0) {
                                                uA(aB);
                                                return
                                            }
                                        }
                                        uA()
                                    }, function(u1, H1) {
                                        dA(H1)
                                    })
                                })
                            }).catch(dA)
                        });
                    return D(vA, XA), vA
                }

                function $Q(aA, XA, GA, vA) {
                    var uA = this;
                    aA = E(aA);
                    var dA = new H(function(N1, v1) {
                        uA.ready().then(function() {
                            if (XA === void 0) XA = null;
                            var u1 = XA,
                                H1 = uA._dbInfo;
                            H1.serializer.serialize(XA, function(D1, j1) {
                                if (j1) v1(j1);
                                else H1.db.transaction(function(a0) {
                                    Y0(a0, H1, "INSERT OR REPLACE INTO " + H1.storeName + " (key, value) VALUES (?, ?)", [aA, D1], function() {
                                        N1(u1)
                                    }, function(KQ, aB) {
                                        v1(aB)
                                    })
                                }, function(a0) {
                                    if (a0.code === a0.QUOTA_ERR) {
                                        if (vA > 0) {
                                            N1($Q.apply(uA, [aA, u1, GA, vA - 1]));
                                            return
                                        }
                                        v1(a0)
                                    }
                                })
                            })
                        }).catch(v1)
                    });
                    return D(dA, GA), dA
                }

                function yB(aA, XA, GA) {
                    return $Q.apply(this, [aA, XA, GA, 1])
                }

                function QB(aA, XA) {
                    var GA = this;
                    aA = E(aA);
                    var vA = new H(function(uA, dA) {
                        GA.ready().then(function() {
                            var N1 = GA._dbInfo;
                            N1.db.transaction(function(v1) {
                                Y0(v1, N1, "DELETE FROM " + N1.storeName + " WHERE key = ?", [aA], function() {
                                    uA()
                                }, function(u1, H1) {
                                    dA(H1)
                                })
                            })
                        }).catch(dA)
                    });
                    return D(vA, XA), vA
                }

                function R2(aA) {
                    var XA = this,
                        GA = new H(function(vA, uA) {
                            XA.ready().then(function() {
                                var dA = XA._dbInfo;
                                dA.db.transaction(function(N1) {
                                    Y0(N1, dA, "DELETE FROM " + dA.storeName, [], function() {
                                        vA()
                                    }, function(v1, u1) {
                                        uA(u1)
                                    })
                                })
                            }).catch(uA)
                        });
                    return D(GA, aA), GA
                }

                function B2(aA) {
                    var XA = this,
                        GA = new H(function(vA, uA) {
                            XA.ready().then(function() {
                                var dA = XA._dbInfo;
                                dA.db.transaction(function(N1) {
                                    Y0(N1, dA, "SELECT COUNT(key) as c FROM " + dA.storeName, [], function(v1, u1) {
                                        var H1 = u1.rows.item(0).c;
                                        vA(H1)
                                    }, function(v1, u1) {
                                        uA(u1)
                                    })
                                })
                            }).catch(uA)
                        });
                    return D(GA, aA), GA
                }

                function L0(aA, XA) {
                    var GA = this,
                        vA = new H(function(uA, dA) {
                            GA.ready().then(function() {
                                var N1 = GA._dbInfo;
                                N1.db.transaction(function(v1) {
                                    Y0(v1, N1, "SELECT key FROM " + N1.storeName + " WHERE id = ? LIMIT 1", [aA + 1], function(u1, H1) {
                                        var D1 = H1.rows.length ? H1.rows.item(0).key : null;
                                        uA(D1)
                                    }, function(u1, H1) {
                                        dA(H1)
                                    })
                                })
                            }).catch(dA)
                        });
                    return D(vA, XA), vA
                }

                function S0(aA) {
                    var XA = this,
                        GA = new H(function(vA, uA) {
                            XA.ready().then(function() {
                                var dA = XA._dbInfo;
                                dA.db.transaction(function(N1) {
                                    Y0(N1, dA, "SELECT key FROM " + dA.storeName, [], function(v1, u1) {
                                        var H1 = [];
                                        for (var D1 = 0; D1 < u1.rows.length; D1++) H1.push(u1.rows.item(D1).key);
                                        vA(H1)
                                    }, function(v1, u1) {
                                        uA(u1)
                                    })
                                })
                            }).catch(uA)
                        });
                    return D(GA, aA), GA
                }

                function U0(aA) {
                    return new H(function(XA, GA) {
                        aA.transaction(function(vA) {
                            vA.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'", [], function(uA, dA) {
                                var N1 = [];
                                for (var v1 = 0; v1 < dA.rows.length; v1++) N1.push(dA.rows.item(v1).name);
                                XA({
                                    db: aA,
                                    storeNames: N1
                                })
                            }, function(uA, dA) {
                                GA(dA)
                            })
                        }, function(vA) {
                            GA(vA)
                        })
                    })
                }

                function iQ(aA, XA) {
                    XA = z.apply(this, arguments);
                    var GA = this.config();
                    if (aA = typeof aA !== "function" && aA || {}, !aA.name) aA.name = aA.name || GA.name, aA.storeName = aA.storeName || GA.storeName;
                    var vA = this,
                        uA;
                    if (!aA.name) uA = H.reject("Invalid arguments");
                    else uA = new H(function(dA) {
                        var N1;
                        if (aA.name === GA.name) N1 = vA._dbInfo.db;
                        else N1 = openDatabase(aA.name, "", "", 0);
                        if (!aA.storeName) dA(U0(N1));
                        else dA({
                            db: N1,
                            storeNames: [aA.storeName]
                        })
                    }).then(function(dA) {
                        return new H(function(N1, v1) {
                            dA.db.transaction(function(u1) {
                                function H1(KQ) {
                                    return new H(function(aB, eB) {
                                        u1.executeSql("DROP TABLE IF EXISTS " + KQ, [], function() {
                                            aB()
                                        }, function(N2, q6) {
                                            eB(q6)
                                        })
                                    })
                                }
                                var D1 = [];
                                for (var j1 = 0, a0 = dA.storeNames.length; j1 < a0; j1++) D1.push(H1(dA.storeNames[j1]));
                                H.all(D1).then(function() {
                                    N1()
                                }).catch(function(KQ) {
                                    v1(KQ)
                                })
                            }, function(u1) {
                                v1(u1)
                            })
                        })
                    });
                    return D(uA, XA), uA
                }
                var I1 = {
                    _driver: "webSQLStorage",
                    _initStorage: z1,
                    _support: kA(),
                    iterate: J0,
                    getItem: Z0,
                    setItem: yB,
                    removeItem: QB,
                    clear: R2,
                    length: B2,
                    key: L0,
                    keys: S0,
                    dropInstance: iQ
                };

                function cA() {
                    try {
                        return typeof localStorage < "u" && "setItem" in localStorage && !!localStorage.setItem
                    } catch (aA) {
                        return !1
                    }
                }

                function Y1(aA, XA) {
                    var GA = aA.name + "/";
                    if (aA.storeName !== XA.storeName) GA += aA.storeName + "/";
                    return GA
                }

                function g1() {
                    var aA = "_localforage_support_test";
                    try {
                        return localStorage.setItem(aA, !0), localStorage.removeItem(aA), !1
                    } catch (XA) {
                        return !0
                    }
                }

                function I0() {
                    return !g1() || localStorage.length > 0
                }

                function UQ(aA) {
                    var XA = this,
                        GA = {};
                    if (aA)
                        for (var vA in aA) GA[vA] = aA[vA];
                    if (GA.keyPrefix = Y1(aA, XA._defaultConfig), !I0()) return H.reject();
                    return XA._dbInfo = GA, GA.serializer = O1, H.resolve()
                }

                function TB(aA) {
                    var XA = this,
                        GA = XA.ready().then(function() {
                            var vA = XA._dbInfo.keyPrefix;
                            for (var uA = localStorage.length - 1; uA >= 0; uA--) {
                                var dA = localStorage.key(uA);
                                if (dA.indexOf(vA) === 0) localStorage.removeItem(dA)
                            }
                        });
                    return D(GA, aA), GA
                }

                function m2(aA, XA) {
                    var GA = this;
                    aA = E(aA);
                    var vA = GA.ready().then(function() {
                        var uA = GA._dbInfo,
                            dA = localStorage.getItem(uA.keyPrefix + aA);
                        if (dA) dA = uA.serializer.deserialize(dA);
                        return dA
                    });
                    return D(vA, XA), vA
                }

                function tB(aA, XA) {
                    var GA = this,
                        vA = GA.ready().then(function() {
                            var uA = GA._dbInfo,
                                dA = uA.keyPrefix,
                                N1 = dA.length,
                                v1 = localStorage.length,
                                u1 = 1;
                            for (var H1 = 0; H1 < v1; H1++) {
                                var D1 = localStorage.key(H1);
                                if (D1.indexOf(dA) !== 0) continue;
                                var j1 = localStorage.getItem(D1);
                                if (j1) j1 = uA.serializer.deserialize(j1);
                                if (j1 = aA(j1, D1.substring(N1), u1++), j1 !== void 0) return j1
                            }
                        });
                    return D(vA, XA), vA
                }

                function W4(aA, XA) {
                    var GA = this,
                        vA = GA.ready().then(function() {
                            var uA = GA._dbInfo,
                                dA;
                            try {
                                dA = localStorage.key(aA)
                            } catch (N1) {
                                dA = null
                            }
                            if (dA) dA = dA.substring(uA.keyPrefix.length);
                            return dA
                        });
                    return D(vA, XA), vA
                }

                function s2(aA) {
                    var XA = this,
                        GA = XA.ready().then(function() {
                            var vA = XA._dbInfo,
                                uA = localStorage.length,
                                dA = [];
                            for (var N1 = 0; N1 < uA; N1++) {
                                var v1 = localStorage.key(N1);
                                if (v1.indexOf(vA.keyPrefix) === 0) dA.push(v1.substring(vA.keyPrefix.length))
                            }
                            return dA
                        });
                    return D(GA, aA), GA
                }

                function Z4(aA) {
                    var XA = this,
                        GA = XA.keys().then(function(vA) {
                            return vA.length
                        });
                    return D(GA, aA), GA
                }

                function K8(aA, XA) {
                    var GA = this;
                    aA = E(aA);
                    var vA = GA.ready().then(function() {
                        var uA = GA._dbInfo;
                        localStorage.removeItem(uA.keyPrefix + aA)
                    });
                    return D(vA, XA), vA
                }

                function $4(aA, XA, GA) {
                    var vA = this;
                    aA = E(aA);
                    var uA = vA.ready().then(function() {
                        if (XA === void 0) XA = null;
                        var dA = XA;
                        return new H(function(N1, v1) {
                            var u1 = vA._dbInfo;
                            u1.serializer.serialize(XA, function(H1, D1) {
                                if (D1) v1(D1);
                                else try {
                                    localStorage.setItem(u1.keyPrefix + aA, H1), N1(dA)
                                } catch (j1) {
                                    if (j1.name === "QuotaExceededError" || j1.name === "NS_ERROR_DOM_QUOTA_REACHED") v1(j1);
                                    v1(j1)
                                }
                            })
                        })
                    });
                    return D(uA, GA), uA
                }

                function T9(aA, XA) {
                    if (XA = z.apply(this, arguments), aA = typeof aA !== "function" && aA || {}, !aA.name) {
                        var GA = this.config();
                        aA.name = aA.name || GA.name, aA.storeName = aA.storeName || GA.storeName
                    }
                    var vA = this,
                        uA;
                    if (!aA.name) uA = H.reject("Invalid arguments");
                    else uA = new H(function(dA) {
                        if (!aA.storeName) dA(aA.name + "/");
                        else dA(Y1(aA, vA._defaultConfig))
                    }).then(function(dA) {
                        for (var N1 = localStorage.length - 1; N1 >= 0; N1--) {
                            var v1 = localStorage.key(N1);
                            if (v1.indexOf(dA) === 0) localStorage.removeItem(v1)
                        }
                    });
                    return D(uA, XA), uA
                }
                var n6 = {
                        _driver: "localStorageWrapper",
                        _initStorage: UQ,
                        _support: cA(),
                        iterate: tB,
                        getItem: m2,
                        setItem: $4,
                        removeItem: K8,
                        clear: TB,
                        length: Z4,
                        key: W4,
                        keys: s2,
                        dropInstance: T9
                    },
                    K4 = function(XA, GA) {
                        return XA === GA || typeof XA === "number" && typeof GA === "number" && isNaN(XA) && isNaN(GA)
                    },
                    f5 = function(XA, GA) {
                        var vA = XA.length,
                            uA = 0;
                        while (uA < vA) {
                            if (K4(XA[uA], GA)) return !0;
                            uA++
                        }
                        return !1
                    },
                    s8 = Array.isArray || function(aA) {
                        return Object.prototype.toString.call(aA) === "[object Array]"
                    },
                    a6 = {},
                    a9 = {},
                    f4 = {
                        INDEXEDDB: CA,
                        WEBSQL: I1,
                        LOCALSTORAGE: n6
                    },
                    q8 = [f4.INDEXEDDB._driver, f4.WEBSQL._driver, f4.LOCALSTORAGE._driver],
                    V4 = ["dropInstance"],
                    v3 = ["clear", "getItem", "iterate", "key", "keys", "length", "removeItem", "setItem"].concat(V4),
                    h4 = {
                        description: "",
                        driver: q8.slice(),
                        name: "localforage",
                        size: 4980736,
                        storeName: "keyvaluepairs",
                        version: 1
                    };

                function IG(aA, XA) {
                    aA[XA] = function() {
                        var GA = arguments;
                        return aA.ready().then(function() {
                            return aA[XA].apply(aA, GA)
                        })
                    }
                }

                function h5() {
                    for (var aA = 1; aA < arguments.length; aA++) {
                        var XA = arguments[aA];
                        if (XA) {
                            for (var GA in XA)
                                if (XA.hasOwnProperty(GA))
                                    if (s8(XA[GA])) arguments[0][GA] = XA[GA].slice();
                                    else arguments[0][GA] = XA[GA]
                        }
                    }
                    return arguments[0]
                }
                var v8 = function() {
                        function aA(XA) {
                            X(this, aA);
                            for (var GA in f4)
                                if (f4.hasOwnProperty(GA)) {
                                    var vA = f4[GA],
                                        uA = vA._driver;
                                    if (this[GA] = uA, !a6[uA]) this.defineDriver(vA)
                                } this._defaultConfig = h5({}, h4), this._config = h5({}, this._defaultConfig, XA), this._driverSet = null, this._initDriver = null, this._ready = !1, this._dbInfo = null, this._wrapLibraryMethodsWithReady(), this.setDriver(this._config.driver).catch(function() {})
                        }
                        return aA.prototype.config = function(GA) {
                            if ((typeof GA > "u" ? "undefined" : J(GA)) === "object") {
                                if (this._ready) return Error("Can't call config() after localforage has been used.");
                                for (var vA in GA) {
                                    if (vA === "storeName") GA[vA] = GA[vA].replace(/\W/g, "_");
                                    if (vA === "version" && typeof GA[vA] !== "number") return Error("Database version must be a number.");
                                    this._config[vA] = GA[vA]
                                }
                                if ("driver" in GA && GA.driver) return this.setDriver(this._config.driver);
                                return !0
                            } else if (typeof GA === "string") return this._config[GA];
                            else return this._config
                        }, aA.prototype.defineDriver = function(GA, vA, uA) {
                            var dA = new H(function(N1, v1) {
                                try {
                                    var u1 = GA._driver,
                                        H1 = Error("Custom driver not compliant; see https://mozilla.github.io/localForage/#definedriver");
                                    if (!GA._driver) {
                                        v1(H1);
                                        return
                                    }
                                    var D1 = v3.concat("_initStorage");
                                    for (var j1 = 0, a0 = D1.length; j1 < a0; j1++) {
                                        var KQ = D1[j1],
                                            aB = !f5(V4, KQ);
                                        if ((aB || GA[KQ]) && typeof GA[KQ] !== "function") {
                                            v1(H1);
                                            return
                                        }
                                    }
                                    var eB = function() {
                                        var M7 = function(NJ) {
                                            return function() {
                                                var AV = Error("Method " + NJ + " is not implemented by the current driver"),
                                                    dX = H.reject(AV);
                                                return D(dX, arguments[arguments.length - 1]), dX
                                            }
                                        };
                                        for (var k3 = 0, lW = V4.length; k3 < lW; k3++) {
                                            var PG = V4[k3];
                                            if (!GA[PG]) GA[PG] = M7(PG)
                                        }
                                    };
                                    eB();
                                    var N2 = function(M7) {
                                        if (a6[u1]) console.info("Redefining LocalForage driver: " + u1);
                                        a6[u1] = GA, a9[u1] = M7, N1()
                                    };
                                    if ("_support" in GA)
                                        if (GA._support && typeof GA._support === "function") GA._support().then(N2, v1);
                                        else N2(!!GA._support);
                                    else N2(!0)
                                } catch (q6) {
                                    v1(q6)
                                }
                            });
                            return F(dA, vA, uA), dA
                        }, aA.prototype.driver = function() {
                            return this._driver || null
                        }, aA.prototype.getDriver = function(GA, vA, uA) {
                            var dA = a6[GA] ? H.resolve(a6[GA]) : H.reject(Error("Driver not found."));
                            return F(dA, vA, uA), dA
                        }, aA.prototype.getSerializer = function(GA) {
                            var vA = H.resolve(O1);
                            return F(vA, GA), vA
                        }, aA.prototype.ready = function(GA) {
                            var vA = this,
                                uA = vA._driverSet.then(function() {
                                    if (vA._ready === null) vA._ready = vA._initDriver();
                                    return vA._ready
                                });
                            return F(uA, GA, GA), uA
                        }, aA.prototype.setDriver = function(GA, vA, uA) {
                            var dA = this;
                            if (!s8(GA)) GA = [GA];
                            var N1 = this._getSupportedDrivers(GA);

                            function v1() {
                                dA._config.driver = dA.driver()
                            }

                            function u1(j1) {
                                return dA._extend(j1), v1(), dA._ready = dA._initStorage(dA._config), dA._ready
                            }

                            function H1(j1) {
                                return function() {
                                    var a0 = 0;

                                    function KQ() {
                                        while (a0 < j1.length) {
                                            var aB = j1[a0];
                                            return a0++, dA._dbInfo = null, dA._ready = null, dA.getDriver(aB).then(u1).catch(KQ)
                                        }
                                        v1();
                                        var eB = Error("No available storage method found.");
                                        return dA._driverSet = H.reject(eB), dA._driverSet
                                    }
                                    return KQ()
                                }
                            }
                            var D1 = this._driverSet !== null ? this._driverSet.catch(function() {
                                return H.resolve()
                            }) : H.resolve();
                            return this._driverSet = D1.then(function() {
                                var j1 = N1[0];
                                return dA._dbInfo = null, dA._ready = null, dA.getDriver(j1).then(function(a0) {
                                    dA._driver = a0._driver, v1(), dA._wrapLibraryMethodsWithReady(), dA._initDriver = H1(N1)
                                })
                            }).catch(function() {
                                v1();
                                var j1 = Error("No available storage method found.");
                                return dA._driverSet = H.reject(j1), dA._driverSet
                            }), F(this._driverSet, vA, uA), this._driverSet
                        }, aA.prototype.supports = function(GA) {
                            return !!a9[GA]
                        }, aA.prototype._extend = function(GA) {
                            h5(this, GA)
                        }, aA.prototype._getSupportedDrivers = function(GA) {
                            var vA = [];
                            for (var uA = 0, dA = GA.length; uA < dA; uA++) {
                                var N1 = GA[uA];
                                if (this.supports(N1)) vA.push(N1)
                            }
                            return vA
                        }, aA.prototype._wrapLibraryMethodsWithReady = function() {
                            for (var GA = 0, vA = v3.length; GA < vA; GA++) IG(this, v3[GA])
                        }, aA.prototype.createInstance = function(GA) {
                            return new aA(GA)
                        }, aA
                    }(),
                    k8 = new v8;
                Z.exports = k8
            }, {
                "3": 3
            }]
        }, {}, [4])(4)
    })
});
