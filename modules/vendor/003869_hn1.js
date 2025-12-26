var hn1 = O(() => {
    hg();
    Ln1();
    M0A();
    Q11();
    yn1();
    _0A = class _0A {
        constructor(A) {
            cM.add(this), this.messages = [], this.receivedMessages = [], Qn.set(this, void 0), FJA.set(this, null), this.controller = new AbortController, iLA.set(this, void 0), B11.set(this, () => {}), nLA.set(this, () => {}), aLA.set(this, void 0), G11.set(this, () => {}), oLA.set(this, () => {}), mg.set(this, {}), rLA.set(this, !1), Z11.set(this, !1), Y11.set(this, !1), EJA.set(this, !1), J11.set(this, void 0), X11.set(this, void 0), I11.set(this, (Q) => {
                if (M2(this, Z11, !0, "f"), gg(Q)) Q = new LX;
                if (Q instanceof LX) return M2(this, Y11, !0, "f"), this._emit("abort", Q);
                if (Q instanceof U2) return this._emit("error", Q);
                if (Q instanceof Error) {
                    let B = new U2(Q.message);
                    return B.cause = Q, this._emit("error", B)
                }
                return this._emit("error", new U2(String(Q)))
            }), M2(this, iLA, new Promise((Q, B) => {
                M2(this, B11, Q, "f"), M2(this, nLA, B, "f")
            }), "f"), M2(this, aLA, new Promise((Q, B) => {
                M2(this, G11, Q, "f"), M2(this, oLA, B, "f")
            }), "f"), p0(this, iLA, "f").catch(() => {}), p0(this, aLA, "f").catch(() => {}), M2(this, FJA, A, "f")
        }
        get response() {
            return p0(this, J11, "f")
        }
        get request_id() {
            return p0(this, X11, "f")
        }
        async withResponse() {
            let A = await p0(this, iLA, "f");
            if (!A) throw Error("Could not resolve a `Response` object");
            return {
                data: this,
                response: A,
                request_id: A.headers.get("request-id")
            }
        }
        static fromReadableStream(A) {
            let Q = new _0A(null);
            return Q._run(() => Q._fromReadableStream(A)), Q
        }
        static createMessage(A, Q, B) {
            let G = new _0A(Q);
            for (let Z of Q.messages) G._addMessageParam(Z);
            return M2(G, FJA, {
                ...Q,
                stream: !0
            }, "f"), G._run(() => G._createMessage(A, {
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
            }, p0(this, I11, "f"))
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
                p0(this, cM, "m", kn1).call(this);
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
                for await (let X of J) p0(this, cM, "m", bn1).call(this, X);
                if (J.controller.signal?.aborted) throw new LX;
                p0(this, cM, "m", fn1).call(this)
            } finally {
                if (G && Z) G.removeEventListener("abort", Z)
            }
        }
        _connected(A) {
            if (this.ended) return;
            M2(this, J11, A, "f"), M2(this, X11, A?.headers.get("request-id"), "f"), p0(this, B11, "f").call(this, A), this._emit("connect")
        }
        get ended() {
            return p0(this, rLA, "f")
        }
        get errored() {
            return p0(this, Z11, "f")
        }
        get aborted() {
            return p0(this, Y11, "f")
        }
        abort() {
            this.controller.abort()
        }
        on(A, Q) {
            return (p0(this, mg, "f")[A] || (p0(this, mg, "f")[A] = [])).push({
                listener: Q
            }), this
        }
        off(A, Q) {
            let B = p0(this, mg, "f")[A];
            if (!B) return this;
            let G = B.findIndex((Z) => Z.listener === Q);
            if (G >= 0) B.splice(G, 1);
            return this
        }
        once(A, Q) {
            return (p0(this, mg, "f")[A] || (p0(this, mg, "f")[A] = [])).push({
                listener: Q,
                once: !0
            }), this
        }
        emitted(A) {
            return new Promise((Q, B) => {
                if (M2(this, EJA, !0, "f"), A !== "error") this.once("error", B);
                this.once(A, Q)
            })
        }
        async done() {
            M2(this, EJA, !0, "f"), await p0(this, aLA, "f")
        }
        get currentMessage() {
            return p0(this, Qn, "f")
        }
        async finalMessage() {
            return await this.done(), p0(this, cM, "m", vn1).call(this)
        }
        async finalText() {
            return await this.done(), p0(this, cM, "m", TzB).call(this)
        }
        _emit(A, ...Q) {
            if (p0(this, rLA, "f")) return;
            if (A === "end") M2(this, rLA, !0, "f"), p0(this, G11, "f").call(this);
            let B = p0(this, mg, "f")[A];
            if (B) p0(this, mg, "f")[A] = B.filter((G) => !G.once), B.forEach(({
                listener: G
            }) => G(...Q));
            if (A === "abort") {
                let G = Q[0];
                if (!p0(this, EJA, "f") && !B?.length) Promise.reject(G);
                p0(this, nLA, "f").call(this, G), p0(this, oLA, "f").call(this, G), this._emit("end");
                return
            }
            if (A === "error") {
                let G = Q[0];
                if (!p0(this, EJA, "f") && !B?.length) Promise.reject(G);
                p0(this, nLA, "f").call(this, G), p0(this, oLA, "f").call(this, G), this._emit("end")
            }
        }
        _emitFinal() {
            if (this.receivedMessages.at(-1)) this._emit("finalMessage", p0(this, cM, "m", vn1).call(this))
        }
        async _fromReadableStream(A, Q) {
            let B = Q?.signal,
                G;
            if (B) {
                if (B.aborted) this.controller.abort();
                G = this.controller.abort.bind(this.controller), B.addEventListener("abort", G)
            }
            try {
                p0(this, cM, "m", kn1).call(this), this._connected(null);
                let Z = yC.fromReadableStream(A, this.controller);
                for await (let Y of Z) p0(this, cM, "m", bn1).call(this, Y);
                if (Z.controller.signal?.aborted) throw new LX;
                p0(this, cM, "m", fn1).call(this)
            } finally {
                if (B && G) B.removeEventListener("abort", G)
            }
        } [(Qn = new WeakMap, FJA = new WeakMap, iLA = new WeakMap, B11 = new WeakMap, nLA = new WeakMap, aLA = new WeakMap, G11 = new WeakMap, oLA = new WeakMap, mg = new WeakMap, rLA = new WeakMap, Z11 = new WeakMap, Y11 = new WeakMap, EJA = new WeakMap, J11 = new WeakMap, X11 = new WeakMap, I11 = new WeakMap, cM = new WeakSet, vn1 = function() {
            if (this.receivedMessages.length === 0) throw new U2("stream ended without producing a Message with role=assistant");
            return this.receivedMessages.at(-1)
        }, TzB = function() {
            if (this.receivedMessages.length === 0) throw new U2("stream ended without producing a Message with role=assistant");
            let Q = this.receivedMessages.at(-1).content.filter((B) => B.type === "text").map((B) => B.text);
            if (Q.length === 0) throw new U2("stream ended without producing a content block with type=text");
            return Q.join(" ")
        }, kn1 = function() {
            if (this.ended) return;
            M2(this, Qn, void 0, "f")
        }, bn1 = function(Q) {
            if (this.ended) return;
            let B = p0(this, cM, "m", PzB).call(this, Q);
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
                            if (xzB(G) && G.input) this._emit("inputJson", Q.delta.partial_json, G.input);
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
                            yzB(Q.delta)
                    }
                    break
                }
                case "message_stop": {
                    this._addMessageParam(B), this._addMessage(Sn1(B, p0(this, FJA, "f")), !0);
                    break
                }
                case "content_block_stop": {
                    this._emit("contentBlock", B.content.at(-1));
                    break
                }
                case "message_start": {
                    M2(this, Qn, B, "f");
                    break
                }
                case "content_block_start":
                case "message_delta":
                    break
            }
        }, fn1 = function() {
            if (this.ended) throw new U2("stream has ended, this shouldn't happen");
            let Q = p0(this, Qn, "f");
            if (!Q) throw new U2("request ended without sending any chunks");
            return M2(this, Qn, void 0, "f"), Sn1(Q, p0(this, FJA, "f"))
        }, PzB = function(Q) {
            let B = p0(this, Qn, "f");
            if (Q.type === "message_start") {
                if (B) throw new U2(`Unexpected event order, got ${Q.type} before receiving "message_stop"`);
                return Q.message
            }
            if (!B) throw new U2(`Unexpected event order, got ${Q.type} before "message_start"`);
            switch (Q.type) {
                case "message_stop":
                    return B;
                case "message_delta":
                    if (B.container = Q.delta.container, B.stop_reason = Q.delta.stop_reason, B.stop_sequence = Q.delta.stop_sequence, B.usage.output_tokens = Q.usage.output_tokens, B.context_management = Q.context_management, Q.usage.input_tokens != null) B.usage.input_tokens = Q.usage.input_tokens;
                    if (Q.usage.cache_creation_input_tokens != null) B.usage.cache_creation_input_tokens = Q.usage.cache_creation_input_tokens;
                    if (Q.usage.cache_read_input_tokens != null) B.usage.cache_read_input_tokens = Q.usage.cache_read_input_tokens;
                    if (Q.usage.server_tool_use != null) B.usage.server_tool_use = Q.usage.server_tool_use;
                    return B;
                case "content_block_start":
                    return B.content.push(Q.content_block), B;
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
                            if (G && xzB(G)) {
                                let Z = G[SzB] || "";
                                Z += Q.delta.partial_json;
                                let Y = {
                                    ...G
                                };
                                if (Object.defineProperty(Y, SzB, {
                                        value: Z,
                                        enumerable: !1,
                                        writable: !0
                                    }), Z) try {
                                    Y.input = aA1(Z)
                                } catch (J) {
                                    let X = new U2(`Unable to parse tool parameter JSON from model. Please retry your request or adjust your prompt. Error: ${J}. JSON: ${Z}`);
                                    p0(this, I11, "f").call(this, X)
                                }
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
                            yzB(Q.delta)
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
