var aCB = O(() => {
    hg();
    M0A();
    Q11();
    Ln1();
    zOA = class zOA {
        constructor() {
            aM.add(this), this.messages = [], this.receivedMessages = [], In.set(this, void 0), this.controller = new AbortController, VOA.set(this, void 0), _11.set(this, () => {}), HOA.set(this, () => {}), DOA.set(this, void 0), j11.set(this, () => {}), FOA.set(this, () => {}), ag.set(this, {}), EOA.set(this, !1), T11.set(this, !1), P11.set(this, !1), OJA.set(this, !1), S11.set(this, void 0), x11.set(this, void 0), Oa1.set(this, (A) => {
                if (M2(this, T11, !0, "f"), gg(A)) A = new LX;
                if (A instanceof LX) return M2(this, P11, !0, "f"), this._emit("abort", A);
                if (A instanceof U2) return this._emit("error", A);
                if (A instanceof Error) {
                    let Q = new U2(A.message);
                    return Q.cause = A, this._emit("error", Q)
                }
                return this._emit("error", new U2(String(A)))
            }), M2(this, VOA, new Promise((A, Q) => {
                M2(this, _11, A, "f"), M2(this, HOA, Q, "f")
            }), "f"), M2(this, DOA, new Promise((A, Q) => {
                M2(this, j11, A, "f"), M2(this, FOA, Q, "f")
            }), "f"), p0(this, VOA, "f").catch(() => {}), p0(this, DOA, "f").catch(() => {})
        }
        get response() {
            return p0(this, S11, "f")
        }
        get request_id() {
            return p0(this, x11, "f")
        }
        async withResponse() {
            let A = await p0(this, VOA, "f");
            if (!A) throw Error("Could not resolve a `Response` object");
            return {
                data: this,
                response: A,
                request_id: A.headers.get("request-id")
            }
        }
        static fromReadableStream(A) {
            let Q = new zOA;
            return Q._run(() => Q._fromReadableStream(A)), Q
        }
        static createMessage(A, Q, B) {
            let G = new zOA;
            for (let Z of Q.messages) G._addMessageParam(Z);
            return G._run(() => G._createMessage(A, {
                ...Q,
                stream: !0
            }, {
                ...B,
                headers: {
                    ...B?.headers,
                    "X-Stainless-Helper-Method": "stream"
                }
            })), G
        }
        _run(A) {
            A().then(() => {
                this._emitFinal(), this._emit("end")
            }, p0(this, Oa1, "f"))
        }
        _addMessageParam(A) {
            this.messages.push(A)
        }
        _addMessage(A, Q = !0) {
            if (this.receivedMessages.push(A), Q) this._emit("message", A)
        }
        async _createMessage(A, Q, B) {
            let G = B?.signal,
                Z;
            if (G) {
                if (G.aborted) this.controller.abort();
                Z = this.controller.abort.bind(this.controller), G.addEventListener("abort", Z)
            }
            try {
                p0(this, aM, "m", Ma1).call(this);
                let {
                    response: Y,
                    data: J
                } = await A.create({
                    ...Q,
                    stream: !0
                }, {
                    ...B,
                    signal: this.controller.signal
                }).withResponse();
                this._connected(Y);
                for await (let X of J) p0(this, aM, "m", Ra1).call(this, X);
                if (J.controller.signal?.aborted) throw new LX;
                p0(this, aM, "m", _a1).call(this)
            } finally {
                if (G && Z) G.removeEventListener("abort", Z)
            }
        }
        _connected(A) {
            if (this.ended) return;
            M2(this, S11, A, "f"), M2(this, x11, A?.headers.get("request-id"), "f"), p0(this, _11, "f").call(this, A), this._emit("connect")
        }
        get ended() {
            return p0(this, EOA, "f")
        }
        get errored() {
            return p0(this, T11, "f")
        }
        get aborted() {
            return p0(this, P11, "f")
        }
        abort() {
            this.controller.abort()
        }
        on(A, Q) {
            return (p0(this, ag, "f")[A] || (p0(this, ag, "f")[A] = [])).push({
                listener: Q
            }), this
        }
        off(A, Q) {
            let B = p0(this, ag, "f")[A];
            if (!B) return this;
            let G = B.findIndex((Z) => Z.listener === Q);
            if (G >= 0) B.splice(G, 1);
            return this
        }
        once(A, Q) {
            return (p0(this, ag, "f")[A] || (p0(this, ag, "f")[A] = [])).push({
                listener: Q,
                once: !0
            }), this
        }
        emitted(A) {
            return new Promise((Q, B) => {
                if (M2(this, OJA, !0, "f"), A !== "error") this.once("error", B);
                this.once(A, Q)
            })
        }
        async done() {
            M2(this, OJA, !0, "f"), await p0(this, DOA, "f")
        }
        get currentMessage() {
            return p0(this, In, "f")
        }
        async finalMessage() {
            return await this.done(), p0(this, aM, "m", La1).call(this)
        }
        async finalText() {
            return await this.done(), p0(this, aM, "m", pCB).call(this)
        }
        _emit(A, ...Q) {
            if (p0(this, EOA, "f")) return;
            if (A === "end") M2(this, EOA, !0, "f"), p0(this, j11, "f").call(this);
            let B = p0(this, ag, "f")[A];
            if (B) p0(this, ag, "f")[A] = B.filter((G) => !G.once), B.forEach(({
                listener: G
            }) => G(...Q));
            if (A === "abort") {
                let G = Q[0];
                if (!p0(this, OJA, "f") && !B?.length) Promise.reject(G);
                p0(this, HOA, "f").call(this, G), p0(this, FOA, "f").call(this, G), this._emit("end");
                return
            }
            if (A === "error") {
                let G = Q[0];
                if (!p0(this, OJA, "f") && !B?.length) Promise.reject(G);
                p0(this, HOA, "f").call(this, G), p0(this, FOA, "f").call(this, G), this._emit("end")
            }
        }
        _emitFinal() {
            if (this.receivedMessages.at(-1)) this._emit("finalMessage", p0(this, aM, "m", La1).call(this))
        }
        async _fromReadableStream(A, Q) {
            let B = Q?.signal,
                G;
            if (B) {
                if (B.aborted) this.controller.abort();
                G = this.controller.abort.bind(this.controller), B.addEventListener("abort", G)
            }
            try {
                p0(this, aM, "m", Ma1).call(this), this._connected(null);
                let Z = yC.fromReadableStream(A, this.controller);
                for await (let Y of Z) p0(this, aM, "m", Ra1).call(this, Y);
                if (Z.controller.signal?.aborted) throw new LX;
                p0(this, aM, "m", _a1).call(this)
            } finally {
                if (B && G) B.removeEventListener("abort", G)
            }
        } [(In = new WeakMap, VOA = new WeakMap, _11 = new WeakMap, HOA = new WeakMap, DOA = new WeakMap, j11 = new WeakMap, FOA = new WeakMap, ag = new WeakMap, EOA = new WeakMap, T11 = new WeakMap, P11 = new WeakMap, OJA = new WeakMap, S11 = new WeakMap, x11 = new WeakMap, Oa1 = new WeakMap, aM = new WeakSet, La1 = function() {
            if (this.receivedMessages.length === 0) throw new U2("stream ended without producing a Message with role=assistant");
            return this.receivedMessages.at(-1)
        }, pCB = function() {
            if (this.receivedMessages.length === 0) throw new U2("stream ended without producing a Message with role=assistant");
            let Q = this.receivedMessages.at(-1).content.filter((B) => B.type === "text").map((B) => B.text);
            if (Q.length === 0) throw new U2("stream ended without producing a content block with type=text");
            return Q.join(" ")
        }, Ma1 = function() {
            if (this.ended) return;
            M2(this, In, void 0, "f")
        }, Ra1 = function(Q) {
            if (this.ended) return;
            let B = p0(this, aM, "m", cCB).call(this, Q);
            switch (this._emit("streamEvent", Q, B), Q.type) {
                case "content_block_delta": {
                    let G = B.content.at(-1);
                    switch (Q.delta.type) {
                        case "text_delta": {
                            if (G.type === "text") this._emit("text", Q.delta.text, G.text || "");
                            break
                        }
                        case "citations_delta": {
                            if (G.type === "text") this._emit("citation", Q.delta.citation, G.citations ?? []);
                            break
                        }
                        case "input_json_delta": {
                            if (iCB(G) && G.input) this._emit("inputJson", Q.delta.partial_json, G.input);
                            break
                        }
                        case "thinking_delta": {
                            if (G.type === "thinking") this._emit("thinking", Q.delta.thinking, G.thinking);
                            break
                        }
                        case "signature_delta": {
                            if (G.type === "thinking") this._emit("signature", G.signature);
                            break
                        }
                        default:
                            nCB(Q.delta)
                    }
                    break
                }
                case "message_stop": {
                    this._addMessageParam(B), this._addMessage(B, !0);
                    break
                }
                case "content_block_stop": {
                    this._emit("contentBlock", B.content.at(-1));
                    break
                }
                case "message_start": {
                    M2(this, In, B, "f");
                    break
                }
                case "content_block_start":
                case "message_delta":
                    break
            }
        }, _a1 = function() {
            if (this.ended) throw new U2("stream has ended, this shouldn't happen");
            let Q = p0(this, In, "f");
            if (!Q) throw new U2("request ended without sending any chunks");
            return M2(this, In, void 0, "f"), Q
        }, cCB = function(Q) {
            let B = p0(this, In, "f");
            if (Q.type === "message_start") {
                if (B) throw new U2(`Unexpected event order, got ${Q.type} before receiving "message_stop"`);
                return Q.message
            }
            if (!B) throw new U2(`Unexpected event order, got ${Q.type} before "message_start"`);
            switch (Q.type) {
                case "message_stop":
                    return B;
                case "message_delta":
                    if (B.stop_reason = Q.delta.stop_reason, B.stop_sequence = Q.delta.stop_sequence, B.usage.output_tokens = Q.usage.output_tokens, Q.usage.input_tokens != null) B.usage.input_tokens = Q.usage.input_tokens;
                    if (Q.usage.cache_creation_input_tokens != null) B.usage.cache_creation_input_tokens = Q.usage.cache_creation_input_tokens;
                    if (Q.usage.cache_read_input_tokens != null) B.usage.cache_read_input_tokens = Q.usage.cache_read_input_tokens;
                    if (Q.usage.server_tool_use != null) B.usage.server_tool_use = Q.usage.server_tool_use;
                    return B;
                case "content_block_start":
                    return B.content.push({
                        ...Q.content_block
                    }), B;
                case "content_block_delta": {
                    let G = B.content.at(Q.index);
                    switch (Q.delta.type) {
                        case "text_delta": {
                            if (G?.type === "text") B.content[Q.index] = {
                                ...G,
                                text: (G.text || "") + Q.delta.text
                            };
                            break
                        }
                        case "citations_delta": {
                            if (G?.type === "text") B.content[Q.index] = {
                                ...G,
                                citations: [...G.citations ?? [], Q.delta.citation]
                            };
                            break
                        }
                        case "input_json_delta": {
                            if (G && iCB(G)) {
                                let Z = G[lCB] || "";
                                Z += Q.delta.partial_json;
                                let Y = {
                                    ...G
                                };
                                if (Object.defineProperty(Y, lCB, {
                                        value: Z,
                                        enumerable: !1,
                                        writable: !0
                                    }), Z) Y.input = aA1(Z);
                                B.content[Q.index] = Y
                            }
                            break
                        }
                        case "thinking_delta": {
                            if (G?.type === "thinking") B.content[Q.index] = {
                                ...G,
                                thinking: G.thinking + Q.delta.thinking
                            };
                            break
                        }
                        case "signature_delta": {
                            if (G?.type === "thinking") B.content[Q.index] = {
                                ...G,
                                signature: Q.delta.signature
                            };
                            break
                        }
                        default:
                            nCB(Q.delta)
                    }
                    return B
                }
                case "content_block_stop":
                    return B
            }
        }, Symbol.asyncIterator)]() {
            let A = [],
                Q = [],
                B = !1;
            return this.on("streamEvent", (G) => {
                let Z = Q.shift();
                if (Z) Z.resolve(G);
                else A.push(G)
            }), this.on("end", () => {
                B = !0;
                for (let G of Q) G.resolve(void 0);
                Q.length = 0
            }), this.on("abort", (G) => {
                B = !0;
                for (let Z of Q) Z.reject(G);
                Q.length = 0
            }), this.on("error", (G) => {
                B = !0;
                for (let Z of Q) Z.reject(G);
                Q.length = 0
            }), {
                next: async () => {
                    if (!A.length) {
                        if (B) return {
                            value: void 0,
                            done: !0
                        };
                        return new Promise((Z, Y) => Q.push({
                            resolve: Z,
                            reject: Y
                        })).then((Z) => Z ? {
                            value: Z,
                            done: !1
                        } : {
                            value: void 0,
                            done: !0
                        })
                    }
                    return {
                        value: A.shift(),
                        done: !1
                    }
                },
                return: async () => {
                    return this.abort(), {
                        value: void 0,
                        done: !0
                    }
                }
            }
        }
        toReadableStream() {
            return new yC(this[Symbol.asyncIterator].bind(this), this.controller).toReadableStream()
        }
    }
});
