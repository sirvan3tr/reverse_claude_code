var Wg1 = U((L1G, bcQ) => {
    var {
        uid: fV8,
        states: JqA,
        sentCloseFrameState: soA,
        emptyBuffer: hV8,
        opcodes: gV8
    } = Y1A(), {
        kReadyState: XqA,
        kSentClose: toA,
        kByteParser: ScQ,
        kReceivedClose: PcQ,
        kResponse: xcQ
    } = QqA(), {
        fireEvent: uV8,
        failWebsocketConnection: el,
        isClosing: mV8,
        isClosed: dV8,
        isEstablished: pV8,
        parseExtensions: cV8
    } = ZqA(), {
        channels: IZA
    } = NGA(), {
        CloseEvent: lV8
    } = JZA(), {
        makeRequest: iV8
    } = AZA(), {
        fetching: nV8
    } = rwA(), {
        Headers: aV8,
        getHeadersList: oV8
    } = A1A(), {
        getDecodeSplit: rV8
    } = KN(), {
        WebsocketFrameSend: sV8
    } = roA(), Ig1;
    try {
        Ig1 = LA("node:crypto")
    } catch {}

    function tV8(A, Q, B, G, Z, Y) {
        let J = A;
        J.protocol = A.protocol === "ws:" ? "http:" : "https:";
        let X = iV8({
            urlList: [J],
            client: B,
            serviceWorkers: "none",
            referrer: "no-referrer",
            mode: "websocket",
            credentials: "include",
            cache: "no-store",
            redirect: "error"
        });
        if (Y.headers) {
            let V = oV8(new aV8(Y.headers));
            X.headersList = V
        }
        let I = Ig1.randomBytes(16).toString("base64");
        X.headersList.append("sec-websocket-key", I), X.headersList.append("sec-websocket-version", "13");
        for (let V of Q) X.headersList.append("sec-websocket-protocol", V);
        let W = "permessage-deflate; client_max_window_bits";
        return X.headersList.append("sec-websocket-extensions", W), nV8({
            request: X,
            useParallelQueue: !0,
            dispatcher: Y.dispatcher,
            processResponse(V) {
                if (V.type === "error" || V.status !== 101) {
                    el(G, "Received network error or non-101 status code.");
                    return
                }
                if (Q.length !== 0 && !V.headersList.get("Sec-WebSocket-Protocol")) {
                    el(G, "Server did not respond with sent protocols.");
                    return
                }
                if (V.headersList.get("Upgrade")?.toLowerCase() !== "websocket") {
                    el(G, 'Server did not set Upgrade header to "websocket".');
                    return
                }
                if (V.headersList.get("Connection")?.toLowerCase() !== "upgrade") {
                    el(G, 'Server did not set Connection header to "upgrade".');
                    return
                }
                let H = V.headersList.get("Sec-WebSocket-Accept"),
                    D = Ig1.createHash("sha1").update(I + fV8).digest("base64");
                if (H !== D) {
                    el(G, "Incorrect hash received in Sec-WebSocket-Accept header.");
                    return
                }
                let F = V.headersList.get("Sec-WebSocket-Extensions"),
                    E;
                if (F !== null) {
                    if (E = cV8(F), !E.has("permessage-deflate")) {
                        el(G, "Sec-WebSocket-Extensions header does not match.");
                        return
                    }
                }
                let z = V.headersList.get("Sec-WebSocket-Protocol");
                if (z !== null) {
                    if (!rV8("sec-websocket-protocol", X.headersList).includes(z)) {
                        el(G, "Protocol was not set in the opening handshake.");
                        return
                    }
                }
                if (V.socket.on("data", ycQ), V.socket.on("close", vcQ), V.socket.on("error", kcQ), IZA.open.hasSubscribers) IZA.open.publish({
                    address: V.socket.address(),
                    protocol: z,
                    extensions: F
                });
                Z(V, E)
            }
        })
    }

    function eV8(A, Q, B, G) {
        if (mV8(A) || dV8(A));
        else if (!pV8(A)) el(A, "Connection was closed before it was established."), A[XqA] = JqA.CLOSING;
        else if (A[toA] === soA.NOT_SENT) {
            A[toA] = soA.PROCESSING;
            let Z = new sV8;
            if (Q !== void 0 && B === void 0) Z.frameData = Buffer.allocUnsafe(2), Z.frameData.writeUInt16BE(Q, 0);
            else if (Q !== void 0 && B !== void 0) Z.frameData = Buffer.allocUnsafe(2 + G), Z.frameData.writeUInt16BE(Q, 0), Z.frameData.write(B, 2, "utf-8");
            else Z.frameData = hV8;
            A[xcQ].socket.write(Z.createFrame(gV8.CLOSE)), A[toA] = soA.SENT, A[XqA] = JqA.CLOSING
        } else A[XqA] = JqA.CLOSING
    }

    function ycQ(A) {
        if (!this.ws[ScQ].write(A)) this.pause()
    }

    function vcQ() {
        let {
            ws: A
        } = this, {
            [xcQ]: Q
        } = A;
        Q.socket.off("data", ycQ), Q.socket.off("close", vcQ), Q.socket.off("error", kcQ);
        let B = A[toA] === soA.SENT && A[PcQ],
            G = 1005,
            Z = "",
            Y = A[ScQ].closingInfo;
        if (Y && !Y.error) G = Y.code ?? 1005, Z = Y.reason;
        else if (!A[PcQ]) G = 1006;
        if (A[XqA] = JqA.CLOSED, uV8("close", A, (J, X) => new lV8(J, X), {
                wasClean: B,
                code: G,
                reason: Z
            }), IZA.close.hasSubscribers) IZA.close.publish({
            websocket: A,
            code: G,
            reason: Z
        })
    }

    function kcQ(A) {
        let {
            ws: Q
        } = this;
        if (Q[XqA] = JqA.CLOSING, IZA.socketError.hasSubscribers) IZA.socketError.publish(A);
        this.destroy()
    }
    bcQ.exports = {
        establishWebSocketConnection: tV8,
        closeWebSocketConnection: eV8
    }
});
