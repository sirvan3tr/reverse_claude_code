var ZqA = U((q1G, _cQ) => {
    var {
        kReadyState: BqA,
        kController: zV8,
        kResponse: CV8,
        kBinaryType: $V8,
        kWebSocketURL: UV8
    } = QqA(), {
        states: GqA,
        opcodes: tl
    } = Y1A(), {
        ErrorEvent: wV8,
        createFastMessageEvent: qV8
    } = JZA(), {
        isUtf8: NV8
    } = LA("node:buffer"), {
        collectASequenceOfCodePointsFast: LV8,
        removeHTTPWhitespace: UcQ
    } = vU();

    function OV8(A) {
        return A[BqA] === GqA.CONNECTING
    }

    function MV8(A) {
        return A[BqA] === GqA.OPEN
    }

    function RV8(A) {
        return A[BqA] === GqA.CLOSING
    }

    function _V8(A) {
        return A[BqA] === GqA.CLOSED
    }

    function Jg1(A, Q, B = (Z, Y) => new Event(Z, Y), G = {}) {
        let Z = B(A, G);
        Q.dispatchEvent(Z)
    }

    function jV8(A, Q, B) {
        if (A[BqA] !== GqA.OPEN) return;
        let G;
        if (Q === tl.TEXT) try {
            G = RcQ(B)
        } catch {
            qcQ(A, "Received invalid UTF-8 in text frame.");
            return
        } else if (Q === tl.BINARY)
            if (A[$V8] === "blob") G = new Blob([B]);
            else G = TV8(B);
        Jg1("message", A, qV8, {
            origin: A[UV8].origin,
            data: G
        })
    }

    function TV8(A) {
        if (A.byteLength === A.buffer.byteLength) return A.buffer;
        return A.buffer.slice(A.byteOffset, A.byteOffset + A.byteLength)
    }

    function PV8(A) {
        if (A.length === 0) return !1;
        for (let Q = 0; Q < A.length; ++Q) {
            let B = A.charCodeAt(Q);
            if (B < 33 || B > 126 || B === 34 || B === 40 || B === 41 || B === 44 || B === 47 || B === 58 || B === 59 || B === 60 || B === 61 || B === 62 || B === 63 || B === 64 || B === 91 || B === 92 || B === 93 || B === 123 || B === 125) return !1
        }
        return !0
    }

    function SV8(A) {
        if (A >= 1000 && A < 1015) return A !== 1004 && A !== 1005 && A !== 1006;
        return A >= 3000 && A <= 4999
    }

    function qcQ(A, Q) {
        let {
            [zV8]: B, [CV8]: G
        } = A;
        if (B.abort(), G?.socket && !G.socket.destroyed) G.socket.destroy();
        if (Q) Jg1("error", A, (Z, Y) => new wV8(Z, Y), {
            error: Error(Q),
            message: Q
        })
    }

    function NcQ(A) {
        return A === tl.CLOSE || A === tl.PING || A === tl.PONG
    }

    function LcQ(A) {
        return A === tl.CONTINUATION
    }

    function OcQ(A) {
        return A === tl.TEXT || A === tl.BINARY
    }

    function xV8(A) {
        return OcQ(A) || LcQ(A) || NcQ(A)
    }

    function yV8(A) {
        let Q = {
                position: 0
            },
            B = new Map;
        while (Q.position < A.length) {
            let G = LV8(";", A, Q),
                [Z, Y = ""] = G.split("=");
            B.set(UcQ(Z, !0, !1), UcQ(Y, !1, !0)), Q.position++
        }
        return B
    }

    function vV8(A) {
        for (let Q = 0; Q < A.length; Q++) {
            let B = A.charCodeAt(Q);
            if (B < 48 || B > 57) return !1
        }
        return !0
    }
    var McQ = typeof process.versions.icu === "string",
        wcQ = McQ ? new TextDecoder("utf-8", {
            fatal: !0
        }) : void 0,
        RcQ = McQ ? wcQ.decode.bind(wcQ) : function(A) {
            if (NV8(A)) return A.toString("utf-8");
            throw TypeError("Invalid utf-8 received.")
        };
    _cQ.exports = {
        isConnecting: OV8,
        isEstablished: MV8,
        isClosing: RV8,
        isClosed: _V8,
        fireEvent: Jg1,
        isValidSubprotocol: PV8,
        isValidStatusCode: SV8,
        failWebsocketConnection: qcQ,
        websocketMessageReceived: jV8,
        utf8Decode: RcQ,
        isControlFrame: NcQ,
        isContinuationFrame: LcQ,
        isTextBinaryFrame: OcQ,
        isValidOpcode: xV8,
        parseExtensions: yV8,
        isValidClientWindowBits: vV8
    }
});
