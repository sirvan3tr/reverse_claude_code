var WdQ = U((iAG, IdQ) => {
    var {
        Transform: YI8
    } = LA("node:stream"), {
        Console: JI8
    } = LA("node:console"), XI8 = process.versions.icu ? "✅" : "Y ", II8 = process.versions.icu ? "❌" : "N ";
    IdQ.exports = class {
        constructor({
            disableColors: Q
        } = {}) {
            this.transform = new YI8({
                transform(B, G, Z) {
                    Z(null, B)
                }
            }), this.logger = new JI8({
                stdout: this.transform,
                inspectOptions: {
                    colors: !Q && !0
                }
            })
        }
        format(Q) {
            let B = Q.map(({
                method: G,
                path: Z,
                data: {
                    statusCode: Y
                },
                persist: J,
                times: X,
                timesInvoked: I,
                origin: W
            }) => ({
                Method: G,
                Origin: W,
                Path: Z,
                "Status code": Y,
                Persistent: J ? XI8 : II8,
                Invocations: I,
                Remaining: J ? 1 / 0 : X - I
            }));
            return this.logger.table(B), this.transform.read().toString()
        }
    }
});
