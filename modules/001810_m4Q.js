var m4Q = U((u4Q) => {
    Object.defineProperty(u4Q, "__esModule", {
        value: !0
    });
    var k74 = xO(),
        b74 = QdA();

    function f74(A, Q, B, G) {
        let Z = A(),
            Y = !1,
            J = !0;
        return setInterval(() => {
            let X = Z.getTimeMs();
            if (Y === !1 && X > Q + B) {
                if (Y = !0, J) G()
            }
            if (X < Q + B) Y = !1
        }, 20), {
            poll: () => {
                Z.reset()
            },
            enabled: (X) => {
                J = X
            }
        }
    }

    function h74(A, Q, B) {
        let G = Q ? Q.replace(/^file:\/\//, "") : void 0,
            Z = A.location.columnNumber ? A.location.columnNumber + 1 : void 0,
            Y = A.location.lineNumber ? A.location.lineNumber + 1 : void 0;
        return k74.dropUndefinedKeys({
            filename: G,
            module: B(G),
            function: A.functionName || "?",
            colno: Z,
            lineno: Y,
            in_app: G ? b74.filenameIsInApp(G) : void 0
        })
    }
    u4Q.callFrameToStackFrame = h74;
    u4Q.watchdogTimer = f74
});
