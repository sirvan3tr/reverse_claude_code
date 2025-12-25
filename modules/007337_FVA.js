var FVA = U((OF2) => {
    Object.defineProperty(OF2, "__esModule", {
        value: !0
    });
    OF2.BackoffTimeout = void 0;
    var FC5 = E3(),
        EC5 = eZ(),
        zC5 = "backoff",
        CC5 = 1000,
        $C5 = 1.6,
        UC5 = 120000,
        wC5 = 0.2;

    function qC5(A, Q) {
        return Math.random() * (Q - A) + A
    }
    class eG1 {
        constructor(A, Q) {
            if (this.callback = A, this.initialDelay = CC5, this.multiplier = $C5, this.maxDelay = UC5, this.jitter = wC5, this.running = !1, this.hasRef = !0, this.startTime = new Date, this.endTime = new Date, this.id = eG1.getNextId(), Q) {
                if (Q.initialDelay) this.initialDelay = Q.initialDelay;
                if (Q.multiplier) this.multiplier = Q.multiplier;
                if (Q.jitter) this.jitter = Q.jitter;
                if (Q.maxDelay) this.maxDelay = Q.maxDelay
            }
            this.trace("constructed initialDelay=" + this.initialDelay + " multiplier=" + this.multiplier + " jitter=" + this.jitter + " maxDelay=" + this.maxDelay), this.nextDelay = this.initialDelay, this.timerId = setTimeout(() => {}, 0), clearTimeout(this.timerId)
        }
        static getNextId() {
            return this.nextId++
        }
        trace(A) {
            EC5.trace(FC5.LogVerbosity.DEBUG, zC5, "{" + this.id + "} " + A)
        }
        runTimer(A) {
            var Q, B;
            if (this.trace("runTimer(delay=" + A + ")"), this.endTime = this.startTime, this.endTime.setMilliseconds(this.endTime.getMilliseconds() + A), clearTimeout(this.timerId), this.timerId = setTimeout(() => {
                    this.trace("timer fired"), this.running = !1, this.callback()
                }, A), !this.hasRef)(B = (Q = this.timerId).unref) === null || B === void 0 || B.call(Q)
        }
        runOnce() {
            this.trace("runOnce()"), this.running = !0, this.startTime = new Date, this.runTimer(this.nextDelay);
            let A = Math.min(this.nextDelay * this.multiplier, this.maxDelay),
                Q = A * this.jitter;
            this.nextDelay = A + qC5(-Q, Q)
        }
        stop() {
            this.trace("stop()"), clearTimeout(this.timerId), this.running = !1
        }
        reset() {
            if (this.trace("reset() running=" + this.running), this.nextDelay = this.initialDelay, this.running) {
                let A = new Date,
                    Q = this.startTime;
                if (Q.setMilliseconds(Q.getMilliseconds() + this.nextDelay), clearTimeout(this.timerId), A < Q) this.runTimer(Q.getTime() - A.getTime());
                else this.running = !1
            }
        }
        isRunning() {
            return this.running
        }
        ref() {
            var A, Q;
            this.hasRef = !0, (Q = (A = this.timerId).ref) === null || Q === void 0 || Q.call(A)
        }
        unref() {
            var A, Q;
            this.hasRef = !1, (Q = (A = this.timerId).unref) === null || Q === void 0 || Q.call(A)
        }
        getEndTime() {
            return this.endTime
        }
    }
    OF2.BackoffTimeout = eG1;
    eG1.nextId = 0
});
