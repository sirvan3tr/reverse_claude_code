var FW0 = U((oC2) => {
    Object.defineProperty(oC2, "__esModule", {
        value: !0
    });
    oC2.CompressionFilterFactory = oC2.CompressionFilter = void 0;
    var vZ1 = LA("zlib"),
        cC2 = VW0(),
        RVA = E3(),
        eq5 = HW0(),
        AN5 = eZ(),
        QN5 = (A) => {
            return typeof A === "number" && typeof cC2.CompressionAlgorithms[A] === "string"
        };
    class XxA {
        async writeMessage(A, Q) {
            let B = A;
            if (Q) B = await this.compressMessage(B);
            let G = Buffer.allocUnsafe(B.length + 5);
            return G.writeUInt8(Q ? 1 : 0, 0), G.writeUInt32BE(B.length, 1), B.copy(G, 5), G
        }
        async readMessage(A) {
            let Q = A.readUInt8(0) === 1,
                B = A.slice(5);
            if (Q) B = await this.decompressMessage(B);
            return B
        }
    }
    class _VA extends XxA {
        async compressMessage(A) {
            return A
        }
        async writeMessage(A, Q) {
            let B = Buffer.allocUnsafe(A.length + 5);
            return B.writeUInt8(0, 0), B.writeUInt32BE(A.length, 1), A.copy(B, 5), B
        }
        decompressMessage(A) {
            return Promise.reject(Error('Received compressed message but "grpc-encoding" header was identity'))
        }
    }
    class lC2 extends XxA {
        constructor(A) {
            super();
            this.maxRecvMessageLength = A
        }
        compressMessage(A) {
            return new Promise((Q, B) => {
                vZ1.deflate(A, (G, Z) => {
                    if (G) B(G);
                    else Q(Z)
                })
            })
        }
        decompressMessage(A) {
            return new Promise((Q, B) => {
                let G = 0,
                    Z = [],
                    Y = vZ1.createInflate();
                Y.on("data", (J) => {
                    if (Z.push(J), G += J.byteLength, this.maxRecvMessageLength !== -1 && G > this.maxRecvMessageLength) Y.destroy(), B({
                        code: RVA.Status.RESOURCE_EXHAUSTED,
                        details: `Received message that decompresses to a size larger than ${this.maxRecvMessageLength}`
                    })
                }), Y.on("end", () => {
                    Q(Buffer.concat(Z))
                }), Y.write(A), Y.end()
            })
        }
    }
    class iC2 extends XxA {
        constructor(A) {
            super();
            this.maxRecvMessageLength = A
        }
        compressMessage(A) {
            return new Promise((Q, B) => {
                vZ1.gzip(A, (G, Z) => {
                    if (G) B(G);
                    else Q(Z)
                })
            })
        }
        decompressMessage(A) {
            return new Promise((Q, B) => {
                let G = 0,
                    Z = [],
                    Y = vZ1.createGunzip();
                Y.on("data", (J) => {
                    if (Z.push(J), G += J.byteLength, this.maxRecvMessageLength !== -1 && G > this.maxRecvMessageLength) Y.destroy(), B({
                        code: RVA.Status.RESOURCE_EXHAUSTED,
                        details: `Received message that decompresses to a size larger than ${this.maxRecvMessageLength}`
                    })
                }), Y.on("end", () => {
                    Q(Buffer.concat(Z))
                }), Y.write(A), Y.end()
            })
        }
    }
    class nC2 extends XxA {
        constructor(A) {
            super();
            this.compressionName = A
        }
        compressMessage(A) {
            return Promise.reject(Error(`Received message compressed with unsupported compression method ${this.compressionName}`))
        }
        decompressMessage(A) {
            return Promise.reject(Error(`Compression method not supported: ${this.compressionName}`))
        }
    }

    function pC2(A, Q) {
        switch (A) {
            case "identity":
                return new _VA;
            case "deflate":
                return new lC2(Q);
            case "gzip":
                return new iC2(Q);
            default:
                return new nC2(A)
        }
    }
    class DW0 extends eq5.BaseFilter {
        constructor(A, Q) {
            var B, G, Z;
            super();
            this.sharedFilterConfig = Q, this.sendCompression = new _VA, this.receiveCompression = new _VA, this.currentCompressionAlgorithm = "identity";
            let Y = A["grpc.default_compression_algorithm"];
            if (this.maxReceiveMessageLength = (B = A["grpc.max_receive_message_length"]) !== null && B !== void 0 ? B : RVA.DEFAULT_MAX_RECEIVE_MESSAGE_LENGTH, this.maxSendMessageLength = (G = A["grpc.max_send_message_length"]) !== null && G !== void 0 ? G : RVA.DEFAULT_MAX_SEND_MESSAGE_LENGTH, Y !== void 0)
                if (QN5(Y)) {
                    let J = cC2.CompressionAlgorithms[Y],
                        X = (Z = Q.serverSupportedEncodingHeader) === null || Z === void 0 ? void 0 : Z.split(",");
                    if (!X || X.includes(J)) this.currentCompressionAlgorithm = J, this.sendCompression = pC2(this.currentCompressionAlgorithm, -1)
                } else AN5.log(RVA.LogVerbosity.ERROR, `Invalid value provided for grpc.default_compression_algorithm option: ${Y}`)
        }
        async sendMetadata(A) {
            let Q = await A;
            if (Q.set("grpc-accept-encoding", "identity,deflate,gzip"), Q.set("accept-encoding", "identity"), this.currentCompressionAlgorithm === "identity") Q.remove("grpc-encoding");
            else Q.set("grpc-encoding", this.currentCompressionAlgorithm);
            return Q
        }
        receiveMetadata(A) {
            let Q = A.get("grpc-encoding");
            if (Q.length > 0) {
                let G = Q[0];
                if (typeof G === "string") this.receiveCompression = pC2(G, this.maxReceiveMessageLength)
            }
            A.remove("grpc-encoding");
            let B = A.get("grpc-accept-encoding")[0];
            if (B) {
                if (this.sharedFilterConfig.serverSupportedEncodingHeader = B, !B.split(",").includes(this.currentCompressionAlgorithm)) this.sendCompression = new _VA, this.currentCompressionAlgorithm = "identity"
            }
            return A.remove("grpc-accept-encoding"), A
        }
        async sendMessage(A) {
            var Q;
            let B = await A;
            if (this.maxSendMessageLength !== -1 && B.message.length > this.maxSendMessageLength) throw {
                code: RVA.Status.RESOURCE_EXHAUSTED,
                details: `Attempted to send message with a size larger than ${this.maxSendMessageLength}`
            };
            let G;
            if (this.sendCompression instanceof _VA) G = !1;
            else G = (((Q = B.flags) !== null && Q !== void 0 ? Q : 0) & 2) === 0;
            return {
                message: await this.sendCompression.writeMessage(B.message, G),
                flags: B.flags
            }
        }
        async receiveMessage(A) {
            return this.receiveCompression.readMessage(await A)
        }
    }
    oC2.CompressionFilter = DW0;
    class aC2 {
        constructor(A, Q) {
            this.options = Q, this.sharedFilterConfig = {}
        }
        createFilter() {
            return new DW0(this.options, this.sharedFilterConfig)
        }
    }
    oC2.CompressionFilterFactory = aC2
});
