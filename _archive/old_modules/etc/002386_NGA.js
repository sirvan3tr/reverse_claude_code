var NGA = U((se7, VfQ) => {
    var zG = LA("node:diagnostics_channel"),
        tb1 = LA("node:util"),
        SaA = tb1.debuglog("undici"),
        sb1 = tb1.debuglog("fetch"),
        uAA = tb1.debuglog("websocket"),
        KfQ = !1,
        g38 = {
            beforeConnect: zG.channel("undici:client:beforeConnect"),
            connected: zG.channel("undici:client:connected"),
            connectError: zG.channel("undici:client:connectError"),
            sendHeaders: zG.channel("undici:client:sendHeaders"),
            create: zG.channel("undici:request:create"),
            bodySent: zG.channel("undici:request:bodySent"),
            headers: zG.channel("undici:request:headers"),
            trailers: zG.channel("undici:request:trailers"),
            error: zG.channel("undici:request:error"),
            open: zG.channel("undici:websocket:open"),
            close: zG.channel("undici:websocket:close"),
            socketError: zG.channel("undici:websocket:socket_error"),
            ping: zG.channel("undici:websocket:ping"),
            pong: zG.channel("undici:websocket:pong")
        };
    if (SaA.enabled || sb1.enabled) {
        let A = sb1.enabled ? sb1 : SaA;
        zG.channel("undici:client:beforeConnect").subscribe((Q) => {
            let {
                connectParams: {
                    version: B,
                    protocol: G,
                    port: Z,
                    host: Y
                }
            } = Q;
            A("connecting to %s using %s%s", `${Y}${Z?`:${Z}`:""}`, G, B)
        }), zG.channel("undici:client:connected").subscribe((Q) => {
            let {
                connectParams: {
                    version: B,
                    protocol: G,
                    port: Z,
                    host: Y
                }
            } = Q;
            A("connected to %s using %s%s", `${Y}${Z?`:${Z}`:""}`, G, B)
        }), zG.channel("undici:client:connectError").subscribe((Q) => {
            let {
                connectParams: {
                    version: B,
                    protocol: G,
                    port: Z,
                    host: Y
                },
                error: J
            } = Q;
            A("connection to %s using %s%s errored - %s", `${Y}${Z?`:${Z}`:""}`, G, B, J.message)
        }), zG.channel("undici:client:sendHeaders").subscribe((Q) => {
            let {
                request: {
                    method: B,
                    path: G,
                    origin: Z
                }
            } = Q;
            A("sending request to %s %s/%s", B, Z, G)
        }), zG.channel("undici:request:headers").subscribe((Q) => {
            let {
                request: {
                    method: B,
                    path: G,
                    origin: Z
                },
                response: {
                    statusCode: Y
                }
            } = Q;
            A("received response to %s %s/%s - HTTP %d", B, Z, G, Y)
        }), zG.channel("undici:request:trailers").subscribe((Q) => {
            let {
                request: {
                    method: B,
                    path: G,
                    origin: Z
                }
            } = Q;
            A("trailers received from %s %s/%s", B, Z, G)
        }), zG.channel("undici:request:error").subscribe((Q) => {
            let {
                request: {
                    method: B,
                    path: G,
                    origin: Z
                },
                error: Y
            } = Q;
            A("request to %s %s/%s errored - %s", B, Z, G, Y.message)
        }), KfQ = !0
    }
    if (uAA.enabled) {
        if (!KfQ) {
            let A = SaA.enabled ? SaA : uAA;
            zG.channel("undici:client:beforeConnect").subscribe((Q) => {
                let {
                    connectParams: {
                        version: B,
                        protocol: G,
                        port: Z,
                        host: Y
                    }
                } = Q;
                A("connecting to %s%s using %s%s", Y, Z ? `:${Z}` : "", G, B)
            }), zG.channel("undici:client:connected").subscribe((Q) => {
                let {
                    connectParams: {
                        version: B,
                        protocol: G,
                        port: Z,
                        host: Y
                    }
                } = Q;
                A("connected to %s%s using %s%s", Y, Z ? `:${Z}` : "", G, B)
            }), zG.channel("undici:client:connectError").subscribe((Q) => {
                let {
                    connectParams: {
                        version: B,
                        protocol: G,
                        port: Z,
                        host: Y
                    },
                    error: J
                } = Q;
                A("connection to %s%s using %s%s errored - %s", Y, Z ? `:${Z}` : "", G, B, J.message)
            }), zG.channel("undici:client:sendHeaders").subscribe((Q) => {
                let {
                    request: {
                        method: B,
                        path: G,
                        origin: Z
                    }
                } = Q;
                A("sending request to %s %s/%s", B, Z, G)
            })
        }
        zG.channel("undici:websocket:open").subscribe((A) => {
            let {
                address: {
                    address: Q,
                    port: B
                }
            } = A;
            uAA("connection opened %s%s", Q, B ? `:${B}` : "")
        }), zG.channel("undici:websocket:close").subscribe((A) => {
            let {
                websocket: Q,
                code: B,
                reason: G
            } = A;
            uAA("closed connection to %s - %s %s", Q.url, B, G)
        }), zG.channel("undici:websocket:socket_error").subscribe((A) => {
            uAA("connection errored - %s", A.message)
        }), zG.channel("undici:websocket:ping").subscribe((A) => {
            uAA("ping received")
        }), zG.channel("undici:websocket:pong").subscribe((A) => {
            uAA("pong received")
        })
    }
    VfQ.exports = {
        channels: g38
    }
});
