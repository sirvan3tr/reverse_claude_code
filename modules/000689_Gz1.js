var Gz1 = U((Iv0) => {
    Object.defineProperty(Iv0, "__esModule", {
        value: !0
    });
    Iv0.scheduled = void 0;
    var IM9 = iy0(),
        WM9 = oy0(),
        KM9 = ty0(),
        VM9 = Qz1(),
        HM9 = Bz1(),
        DM9 = nE1(),
        FM9 = iE1(),
        EM9 = CgA(),
        zM9 = sE1(),
        CM9 = aE1(),
        $M9 = oE1(),
        UM9 = $gA(),
        wM9 = Xv0();

    function qM9(A, Q) {
        if (A != null) {
            if (DM9.isInteropObservable(A)) return IM9.scheduleObservable(A, Q);
            if (EM9.isArrayLike(A)) return KM9.scheduleArray(A, Q);
            if (FM9.isPromise(A)) return WM9.schedulePromise(A, Q);
            if (CM9.isAsyncIterable(A)) return HM9.scheduleAsyncIterable(A, Q);
            if (zM9.isIterable(A)) return VM9.scheduleIterable(A, Q);
            if (UM9.isReadableStreamLike(A)) return wM9.scheduleReadableStreamLike(A, Q)
        }
        throw $M9.createInvalidObservableTypeError(A)
    }
    Iv0.scheduled = qM9
});
