var DgA = U((Nx0) => {
    Object.defineProperty(Nx0, "__esModule", {
        value: !0
    });
    Nx0.dateTimestampProvider = void 0;
    Nx0.dateTimestampProvider = {
        now: function() {
            return (Nx0.dateTimestampProvider.delegate || Date).now()
        },
        delegate: void 0
    }
});
