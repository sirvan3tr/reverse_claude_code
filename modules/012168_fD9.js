var fD9 = O(() => {
    NR0();
    bD9();
    YK();
    h81();
    o0();
    OR0 = class OR0 extends ffA {
        url;
        transport;
        inputStream;
        constructor(A, Q, B) {
            let G = new FK7({
                encoding: "utf8"
            });
            super(G, B);
            this.inputStream = G, this.url = new DK7(A);
            let Z = {},
                Y = kBA();
            if (Y) Z.Authorization = `Bearer ${Y}`;
            if (this.transport = kD9(this.url, Z, h0()), this.transport.setOnData((J) => {
                    this.inputStream.write(J)
                }), this.transport.setOnClose(() => {
                    this.inputStream.end()
                }), this.transport.connect(), B3(async () => this.close()), Q) {
                let J = this.inputStream;
                (async () => {
                    for await (let X of Q) J.write(X + `
`)
                })()
            }
        }
        write(A) {
            this.transport.write(A)
        }
        close() {
            this.transport.close(), this.inputStream.end()
        }
    }
});

