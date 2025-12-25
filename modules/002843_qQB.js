var qQB = U((UQB) => {
    Object.defineProperty(UQB, "__esModule", {
        value: !0
    });
    UQB.globalErrorHandler = UQB.setGlobalErrorHandler = void 0;
    var ry8 = Bp1(),
        $QB = (0, ry8.loggingErrorHandler)();

    function sy8(A) {
        $QB = A
    }
    UQB.setGlobalErrorHandler = sy8;

    function ty8(A) {
        try {
            $QB(A)
        } catch {}
    }
    UQB.globalErrorHandler = ty8
});
