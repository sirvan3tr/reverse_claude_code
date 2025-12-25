var CQQ = O(() => {
    vZ();
    mw1 = Symbol("internals");
    zQQ = class zQQ extends gQ4.Transform {
        constructor(A) {
            A = o1.toFlatObject(A, {
                maxRate: 0,
                chunkSize: 65536,
                minChunkSize: 100,
                timeWindow: 500,
                ticksRate: 2,
                samplesCount: 15
            }, null, (B, G) => {
                return !o1.isUndefined(G[B])
            });
            super({
                readableHighWaterMark: A.chunkSize
            });
            let Q = this[mw1] = {
                timeWindow: A.timeWindow,
                chunkSize: A.chunkSize,
                maxRate: A.maxRate,
                minChunkSize: A.minChunkSize,
                bytesSeen: 0,
                isCaptured: !1,
                notifiedBytesLoaded: 0,
                ts: Date.now(),
                bytes: 0,
                onReadCallback: null
            };
            this.on("newListener", (B) => {
                if (B === "progress") {
                    if (!Q.isCaptured) Q.isCaptured = !0
                }
            })
        }
        _read(A) {
            let Q = this[mw1];
            if (Q.onReadCallback) Q.onReadCallback();
            return super._read(A)
        }
        _transform(A, Q, B) {
            let G = this[mw1],
                Z = G.maxRate,
                Y = this.readableHighWaterMark,
                J = G.timeWindow,
                X = 1000 / J,
                I = Z / X,
                W = G.minChunkSize !== !1 ? Math.max(G.minChunkSize, I * 0.01) : 0,
                K = (H, D) => {
                    let F = Buffer.byteLength(H);
                    if (G.bytesSeen += F, G.bytes += F, G.isCaptured && this.emit("progress", G.bytesSeen), this.push(H)) process.nextTick(D);
                    else G.onReadCallback = () => {
                        G.onReadCallback = null, process.nextTick(D)
                    }
                },
                V = (H, D) => {
                    let F = Buffer.byteLength(H),
                        E = null,
                        z = Y,
                        $, L = 0;
                    if (Z) {
                        let N = Date.now();
                        if (!G.ts || (L = N - G.ts) >= J) G.ts = N, $ = I - G.bytes, G.bytes = $ < 0 ? -$ : 0, L = 0;
                        $ = I - G.bytes
                    }
                    if (Z) {
                        if ($ <= 0) return setTimeout(() => {
                            D(null, H)
                        }, J - L);
                        if ($ < z) z = $
                    }
                    if (z && F > z && F - z > W) E = H.subarray(z), H = H.subarray(0, z);
                    K(H, E ? () => {
                        process.nextTick(D, null, E)
                    } : D)
                };
            V(A, function H(D, F) {
                if (D) return B(D);
                if (F) V(F, H);
                else B(null)
            })
        }
    };
    dw1 = zQQ
});
