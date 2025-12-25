var eZ = U((iD2) => {
    var dX0, pX0, cX0, lX0;
    Object.defineProperty(iD2, "__esModule", {
        value: !0
    });
    iD2.log = iD2.setLoggerVerbosity = iD2.setLogger = iD2.getLogger = void 0;
    iD2.trace = mE5;
    iD2.isTracerEnabled = lD2;
    var co = E3(),
        SE5 = LA("process"),
        xE5 = mX0().version,
        yE5 = {
            error: (A, ...Q) => {
                console.error("E " + A, ...Q)
            },
            info: (A, ...Q) => {
                console.error("I " + A, ...Q)
            },
            debug: (A, ...Q) => {
                console.error("D " + A, ...Q)
            }
        },
        B9A = yE5,
        WVA = co.LogVerbosity.ERROR,
        vE5 = (pX0 = (dX0 = process.env.GRPC_NODE_VERBOSITY) !== null && dX0 !== void 0 ? dX0 : process.env.GRPC_VERBOSITY) !== null && pX0 !== void 0 ? pX0 : "";
    switch (vE5.toUpperCase()) {
        case "DEBUG":
            WVA = co.LogVerbosity.DEBUG;
            break;
        case "INFO":
            WVA = co.LogVerbosity.INFO;
            break;
        case "ERROR":
            WVA = co.LogVerbosity.ERROR;
            break;
        case "NONE":
            WVA = co.LogVerbosity.NONE;
            break;
        default:
    }
    var kE5 = () => {
        return B9A
    };
    iD2.getLogger = kE5;
    var bE5 = (A) => {
        B9A = A
    };
    iD2.setLogger = bE5;
    var fE5 = (A) => {
        WVA = A
    };
    iD2.setLoggerVerbosity = fE5;
    var hE5 = (A, ...Q) => {
        let B;
        if (A >= WVA) {
            switch (A) {
                case co.LogVerbosity.DEBUG:
                    B = B9A.debug;
                    break;
                case co.LogVerbosity.INFO:
                    B = B9A.info;
                    break;
                case co.LogVerbosity.ERROR:
                    B = B9A.error;
                    break
            }
            if (!B) B = B9A.error;
            if (B) B.bind(B9A)(...Q)
        }
    };
    iD2.log = hE5;
    var gE5 = (lX0 = (cX0 = process.env.GRPC_NODE_TRACE) !== null && cX0 !== void 0 ? cX0 : process.env.GRPC_TRACE) !== null && lX0 !== void 0 ? lX0 : "",
        iX0 = new Set,
        cD2 = new Set;
    for (let A of gE5.split(","))
        if (A.startsWith("-")) cD2.add(A.substring(1));
        else iX0.add(A);
    var uE5 = iX0.has("all");

    function mE5(A, Q, B) {
        if (lD2(Q)) iD2.log(A, new Date().toISOString() + " | v" + xE5 + " " + SE5.pid + " | " + Q + " | " + B)
    }

    function lD2(A) {
        return !cD2.has(A) && (uE5 || iX0.has(A))
    }
});
