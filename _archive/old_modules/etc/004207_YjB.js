var YjB = U((GjB) => {
    Object.defineProperty(GjB, "__esModule", {
        value: !0
    });
    GjB.Colours = void 0;
    class I3 {
        static isEnabled(A) {
            return A.isTTY && (typeof A.getColorDepth === "function" ? A.getColorDepth() > 2 : !0)
        }
        static refresh() {
            if (I3.enabled = I3.isEnabled(process.stderr), !this.enabled) I3.reset = "", I3.bright = "", I3.dim = "", I3.red = "", I3.green = "", I3.yellow = "", I3.blue = "", I3.magenta = "", I3.cyan = "", I3.white = "", I3.grey = "";
            else I3.reset = "\x1B[0m", I3.bright = "\x1B[1m", I3.dim = "\x1B[2m", I3.red = "\x1B[31m", I3.green = "\x1B[32m", I3.yellow = "\x1B[33m", I3.blue = "\x1B[34m", I3.magenta = "\x1B[35m", I3.cyan = "\x1B[36m", I3.white = "\x1B[37m", I3.grey = "\x1B[90m"
        }
    }
    GjB.Colours = I3;
    I3.enabled = !1;
    I3.reset = "";
    I3.bright = "";
    I3.dim = "";
    I3.red = "";
    I3.green = "";
    I3.yellow = "";
    I3.blue = "";
    I3.magenta = "";
    I3.cyan = "";
    I3.white = "";
    I3.grey = "";
    I3.refresh()
});
