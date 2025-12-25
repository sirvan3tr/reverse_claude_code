var XJB = O(() => {
    if (typeof performance === "object" && typeof performance.now === "function") ap1 = performance, Qv = function() {
        return ap1.now()
    };
    else AtA = Date, op1 = AtA.now(), Qv = function() {
        return AtA.now() - op1
    };
    wg = [], wi = [], BJB = typeof setTimeout === "function" ? setTimeout : null, GJB = typeof clearTimeout === "function" ? clearTimeout : null, QJB = typeof setImmediate < "u" ? setImmediate : null;
    if (typeof QJB === "function") sZA = function() {
        QJB(ip1)
    };
    else if (typeof MessageChannel < "u") BtA = new MessageChannel, sp1 = BtA.port2, BtA.port1.onmessage = ip1, sZA = function() {
        sp1.postMessage(null)
    };
    else sZA = function() {
        BJB(ip1, 0)
    };
    Jc1 = YJB
});
