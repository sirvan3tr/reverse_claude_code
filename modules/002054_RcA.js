var RcA = U((YWQ) => {
    Object.defineProperty(YWQ, "__esModule", {
        value: !0
    });
    YWQ._notifyVisibilityChanged = YWQ._subscribeToVisiblityChanged = YWQ._isUnloading = YWQ._isCurrentlyVisible = void 0;
    var OcA = re(),
        McA = "foreground",
        WM1 = "background",
        ZWQ = [],
        IM1 = McA,
        KM1 = !1,
        Sy4 = () => {
            return IM1 === McA
        };
    YWQ._isCurrentlyVisible = Sy4;
    var xy4 = () => KM1;
    YWQ._isUnloading = xy4;
    var yy4 = (A) => {
        ZWQ.unshift(A)
    };
    YWQ._subscribeToVisiblityChanged = yy4;
    var vy4 = (A) => {
        if (A === IM1) return;
        IM1 = A, ZWQ.forEach((Q) => Q(A))
    };
    YWQ._notifyVisibilityChanged = vy4;
    (0, OcA._addWindowEventListenerSafe)("focus", () => {
        KM1 = !1, YWQ._notifyVisibilityChanged(McA)
    });
    (0, OcA._addWindowEventListenerSafe)("blur", () => YWQ._notifyVisibilityChanged(WM1));
    (0, OcA._addWindowEventListenerSafe)("beforeunload", () => {
        KM1 = !0, YWQ._notifyVisibilityChanged(WM1)
    });
    (0, OcA._addDocumentEventListenerSafe)("visibilitychange", () => {
        YWQ._notifyVisibilityChanged(document.visibilityState === "visible" ? McA : WM1)
    })
});
