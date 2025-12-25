var SJ = O(() => {
    czA = class czA extends Error {
        constructor(A) {
            super(A);
            this.name = this.constructor.name
        }
    };
    gx = class gx extends Error {};
    DX = class DX extends Error {
        constructor(A) {
            super(A);
            this.name = "AbortError"
        }
    };
    HU = class HU extends Error {
        filePath;
        defaultConfig;
        constructor(A, Q, B) {
            super(A);
            this.name = "ConfigParseError", this.filePath = Q, this.defaultConfig = B
        }
    };
    ux = class ux extends Error {
        stdout;
        stderr;
        code;
        interrupted;
        constructor(A, Q, B, G) {
            super("Shell command failed");
            this.stdout = A;
            this.stderr = Q;
            this.code = B;
            this.interrupted = G;
            this.name = "ShellError"
        }
    };
    DV = class DV extends Error {
        formattedMessage;
        constructor(A, Q) {
            super(A);
            this.formattedMessage = Q;
            this.name = "TeleportOperationError"
        }
    }
});
