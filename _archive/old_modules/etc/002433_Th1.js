var Th1 = U((dX8, jh1) => {
    var {
        getResponseData: gX8,
        buildKey: uX8,
        addMockDispatch: Oh1
    } = cwA(), {
        kDispatches: zoA,
        kDispatchKey: CoA,
        kDefaultHeaders: Mh1,
        kDefaultTrailers: Rh1,
        kContentLength: _h1,
        kMockDispatch: $oA
    } = rGA(), {
        InvalidArgumentError: my
    } = o7(), {
        buildURL: mX8
    } = N3();
    class lwA {
        constructor(A) {
            this[$oA] = A
        }
        delay(A) {
            if (typeof A !== "number" || !Number.isInteger(A) || A <= 0) throw new my("waitInMs must be a valid integer > 0");
            return this[$oA].delay = A, this
        }
        persist() {
            return this[$oA].persist = !0, this
        }
        times(A) {
            if (typeof A !== "number" || !Number.isInteger(A) || A <= 0) throw new my("repeatTimes must be a valid integer > 0");
            return this[$oA].times = A, this
        }
    }
    class pmQ {
        constructor(A, Q) {
            if (typeof A !== "object") throw new my("opts must be an object");
            if (typeof A.path > "u") throw new my("opts.path must be defined");
            if (typeof A.method > "u") A.method = "GET";
            if (typeof A.path === "string")
                if (A.query) A.path = mX8(A.path, A.query);
                else {
                    let B = new URL(A.path, "data://");
                    A.path = B.pathname + B.search
                } if (typeof A.method === "string") A.method = A.method.toUpperCase();
            this[CoA] = uX8(A), this[zoA] = Q, this[Mh1] = {}, this[Rh1] = {}, this[_h1] = !1
        }
        createMockScopeDispatchData({
            statusCode: A,
            data: Q,
            responseOptions: B
        }) {
            let G = gX8(Q),
                Z = this[_h1] ? {
                    "content-length": G.length
                } : {},
                Y = {
                    ...this[Mh1],
                    ...Z,
                    ...B.headers
                },
                J = {
                    ...this[Rh1],
                    ...B.trailers
                };
            return {
                statusCode: A,
                data: Q,
                headers: Y,
                trailers: J
            }
        }
        validateReplyParameters(A) {
            if (typeof A.statusCode > "u") throw new my("statusCode must be defined");
            if (typeof A.responseOptions !== "object" || A.responseOptions === null) throw new my("responseOptions must be an object")
        }
        reply(A) {
            if (typeof A === "function") {
                let Z = (J) => {
                        let X = A(J);
                        if (typeof X !== "object" || X === null) throw new my("reply options callback must return an object");
                        let I = {
                            data: "",
                            responseOptions: {},
                            ...X
                        };
                        return this.validateReplyParameters(I), {
                            ...this.createMockScopeDispatchData(I)
                        }
                    },
                    Y = Oh1(this[zoA], this[CoA], Z);
                return new lwA(Y)
            }
            let Q = {
                statusCode: A,
                data: arguments[1] === void 0 ? "" : arguments[1],
                responseOptions: arguments[2] === void 0 ? {} : arguments[2]
            };
            this.validateReplyParameters(Q);
            let B = this.createMockScopeDispatchData(Q),
                G = Oh1(this[zoA], this[CoA], B);
            return new lwA(G)
        }
        replyWithError(A) {
            if (typeof A > "u") throw new my("error must be defined");
            let Q = Oh1(this[zoA], this[CoA], {
                error: A
            });
            return new lwA(Q)
        }
        defaultReplyHeaders(A) {
            if (typeof A > "u") throw new my("headers must be defined");
            return this[Mh1] = A, this
        }
        defaultReplyTrailers(A) {
            if (typeof A > "u") throw new my("trailers must be defined");
            return this[Rh1] = A, this
        }
        replyContentLength() {
            return this[_h1] = !0, this
        }
    }
    dX8.MockInterceptor = pmQ;
    dX8.MockScope = lwA
});
