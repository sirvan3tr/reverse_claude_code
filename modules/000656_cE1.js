var cE1 = U((bx0) => {
    Object.defineProperty(bx0, "__esModule", {
        value: !0
    });
    bx0.Scheduler = void 0;
    var $L9 = DgA(),
        UL9 = function() {
            function A(Q, B) {
                if (B === void 0) B = A.now;
                this.schedulerActionCtor = Q, this.now = B
            }
            return A.prototype.schedule = function(Q, B, G) {
                if (B === void 0) B = 0;
                return new this.schedulerActionCtor(this, Q).schedule(G, B)
            }, A.now = $L9.dateTimestampProvider.now, A
        }();
    bx0.Scheduler = UL9
});
