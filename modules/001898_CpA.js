var CpA = U((U7Q) => {
    Object.defineProperty(U7Q, "__esModule", {
        value: !0
    });
    var EpA = aq(),
        q$4 = v5A(),
        zpA = -1,
        N$4 = () => {
            if (EpA.WINDOW.document && EpA.WINDOW.document.visibilityState) zpA = EpA.WINDOW.document.visibilityState === "hidden" && !EpA.WINDOW.document.prerendering ? 0 : 1 / 0
        },
        L$4 = () => {
            q$4.onHidden(({
                timeStamp: A
            }) => {
                zpA = A
            }, !0)
        },
        O$4 = () => {
            if (zpA < 0) N$4(), L$4();
            return {
                get firstHiddenTime() {
                    return zpA
                }
            }
        };
    U7Q.getVisibilityWatcher = O$4
});
