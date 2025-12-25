var rZ1 = U((bU2) => {
    var __dirname = "/home/runner/code/tmp/claude-cli-external-build-2117/node_modules/@grpc/grpc-js/build/src";
    Object.defineProperty(bU2, "__esModule", {
        value: !0
    });
    bU2.OrcaOobMetricsSubchannelWrapper = bU2.GRPC_METRICS_HEADER = bU2.ServerMetricRecorder = bU2.PerRequestMetricRecorder = void 0;
    bU2.createOrcaClient = SU2;
    bU2.createMetricsReader = dO5;
    var bO5 = ZZ1(),
        dW0 = CxA(),
        fO5 = DVA(),
        hO5 = ExA(),
        RU2 = E3(),
        gO5 = FVA(),
        uO5 = O$(),
        _U2 = null;

    function oZ1() {
        if (_U2) return _U2;
        let A = YW0().loadSync,
            Q = A("xds/service/orca/v3/orca.proto", {
                keepCase: !0,
                longs: String,
                enums: String,
                defaults: !0,
                oneofs: !0,
                includeDirs: [`${__dirname}/../../proto/xds`, `${__dirname}/../../proto/protoc-gen-validate`]
            });
        return (0, bO5.loadPackageDefinition)(Q)
    }
    class TU2 {
        constructor() {
            this.message = {}
        }
        recordRequestCostMetric(A, Q) {
            if (!this.message.request_cost) this.message.request_cost = {};
            this.message.request_cost[A] = Q
        }
        recordUtilizationMetric(A, Q) {
            if (!this.message.utilization) this.message.utilization = {};
            this.message.utilization[A] = Q
        }
        recordNamedMetric(A, Q) {
            if (!this.message.named_metrics) this.message.named_metrics = {};
            this.message.named_metrics[A] = Q
        }
        recordCPUUtilizationMetric(A) {
            this.message.cpu_utilization = A
        }
        recordMemoryUtilizationMetric(A) {
            this.message.mem_utilization = A
        }
        recordApplicationUtilizationMetric(A) {
            this.message.application_utilization = A
        }
        recordQpsMetric(A) {
            this.message.rps_fractional = A
        }
        recordEpsMetric(A) {
            this.message.eps = A
        }
        serialize() {
            return oZ1().xds.data.orca.v3.OrcaLoadReport.serialize(this.message)
        }
    }
    bU2.PerRequestMetricRecorder = TU2;
    var mO5 = 30000;
    class PU2 {
        constructor() {
            this.message = {}, this.serviceImplementation = {
                StreamCoreMetrics: (A) => {
                    let Q = A.request.report_interval ? (0, dW0.durationToMs)((0, dW0.durationMessageToDuration)(A.request.report_interval)) : mO5,
                        B = setInterval(() => {
                            A.write(this.message)
                        }, Q);
                    A.on("cancelled", () => {
                        clearInterval(B)
                    })
                }
            }
        }
        putUtilizationMetric(A, Q) {
            if (!this.message.utilization) this.message.utilization = {};
            this.message.utilization[A] = Q
        }
        setAllUtilizationMetrics(A) {
            this.message.utilization = Object.assign({}, A)
        }
        deleteUtilizationMetric(A) {
            var Q;
            (Q = this.message.utilization) === null || Q === void 0 || delete Q[A]
        }
        setCpuUtilizationMetric(A) {
            this.message.cpu_utilization = A
        }
        deleteCpuUtilizationMetric() {
            delete this.message.cpu_utilization
        }
        setApplicationUtilizationMetric(A) {
            this.message.application_utilization = A
        }
        deleteApplicationUtilizationMetric() {
            delete this.message.application_utilization
        }
        setQpsMetric(A) {
            this.message.rps_fractional = A
        }
        deleteQpsMetric() {
            delete this.message.rps_fractional
        }
        setEpsMetric(A) {
            this.message.eps = A
        }
        deleteEpsMetric() {
            delete this.message.eps
        }
        addToServer(A) {
            let Q = oZ1().xds.service.orca.v3.OpenRcaService.service;
            A.addService(Q, this.serviceImplementation)
        }
    }
    bU2.ServerMetricRecorder = PU2;

    function SU2(A) {
        return new(oZ1()).xds.service.orca.v3.OpenRcaService("unused", fO5.ChannelCredentials.createInsecure(), {
            channelOverride: A
        })
    }
    bU2.GRPC_METRICS_HEADER = "endpoint-load-metrics-bin";
    var jU2 = "grpc_orca_load_report";

    function dO5(A, Q) {
        return (B, G, Z) => {
            let Y = Z.getOpaque(jU2);
            if (Y) A(Y);
            else {
                let J = Z.get(bU2.GRPC_METRICS_HEADER);
                if (J.length > 0) Y = oZ1().xds.data.orca.v3.OrcaLoadReport.deserialize(J[0]), A(Y), Z.setOpaque(jU2, Y)
            }
            if (Q) Q(B, G, Z)
        }
    }
    var xU2 = "orca_oob_metrics";
    class yU2 {
        constructor(A, Q) {
            this.metricsListener = A, this.intervalMs = Q, this.dataProducer = null
        }
        setSubchannel(A) {
            let Q = A.getOrCreateDataProducer(xU2, pO5);
            this.dataProducer = Q, Q.addDataWatcher(this)
        }
        destroy() {
            var A;
            (A = this.dataProducer) === null || A === void 0 || A.removeDataWatcher(this)
        }
        getInterval() {
            return this.intervalMs
        }
        onMetricsUpdate(A) {
            this.metricsListener(A)
        }
    }
    class vU2 {
        constructor(A) {
            this.subchannel = A, this.dataWatchers = new Set, this.orcaSupported = !0, this.metricsCall = null, this.currentInterval = 1 / 0, this.backoffTimer = new gO5.BackoffTimeout(() => this.updateMetricsSubscription()), this.subchannelStateListener = () => this.updateMetricsSubscription();
            let Q = A.getChannel();
            this.client = SU2(Q), A.addConnectivityStateListener(this.subchannelStateListener)
        }
        addDataWatcher(A) {
            this.dataWatchers.add(A), this.updateMetricsSubscription()
        }
        removeDataWatcher(A) {
            var Q;
            if (this.dataWatchers.delete(A), this.dataWatchers.size === 0) this.subchannel.removeDataProducer(xU2), (Q = this.metricsCall) === null || Q === void 0 || Q.cancel(), this.metricsCall = null, this.client.close(), this.subchannel.removeConnectivityStateListener(this.subchannelStateListener);
            else this.updateMetricsSubscription()
        }
        updateMetricsSubscription() {
            var A;
            if (this.dataWatchers.size === 0 || !this.orcaSupported || this.subchannel.getConnectivityState() !== uO5.ConnectivityState.READY) return;
            let Q = Math.min(...Array.from(this.dataWatchers).map((B) => B.getInterval()));
            if (!this.metricsCall || Q !== this.currentInterval) {
                (A = this.metricsCall) === null || A === void 0 || A.cancel(), this.currentInterval = Q;
                let B = this.client.streamCoreMetrics({
                    report_interval: (0, dW0.msToDuration)(Q)
                });
                this.metricsCall = B, B.on("data", (G) => {
                    this.dataWatchers.forEach((Z) => {
                        Z.onMetricsUpdate(G)
                    })
                }), B.on("error", (G) => {
                    if (this.metricsCall = null, G.code === RU2.Status.UNIMPLEMENTED) {
                        this.orcaSupported = !1;
                        return
                    }
                    if (G.code === RU2.Status.CANCELLED) return;
                    this.backoffTimer.runOnce()
                })
            }
        }
    }
    class kU2 extends hO5.BaseSubchannelWrapper {
        constructor(A, Q, B) {
            super(A);
            this.addDataWatcher(new yU2(Q, B))
        }
        getWrappedSubchannel() {
            return this.child
        }
    }
    bU2.OrcaOobMetricsSubchannelWrapper = kU2;

    function pO5(A) {
        return new vU2(A)
    }
});
