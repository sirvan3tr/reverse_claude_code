var Wx0 = U((Ix0) => {
    Object.defineProperty(Ix0, "__esModule", {
        value: !0
    });
    Ix0.performanceTimestampProvider = void 0;
    Ix0.performanceTimestampProvider = {
        now: function() {
            return (Ix0.performanceTimestampProvider.delegate || performance).now()
        },
        delegate: void 0
    }
});
