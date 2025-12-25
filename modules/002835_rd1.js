var rd1 = U((dZA) => {
    Object.defineProperty(dZA, "__esModule", {
        value: !0
    });
    dZA.logs = dZA.ProxyLoggerProvider = dZA.NoopLogger = dZA.NOOP_LOGGER = dZA.SeverityNumber = void 0;
    var Uy8 = N0B();
    Object.defineProperty(dZA, "SeverityNumber", {
        enumerable: !0,
        get: function() {
            return Uy8.SeverityNumber
        }
    });
    var i0B = _sA();
    Object.defineProperty(dZA, "NOOP_LOGGER", {
        enumerable: !0,
        get: function() {
            return i0B.NOOP_LOGGER
        }
    });
    Object.defineProperty(dZA, "NoopLogger", {
        enumerable: !0,
        get: function() {
            return i0B.NoopLogger
        }
    });
    var wy8 = id1();
    Object.defineProperty(dZA, "ProxyLoggerProvider", {
        enumerable: !0,
        get: function() {
            return wy8.ProxyLoggerProvider
        }
    });
    var qy8 = l0B();
    dZA.logs = qy8.LogsAPI.getInstance()
});
