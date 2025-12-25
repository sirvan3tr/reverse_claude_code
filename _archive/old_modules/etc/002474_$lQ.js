var $lQ = U((T1G, ClQ) => {
    var {
        Transform: bH8
    } = LA("node:stream"), {
        isASCIINumber: FlQ,
        isValidLastEventId: ElQ
    } = Hg1(), Zg = [239, 187, 191];
    class zlQ extends bH8 {
        state = null;
        checkBOM = !0;
        crlfCheck = !1;
        eventEndCheck = !1;
        buffer = null;
        pos = 0;
        event = {
            data: void 0,
            event: void 0,
            id: void 0,
            retry: void 0
        };
        constructor(A = {}) {
            A.readableObjectMode = !0;
            super(A);
            if (this.state = A.eventSourceSettings || {}, A.push) this.push = A.push
        }
        _transform(A, Q, B) {
            if (A.length === 0) {
                B();
                return
            }
            if (this.buffer) this.buffer = Buffer.concat([this.buffer, A]);
            else this.buffer = A;
            if (this.checkBOM) switch (this.buffer.length) {
                case 1:
                    if (this.buffer[0] === Zg[0]) {
                        B();
                        return
                    }
                    this.checkBOM = !1, B();
                    return;
                case 2:
                    if (this.buffer[0] === Zg[0] && this.buffer[1] === Zg[1]) {
                        B();
                        return
                    }
                    this.checkBOM = !1;
                    break;
                case 3:
                    if (this.buffer[0] === Zg[0] && this.buffer[1] === Zg[1] && this.buffer[2] === Zg[2]) {
                        this.buffer = Buffer.alloc(0), this.checkBOM = !1, B();
                        return
                    }
                    this.checkBOM = !1;
                    break;
                default:
                    if (this.buffer[0] === Zg[0] && this.buffer[1] === Zg[1] && this.buffer[2] === Zg[2]) this.buffer = this.buffer.subarray(3);
                    this.checkBOM = !1;
                    break
            }
            while (this.pos < this.buffer.length) {
                if (this.eventEndCheck) {
                    if (this.crlfCheck) {
                        if (this.buffer[this.pos] === 10) {
                            this.buffer = this.buffer.subarray(this.pos + 1), this.pos = 0, this.crlfCheck = !1;
                            continue
                        }
                        this.crlfCheck = !1
                    }
                    if (this.buffer[this.pos] === 10 || this.buffer[this.pos] === 13) {
                        if (this.buffer[this.pos] === 13) this.crlfCheck = !0;
                        if (this.buffer = this.buffer.subarray(this.pos + 1), this.pos = 0, this.event.data !== void 0 || this.event.event || this.event.id || this.event.retry) this.processEvent(this.event);
                        this.clearEvent();
                        continue
                    }
                    this.eventEndCheck = !1;
                    continue
                }
                if (this.buffer[this.pos] === 10 || this.buffer[this.pos] === 13) {
                    if (this.buffer[this.pos] === 13) this.crlfCheck = !0;
                    this.parseLine(this.buffer.subarray(0, this.pos), this.event), this.buffer = this.buffer.subarray(this.pos + 1), this.pos = 0, this.eventEndCheck = !0;
                    continue
                }
                this.pos++
            }
            B()
        }
        parseLine(A, Q) {
            if (A.length === 0) return;
            let B = A.indexOf(58);
            if (B === 0) return;
            let G = "",
                Z = "";
            if (B !== -1) {
                G = A.subarray(0, B).toString("utf8");
                let Y = B + 1;
                if (A[Y] === 32) ++Y;
                Z = A.subarray(Y).toString("utf8")
            } else G = A.toString("utf8"), Z = "";
            switch (G) {
                case "data":
                    if (Q[G] === void 0) Q[G] = Z;
                    else Q[G] += `
${Z}`;
                    break;
                case "retry":
                    if (FlQ(Z)) Q[G] = Z;
                    break;
                case "id":
                    if (ElQ(Z)) Q[G] = Z;
                    break;
                case "event":
                    if (Z.length > 0) Q[G] = Z;
                    break
            }
        }
        processEvent(A) {
            if (A.retry && FlQ(A.retry)) this.state.reconnectionTime = parseInt(A.retry, 10);
            if (A.id && ElQ(A.id)) this.state.lastEventId = A.id;
            if (A.data !== void 0) this.push({
                type: A.event || "message",
                options: {
                    data: A.data,
                    lastEventId: this.state.lastEventId,
                    origin: this.state.origin
                }
            })
        }
        clearEvent() {
            this.event = {
                data: void 0,
                event: void 0,
                id: void 0,
                retry: void 0
            }
        }
    }
    ClQ.exports = {
        EventSourceStream: zlQ
    }
});
