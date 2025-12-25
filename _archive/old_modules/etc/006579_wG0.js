var wG0 = U((Z3Z, m42) => {
    var mQ = d8();
    UP();
    uWA();
    Y51();
    Z2A();
    FG0();
    yR();
    cWA();
    U7();
    var N51 = function(A, Q, B, G) {
            var Z = mQ.util.createBuffer(),
                Y = A.length >> 1,
                J = Y + (A.length & 1),
                X = A.substr(0, J),
                I = A.substr(Y, J),
                W = mQ.util.createBuffer(),
                K = mQ.hmac.create();
            B = Q + B;
            var V = Math.ceil(G / 16),
                H = Math.ceil(G / 20);
            K.start("MD5", X);
            var D = mQ.util.createBuffer();
            W.putBytes(B);
            for (var F = 0; F < V; ++F) K.start(null, null), K.update(W.getBytes()), W.putBuffer(K.digest()), K.start(null, null), K.update(W.bytes() + B), D.putBuffer(K.digest());
            K.start("SHA1", I);
            var E = mQ.util.createBuffer();
            W.clear(), W.putBytes(B);
            for (var F = 0; F < H; ++F) K.start(null, null), K.update(W.getBytes()), W.putBuffer(K.digest()), K.start(null, null), K.update(W.bytes() + B), E.putBuffer(K.digest());
            return Z.putBytes(mQ.util.xorBytes(D.getBytes(), E.getBytes(), G)), Z
        },
        i95 = function(A, Q, B) {
            var G = mQ.hmac.create();
            G.start("SHA1", A);
            var Z = mQ.util.createBuffer();
            return Z.putInt32(Q[0]), Z.putInt32(Q[1]), Z.putByte(B.type), Z.putByte(B.version.major), Z.putByte(B.version.minor), Z.putInt16(B.length), Z.putBytes(B.fragment.bytes()), G.update(Z.getBytes()), G.digest().getBytes()
        },
        n95 = function(A, Q, B) {
            var G = !1;
            try {
                var Z = A.deflate(Q.fragment.getBytes());
                Q.fragment = mQ.util.createBuffer(Z), Q.length = Z.length, G = !0
            } catch (Y) {}
            return G
        },
        a95 = function(A, Q, B) {
            var G = !1;
            try {
                var Z = A.inflate(Q.fragment.getBytes());
                Q.fragment = mQ.util.createBuffer(Z), Q.length = Z.length, G = !0
            } catch (Y) {}
            return G
        },
        AL = function(A, Q) {
            var B = 0;
            switch (Q) {
                case 1:
                    B = A.getByte();
                    break;
                case 2:
                    B = A.getInt16();
                    break;
                case 3:
                    B = A.getInt24();
                    break;
                case 4:
                    B = A.getInt32();
                    break
            }
            return mQ.util.createBuffer(A.getBytes(B))
        },
        fR = function(A, Q, B) {
            A.putInt(B.length(), Q << 3), A.putBuffer(B)
        },
        oA = {};
    oA.Versions = {
        TLS_1_0: {
            major: 3,
            minor: 1
        },
        TLS_1_1: {
            major: 3,
            minor: 2
        },
        TLS_1_2: {
            major: 3,
            minor: 3
        }
    };
    oA.SupportedVersions = [oA.Versions.TLS_1_1, oA.Versions.TLS_1_0];
    oA.Version = oA.SupportedVersions[0];
    oA.MaxFragment = 15360;
    oA.ConnectionEnd = {
        server: 0,
        client: 1
    };
    oA.PRFAlgorithm = {
        tls_prf_sha256: 0
    };
    oA.BulkCipherAlgorithm = {
        none: null,
        rc4: 0,
        des3: 1,
        aes: 2
    };
    oA.CipherType = {
        stream: 0,
        block: 1,
        aead: 2
    };
    oA.MACAlgorithm = {
        none: null,
        hmac_md5: 0,
        hmac_sha1: 1,
        hmac_sha256: 2,
        hmac_sha384: 3,
        hmac_sha512: 4
    };
    oA.CompressionMethod = {
        none: 0,
        deflate: 1
    };
    oA.ContentType = {
        change_cipher_spec: 20,
        alert: 21,
        handshake: 22,
        application_data: 23,
        heartbeat: 24
    };
    oA.HandshakeType = {
        hello_request: 0,
        client_hello: 1,
        server_hello: 2,
        certificate: 11,
        server_key_exchange: 12,
        certificate_request: 13,
        server_hello_done: 14,
        certificate_verify: 15,
        client_key_exchange: 16,
        finished: 20
    };
    oA.Alert = {};
    oA.Alert.Level = {
        warning: 1,
        fatal: 2
    };
    oA.Alert.Description = {
        close_notify: 0,
        unexpected_message: 10,
        bad_record_mac: 20,
        decryption_failed: 21,
        record_overflow: 22,
        decompression_failure: 30,
        handshake_failure: 40,
        bad_certificate: 42,
        unsupported_certificate: 43,
        certificate_revoked: 44,
        certificate_expired: 45,
        certificate_unknown: 46,
        illegal_parameter: 47,
        unknown_ca: 48,
        access_denied: 49,
        decode_error: 50,
        decrypt_error: 51,
        export_restriction: 60,
        protocol_version: 70,
        insufficient_security: 71,
        internal_error: 80,
        user_canceled: 90,
        no_renegotiation: 100
    };
    oA.HeartbeatMessageType = {
        heartbeat_request: 1,
        heartbeat_response: 2
    };
    oA.CipherSuites = {};
    oA.getCipherSuite = function(A) {
        var Q = null;
        for (var B in oA.CipherSuites) {
            var G = oA.CipherSuites[B];
            if (G.id[0] === A.charCodeAt(0) && G.id[1] === A.charCodeAt(1)) {
                Q = G;
                break
            }
        }
        return Q
    };
    oA.handleUnexpected = function(A, Q) {
        var B = !A.open && A.entity === oA.ConnectionEnd.client;
        if (!B) A.error(A, {
            message: "Unexpected message. Received TLS record out of order.",
            send: !0,
            alert: {
                level: oA.Alert.Level.fatal,
                description: oA.Alert.Description.unexpected_message
            }
        })
    };
    oA.handleHelloRequest = function(A, Q, B) {
        if (!A.handshaking && A.handshakes > 0) oA.queue(A, oA.createAlert(A, {
            level: oA.Alert.Level.warning,
            description: oA.Alert.Description.no_renegotiation
        })), oA.flush(A);
        A.process()
    };
    oA.parseHelloMessage = function(A, Q, B) {
        var G = null,
            Z = A.entity === oA.ConnectionEnd.client;
        if (B < 38) A.error(A, {
            message: Z ? "Invalid ServerHello message. Message too short." : "Invalid ClientHello message. Message too short.",
            send: !0,
            alert: {
                level: oA.Alert.Level.fatal,
                description: oA.Alert.Description.illegal_parameter
            }
        });
        else {
            var Y = Q.fragment,
                J = Y.length();
            if (G = {
                    version: {
                        major: Y.getByte(),
                        minor: Y.getByte()
                    },
                    random: mQ.util.createBuffer(Y.getBytes(32)),
                    session_id: AL(Y, 1),
                    extensions: []
                }, Z) G.cipher_suite = Y.getBytes(2), G.compression_method = Y.getByte();
            else G.cipher_suites = AL(Y, 2), G.compression_methods = AL(Y, 1);
            if (J = B - (J - Y.length()), J > 0) {
                var X = AL(Y, 2);
                while (X.length() > 0) G.extensions.push({
                    type: [X.getByte(), X.getByte()],
                    data: AL(X, 2)
                });
                if (!Z)
                    for (var I = 0; I < G.extensions.length; ++I) {
                        var W = G.extensions[I];
                        if (W.type[0] === 0 && W.type[1] === 0) {
                            var K = AL(W.data, 2);
                            while (K.length() > 0) {
                                var V = K.getByte();
                                if (V !== 0) break;
                                A.session.extensions.server_name.serverNameList.push(AL(K, 2).getBytes())
                            }
                        }
                    }
            }
            if (A.session.version) {
                if (G.version.major !== A.session.version.major || G.version.minor !== A.session.version.minor) return A.error(A, {
                    message: "TLS version change is disallowed during renegotiation.",
                    send: !0,
                    alert: {
                        level: oA.Alert.Level.fatal,
                        description: oA.Alert.Description.protocol_version
                    }
                })
            }
            if (Z) A.session.cipherSuite = oA.getCipherSuite(G.cipher_suite);
            else {
                var H = mQ.util.createBuffer(G.cipher_suites.bytes());
                while (H.length() > 0)
                    if (A.session.cipherSuite = oA.getCipherSuite(H.getBytes(2)), A.session.cipherSuite !== null) break
            }
            if (A.session.cipherSuite === null) return A.error(A, {
                message: "No cipher suites in common.",
                send: !0,
                alert: {
                    level: oA.Alert.Level.fatal,
                    description: oA.Alert.Description.handshake_failure
                },
                cipherSuite: mQ.util.bytesToHex(G.cipher_suite)
            });
            if (Z) A.session.compressionMethod = G.compression_method;
            else A.session.compressionMethod = oA.CompressionMethod.none
        }
        return G
    };
    oA.createSecurityParameters = function(A, Q) {
        var B = A.entity === oA.ConnectionEnd.client,
            G = Q.random.bytes(),
            Z = B ? A.session.sp.client_random : G,
            Y = B ? G : oA.createRandom().getBytes();
        A.session.sp = {
            entity: A.entity,
            prf_algorithm: oA.PRFAlgorithm.tls_prf_sha256,
            bulk_cipher_algorithm: null,
            cipher_type: null,
            enc_key_length: null,
            block_length: null,
            fixed_iv_length: null,
            record_iv_length: null,
            mac_algorithm: null,
            mac_length: null,
            mac_key_length: null,
            compression_algorithm: A.session.compressionMethod,
            pre_master_secret: null,
            master_secret: null,
            client_random: Z,
            server_random: Y
        }
    };
    oA.handleServerHello = function(A, Q, B) {
        var G = oA.parseHelloMessage(A, Q, B);
        if (A.fail) return;
        if (G.version.minor <= A.version.minor) A.version.minor = G.version.minor;
        else return A.error(A, {
            message: "Incompatible TLS version.",
            send: !0,
            alert: {
                level: oA.Alert.Level.fatal,
                description: oA.Alert.Description.protocol_version
            }
        });
        A.session.version = A.version;
        var Z = G.session_id.bytes();
        if (Z.length > 0 && Z === A.session.id) A.expect = b42, A.session.resuming = !0, A.session.sp.server_random = G.random.bytes();
        else A.expect = r95, A.session.resuming = !1, oA.createSecurityParameters(A, G);
        A.session.id = Z, A.process()
    };
    oA.handleClientHello = function(A, Q, B) {
        var G = oA.parseHelloMessage(A, Q, B);
        if (A.fail) return;
        var Z = G.session_id.bytes(),
            Y = null;
        if (A.sessionCache) {
            if (Y = A.sessionCache.getSession(Z), Y === null) Z = "";
            else if (Y.version.major !== G.version.major || Y.version.minor > G.version.minor) Y = null, Z = ""
        }
        if (Z.length === 0) Z = mQ.random.getBytes(32);
        if (A.session.id = Z, A.session.clientHelloVersion = G.version, A.session.sp = {}, Y) A.version = A.session.version = Y.version, A.session.sp = Y.sp;
        else {
            var J;
            for (var X = 1; X < oA.SupportedVersions.length; ++X)
                if (J = oA.SupportedVersions[X], J.minor <= G.version.minor) break;
            A.version = {
                major: J.major,
                minor: J.minor
            }, A.session.version = A.version
        }
        if (Y !== null) A.expect = $G0, A.session.resuming = !0, A.session.sp.client_random = G.random.bytes();
        else A.expect = A.verifyClient !== !1 ? G45 : CG0, A.session.resuming = !1, oA.createSecurityParameters(A, G);
        if (A.open = !0, oA.queue(A, oA.createRecord(A, {
                type: oA.ContentType.handshake,
                data: oA.createServerHello(A)
            })), A.session.resuming) oA.queue(A, oA.createRecord(A, {
            type: oA.ContentType.change_cipher_spec,
            data: oA.createChangeCipherSpec()
        })), A.state.pending = oA.createConnectionState(A), A.state.current.write = A.state.pending.write, oA.queue(A, oA.createRecord(A, {
            type: oA.ContentType.handshake,
            data: oA.createFinished(A)
        }));
        else if (oA.queue(A, oA.createRecord(A, {
                type: oA.ContentType.handshake,
                data: oA.createCertificate(A)
            })), !A.fail) {
            if (oA.queue(A, oA.createRecord(A, {
                    type: oA.ContentType.handshake,
                    data: oA.createServerKeyExchange(A)
                })), A.verifyClient !== !1) oA.queue(A, oA.createRecord(A, {
                type: oA.ContentType.handshake,
                data: oA.createCertificateRequest(A)
            }));
            oA.queue(A, oA.createRecord(A, {
                type: oA.ContentType.handshake,
                data: oA.createServerHelloDone(A)
            }))
        }
        oA.flush(A), A.process()
    };
    oA.handleCertificate = function(A, Q, B) {
        if (B < 3) return A.error(A, {
            message: "Invalid Certificate message. Message too short.",
            send: !0,
            alert: {
                level: oA.Alert.Level.fatal,
                description: oA.Alert.Description.illegal_parameter
            }
        });
        var G = Q.fragment,
            Z = {
                certificate_list: AL(G, 3)
            },
            Y, J, X = [];
        try {
            while (Z.certificate_list.length() > 0) Y = AL(Z.certificate_list, 3), J = mQ.asn1.fromDer(Y), Y = mQ.pki.certificateFromAsn1(J, !0), X.push(Y)
        } catch (W) {
            return A.error(A, {
                message: "Could not parse certificate list.",
                cause: W,
                send: !0,
                alert: {
                    level: oA.Alert.Level.fatal,
                    description: oA.Alert.Description.bad_certificate
                }
            })
        }
        var I = A.entity === oA.ConnectionEnd.client;
        if ((I || A.verifyClient === !0) && X.length === 0) A.error(A, {
            message: I ? "No server certificate provided." : "No client certificate provided.",
            send: !0,
            alert: {
                level: oA.Alert.Level.fatal,
                description: oA.Alert.Description.illegal_parameter
            }
        });
        else if (X.length === 0) A.expect = I ? v42 : CG0;
        else {
            if (I) A.session.serverCertificate = X[0];
            else A.session.clientCertificate = X[0];
            if (oA.verifyCertificateChain(A, X)) A.expect = I ? v42 : CG0
        }
        A.process()
    };
    oA.handleServerKeyExchange = function(A, Q, B) {
        if (B > 0) return A.error(A, {
            message: "Invalid key parameters. Only RSA is supported.",
            send: !0,
            alert: {
                level: oA.Alert.Level.fatal,
                description: oA.Alert.Description.unsupported_certificate
            }
        });
        A.expect = s95, A.process()
    };
    oA.handleClientKeyExchange = function(A, Q, B) {
        if (B < 48) return A.error(A, {
            message: "Invalid key parameters. Only RSA is supported.",
            send: !0,
            alert: {
                level: oA.Alert.Level.fatal,
                description: oA.Alert.Description.unsupported_certificate
            }
        });
        var G = Q.fragment,
            Z = {
                enc_pre_master_secret: AL(G, 2).getBytes()
            },
            Y = null;
        if (A.getPrivateKey) try {
            Y = A.getPrivateKey(A, A.session.serverCertificate), Y = mQ.pki.privateKeyFromPem(Y)
        } catch (I) {
            A.error(A, {
                message: "Could not get private key.",
                cause: I,
                send: !0,
                alert: {
                    level: oA.Alert.Level.fatal,
                    description: oA.Alert.Description.internal_error
                }
            })
        }
        if (Y === null) return A.error(A, {
            message: "No private key set.",
            send: !0,
            alert: {
                level: oA.Alert.Level.fatal,
                description: oA.Alert.Description.internal_error
            }
        });
        try {
            var J = A.session.sp;
            J.pre_master_secret = Y.decrypt(Z.enc_pre_master_secret);
            var X = A.session.clientHelloVersion;
            if (X.major !== J.pre_master_secret.charCodeAt(0) || X.minor !== J.pre_master_secret.charCodeAt(1)) throw Error("TLS version rollback attack detected.")
        } catch (I) {
            J.pre_master_secret = mQ.random.getBytes(48)
        }
        if (A.expect = $G0, A.session.clientCertificate !== null) A.expect = Z45;
        A.process()
    };
    oA.handleCertificateRequest = function(A, Q, B) {
        if (B < 3) return A.error(A, {
            message: "Invalid CertificateRequest. Message too short.",
            send: !0,
            alert: {
                level: oA.Alert.Level.fatal,
                description: oA.Alert.Description.illegal_parameter
            }
        });
        var G = Q.fragment,
            Z = {
                certificate_types: AL(G, 1),
                certificate_authorities: AL(G, 2)
            };
        A.session.certificateRequest = Z, A.expect = t95, A.process()
    };
    oA.handleCertificateVerify = function(A, Q, B) {
        if (B < 2) return A.error(A, {
            message: "Invalid CertificateVerify. Message too short.",
            send: !0,
            alert: {
                level: oA.Alert.Level.fatal,
                description: oA.Alert.Description.illegal_parameter
            }
        });
        var G = Q.fragment;
        G.read -= 4;
        var Z = G.bytes();
        G.read += 4;
        var Y = {
                signature: AL(G, 2).getBytes()
            },
            J = mQ.util.createBuffer();
        J.putBuffer(A.session.md5.digest()), J.putBuffer(A.session.sha1.digest()), J = J.getBytes();
        try {
            var X = A.session.clientCertificate;
            if (!X.publicKey.verify(J, Y.signature, "NONE")) throw Error("CertificateVerify signature does not match.");
            A.session.md5.update(Z), A.session.sha1.update(Z)
        } catch (I) {
            return A.error(A, {
                message: "Bad signature in CertificateVerify.",
                send: !0,
                alert: {
                    level: oA.Alert.Level.fatal,
                    description: oA.Alert.Description.handshake_failure
                }
            })
        }
        A.expect = $G0, A.process()
    };
    oA.handleServerHelloDone = function(A, Q, B) {
        if (B > 0) return A.error(A, {
            message: "Invalid ServerHelloDone message. Invalid length.",
            send: !0,
            alert: {
                level: oA.Alert.Level.fatal,
                description: oA.Alert.Description.record_overflow
            }
        });
        if (A.serverCertificate === null) {
            var G = {
                    message: "No server certificate provided. Not enough security.",
                    send: !0,
                    alert: {
                        level: oA.Alert.Level.fatal,
                        description: oA.Alert.Description.insufficient_security
                    }
                },
                Z = 0,
                Y = A.verify(A, G.alert.description, Z, []);
            if (Y !== !0) {
                if (Y || Y === 0) {
                    if (typeof Y === "object" && !mQ.util.isArray(Y)) {
                        if (Y.message) G.message = Y.message;
                        if (Y.alert) G.alert.description = Y.alert
                    } else if (typeof Y === "number") G.alert.description = Y
                }
                return A.error(A, G)
            }
        }
        if (A.session.certificateRequest !== null) Q = oA.createRecord(A, {
            type: oA.ContentType.handshake,
            data: oA.createCertificate(A)
        }), oA.queue(A, Q);
        Q = oA.createRecord(A, {
            type: oA.ContentType.handshake,
            data: oA.createClientKeyExchange(A)
        }), oA.queue(A, Q), A.expect = Q45;
        var J = function(X, I) {
            if (X.session.certificateRequest !== null && X.session.clientCertificate !== null) oA.queue(X, oA.createRecord(X, {
                type: oA.ContentType.handshake,
                data: oA.createCertificateVerify(X, I)
            }));
            oA.queue(X, oA.createRecord(X, {
                type: oA.ContentType.change_cipher_spec,
                data: oA.createChangeCipherSpec()
            })), X.state.pending = oA.createConnectionState(X), X.state.current.write = X.state.pending.write, oA.queue(X, oA.createRecord(X, {
                type: oA.ContentType.handshake,
                data: oA.createFinished(X)
            })), X.expect = b42, oA.flush(X), X.process()
        };
        if (A.session.certificateRequest === null || A.session.clientCertificate === null) return J(A, null);
        oA.getClientSignature(A, J)
    };
    oA.handleChangeCipherSpec = function(A, Q) {
        if (Q.fragment.getByte() !== 1) return A.error(A, {
            message: "Invalid ChangeCipherSpec message received.",
            send: !0,
            alert: {
                level: oA.Alert.Level.fatal,
                description: oA.Alert.Description.illegal_parameter
            }
        });
        var B = A.entity === oA.ConnectionEnd.client;
        if (A.session.resuming && B || !A.session.resuming && !B) A.state.pending = oA.createConnectionState(A);
        if (A.state.current.read = A.state.pending.read, !A.session.resuming && B || A.session.resuming && !B) A.state.pending = null;
        A.expect = B ? e95 : Y45, A.process()
    };
    oA.handleFinished = function(A, Q, B) {
        var G = Q.fragment;
        G.read -= 4;
        var Z = G.bytes();
        G.read += 4;
        var Y = Q.fragment.getBytes();
        G = mQ.util.createBuffer(), G.putBuffer(A.session.md5.digest()), G.putBuffer(A.session.sha1.digest());
        var J = A.entity === oA.ConnectionEnd.client,
            X = J ? "server finished" : "client finished",
            I = A.session.sp,
            W = 12,
            K = N51;
        if (G = K(I.master_secret, X, G.getBytes(), W), G.getBytes() !== Y) return A.error(A, {
            message: "Invalid verify_data in Finished message.",
            send: !0,
            alert: {
                level: oA.Alert.Level.fatal,
                description: oA.Alert.Description.decrypt_error
            }
        });
        if (A.session.md5.update(Z), A.session.sha1.update(Z), A.session.resuming && J || !A.session.resuming && !J) oA.queue(A, oA.createRecord(A, {
            type: oA.ContentType.change_cipher_spec,
            data: oA.createChangeCipherSpec()
        })), A.state.current.write = A.state.pending.write, A.state.pending = null, oA.queue(A, oA.createRecord(A, {
            type: oA.ContentType.handshake,
            data: oA.createFinished(A)
        }));
        A.expect = J ? A45 : J45, A.handshaking = !1, ++A.handshakes, A.peerCertificate = J ? A.session.serverCertificate : A.session.clientCertificate, oA.flush(A), A.isConnected = !0, A.connected(A), A.process()
    };
    oA.handleAlert = function(A, Q) {
        var B = Q.fragment,
            G = {
                level: B.getByte(),
                description: B.getByte()
            },
            Z;
        switch (G.description) {
            case oA.Alert.Description.close_notify:
                Z = "Connection closed.";
                break;
            case oA.Alert.Description.unexpected_message:
                Z = "Unexpected message.";
                break;
            case oA.Alert.Description.bad_record_mac:
                Z = "Bad record MAC.";
                break;
            case oA.Alert.Description.decryption_failed:
                Z = "Decryption failed.";
                break;
            case oA.Alert.Description.record_overflow:
                Z = "Record overflow.";
                break;
            case oA.Alert.Description.decompression_failure:
                Z = "Decompression failed.";
                break;
            case oA.Alert.Description.handshake_failure:
                Z = "Handshake failure.";
                break;
            case oA.Alert.Description.bad_certificate:
                Z = "Bad certificate.";
                break;
            case oA.Alert.Description.unsupported_certificate:
                Z = "Unsupported certificate.";
                break;
            case oA.Alert.Description.certificate_revoked:
                Z = "Certificate revoked.";
                break;
            case oA.Alert.Description.certificate_expired:
                Z = "Certificate expired.";
                break;
            case oA.Alert.Description.certificate_unknown:
                Z = "Certificate unknown.";
                break;
            case oA.Alert.Description.illegal_parameter:
                Z = "Illegal parameter.";
                break;
            case oA.Alert.Description.unknown_ca:
                Z = "Unknown certificate authority.";
                break;
            case oA.Alert.Description.access_denied:
                Z = "Access denied.";
                break;
            case oA.Alert.Description.decode_error:
                Z = "Decode error.";
                break;
            case oA.Alert.Description.decrypt_error:
                Z = "Decrypt error.";
                break;
            case oA.Alert.Description.export_restriction:
                Z = "Export restriction.";
                break;
            case oA.Alert.Description.protocol_version:
                Z = "Unsupported protocol version.";
                break;
            case oA.Alert.Description.insufficient_security:
                Z = "Insufficient security.";
                break;
            case oA.Alert.Description.internal_error:
                Z = "Internal error.";
                break;
            case oA.Alert.Description.user_canceled:
                Z = "User canceled.";
                break;
            case oA.Alert.Description.no_renegotiation:
                Z = "Renegotiation not supported.";
                break;
            default:
                Z = "Unknown error.";
                break
        }
        if (G.description === oA.Alert.Description.close_notify) return A.close();
        A.error(A, {
            message: Z,
            send: !1,
            origin: A.entity === oA.ConnectionEnd.client ? "server" : "client",
            alert: G
        }), A.process()
    };
    oA.handleHandshake = function(A, Q) {
        var B = Q.fragment,
            G = B.getByte(),
            Z = B.getInt24();
        if (Z > B.length()) return A.fragmented = Q, Q.fragment = mQ.util.createBuffer(), B.read -= 4, A.process();
        A.fragmented = null, B.read -= 4;
        var Y = B.bytes(Z + 4);
        if (B.read += 4, G in q51[A.entity][A.expect]) {
            if (A.entity === oA.ConnectionEnd.server && !A.open && !A.fail) A.handshaking = !0, A.session = {
                version: null,
                extensions: {
                    server_name: {
                        serverNameList: []
                    }
                },
                cipherSuite: null,
                compressionMethod: null,
                serverCertificate: null,
                clientCertificate: null,
                md5: mQ.md.md5.create(),
                sha1: mQ.md.sha1.create()
            };
            if (G !== oA.HandshakeType.hello_request && G !== oA.HandshakeType.certificate_verify && G !== oA.HandshakeType.finished) A.session.md5.update(Y), A.session.sha1.update(Y);
            q51[A.entity][A.expect][G](A, Q, Z)
        } else oA.handleUnexpected(A, Q)
    };
    oA.handleApplicationData = function(A, Q) {
        A.data.putBuffer(Q.fragment), A.dataReady(A), A.process()
    };
    oA.handleHeartbeat = function(A, Q) {
        var B = Q.fragment,
            G = B.getByte(),
            Z = B.getInt16(),
            Y = B.getBytes(Z);
        if (G === oA.HeartbeatMessageType.heartbeat_request) {
            if (A.handshaking || Z > Y.length) return A.process();
            oA.queue(A, oA.createRecord(A, {
                type: oA.ContentType.heartbeat,
                data: oA.createHeartbeat(oA.HeartbeatMessageType.heartbeat_response, Y)
            })), oA.flush(A)
        } else if (G === oA.HeartbeatMessageType.heartbeat_response) {
            if (Y !== A.expectedHeartbeatPayload) return A.process();
            if (A.heartbeatReceived) A.heartbeatReceived(A, mQ.util.createBuffer(Y))
        }
        A.process()
    };
    var o95 = 0,
        r95 = 1,
        v42 = 2,
        s95 = 3,
        t95 = 4,
        b42 = 5,
        e95 = 6,
        A45 = 7,
        Q45 = 8,
        B45 = 0,
        G45 = 1,
        CG0 = 2,
        Z45 = 3,
        $G0 = 4,
        Y45 = 5,
        J45 = 6,
        nA = oA.handleUnexpected,
        f42 = oA.handleChangeCipherSpec,
        PF = oA.handleAlert,
        C$ = oA.handleHandshake,
        h42 = oA.handleApplicationData,
        SF = oA.handleHeartbeat,
        UG0 = [];
    UG0[oA.ConnectionEnd.client] = [
        [nA, PF, C$, nA, SF],
        [nA, PF, C$, nA, SF],
        [nA, PF, C$, nA, SF],
        [nA, PF, C$, nA, SF],
        [nA, PF, C$, nA, SF],
        [f42, PF, nA, nA, SF],
        [nA, PF, C$, nA, SF],
        [nA, PF, C$, h42, SF],
        [nA, PF, C$, nA, SF]
    ];
    UG0[oA.ConnectionEnd.server] = [
        [nA, PF, C$, nA, SF],
        [nA, PF, C$, nA, SF],
        [nA, PF, C$, nA, SF],
        [nA, PF, C$, nA, SF],
        [f42, PF, nA, nA, SF],
        [nA, PF, C$, nA, SF],
        [nA, PF, C$, h42, SF],
        [nA, PF, C$, nA, SF]
    ];
    var {
        handleHelloRequest: Zo,
        handleServerHello: X45,
        handleCertificate: g42,
        handleServerKeyExchange: k42,
        handleCertificateRequest: EG0,
        handleServerHelloDone: w51,
        handleFinished: u42
    } = oA, q51 = [];
    q51[oA.ConnectionEnd.client] = [
        [nA, nA, X45, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA],
        [Zo, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, g42, k42, EG0, w51, nA, nA, nA, nA, nA, nA],
        [Zo, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, k42, EG0, w51, nA, nA, nA, nA, nA, nA],
        [Zo, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, EG0, w51, nA, nA, nA, nA, nA, nA],
        [Zo, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, w51, nA, nA, nA, nA, nA, nA],
        [Zo, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA],
        [Zo, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, u42],
        [Zo, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA],
        [Zo, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA]
    ];
    var {
        handleClientHello: I45,
        handleClientKeyExchange: W45,
        handleCertificateVerify: K45
    } = oA;
    q51[oA.ConnectionEnd.server] = [
        [nA, I45, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA],
        [nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, g42, nA, nA, nA, nA, nA, nA, nA, nA, nA],
        [nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, W45, nA, nA, nA, nA],
        [nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, K45, nA, nA, nA, nA, nA],
        [nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA],
        [nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, u42],
        [nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA],
        [nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA, nA]
    ];
    oA.generateKeys = function(A, Q) {
        var B = N51,
            G = Q.client_random + Q.server_random;
        if (!A.session.resuming) Q.master_secret = B(Q.pre_master_secret, "master secret", G, 48).bytes(), Q.pre_master_secret = null;
        G = Q.server_random + Q.client_random;
        var Z = 2 * Q.mac_key_length + 2 * Q.enc_key_length,
            Y = A.version.major === oA.Versions.TLS_1_0.major && A.version.minor === oA.Versions.TLS_1_0.minor;
        if (Y) Z += 2 * Q.fixed_iv_length;
        var J = B(Q.master_secret, "key expansion", G, Z),
            X = {
                client_write_MAC_key: J.getBytes(Q.mac_key_length),
                server_write_MAC_key: J.getBytes(Q.mac_key_length),
                client_write_key: J.getBytes(Q.enc_key_length),
                server_write_key: J.getBytes(Q.enc_key_length)
            };
        if (Y) X.client_write_IV = J.getBytes(Q.fixed_iv_length), X.server_write_IV = J.getBytes(Q.fixed_iv_length);
        return X
    };
    oA.createConnectionState = function(A) {
        var Q = A.entity === oA.ConnectionEnd.client,
            B = function() {
                var Y = {
                    sequenceNumber: [0, 0],
                    macKey: null,
                    macLength: 0,
                    macFunction: null,
                    cipherState: null,
                    cipherFunction: function(J) {
                        return !0
                    },
                    compressionState: null,
                    compressFunction: function(J) {
                        return !0
                    },
                    updateSequenceNumber: function() {
                        if (Y.sequenceNumber[1] === 4294967295) Y.sequenceNumber[1] = 0, ++Y.sequenceNumber[0];
                        else ++Y.sequenceNumber[1]
                    }
                };
                return Y
            },
            G = {
                read: B(),
                write: B()
            };
        if (G.read.update = function(Y, J) {
                if (!G.read.cipherFunction(J, G.read)) Y.error(Y, {
                    message: "Could not decrypt record or bad MAC.",
                    send: !0,
                    alert: {
                        level: oA.Alert.Level.fatal,
                        description: oA.Alert.Description.bad_record_mac
                    }
                });
                else if (!G.read.compressFunction(Y, J, G.read)) Y.error(Y, {
                    message: "Could not decompress record.",
                    send: !0,
                    alert: {
                        level: oA.Alert.Level.fatal,
                        description: oA.Alert.Description.decompression_failure
                    }
                });
                return !Y.fail
            }, G.write.update = function(Y, J) {
                if (!G.write.compressFunction(Y, J, G.write)) Y.error(Y, {
                    message: "Could not compress record.",
                    send: !1,
                    alert: {
                        level: oA.Alert.Level.fatal,
                        description: oA.Alert.Description.internal_error
                    }
                });
                else if (!G.write.cipherFunction(J, G.write)) Y.error(Y, {
                    message: "Could not encrypt record.",
                    send: !1,
                    alert: {
                        level: oA.Alert.Level.fatal,
                        description: oA.Alert.Description.internal_error
                    }
                });
                return !Y.fail
            }, A.session) {
            var Z = A.session.sp;
            switch (A.session.cipherSuite.initSecurityParameters(Z), Z.keys = oA.generateKeys(A, Z), G.read.macKey = Q ? Z.keys.server_write_MAC_key : Z.keys.client_write_MAC_key, G.write.macKey = Q ? Z.keys.client_write_MAC_key : Z.keys.server_write_MAC_key, A.session.cipherSuite.initConnectionState(G, A, Z), Z.compression_algorithm) {
                case oA.CompressionMethod.none:
                    break;
                case oA.CompressionMethod.deflate:
                    G.read.compressFunction = a95, G.write.compressFunction = n95;
                    break;
                default:
                    throw Error("Unsupported compression algorithm.")
            }
        }
        return G
    };
    oA.createRandom = function() {
        var A = new Date,
            Q = +A + A.getTimezoneOffset() * 60000,
            B = mQ.util.createBuffer();
        return B.putInt32(Q), B.putBytes(mQ.random.getBytes(28)), B
    };
    oA.createRecord = function(A, Q) {
        if (!Q.data) return null;
        var B = {
            type: Q.type,
            version: {
                major: A.version.major,
                minor: A.version.minor
            },
            length: Q.data.length(),
            fragment: Q.data
        };
        return B
    };
    oA.createAlert = function(A, Q) {
        var B = mQ.util.createBuffer();
        return B.putByte(Q.level), B.putByte(Q.description), oA.createRecord(A, {
            type: oA.ContentType.alert,
            data: B
        })
    };
    oA.createClientHello = function(A) {
        A.session.clientHelloVersion = {
            major: A.version.major,
            minor: A.version.minor
        };
        var Q = mQ.util.createBuffer();
        for (var B = 0; B < A.cipherSuites.length; ++B) {
            var G = A.cipherSuites[B];
            Q.putByte(G.id[0]), Q.putByte(G.id[1])
        }
        var Z = Q.length(),
            Y = mQ.util.createBuffer();
        Y.putByte(oA.CompressionMethod.none);
        var J = Y.length(),
            X = mQ.util.createBuffer();
        if (A.virtualHost) {
            var I = mQ.util.createBuffer();
            I.putByte(0), I.putByte(0);
            var W = mQ.util.createBuffer();
            W.putByte(0), fR(W, 2, mQ.util.createBuffer(A.virtualHost));
            var K = mQ.util.createBuffer();
            fR(K, 2, W), fR(I, 2, K), X.putBuffer(I)
        }
        var V = X.length();
        if (V > 0) V += 2;
        var H = A.session.id,
            D = H.length + 1 + 2 + 4 + 28 + 2 + Z + 1 + J + V,
            F = mQ.util.createBuffer();
        if (F.putByte(oA.HandshakeType.client_hello), F.putInt24(D), F.putByte(A.version.major), F.putByte(A.version.minor), F.putBytes(A.session.sp.client_random), fR(F, 1, mQ.util.createBuffer(H)), fR(F, 2, Q), fR(F, 1, Y), V > 0) fR(F, 2, X);
        return F
    };
    oA.createServerHello = function(A) {
        var Q = A.session.id,
            B = Q.length + 1 + 2 + 4 + 28 + 2 + 1,
            G = mQ.util.createBuffer();
        return G.putByte(oA.HandshakeType.server_hello), G.putInt24(B), G.putByte(A.version.major), G.putByte(A.version.minor), G.putBytes(A.session.sp.server_random), fR(G, 1, mQ.util.createBuffer(Q)), G.putByte(A.session.cipherSuite.id[0]), G.putByte(A.session.cipherSuite.id[1]), G.putByte(A.session.compressionMethod), G
    };
    oA.createCertificate = function(A) {
        var Q = A.entity === oA.ConnectionEnd.client,
            B = null;
        if (A.getCertificate) {
            var G;
            if (Q) G = A.session.certificateRequest;
            else G = A.session.extensions.server_name.serverNameList;
            B = A.getCertificate(A, G)
        }
        var Z = mQ.util.createBuffer();
        if (B !== null) try {
            if (!mQ.util.isArray(B)) B = [B];
            var Y = null;
            for (var J = 0; J < B.length; ++J) {
                var X = mQ.pem.decode(B[J])[0];
                if (X.type !== "CERTIFICATE" && X.type !== "X509 CERTIFICATE" && X.type !== "TRUSTED CERTIFICATE") {
                    var I = Error('Could not convert certificate from PEM; PEM header type is not "CERTIFICATE", "X509 CERTIFICATE", or "TRUSTED CERTIFICATE".');
                    throw I.headerType = X.type, I
                }
                if (X.procType && X.procType.type === "ENCRYPTED") throw Error("Could not convert certificate from PEM; PEM is encrypted.");
                var W = mQ.util.createBuffer(X.body);
                if (Y === null) Y = mQ.asn1.fromDer(W.bytes(), !1);
                var K = mQ.util.createBuffer();
                fR(K, 3, W), Z.putBuffer(K)
            }
            if (B = mQ.pki.certificateFromAsn1(Y), Q) A.session.clientCertificate = B;
            else A.session.serverCertificate = B
        } catch (D) {
            return A.error(A, {
                message: "Could not send certificate list.",
                cause: D,
                send: !0,
                alert: {
                    level: oA.Alert.Level.fatal,
                    description: oA.Alert.Description.bad_certificate
                }
            })
        }
        var V = 3 + Z.length(),
            H = mQ.util.createBuffer();
        return H.putByte(oA.HandshakeType.certificate), H.putInt24(V), fR(H, 3, Z), H
    };
    oA.createClientKeyExchange = function(A) {
        var Q = mQ.util.createBuffer();
        Q.putByte(A.session.clientHelloVersion.major), Q.putByte(A.session.clientHelloVersion.minor), Q.putBytes(mQ.random.getBytes(46));
        var B = A.session.sp;
        B.pre_master_secret = Q.getBytes();
        var G = A.session.serverCertificate.publicKey;
        Q = G.encrypt(B.pre_master_secret);
        var Z = Q.length + 2,
            Y = mQ.util.createBuffer();
        return Y.putByte(oA.HandshakeType.client_key_exchange), Y.putInt24(Z), Y.putInt16(Q.length), Y.putBytes(Q), Y
    };
    oA.createServerKeyExchange = function(A) {
        var Q = 0,
            B = mQ.util.createBuffer();
        if (Q > 0) B.putByte(oA.HandshakeType.server_key_exchange), B.putInt24(Q);
        return B
    };
    oA.getClientSignature = function(A, Q) {
        var B = mQ.util.createBuffer();
        B.putBuffer(A.session.md5.digest()), B.putBuffer(A.session.sha1.digest()), B = B.getBytes(), A.getSignature = A.getSignature || function(G, Z, Y) {
            var J = null;
            if (G.getPrivateKey) try {
                J = G.getPrivateKey(G, G.session.clientCertificate), J = mQ.pki.privateKeyFromPem(J)
            } catch (X) {
                G.error(G, {
                    message: "Could not get private key.",
                    cause: X,
                    send: !0,
                    alert: {
                        level: oA.Alert.Level.fatal,
                        description: oA.Alert.Description.internal_error
                    }
                })
            }
            if (J === null) G.error(G, {
                message: "No private key set.",
                send: !0,
                alert: {
                    level: oA.Alert.Level.fatal,
                    description: oA.Alert.Description.internal_error
                }
            });
            else Z = J.sign(Z, null);
            Y(G, Z)
        }, A.getSignature(A, B, Q)
    };
    oA.createCertificateVerify = function(A, Q) {
        var B = Q.length + 2,
            G = mQ.util.createBuffer();
        return G.putByte(oA.HandshakeType.certificate_verify), G.putInt24(B), G.putInt16(Q.length), G.putBytes(Q), G
    };
    oA.createCertificateRequest = function(A) {
        var Q = mQ.util.createBuffer();
        Q.putByte(1);
        var B = mQ.util.createBuffer();
        for (var G in A.caStore.certs) {
            var Z = A.caStore.certs[G],
                Y = mQ.pki.distinguishedNameToAsn1(Z.subject),
                J = mQ.asn1.toDer(Y);
            B.putInt16(J.length()), B.putBuffer(J)
        }
        var X = 1 + Q.length() + 2 + B.length(),
            I = mQ.util.createBuffer();
        return I.putByte(oA.HandshakeType.certificate_request), I.putInt24(X), fR(I, 1, Q), fR(I, 2, B), I
    };
    oA.createServerHelloDone = function(A) {
        var Q = mQ.util.createBuffer();
        return Q.putByte(oA.HandshakeType.server_hello_done), Q.putInt24(0), Q
    };
    oA.createChangeCipherSpec = function() {
        var A = mQ.util.createBuffer();
        return A.putByte(1), A
    };
    oA.createFinished = function(A) {
        var Q = mQ.util.createBuffer();
        Q.putBuffer(A.session.md5.digest()), Q.putBuffer(A.session.sha1.digest());
        var B = A.entity === oA.ConnectionEnd.client,
            G = A.session.sp,
            Z = 12,
            Y = N51,
            J = B ? "client finished" : "server finished";
        Q = Y(G.master_secret, J, Q.getBytes(), Z);
        var X = mQ.util.createBuffer();
        return X.putByte(oA.HandshakeType.finished), X.putInt24(Q.length()), X.putBuffer(Q), X
    };
    oA.createHeartbeat = function(A, Q, B) {
        if (typeof B > "u") B = Q.length;
        var G = mQ.util.createBuffer();
        G.putByte(A), G.putInt16(B), G.putBytes(Q);
        var Z = G.length(),
            Y = Math.max(16, Z - B - 3);
        return G.putBytes(mQ.random.getBytes(Y)), G
    };
    oA.queue = function(A, Q) {
        if (!Q) return;
        if (Q.fragment.length() === 0) {
            if (Q.type === oA.ContentType.handshake || Q.type === oA.ContentType.alert || Q.type === oA.ContentType.change_cipher_spec) return
        }
        if (Q.type === oA.ContentType.handshake) {
            var B = Q.fragment.bytes();
            A.session.md5.update(B), A.session.sha1.update(B), B = null
        }
        var G;
        if (Q.fragment.length() <= oA.MaxFragment) G = [Q];
        else {
            G = [];
            var Z = Q.fragment.bytes();
            while (Z.length > oA.MaxFragment) G.push(oA.createRecord(A, {
                type: Q.type,
                data: mQ.util.createBuffer(Z.slice(0, oA.MaxFragment))
            })), Z = Z.slice(oA.MaxFragment);
            if (Z.length > 0) G.push(oA.createRecord(A, {
                type: Q.type,
                data: mQ.util.createBuffer(Z)
            }))
        }
        for (var Y = 0; Y < G.length && !A.fail; ++Y) {
            var J = G[Y],
                X = A.state.current.write;
            if (X.update(A, J)) A.records.push(J)
        }
    };
    oA.flush = function(A) {
        for (var Q = 0; Q < A.records.length; ++Q) {
            var B = A.records[Q];
            A.tlsData.putByte(B.type), A.tlsData.putByte(B.version.major), A.tlsData.putByte(B.version.minor), A.tlsData.putInt16(B.fragment.length()), A.tlsData.putBuffer(A.records[Q].fragment)
        }
        return A.records = [], A.tlsDataReady(A)
    };
    var zG0 = function(A) {
            switch (A) {
                case !0:
                    return !0;
                case mQ.pki.certificateError.bad_certificate:
                    return oA.Alert.Description.bad_certificate;
                case mQ.pki.certificateError.unsupported_certificate:
                    return oA.Alert.Description.unsupported_certificate;
                case mQ.pki.certificateError.certificate_revoked:
                    return oA.Alert.Description.certificate_revoked;
                case mQ.pki.certificateError.certificate_expired:
                    return oA.Alert.Description.certificate_expired;
                case mQ.pki.certificateError.certificate_unknown:
                    return oA.Alert.Description.certificate_unknown;
                case mQ.pki.certificateError.unknown_ca:
                    return oA.Alert.Description.unknown_ca;
                default:
                    return oA.Alert.Description.bad_certificate
            }
        },
        V45 = function(A) {
            switch (A) {
                case !0:
                    return !0;
                case oA.Alert.Description.bad_certificate:
                    return mQ.pki.certificateError.bad_certificate;
                case oA.Alert.Description.unsupported_certificate:
                    return mQ.pki.certificateError.unsupported_certificate;
                case oA.Alert.Description.certificate_revoked:
                    return mQ.pki.certificateError.certificate_revoked;
                case oA.Alert.Description.certificate_expired:
                    return mQ.pki.certificateError.certificate_expired;
                case oA.Alert.Description.certificate_unknown:
                    return mQ.pki.certificateError.certificate_unknown;
                case oA.Alert.Description.unknown_ca:
                    return mQ.pki.certificateError.unknown_ca;
                default:
                    return mQ.pki.certificateError.bad_certificate
            }
        };
    oA.verifyCertificateChain = function(A, Q) {
        try {
            var B = {};
            for (var G in A.verifyOptions) B[G] = A.verifyOptions[G];
            B.verify = function(Y, J, X) {
                var I = zG0(Y),
                    W = A.verify(A, Y, J, X);
                if (W !== !0) {
                    if (typeof W === "object" && !mQ.util.isArray(W)) {
                        var K = Error("The application rejected the certificate.");
                        if (K.send = !0, K.alert = {
                                level: oA.Alert.Level.fatal,
                                description: oA.Alert.Description.bad_certificate
                            }, W.message) K.message = W.message;
                        if (W.alert) K.alert.description = W.alert;
                        throw K
                    }
                    if (W !== Y) W = V45(W)
                }
                return W
            }, mQ.pki.verifyCertificateChain(A.caStore, Q, B)
        } catch (Y) {
            var Z = Y;
            if (typeof Z !== "object" || mQ.util.isArray(Z)) Z = {
                send: !0,
                alert: {
                    level: oA.Alert.Level.fatal,
                    description: zG0(Y)
                }
            };
            if (!("send" in Z)) Z.send = !0;
            if (!("alert" in Z)) Z.alert = {
                level: oA.Alert.Level.fatal,
                description: zG0(Z.error)
            };
            A.error(A, Z)
        }
        return !A.fail
    };
    oA.createSessionCache = function(A, Q) {
        var B = null;
        if (A && A.getSession && A.setSession && A.order) B = A;
        else {
            B = {}, B.cache = A || {}, B.capacity = Math.max(Q || 100, 1), B.order = [];
            for (var G in A)
                if (B.order.length <= Q) B.order.push(G);
                else delete A[G];
            B.getSession = function(Z) {
                var Y = null,
                    J = null;
                if (Z) J = mQ.util.bytesToHex(Z);
                else if (B.order.length > 0) J = B.order[0];
                if (J !== null && J in B.cache) {
                    Y = B.cache[J], delete B.cache[J];
                    for (var X in B.order)
                        if (B.order[X] === J) {
                            B.order.splice(X, 1);
                            break
                        }
                }
                return Y
            }, B.setSession = function(Z, Y) {
                if (B.order.length === B.capacity) {
                    var J = B.order.shift();
                    delete B.cache[J]
                }
                var J = mQ.util.bytesToHex(Z);
                B.order.push(J), B.cache[J] = Y
            }
        }
        return B
    };
    oA.createConnection = function(A) {
        var Q = null;
        if (A.caStore)
            if (mQ.util.isArray(A.caStore)) Q = mQ.pki.createCaStore(A.caStore);
            else Q = A.caStore;
        else Q = mQ.pki.createCaStore();
        var B = A.cipherSuites || null;
        if (B === null) {
            B = [];
            for (var G in oA.CipherSuites) B.push(oA.CipherSuites[G])
        }
        var Z = A.server ? oA.ConnectionEnd.server : oA.ConnectionEnd.client,
            Y = A.sessionCache ? oA.createSessionCache(A.sessionCache) : null,
            J = {
                version: {
                    major: oA.Version.major,
                    minor: oA.Version.minor
                },
                entity: Z,
                sessionId: A.sessionId,
                caStore: Q,
                sessionCache: Y,
                cipherSuites: B,
                connected: A.connected,
                virtualHost: A.virtualHost || null,
                verifyClient: A.verifyClient || !1,
                verify: A.verify || function(K, V, H, D) {
                    return V
                },
                verifyOptions: A.verifyOptions || {},
                getCertificate: A.getCertificate || null,
                getPrivateKey: A.getPrivateKey || null,
                getSignature: A.getSignature || null,
                input: mQ.util.createBuffer(),
                tlsData: mQ.util.createBuffer(),
                data: mQ.util.createBuffer(),
                tlsDataReady: A.tlsDataReady,
                dataReady: A.dataReady,
                heartbeatReceived: A.heartbeatReceived,
                closed: A.closed,
                error: function(K, V) {
                    if (V.origin = V.origin || (K.entity === oA.ConnectionEnd.client ? "client" : "server"), V.send) oA.queue(K, oA.createAlert(K, V.alert)), oA.flush(K);
                    var H = V.fatal !== !1;
                    if (H) K.fail = !0;
                    if (A.error(K, V), H) K.close(!1)
                },
                deflate: A.deflate || null,
                inflate: A.inflate || null
            };
        J.reset = function(K) {
            J.version = {
                major: oA.Version.major,
                minor: oA.Version.minor
            }, J.record = null, J.session = null, J.peerCertificate = null, J.state = {
                pending: null,
                current: null
            }, J.expect = J.entity === oA.ConnectionEnd.client ? o95 : B45, J.fragmented = null, J.records = [], J.open = !1, J.handshakes = 0, J.handshaking = !1, J.isConnected = !1, J.fail = !(K || typeof K > "u"), J.input.clear(), J.tlsData.clear(), J.data.clear(), J.state.current = oA.createConnectionState(J)
        }, J.reset();
        var X = function(K, V) {
                var H = V.type - oA.ContentType.change_cipher_spec,
                    D = UG0[K.entity][K.expect];
                if (H in D) D[H](K, V);
                else oA.handleUnexpected(K, V)
            },
            I = function(K) {
                var V = 0,
                    H = K.input,
                    D = H.length();
                if (D < 5) V = 5 - D;
                else {
                    K.record = {
                        type: H.getByte(),
                        version: {
                            major: H.getByte(),
                            minor: H.getByte()
                        },
                        length: H.getInt16(),
                        fragment: mQ.util.createBuffer(),
                        ready: !1
                    };
                    var F = K.record.version.major === K.version.major;
                    if (F && K.session && K.session.version) F = K.record.version.minor === K.version.minor;
                    if (!F) K.error(K, {
                        message: "Incompatible TLS version.",
                        send: !0,
                        alert: {
                            level: oA.Alert.Level.fatal,
                            description: oA.Alert.Description.protocol_version
                        }
                    })
                }
                return V
            },
            W = function(K) {
                var V = 0,
                    H = K.input,
                    D = H.length();
                if (D < K.record.length) V = K.record.length - D;
                else {
                    K.record.fragment.putBytes(H.getBytes(K.record.length)), H.compact();
                    var F = K.state.current.read;
                    if (F.update(K, K.record)) {
                        if (K.fragmented !== null)
                            if (K.fragmented.type === K.record.type) K.fragmented.fragment.putBuffer(K.record.fragment), K.record = K.fragmented;
                            else K.error(K, {
                                message: "Invalid fragmented record.",
                                send: !0,
                                alert: {
                                    level: oA.Alert.Level.fatal,
                                    description: oA.Alert.Description.unexpected_message
                                }
                            });
                        K.record.ready = !0
                    }
                }
                return V
            };
        return J.handshake = function(K) {
            if (J.entity !== oA.ConnectionEnd.client) J.error(J, {
                message: "Cannot initiate handshake as a server.",
                fatal: !1
            });
            else if (J.handshaking) J.error(J, {
                message: "Handshake already in progress.",
                fatal: !1
            });
            else {
                if (J.fail && !J.open && J.handshakes === 0) J.fail = !1;
                J.handshaking = !0, K = K || "";
                var V = null;
                if (K.length > 0) {
                    if (J.sessionCache) V = J.sessionCache.getSession(K);
                    if (V === null) K = ""
                }
                if (K.length === 0 && J.sessionCache) {
                    if (V = J.sessionCache.getSession(), V !== null) K = V.id
                }
                if (J.session = {
                        id: K,
                        version: null,
                        cipherSuite: null,
                        compressionMethod: null,
                        serverCertificate: null,
                        certificateRequest: null,
                        clientCertificate: null,
                        sp: {},
                        md5: mQ.md.md5.create(),
                        sha1: mQ.md.sha1.create()
                    }, V) J.version = V.version, J.session.sp = V.sp;
                J.session.sp.client_random = oA.createRandom().getBytes(), J.open = !0, oA.queue(J, oA.createRecord(J, {
                    type: oA.ContentType.handshake,
                    data: oA.createClientHello(J)
                })), oA.flush(J)
            }
        }, J.process = function(K) {
            var V = 0;
            if (K) J.input.putBytes(K);
            if (!J.fail) {
                if (J.record !== null && J.record.ready && J.record.fragment.isEmpty()) J.record = null;
                if (J.record === null) V = I(J);
                if (!J.fail && J.record !== null && !J.record.ready) V = W(J);
                if (!J.fail && J.record !== null && J.record.ready) X(J, J.record)
            }
            return V
        }, J.prepare = function(K) {
            return oA.queue(J, oA.createRecord(J, {
                type: oA.ContentType.application_data,
                data: mQ.util.createBuffer(K)
            })), oA.flush(J)
        }, J.prepareHeartbeatRequest = function(K, V) {
            if (K instanceof mQ.util.ByteBuffer) K = K.bytes();
            if (typeof V > "u") V = K.length;
            return J.expectedHeartbeatPayload = K, oA.queue(J, oA.createRecord(J, {
                type: oA.ContentType.heartbeat,
                data: oA.createHeartbeat(oA.HeartbeatMessageType.heartbeat_request, K, V)
            })), oA.flush(J)
        }, J.close = function(K) {
            if (!J.fail && J.sessionCache && J.session) {
                var V = {
                    id: J.session.id,
                    version: J.session.version,
                    sp: J.session.sp
                };
                V.sp.keys = null, J.sessionCache.setSession(V.id, V)
            }
            if (J.open) {
                if (J.open = !1, J.input.clear(), J.isConnected || J.handshaking) J.isConnected = J.handshaking = !1, oA.queue(J, oA.createAlert(J, {
                    level: oA.Alert.Level.warning,
                    description: oA.Alert.Description.close_notify
                })), oA.flush(J);
                J.closed(J)
            }
            J.reset(K)
        }, J
    };
    m42.exports = mQ.tls = mQ.tls || {};
    for (KPA in oA)
        if (typeof oA[KPA] !== "function") mQ.tls[KPA] = oA[KPA];
    var KPA;
    mQ.tls.prf_tls1 = N51;
    mQ.tls.hmac_sha1 = i95;
    mQ.tls.createSessionCache = oA.createSessionCache;
    mQ.tls.createConnection = oA.createConnection
});
