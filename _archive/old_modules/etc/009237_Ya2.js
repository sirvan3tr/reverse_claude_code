var Ya2 = U((Ga2) => {
    Object.defineProperty(Ga2, "__esModule", {
        value: !0
    });
    Ga2.ContextBatch = void 0;
    var Ne5 = zU0(),
        Aa2 = 32,
        Qa2 = 480;
    class Ba2 {
        constructor(A) {
            this.id = (0, Ne5.uuid)(), this.items = [], this.sizeInBytes = 0, this.maxEventCount = Math.max(1, A)
        }
        tryAdd(A) {
            if (this.length === this.maxEventCount) return {
                success: !1,
                message: `Event limit of ${this.maxEventCount} has been exceeded.`
            };
            let Q = this.calculateSize(A.context);
            if (Q > Aa2 * 1024) return {
                success: !1,
                message: `Event exceeds maximum event size of ${Aa2} KB`
            };
            if (this.sizeInBytes + Q > Qa2 * 1024) return {
                success: !1,
                message: `Event has caused batch size to exceed ${Qa2} KB`
            };
            return this.items.push(A), this.sizeInBytes += Q, {
                success: !0
            }
        }
        get length() {
            return this.items.length
        }
        calculateSize(A) {
            return encodeURI(JSON.stringify(A.event)).split(/%..|i/).length
        }
        getEvents() {
            return this.items.map(({
                context: Q
            }) => Q.event)
        }
        getContexts() {
            return this.items.map((A) => A.context)
        }
        resolveEvents() {
            this.items.forEach(({
                resolver: A,
                context: Q
            }) => A(Q))
        }
    }
    Ga2.ContextBatch = Ba2
});
