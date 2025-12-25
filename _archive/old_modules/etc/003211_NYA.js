class NYA {
    _didStopImmediatePropagation = !1;
    didStopImmediatePropagation() {
        return this._didStopImmediatePropagation
    }
    stopImmediatePropagation() {
        this._didStopImmediatePropagation = !0
    }
}
