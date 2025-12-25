var YZQ = U((ZZQ) => {
    Object.defineProperty(ZZQ, "__esModule", {
        value: !0
    });
    var TN4 = he(),
        PN4 = QZQ(),
        SN4 = GZQ();

    function xN4() {
        if (TN4.NODE_VERSION.major >= 14) SN4.setHooksAsyncContextStrategy();
        else PN4.setDomainAsyncContextStrategy()
    }
    ZZQ.setNodeAsyncContextStrategy = xN4
});
