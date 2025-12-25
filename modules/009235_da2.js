var da2 = U((ua2) => {
    Object.defineProperty(ua2, "__esModule", {
        value: !0
    });
    ua2.NodeEventQueue = void 0;
    var fa2 = Ks();
    class ha2 extends fa2.PriorityQueue {
        constructor() {
            super(1, [])
        }
        getAttempts(A) {
            return A.attempts ?? 0
        }
        updateAttempts(A) {
            return A.attempts = this.getAttempts(A) + 1, this.getAttempts(A)
        }
    }
    class ga2 extends fa2.CoreEventQueue {
        constructor() {
            super(new ha2)
        }
    }
    ua2.NodeEventQueue = ga2
});
