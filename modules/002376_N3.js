var N3 = U((re7, WfQ) => {
    var KwA = LA("node:assert"),
        {
            kDestroyed: obQ,
            kBodyUsed: qGA,
            kListeners: ab1,
            kBody: abQ
        } = bJ(),
        {
            IncomingMessage: t88
        } = LA("node:http"),
        TaA = LA("node:stream"),
        e88 = LA("node:net"),
        {
            Blob: A38
        } = LA("node:buffer"),
        Q38 = LA("node:util"),
        {
            stringify: B38
        } = LA("node:querystring"),
        {
            EventEmitter: G38
        } = LA("node:events"),
        {
            InvalidArgumentError: jH
        } = o7(),
        {
            headerNameLowerCasedRecord: Z38
        } = _aA(),
        {
            tree: rbQ
        } = nbQ(),
        [Y38, J38] = process.versions.node.split(".").map((A) => Number(A));
    class ob1 {
        constructor(A) {
            this[abQ] = A, this[qGA] = !1
        }
        async * [Symbol.asyncIterator]() {
            KwA(!this[qGA], "disturbed"), this[qGA] = !0, yield* this[abQ]
        }
    }

    function X38(A) {
        if (PaA(A)) {
            if (QfQ(A) === 0) A.on("data", function() {
                KwA(!1)
            });
            if (typeof A.readableDidRead !== "boolean") A[qGA] = !1, G38.prototype.on.call(A, "data", function() {
                this[qGA] = !0
            });
            return A
        } else if (A && typeof A.pipeTo === "function") return new ob1(A);
        else if (A && typeof A !== "string" && !ArrayBuffer.isView(A) && AfQ(A)) return new ob1(A);
        else return A
    }

    function I38() {}

    function PaA(A) {
        return A && typeof A === "object" && typeof A.pipe === "function" && typeof A.on === "function"
    }

    function sbQ(A) {
        if (A === null) return !1;
        else if (A instanceof A38) return !0;
        else if (typeof A !== "object") return !1;
        else {
            let Q = A[Symbol.toStringTag];
            return (Q === "Blob" || Q === "File") && (("stream" in A) && typeof A.stream === "function" || ("arrayBuffer" in A) && typeof A.arrayBuffer === "function")
        }
    }

    function W38(A, Q) {
        if (A.includes("?") || A.includes("#")) throw Error('Query params cannot be passed when url already contains "?" or "#".');
        let B = B38(Q);
        if (B) A += "?" + B;
        return A
    }

    function tbQ(A) {
        let Q = parseInt(A, 10);
        return Q === Number(A) && Q >= 0 && Q <= 65535
    }

    function jaA(A) {
        return A != null && A[0] === "h" && A[1] === "t" && A[2] === "t" && A[3] === "p" && (A[4] === ":" || A[4] === "s" && A[5] === ":")
    }

    function ebQ(A) {
        if (typeof A === "string") {
            if (A = new URL(A), !jaA(A.origin || A.protocol)) throw new jH("Invalid URL protocol: the URL must start with `http:` or `https:`.");
            return A
        }
        if (!A || typeof A !== "object") throw new jH("Invalid URL: The URL argument must be a non-null object.");
        if (!(A instanceof URL)) {
            if (A.port != null && A.port !== "" && tbQ(A.port) === !1) throw new jH("Invalid URL: port must be a valid integer or a string representation of an integer.");
            if (A.path != null && typeof A.path !== "string") throw new jH("Invalid URL path: the path must be a string or null/undefined.");
            if (A.pathname != null && typeof A.pathname !== "string") throw new jH("Invalid URL pathname: the pathname must be a string or null/undefined.");
            if (A.hostname != null && typeof A.hostname !== "string") throw new jH("Invalid URL hostname: the hostname must be a string or null/undefined.");
            if (A.origin != null && typeof A.origin !== "string") throw new jH("Invalid URL origin: the origin must be a string or null/undefined.");
            if (!jaA(A.origin || A.protocol)) throw new jH("Invalid URL protocol: the URL must start with `http:` or `https:`.");
            let Q = A.port != null ? A.port : A.protocol === "https:" ? 443 : 80,
                B = A.origin != null ? A.origin : `${A.protocol||""}//${A.hostname||""}:${Q}`,
                G = A.path != null ? A.path : `${A.pathname||""}${A.search||""}`;
            if (B[B.length - 1] === "/") B = B.slice(0, B.length - 1);
            if (G && G[0] !== "/") G = `/${G}`;
            return new URL(`${B}${G}`)
        }
        if (!jaA(A.origin || A.protocol)) throw new jH("Invalid URL protocol: the URL must start with `http:` or `https:`.");
        return A
    }

    function K38(A) {
        if (A = ebQ(A), A.pathname !== "/" || A.search || A.hash) throw new jH("invalid url");
        return A
    }

    function V38(A) {
        if (A[0] === "[") {
            let B = A.indexOf("]");
            return KwA(B !== -1), A.substring(1, B)
        }
        let Q = A.indexOf(":");
        if (Q === -1) return A;
        return A.substring(0, Q)
    }

    function H38(A) {
        if (!A) return null;
        KwA(typeof A === "string");
        let Q = V38(A);
        if (e88.isIP(Q)) return "";
        return Q
    }

    function D38(A) {
        return JSON.parse(JSON.stringify(A))
    }

    function F38(A) {
        return A != null && typeof A[Symbol.asyncIterator] === "function"
    }

    function AfQ(A) {
        return A != null && (typeof A[Symbol.iterator] === "function" || typeof A[Symbol.asyncIterator] === "function")
    }

    function QfQ(A) {
        if (A == null) return 0;
        else if (PaA(A)) {
            let Q = A._readableState;
            return Q && Q.objectMode === !1 && Q.ended === !0 && Number.isFinite(Q.length) ? Q.length : null
        } else if (sbQ(A)) return A.size != null ? A.size : null;
        else if (ZfQ(A)) return A.byteLength;
        return null
    }

    function BfQ(A) {
        return A && !!(A.destroyed || A[obQ] || TaA.isDestroyed?.(A))
    }

    function E38(A, Q) {
        if (A == null || !PaA(A) || BfQ(A)) return;
        if (typeof A.destroy === "function") {
            if (Object.getPrototypeOf(A).constructor === t88) A.socket = null;
            A.destroy(Q)
        } else if (Q) queueMicrotask(() => {
            A.emit("error", Q)
        });
        if (A.destroyed !== !0) A[obQ] = !0
    }
    var z38 = /timeout=(\d+)/;

    function C38(A) {
        let Q = A.toString().match(z38);
        return Q ? parseInt(Q[1], 10) * 1000 : null
    }

    function GfQ(A) {
        return typeof A === "string" ? Z38[A] ?? A.toLowerCase() : rbQ.lookup(A) ?? A.toString("latin1").toLowerCase()
    }

    function $38(A) {
        return rbQ.lookup(A) ?? A.toString("latin1").toLowerCase()
    }

    function U38(A, Q) {
        if (Q === void 0) Q = {};
        for (let B = 0; B < A.length; B += 2) {
            let G = GfQ(A[B]),
                Z = Q[G];
            if (Z) {
                if (typeof Z === "string") Z = [Z], Q[G] = Z;
                Z.push(A[B + 1].toString("utf8"))
            } else {
                let Y = A[B + 1];
                if (typeof Y === "string") Q[G] = Y;
                else Q[G] = Array.isArray(Y) ? Y.map((J) => J.toString("utf8")) : Y.toString("utf8")
            }
        }
        if ("content-length" in Q && "content-disposition" in Q) Q["content-disposition"] = Buffer.from(Q["content-disposition"]).toString("latin1");
        return Q
    }

    function w38(A) {
        let Q = A.length,
            B = Array(Q),
            G = !1,
            Z = -1,
            Y, J, X = 0;
        for (let I = 0; I < A.length; I += 2) {
            if (Y = A[I], J = A[I + 1], typeof Y !== "string" && (Y = Y.toString()), typeof J !== "string" && (J = J.toString("utf8")), X = Y.length, X === 14 && Y[7] === "-" && (Y === "content-length" || Y.toLowerCase() === "content-length")) G = !0;
            else if (X === 19 && Y[7] === "-" && (Y === "content-disposition" || Y.toLowerCase() === "content-disposition")) Z = I + 1;
            B[I] = Y, B[I + 1] = J
        }
        if (G && Z !== -1) B[Z] = Buffer.from(B[Z]).toString("latin1");
        return B
    }

    function ZfQ(A) {
        return A instanceof Uint8Array || Buffer.isBuffer(A)
    }

    function q38(A, Q, B) {
        if (!A || typeof A !== "object") throw new jH("handler must be an object");
        if (typeof A.onConnect !== "function") throw new jH("invalid onConnect method");
        if (typeof A.onError !== "function") throw new jH("invalid onError method");
        if (typeof A.onBodySent !== "function" && A.onBodySent !== void 0) throw new jH("invalid onBodySent method");
        if (B || Q === "CONNECT") {
            if (typeof A.onUpgrade !== "function") throw new jH("invalid onUpgrade method")
        } else {
            if (typeof A.onHeaders !== "function") throw new jH("invalid onHeaders method");
            if (typeof A.onData !== "function") throw new jH("invalid onData method");
            if (typeof A.onComplete !== "function") throw new jH("invalid onComplete method")
        }
    }

    function N38(A) {
        return !!(A && (TaA.isDisturbed(A) || A[qGA]))
    }

    function L38(A) {
        return !!(A && TaA.isErrored(A))
    }

    function O38(A) {
        return !!(A && TaA.isReadable(A))
    }

    function M38(A) {
        return {
            localAddress: A.localAddress,
            localPort: A.localPort,
            remoteAddress: A.remoteAddress,
            remotePort: A.remotePort,
            remoteFamily: A.remoteFamily,
            timeout: A.timeout,
            bytesWritten: A.bytesWritten,
            bytesRead: A.bytesRead
        }
    }

    function R38(A) {
        let Q;
        return new ReadableStream({
            async start() {
                Q = A[Symbol.asyncIterator]()
            },
            async pull(B) {
                let {
                    done: G,
                    value: Z
                } = await Q.next();
                if (G) queueMicrotask(() => {
                    B.close(), B.byobRequest?.respond(0)
                });
                else {
                    let Y = Buffer.isBuffer(Z) ? Z : Buffer.from(Z);
                    if (Y.byteLength) B.enqueue(new Uint8Array(Y))
                }
                return B.desiredSize > 0
            },
            async cancel(B) {
                await Q.return()
            },
            type: "bytes"
        })
    }

    function _38(A) {
        return A && typeof A === "object" && typeof A.append === "function" && typeof A.delete === "function" && typeof A.get === "function" && typeof A.getAll === "function" && typeof A.has === "function" && typeof A.set === "function" && A[Symbol.toStringTag] === "FormData"
    }

    function j38(A, Q) {
        if ("addEventListener" in A) return A.addEventListener("abort", Q, {
            once: !0
        }), () => A.removeEventListener("abort", Q);
        return A.addListener("abort", Q), () => A.removeListener("abort", Q)
    }
    var T38 = typeof String.prototype.toWellFormed === "function",
        P38 = typeof String.prototype.isWellFormed === "function";

    function YfQ(A) {
        return T38 ? `${A}`.toWellFormed() : Q38.toUSVString(A)
    }

    function S38(A) {
        return P38 ? `${A}`.isWellFormed() : YfQ(A) === `${A}`
    }

    function JfQ(A) {
        switch (A) {
            case 34:
            case 40:
            case 41:
            case 44:
            case 47:
            case 58:
            case 59:
            case 60:
            case 61:
            case 62:
            case 63:
            case 64:
            case 91:
            case 92:
            case 93:
            case 123:
            case 125:
                return !1;
            default:
                return A >= 33 && A <= 126
        }
    }

    function x38(A) {
        if (A.length === 0) return !1;
        for (let Q = 0; Q < A.length; ++Q)
            if (!JfQ(A.charCodeAt(Q))) return !1;
        return !0
    }
    var y38 = /[^\t\x20-\x7e\x80-\xff]/;

    function v38(A) {
        return !y38.test(A)
    }

    function k38(A) {
        if (A == null || A === "") return {
            start: 0,
            end: null,
            size: null
        };
        let Q = A ? A.match(/^bytes (\d+)-(\d+)\/(\d+)?$/) : null;
        return Q ? {
            start: parseInt(Q[1]),
            end: Q[2] ? parseInt(Q[2]) : null,
            size: Q[3] ? parseInt(Q[3]) : null
        } : null
    }

    function b38(A, Q, B) {
        return (A[ab1] ??= []).push([Q, B]), A.on(Q, B), A
    }

    function f38(A) {
        for (let [Q, B] of A[ab1] ?? []) A.removeListener(Q, B);
        A[ab1] = null
    }

    function h38(A, Q, B) {
        try {
            Q.onError(B), KwA(Q.aborted)
        } catch (G) {
            A.emit("error", G)
        }
    }
    var XfQ = Object.create(null);
    XfQ.enumerable = !0;
    var rb1 = {
            delete: "DELETE",
            DELETE: "DELETE",
            get: "GET",
            GET: "GET",
            head: "HEAD",
            HEAD: "HEAD",
            options: "OPTIONS",
            OPTIONS: "OPTIONS",
            post: "POST",
            POST: "POST",
            put: "PUT",
            PUT: "PUT"
        },
        IfQ = {
            ...rb1,
            patch: "patch",
            PATCH: "PATCH"
        };
    Object.setPrototypeOf(rb1, null);
    Object.setPrototypeOf(IfQ, null);
    WfQ.exports = {
        kEnumerableProperty: XfQ,
        nop: I38,
        isDisturbed: N38,
        isErrored: L38,
        isReadable: O38,
        toUSVString: YfQ,
        isUSVString: S38,
        isBlobLike: sbQ,
        parseOrigin: K38,
        parseURL: ebQ,
        getServerName: H38,
        isStream: PaA,
        isIterable: AfQ,
        isAsyncIterable: F38,
        isDestroyed: BfQ,
        headerNameToString: GfQ,
        bufferToLowerCasedHeaderName: $38,
        addListener: b38,
        removeAllListeners: f38,
        errorRequest: h38,
        parseRawHeaders: w38,
        parseHeaders: U38,
        parseKeepAliveTimeout: C38,
        destroy: E38,
        bodyLength: QfQ,
        deepClone: D38,
        ReadableStreamFrom: R38,
        isBuffer: ZfQ,
        validateHandler: q38,
        getSocketInfo: M38,
        isFormDataLike: _38,
        buildURL: W38,
        addAbortListener: j38,
        isValidHTTPToken: x38,
        isValidHeaderValue: v38,
        isTokenCharCode: JfQ,
        parseRangeHeader: k38,
        normalizedMethodRecordsBase: rb1,
        normalizedMethodRecords: IfQ,
        isValidPort: tbQ,
        isHttpOrHttpsPrefixed: jaA,
        nodeMajor: Y38,
        nodeMinor: J38,
        safeHTTPMethods: ["GET", "HEAD", "OPTIONS", "TRACE"],
        wrapRequestBody: X38
    }
});
