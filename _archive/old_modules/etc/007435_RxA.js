var RxA = U((sG) => {
    Object.defineProperty(sG, "__esModule", {
        value: !0
    });
    sG.experimental = sG.ServerMetricRecorder = sG.ServerInterceptingCall = sG.ResponderBuilder = sG.ServerListenerBuilder = sG.addAdminServicesToServer = sG.getChannelzHandlers = sG.getChannelzServiceDefinition = sG.InterceptorConfigurationError = sG.InterceptingCall = sG.RequesterBuilder = sG.ListenerBuilder = sG.StatusBuilder = sG.getClientChannel = sG.ServerCredentials = sG.Server = sG.setLogVerbosity = sG.setLogger = sG.load = sG.loadObject = sG.CallCredentials = sG.ChannelCredentials = sG.waitForClientReady = sG.closeClient = sG.Channel = sG.makeGenericClientConstructor = sG.makeClientConstructor = sG.loadPackageDefinition = sG.Client = sG.compressionAlgorithms = sG.propagate = sG.connectivityState = sG.status = sG.logVerbosity = sG.Metadata = sG.credentials = void 0;
    var WY1 = iG1();
    Object.defineProperty(sG, "CallCredentials", {
        enumerable: !0,
        get: function() {
            return WY1.CallCredentials
        }
    });
    var bR5 = DI0();
    Object.defineProperty(sG, "Channel", {
        enumerable: !0,
        get: function() {
            return bR5.ChannelImplementation
        }
    });
    var fR5 = VW0();
    Object.defineProperty(sG, "compressionAlgorithms", {
        enumerable: !0,
        get: function() {
            return fR5.CompressionAlgorithms
        }
    });
    var hR5 = O$();
    Object.defineProperty(sG, "connectivityState", {
        enumerable: !0,
        get: function() {
            return hR5.ConnectivityState
        }
    });
    var KY1 = DVA();
    Object.defineProperty(sG, "ChannelCredentials", {
        enumerable: !0,
        get: function() {
            return KY1.ChannelCredentials
        }
    });
    var Dq2 = HI0();
    Object.defineProperty(sG, "Client", {
        enumerable: !0,
        get: function() {
            return Dq2.Client
        }
    });
    var EK0 = E3();
    Object.defineProperty(sG, "logVerbosity", {
        enumerable: !0,
        get: function() {
            return EK0.LogVerbosity
        }
    });
    Object.defineProperty(sG, "status", {
        enumerable: !0,
        get: function() {
            return EK0.Status
        }
    });
    Object.defineProperty(sG, "propagate", {
        enumerable: !0,
        get: function() {
            return EK0.Propagate
        }
    });
    var Fq2 = eZ(),
        zK0 = ZZ1();
    Object.defineProperty(sG, "loadPackageDefinition", {
        enumerable: !0,
        get: function() {
            return zK0.loadPackageDefinition
        }
    });
    Object.defineProperty(sG, "makeClientConstructor", {
        enumerable: !0,
        get: function() {
            return zK0.makeClientConstructor
        }
    });
    Object.defineProperty(sG, "makeGenericClientConstructor", {
        enumerable: !0,
        get: function() {
            return zK0.makeClientConstructor
        }
    });
    var gR5 = JD();
    Object.defineProperty(sG, "Metadata", {
        enumerable: !0,
        get: function() {
            return gR5.Metadata
        }
    });
    var uR5 = Jw2();
    Object.defineProperty(sG, "Server", {
        enumerable: !0,
        get: function() {
            return uR5.Server
        }
    });
    var mR5 = aZ1();
    Object.defineProperty(sG, "ServerCredentials", {
        enumerable: !0,
        get: function() {
            return mR5.ServerCredentials
        }
    });
    var dR5 = Kw2();
    Object.defineProperty(sG, "StatusBuilder", {
        enumerable: !0,
        get: function() {
            return dR5.StatusBuilder
        }
    });
    sG.credentials = {
        combineChannelCredentials: (A, ...Q) => {
            return Q.reduce((B, G) => B.compose(G), A)
        },
        combineCallCredentials: (A, ...Q) => {
            return Q.reduce((B, G) => B.compose(G), A)
        },
        createInsecure: KY1.ChannelCredentials.createInsecure,
        createSsl: KY1.ChannelCredentials.createSsl,
        createFromSecureContext: KY1.ChannelCredentials.createFromSecureContext,
        createFromMetadataGenerator: WY1.CallCredentials.createFromMetadataGenerator,
        createFromGoogleCredential: WY1.CallCredentials.createFromGoogleCredential,
        createEmpty: WY1.CallCredentials.createEmpty
    };
    var pR5 = (A) => A.close();
    sG.closeClient = pR5;
    var cR5 = (A, Q, B) => A.waitForReady(Q, B);
    sG.waitForClientReady = cR5;
    var lR5 = (A, Q) => {
        throw Error("Not available in this library. Use @grpc/proto-loader and loadPackageDefinition instead")
    };
    sG.loadObject = lR5;
    var iR5 = (A, Q, B) => {
        throw Error("Not available in this library. Use @grpc/proto-loader and loadPackageDefinition instead")
    };
    sG.load = iR5;
    var nR5 = (A) => {
        Fq2.setLogger(A)
    };
    sG.setLogger = nR5;
    var aR5 = (A) => {
        Fq2.setLoggerVerbosity(A)
    };
    sG.setLogVerbosity = aR5;
    var oR5 = (A) => {
        return Dq2.Client.prototype.getChannel.call(A)
    };
    sG.getClientChannel = oR5;
    var VY1 = KI0();
    Object.defineProperty(sG, "ListenerBuilder", {
        enumerable: !0,
        get: function() {
            return VY1.ListenerBuilder
        }
    });
    Object.defineProperty(sG, "RequesterBuilder", {
        enumerable: !0,
        get: function() {
            return VY1.RequesterBuilder
        }
    });
    Object.defineProperty(sG, "InterceptingCall", {
        enumerable: !0,
        get: function() {
            return VY1.InterceptingCall
        }
    });
    Object.defineProperty(sG, "InterceptorConfigurationError", {
        enumerable: !0,
        get: function() {
            return VY1.InterceptorConfigurationError
        }
    });
    var Eq2 = eo();
    Object.defineProperty(sG, "getChannelzServiceDefinition", {
        enumerable: !0,
        get: function() {
            return Eq2.getChannelzServiceDefinition
        }
    });
    Object.defineProperty(sG, "getChannelzHandlers", {
        enumerable: !0,
        get: function() {
            return Eq2.getChannelzHandlers
        }
    });
    var rR5 = BZ1();
    Object.defineProperty(sG, "addAdminServicesToServer", {
        enumerable: !0,
        get: function() {
            return rR5.addAdminServicesToServer
        }
    });
    var CK0 = iW0();
    Object.defineProperty(sG, "ServerListenerBuilder", {
        enumerable: !0,
        get: function() {
            return CK0.ServerListenerBuilder
        }
    });
    Object.defineProperty(sG, "ResponderBuilder", {
        enumerable: !0,
        get: function() {
            return CK0.ResponderBuilder
        }
    });
    Object.defineProperty(sG, "ServerInterceptingCall", {
        enumerable: !0,
        get: function() {
            return CK0.ServerInterceptingCall
        }
    });
    var sR5 = rZ1();
    Object.defineProperty(sG, "ServerMetricRecorder", {
        enumerable: !0,
        get: function() {
            return sR5.ServerMetricRecorder
        }
    });
    var tR5 = AK0();
    sG.experimental = tR5;
    var eR5 = NW0(),
        A_5 = Sw2(),
        Q_5 = hw2(),
        B_5 = wxA(),
        G_5 = lw2(),
        Z_5 = ew2(),
        Y_5 = Hq2(),
        J_5 = eo();
    (() => {
        eR5.setup(), A_5.setup(), Q_5.setup(), B_5.setup(), G_5.setup(), Z_5.setup(), Y_5.setup(), J_5.setup()
    })()
});
