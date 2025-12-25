var W52 = U((Z52) => {
    Object.defineProperty(Z52, "__esModule", {
        value: !0
    });
    Z52.createMessageConnection = Z52.ConnectionOptions = Z52.MessageStrategy = Z52.CancellationStrategy = Z52.CancellationSenderStrategy = Z52.CancellationReceiverStrategy = Z52.RequestCancellationReceiverStrategy = Z52.IdCancellationReceiverStrategy = Z52.ConnectionStrategy = Z52.ConnectionError = Z52.ConnectionErrors = Z52.LogTraceNotification = Z52.SetTraceNotification = Z52.TraceFormat = Z52.TraceValues = Z52.Trace = Z52.NullLogger = Z52.ProgressType = Z52.ProgressToken = void 0;
    var e32 = Do(),
        xX = XKA(),
        l4 = CZ0(),
        A52 = UZ0(),
        TPA = IKA(),
        SZ0 = r51(),
        xPA;
    (function(A) {
        A.type = new l4.NotificationType("$/cancelRequest")
    })(xPA || (xPA = {}));
    var xZ0;
    (function(A) {
        function Q(B) {
            return typeof B === "string" || typeof B === "number"
        }
        A.is = Q
    })(xZ0 || (Z52.ProgressToken = xZ0 = {}));
    var PPA;
    (function(A) {
        A.type = new l4.NotificationType("$/progress")
    })(PPA || (PPA = {}));
    class G52 {
        constructor() {}
    }
    Z52.ProgressType = G52;
    var yZ0;
    (function(A) {
        function Q(B) {
            return xX.func(B)
        }
        A.is = Q
    })(yZ0 || (yZ0 = {}));
    Z52.NullLogger = Object.freeze({
        error: () => {},
        warn: () => {},
        info: () => {},
        log: () => {}
    });
    var e7;
    (function(A) {
        A[A.Off = 0] = "Off", A[A.Messages = 1] = "Messages", A[A.Compact = 2] = "Compact", A[A.Verbose = 3] = "Verbose"
    })(e7 || (Z52.Trace = e7 = {}));
    var Q52;
    (function(A) {
        A.Off = "off", A.Messages = "messages", A.Compact = "compact", A.Verbose = "verbose"
    })(Q52 || (Z52.TraceValues = Q52 = {}));
    (function(A) {
        function Q(G) {
            if (!xX.string(G)) return A.Off;
            switch (G = G.toLowerCase(), G) {
                case "off":
                    return A.Off;
                case "messages":
                    return A.Messages;
                case "compact":
                    return A.Compact;
                case "verbose":
                    return A.Verbose;
                default:
                    return A.Off
            }
        }
        A.fromString = Q;

        function B(G) {
            switch (G) {
                case A.Off:
                    return "off";
                case A.Messages:
                    return "messages";
                case A.Compact:
                    return "compact";
                case A.Verbose:
                    return "verbose";
                default:
                    return "off"
            }
        }
        A.toString = B
    })(e7 || (Z52.Trace = e7 = {}));
    var GL;
    (function(A) {
        A.Text = "text", A.JSON = "json"
    })(GL || (Z52.TraceFormat = GL = {}));
    (function(A) {
        function Q(B) {
            if (!xX.string(B)) return A.Text;
            if (B = B.toLowerCase(), B === "json") return A.JSON;
            else return A.Text
        }
        A.fromString = Q
    })(GL || (Z52.TraceFormat = GL = {}));
    var vZ0;
    (function(A) {
        A.type = new l4.NotificationType("$/setTrace")
    })(vZ0 || (Z52.SetTraceNotification = vZ0 = {}));
    var s51;
    (function(A) {
        A.type = new l4.NotificationType("$/logTrace")
    })(s51 || (Z52.LogTraceNotification = s51 = {}));
    var SPA;
    (function(A) {
        A[A.Closed = 1] = "Closed", A[A.Disposed = 2] = "Disposed", A[A.AlreadyListening = 3] = "AlreadyListening"
    })(SPA || (Z52.ConnectionErrors = SPA = {}));
    class KKA extends Error {
        constructor(A, Q) {
            super(Q);
            this.code = A, Object.setPrototypeOf(this, KKA.prototype)
        }
    }
    Z52.ConnectionError = KKA;
    var kZ0;
    (function(A) {
        function Q(B) {
            let G = B;
            return G && xX.func(G.cancelUndispatched)
        }
        A.is = Q
    })(kZ0 || (Z52.ConnectionStrategy = kZ0 = {}));
    var t51;
    (function(A) {
        function Q(B) {
            let G = B;
            return G && (G.kind === void 0 || G.kind === "id") && xX.func(G.createCancellationTokenSource) && (G.dispose === void 0 || xX.func(G.dispose))
        }
        A.is = Q
    })(t51 || (Z52.IdCancellationReceiverStrategy = t51 = {}));
    var bZ0;
    (function(A) {
        function Q(B) {
            let G = B;
            return G && G.kind === "request" && xX.func(G.createCancellationTokenSource) && (G.dispose === void 0 || xX.func(G.dispose))
        }
        A.is = Q
    })(bZ0 || (Z52.RequestCancellationReceiverStrategy = bZ0 = {}));
    var e51;
    (function(A) {
        A.Message = Object.freeze({
            createCancellationTokenSource(B) {
                return new SZ0.CancellationTokenSource
            }
        });

        function Q(B) {
            return t51.is(B) || bZ0.is(B)
        }
        A.is = Q
    })(e51 || (Z52.CancellationReceiverStrategy = e51 = {}));
    var A71;
    (function(A) {
        A.Message = Object.freeze({
            sendCancellation(B, G) {
                return B.sendNotification(xPA.type, {
                    id: G
                })
            },
            cleanup(B) {}
        });

        function Q(B) {
            let G = B;
            return G && xX.func(G.sendCancellation) && xX.func(G.cleanup)
        }
        A.is = Q
    })(A71 || (Z52.CancellationSenderStrategy = A71 = {}));
    var Q71;
    (function(A) {
        A.Message = Object.freeze({
            receiver: e51.Message,
            sender: A71.Message
        });

        function Q(B) {
            let G = B;
            return G && e51.is(G.receiver) && A71.is(G.sender)
        }
        A.is = Q
    })(Q71 || (Z52.CancellationStrategy = Q71 = {}));
    var B71;
    (function(A) {
        function Q(B) {
            let G = B;
            return G && xX.func(G.handleMessage)
        }
        A.is = Q
    })(B71 || (Z52.MessageStrategy = B71 = {}));
    var B52;
    (function(A) {
        function Q(B) {
            let G = B;
            return G && (Q71.is(G.cancellationStrategy) || kZ0.is(G.connectionStrategy) || B71.is(G.messageStrategy))
        }
        A.is = Q
    })(B52 || (Z52.ConnectionOptions = B52 = {}));
    var RP;
    (function(A) {
        A[A.New = 1] = "New", A[A.Listening = 2] = "Listening", A[A.Closed = 3] = "Closed", A[A.Disposed = 4] = "Disposed"
    })(RP || (RP = {}));

    function P35(A, Q, B, G) {
        let Z = B !== void 0 ? B : Z52.NullLogger,
            Y = 0,
            J = 0,
            X = 0,
            I = "2.0",
            W = void 0,
            K = new Map,
            V = void 0,
            H = new Map,
            D = new Map,
            F, E = new A52.LinkedMap,
            z = new Map,
            $ = new Set,
            L = new Map,
            N = e7.Off,
            M = GL.Text,
            R, j = RP.New,
            P = new TPA.Emitter,
            b = new TPA.Emitter,
            S = new TPA.Emitter,
            u = new TPA.Emitter,
            g = new TPA.Emitter,
            s = G && G.cancellationStrategy ? G.cancellationStrategy : Q71.Message;

        function c(F1) {
            if (F1 === null) throw Error("Can't send requests with id null since the response can't be correlated.");
            return "req-" + F1.toString()
        }

        function v(F1) {
            if (F1 === null) return "res-unknown-" + (++X).toString();
            else return "res-" + F1.toString()
        }

        function d() {
            return "not-" + (++J).toString()
        }

        function e(F1, $1) {
            if (l4.Message.isRequest($1)) F1.set(c($1.id), $1);
            else if (l4.Message.isResponse($1)) F1.set(v($1.id), $1);
            else F1.set(d(), $1)
        }

        function QA(F1) {
            return
        }

        function TA() {
            return j === RP.Listening
        }

        function wA() {
            return j === RP.Closed
        }

        function zA() {
            return j === RP.Disposed
        }

        function SA() {
            if (j === RP.New || j === RP.Listening) j = RP.Closed, b.fire(void 0)
        }

        function _A(F1) {
            P.fire([F1, void 0, void 0])
        }

        function YA(F1) {
            P.fire(F1)
        }
        A.onClose(SA), A.onError(_A), Q.onClose(SA), Q.onError(YA);

        function RA() {
            if (F || E.size === 0) return;
            F = (0, e32.default)().timer.setImmediate(() => {
                F = void 0, xA()
            })
        }

        function EA(F1) {
            if (l4.Message.isRequest(F1)) mA(F1);
            else if (l4.Message.isNotification(F1)) WA(F1);
            else if (l4.Message.isResponse(F1)) AA(F1);
            else qA(F1)
        }

        function xA() {
            if (E.size === 0) return;
            let F1 = E.shift();
            try {
                let $1 = G?.messageStrategy;
                if (B71.is($1)) $1.handleMessage(F1, EA);
                else EA(F1)
            } finally {
                RA()
            }
        }
        let DA = (F1) => {
            try {
                if (l4.Message.isNotification(F1) && F1.method === xPA.type.method) {
                    let $1 = F1.params.id,
                        a1 = c($1),
                        z0 = E.get(a1);
                    if (l4.Message.isRequest(z0)) {
                        let j0 = G?.connectionStrategy,
                            FA = j0 && j0.cancelUndispatched ? j0.cancelUndispatched(z0, QA) : QA(z0);
                        if (FA && (FA.error !== void 0 || FA.result !== void 0)) {
                            E.delete(a1), L.delete($1), FA.id = z0.id, kA(FA, F1.method, Date.now()), Q.write(FA).catch(() => Z.error("Sending response for canceled message failed."));
                            return
                        }
                    }
                    let m0 = L.get($1);
                    if (m0 !== void 0) {
                        m0.cancel(), Q1(F1);
                        return
                    } else $.add($1)
                }
                e(E, F1)
            } finally {
                RA()
            }
        };

        function mA(F1) {
            if (zA()) return;

            function $1(X1, O1, C1) {
                let z1 = {
                    jsonrpc: I,
                    id: F1.id
                };
                if (X1 instanceof l4.ResponseError) z1.error = X1.toJson();
                else z1.result = X1 === void 0 ? null : X1;
                kA(z1, O1, C1), Q.write(z1).catch(() => Z.error("Sending response failed."))
            }

            function a1(X1, O1, C1) {
                let z1 = {
                    jsonrpc: I,
                    id: F1.id,
                    error: X1.toJson()
                };
                kA(z1, O1, C1), Q.write(z1).catch(() => Z.error("Sending response failed."))
            }

            function z0(X1, O1, C1) {
                if (X1 === void 0) X1 = null;
                let z1 = {
                    jsonrpc: I,
                    id: F1.id,
                    result: X1
                };
                kA(z1, O1, C1), Q.write(z1).catch(() => Z.error("Sending response failed."))
            }
            fA(F1);
            let m0 = K.get(F1.method),
                j0, FA;
            if (m0) j0 = m0.type, FA = m0.handler;
            let OA = Date.now();
            if (FA || W) {
                let X1 = F1.id ?? String(Date.now()),
                    O1 = t51.is(s.receiver) ? s.receiver.createCancellationTokenSource(X1) : s.receiver.createCancellationTokenSource(F1);
                if (F1.id !== null && $.has(F1.id)) O1.cancel();
                if (F1.id !== null) L.set(X1, O1);
                try {
                    let C1;
                    if (FA)
                        if (F1.params === void 0) {
                            if (j0 !== void 0 && j0.numberOfParams !== 0) {
                                a1(new l4.ResponseError(l4.ErrorCodes.InvalidParams, `Request ${F1.method} defines ${j0.numberOfParams} params but received none.`), F1.method, OA);
                                return
                            }
                            C1 = FA(O1.token)
                        } else if (Array.isArray(F1.params)) {
                        if (j0 !== void 0 && j0.parameterStructures === l4.ParameterStructures.byName) {
                            a1(new l4.ResponseError(l4.ErrorCodes.InvalidParams, `Request ${F1.method} defines parameters by name but received parameters by position`), F1.method, OA);
                            return
                        }
                        C1 = FA(...F1.params, O1.token)
                    } else {
                        if (j0 !== void 0 && j0.parameterStructures === l4.ParameterStructures.byPosition) {
                            a1(new l4.ResponseError(l4.ErrorCodes.InvalidParams, `Request ${F1.method} defines parameters by position but received parameters by name`), F1.method, OA);
                            return
                        }
                        C1 = FA(F1.params, O1.token)
                    } else if (W) C1 = W(F1.method, F1.params, O1.token);
                    let z1 = C1;
                    if (!C1) L.delete(X1), z0(C1, F1.method, OA);
                    else if (z1.then) z1.then((Y0) => {
                        L.delete(X1), $1(Y0, F1.method, OA)
                    }, (Y0) => {
                        if (L.delete(X1), Y0 instanceof l4.ResponseError) a1(Y0, F1.method, OA);
                        else if (Y0 && xX.string(Y0.message)) a1(new l4.ResponseError(l4.ErrorCodes.InternalError, `Request ${F1.method} failed with message: ${Y0.message}`), F1.method, OA);
                        else a1(new l4.ResponseError(l4.ErrorCodes.InternalError, `Request ${F1.method} failed unexpectedly without providing any details.`), F1.method, OA)
                    });
                    else L.delete(X1), $1(C1, F1.method, OA)
                } catch (C1) {
                    if (L.delete(X1), C1 instanceof l4.ResponseError) $1(C1, F1.method, OA);
                    else if (C1 && xX.string(C1.message)) a1(new l4.ResponseError(l4.ErrorCodes.InternalError, `Request ${F1.method} failed with message: ${C1.message}`), F1.method, OA);
                    else a1(new l4.ResponseError(l4.ErrorCodes.InternalError, `Request ${F1.method} failed unexpectedly without providing any details.`), F1.method, OA)
                }
            } else a1(new l4.ResponseError(l4.ErrorCodes.MethodNotFound, `Unhandled method ${F1.method}`), F1.method, OA)
        }

        function AA(F1) {
            if (zA()) return;
            if (F1.id === null)
                if (F1.error) Z.error(`Received response message without id: Error is: 
${JSON.stringify(F1.error,void 0,4)}`);
                else Z.error("Received response message without id. No further error information provided.");
            else {
                let $1 = F1.id,
                    a1 = z.get($1);
                if (W1(F1, a1), a1 !== void 0) {
                    z.delete($1);
                    try {
                        if (F1.error) {
                            let z0 = F1.error;
                            a1.reject(new l4.ResponseError(z0.code, z0.message, z0.data))
                        } else if (F1.result !== void 0) a1.resolve(F1.result);
                        else throw Error("Should never happen.")
                    } catch (z0) {
                        if (z0.message) Z.error(`Response handler '${a1.method}' failed with message: ${z0.message}`);
                        else Z.error(`Response handler '${a1.method}' failed unexpectedly.`)
                    }
                }
            }
        }

        function WA(F1) {
            if (zA()) return;
            let $1 = void 0,
                a1;
            if (F1.method === xPA.type.method) {
                let z0 = F1.params.id;
                $.delete(z0), Q1(F1);
                return
            } else {
                let z0 = H.get(F1.method);
                if (z0) a1 = z0.handler, $1 = z0.type
            }
            if (a1 || V) try {
                if (Q1(F1), a1)
                    if (F1.params === void 0) {
                        if ($1 !== void 0) {
                            if ($1.numberOfParams !== 0 && $1.parameterStructures !== l4.ParameterStructures.byName) Z.error(`Notification ${F1.method} defines ${$1.numberOfParams} params but received none.`)
                        }
                        a1()
                    } else if (Array.isArray(F1.params)) {
                    let z0 = F1.params;
                    if (F1.method === PPA.type.method && z0.length === 2 && xZ0.is(z0[0])) a1({
                        token: z0[0],
                        value: z0[1]
                    });
                    else {
                        if ($1 !== void 0) {
                            if ($1.parameterStructures === l4.ParameterStructures.byName) Z.error(`Notification ${F1.method} defines parameters by name but received parameters by position`);
                            if ($1.numberOfParams !== F1.params.length) Z.error(`Notification ${F1.method} defines ${$1.numberOfParams} params but received ${z0.length} arguments`)
                        }
                        a1(...z0)
                    }
                } else {
                    if ($1 !== void 0 && $1.parameterStructures === l4.ParameterStructures.byPosition) Z.error(`Notification ${F1.method} defines parameters by position but received parameters by name`);
                    a1(F1.params)
                } else if (V) V(F1.method, F1.params)
            } catch (z0) {
                if (z0.message) Z.error(`Notification handler '${F1.method}' failed with message: ${z0.message}`);
                else Z.error(`Notification handler '${F1.method}' failed unexpectedly.`)
            } else S.fire(F1)
        }

        function qA(F1) {
            if (!F1) {
                Z.error("Received empty message.");
                return
            }
            Z.error(`Received message which is neither a response nor a notification message:
${JSON.stringify(F1,null,4)}`);
            let $1 = F1;
            if (xX.string($1.id) || xX.number($1.id)) {
                let a1 = $1.id,
                    z0 = z.get(a1);
                if (z0) z0.reject(Error("The received response has neither a result nor an error property."))
            }
        }

        function $A(F1) {
            if (F1 === void 0 || F1 === null) return;
            switch (N) {
                case e7.Verbose:
                    return JSON.stringify(F1, null, 4);
                case e7.Compact:
                    return JSON.stringify(F1);
                default:
                    return
            }
        }

        function KA(F1) {
            if (N === e7.Off || !R) return;
            if (M === GL.Text) {
                let $1 = void 0;
                if ((N === e7.Verbose || N === e7.Compact) && F1.params) $1 = `Params: ${$A(F1.params)}

`;
                R.log(`Sending request '${F1.method} - (${F1.id})'.`, $1)
            } else MA("send-request", F1)
        }

        function CA(F1) {
            if (N === e7.Off || !R) return;
            if (M === GL.Text) {
                let $1 = void 0;
                if (N === e7.Verbose || N === e7.Compact)
                    if (F1.params) $1 = `Params: ${$A(F1.params)}

`;
                    else $1 = `No parameters provided.

`;
                R.log(`Sending notification '${F1.method}'.`, $1)
            } else MA("send-notification", F1)
        }

        function kA(F1, $1, a1) {
            if (N === e7.Off || !R) return;
            if (M === GL.Text) {
                let z0 = void 0;
                if (N === e7.Verbose || N === e7.Compact) {
                    if (F1.error && F1.error.data) z0 = `Error data: ${$A(F1.error.data)}

`;
                    else if (F1.result) z0 = `Result: ${$A(F1.result)}

`;
                    else if (F1.error === void 0) z0 = `No result returned.

`
                }
                R.log(`Sending response '${$1} - (${F1.id})'. Processing request took ${Date.now()-a1}ms`, z0)
            } else MA("send-response", F1)
        }

        function fA(F1) {
            if (N === e7.Off || !R) return;
            if (M === GL.Text) {
                let $1 = void 0;
                if ((N === e7.Verbose || N === e7.Compact) && F1.params) $1 = `Params: ${$A(F1.params)}

`;
                R.log(`Received request '${F1.method} - (${F1.id})'.`, $1)
            } else MA("receive-request", F1)
        }

        function Q1(F1) {
            if (N === e7.Off || !R || F1.method === s51.type.method) return;
            if (M === GL.Text) {
                let $1 = void 0;
                if (N === e7.Verbose || N === e7.Compact)
                    if (F1.params) $1 = `Params: ${$A(F1.params)}

`;
                    else $1 = `No parameters provided.

`;
                R.log(`Received notification '${F1.method}'.`, $1)
            } else MA("receive-notification", F1)
        }

        function W1(F1, $1) {
            if (N === e7.Off || !R) return;
            if (M === GL.Text) {
                let a1 = void 0;
                if (N === e7.Verbose || N === e7.Compact) {
                    if (F1.error && F1.error.data) a1 = `Error data: ${$A(F1.error.data)}

`;
                    else if (F1.result) a1 = `Result: ${$A(F1.result)}

`;
                    else if (F1.error === void 0) a1 = `No result returned.

`
                }
                if ($1) {
                    let z0 = F1.error ? ` Request failed: ${F1.error.message} (${F1.error.code}).` : "";
                    R.log(`Received response '${$1.method} - (${F1.id})' in ${Date.now()-$1.timerStart}ms.${z0}`, a1)
                } else R.log(`Received response ${F1.id} without active response promise.`, a1)
            } else MA("receive-response", F1)
        }

        function MA(F1, $1) {
            if (!R || N === e7.Off) return;
            let a1 = {
                isLSPMessage: !0,
                type: F1,
                message: $1,
                timestamp: Date.now()
            };
            R.log(a1)
        }

        function tA() {
            if (wA()) throw new KKA(SPA.Closed, "Connection is closed.");
            if (zA()) throw new KKA(SPA.Disposed, "Connection is disposed.")
        }

        function m1() {
            if (TA()) throw new KKA(SPA.AlreadyListening, "Connection is already listening")
        }

        function _1() {
            if (!TA()) throw Error("Call listen() first.")
        }

        function H0(F1) {
            if (F1 === void 0) return null;
            else return F1
        }

        function AQ(F1) {
            if (F1 === null) return;
            else return F1
        }

        function l0(F1) {
            return F1 !== void 0 && F1 !== null && !Array.isArray(F1) && typeof F1 === "object"
        }

        function XQ(F1, $1) {
            switch (F1) {
                case l4.ParameterStructures.auto:
                    if (l0($1)) return AQ($1);
                    else return [H0($1)];
                case l4.ParameterStructures.byName:
                    if (!l0($1)) throw Error("Received parameters by name but param is not an object literal.");
                    return AQ($1);
                case l4.ParameterStructures.byPosition:
                    return [H0($1)];
                default:
                    throw Error(`Unknown parameter structure ${F1.toString()}`)
            }
        }

        function k1(F1, $1) {
            let a1, z0 = F1.numberOfParams;
            switch (z0) {
                case 0:
                    a1 = void 0;
                    break;
                case 1:
                    a1 = XQ(F1.parameterStructures, $1[0]);
                    break;
                default:
                    a1 = [];
                    for (let m0 = 0; m0 < $1.length && m0 < z0; m0++) a1.push(H0($1[m0]));
                    if ($1.length < z0)
                        for (let m0 = $1.length; m0 < z0; m0++) a1.push(null);
                    break
            }
            return a1
        }
        let MQ = {
            sendNotification: (F1, ...$1) => {
                tA();
                let a1, z0;
                if (xX.string(F1)) {
                    a1 = F1;
                    let j0 = $1[0],
                        FA = 0,
                        OA = l4.ParameterStructures.auto;
                    if (l4.ParameterStructures.is(j0)) FA = 1, OA = j0;
                    let X1 = $1.length,
                        O1 = X1 - FA;
                    switch (O1) {
                        case 0:
                            z0 = void 0;
                            break;
                        case 1:
                            z0 = XQ(OA, $1[FA]);
                            break;
                        default:
                            if (OA === l4.ParameterStructures.byName) throw Error(`Received ${O1} parameters for 'by Name' notification parameter structure.`);
                            z0 = $1.slice(FA, X1).map((C1) => H0(C1));
                            break
                    }
                } else {
                    let j0 = $1;
                    a1 = F1.method, z0 = k1(F1, j0)
                }
                let m0 = {
                    jsonrpc: I,
                    method: a1,
                    params: z0
                };
                return CA(m0), Q.write(m0).catch((j0) => {
                    throw Z.error("Sending notification failed."), j0
                })
            },
            onNotification: (F1, $1) => {
                tA();
                let a1;
                if (xX.func(F1)) V = F1;
                else if ($1)
                    if (xX.string(F1)) a1 = F1, H.set(F1, {
                        type: void 0,
                        handler: $1
                    });
                    else a1 = F1.method, H.set(F1.method, {
                        type: F1,
                        handler: $1
                    });
                return {
                    dispose: () => {
                        if (a1 !== void 0) H.delete(a1);
                        else V = void 0
                    }
                }
            },
            onProgress: (F1, $1, a1) => {
                if (D.has($1)) throw Error(`Progress handler for token ${$1} already registered`);
                return D.set($1, a1), {
                    dispose: () => {
                        D.delete($1)
                    }
                }
            },
            sendProgress: (F1, $1, a1) => {
                return MQ.sendNotification(PPA.type, {
                    token: $1,
                    value: a1
                })
            },
            onUnhandledProgress: u.event,
            sendRequest: (F1, ...$1) => {
                tA(), _1();
                let a1, z0, m0 = void 0;
                if (xX.string(F1)) {
                    a1 = F1;
                    let X1 = $1[0],
                        O1 = $1[$1.length - 1],
                        C1 = 0,
                        z1 = l4.ParameterStructures.auto;
                    if (l4.ParameterStructures.is(X1)) C1 = 1, z1 = X1;
                    let Y0 = $1.length;
                    if (SZ0.CancellationToken.is(O1)) Y0 = Y0 - 1, m0 = O1;
                    let Z0 = Y0 - C1;
                    switch (Z0) {
                        case 0:
                            z0 = void 0;
                            break;
                        case 1:
                            z0 = XQ(z1, $1[C1]);
                            break;
                        default:
                            if (z1 === l4.ParameterStructures.byName) throw Error(`Received ${Z0} parameters for 'by Name' request parameter structure.`);
                            z0 = $1.slice(C1, Y0).map((J0) => H0(J0));
                            break
                    }
                } else {
                    let X1 = $1;
                    a1 = F1.method, z0 = k1(F1, X1);
                    let O1 = F1.numberOfParams;
                    m0 = SZ0.CancellationToken.is(X1[O1]) ? X1[O1] : void 0
                }
                let j0 = Y++,
                    FA;
                if (m0) FA = m0.onCancellationRequested(() => {
                    let X1 = s.sender.sendCancellation(MQ, j0);
                    if (X1 === void 0) return Z.log(`Received no promise from cancellation strategy when cancelling id ${j0}`), Promise.resolve();
                    else return X1.catch(() => {
                        Z.log(`Sending cancellation messages for id ${j0} failed`)
                    })
                });
                let OA = {
                    jsonrpc: I,
                    id: j0,
                    method: a1,
                    params: z0
                };
                if (KA(OA), typeof s.sender.enableCancellation === "function") s.sender.enableCancellation(OA);
                return new Promise(async (X1, O1) => {
                    let C1 = (Z0) => {
                            X1(Z0), s.sender.cleanup(j0), FA?.dispose()
                        },
                        z1 = (Z0) => {
                            O1(Z0), s.sender.cleanup(j0), FA?.dispose()
                        },
                        Y0 = {
                            method: a1,
                            timerStart: Date.now(),
                            resolve: C1,
                            reject: z1
                        };
                    try {
                        z.set(j0, Y0), await Q.write(OA)
                    } catch (Z0) {
                        throw z.delete(j0), Y0.reject(new l4.ResponseError(l4.ErrorCodes.MessageWriteError, Z0.message ? Z0.message : "Unknown reason")), Z.error("Sending request failed."), Z0
                    }
                })
            },
            onRequest: (F1, $1) => {
                tA();
                let a1 = null;
                if (yZ0.is(F1)) a1 = void 0, W = F1;
                else if (xX.string(F1)) {
                    if (a1 = null, $1 !== void 0) a1 = F1, K.set(F1, {
                        handler: $1,
                        type: void 0
                    })
                } else if ($1 !== void 0) a1 = F1.method, K.set(F1.method, {
                    type: F1,
                    handler: $1
                });
                return {
                    dispose: () => {
                        if (a1 === null) return;
                        if (a1 !== void 0) K.delete(a1);
                        else W = void 0
                    }
                }
            },
            hasPendingResponse: () => {
                return z.size > 0
            },
            trace: async (F1, $1, a1) => {
                let z0 = !1,
                    m0 = GL.Text;
                if (a1 !== void 0)
                    if (xX.boolean(a1)) z0 = a1;
                    else z0 = a1.sendNotification || !1, m0 = a1.traceFormat || GL.Text;
                if (N = F1, M = m0, N === e7.Off) R = void 0;
                else R = $1;
                if (z0 && !wA() && !zA()) await MQ.sendNotification(vZ0.type, {
                    value: e7.toString(F1)
                })
            },
            onError: P.event,
            onClose: b.event,
            onUnhandledNotification: S.event,
            onDispose: g.event,
            end: () => {
                Q.end()
            },
            dispose: () => {
                if (zA()) return;
                j = RP.Disposed, g.fire(void 0);
                let F1 = new l4.ResponseError(l4.ErrorCodes.PendingResponseRejected, "Pending response rejected since connection got disposed");
                for (let $1 of z.values()) $1.reject(F1);
                if (z = new Map, L = new Map, $ = new Set, E = new A52.LinkedMap, xX.func(Q.dispose)) Q.dispose();
                if (xX.func(A.dispose)) A.dispose()
            },
            listen: () => {
                tA(), m1(), j = RP.Listening, A.listen(DA)
            },
            inspect: () => {
                (0, e32.default)().console.log("inspect")
            }
        };
        return MQ.onNotification(s51.type, (F1) => {
            if (N === e7.Off || !R) return;
            let $1 = N === e7.Verbose || N === e7.Compact;
            R.log(F1.message, $1 ? F1.verbose : void 0)
        }), MQ.onNotification(PPA.type, (F1) => {
            let $1 = D.get(F1.token);
            if ($1) $1(F1.value);
            else u.fire(F1)
        }), MQ
    }
    Z52.createMessageConnection = P35
});
