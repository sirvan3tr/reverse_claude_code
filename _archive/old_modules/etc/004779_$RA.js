class $RA {
    constructor(A, Q, B, G) {
        this.networkInterface = A, this.logger = Q, this.performanceClient = B, this.correlationId = G
    }
    async detectRegion(A, Q) {
        this.performanceClient?.addQueueMeasurement(O0.RegionDiscoveryDetectRegion, this.correlationId);
        let B = A;
        if (!B) {
            let G = $RA.IMDS_OPTIONS;
            try {
                let Z = await D5(this.getRegionFromIMDS.bind(this), O0.RegionDiscoveryGetRegionFromIMDS, this.logger, this.performanceClient, this.correlationId)(c0.IMDS_VERSION, G);
                if (Z.status === R6.SUCCESS) B = Z.body, Q.region_source = QQA.IMDS;
                if (Z.status === R6.BAD_REQUEST) {
                    let Y = await D5(this.getCurrentVersion.bind(this), O0.RegionDiscoveryGetCurrentVersion, this.logger, this.performanceClient, this.correlationId)(G);
                    if (!Y) return Q.region_source = QQA.FAILED_AUTO_DETECTION, null;
                    let J = await D5(this.getRegionFromIMDS.bind(this), O0.RegionDiscoveryGetRegionFromIMDS, this.logger, this.performanceClient, this.correlationId)(Y, G);
                    if (J.status === R6.SUCCESS) B = J.body, Q.region_source = QQA.IMDS
                }
            } catch (Z) {
                return Q.region_source = QQA.FAILED_AUTO_DETECTION, null
            }
        } else Q.region_source = QQA.ENVIRONMENT_VARIABLE;
        if (!B) Q.region_source = QQA.FAILED_AUTO_DETECTION;
        return B || null
    }
    async getRegionFromIMDS(A, Q) {
        return this.performanceClient?.addQueueMeasurement(O0.RegionDiscoveryGetRegionFromIMDS, this.correlationId), this.networkInterface.sendGetRequestAsync(`${c0.IMDS_ENDPOINT}?api-version=${A}&format=text`, Q, c0.IMDS_TIMEOUT)
    }
    async getCurrentVersion(A) {
        this.performanceClient?.addQueueMeasurement(O0.RegionDiscoveryGetCurrentVersion, this.correlationId);
        try {
            let Q = await this.networkInterface.sendGetRequestAsync(`${c0.IMDS_ENDPOINT}?format=json`, A);
            if (Q.status === R6.BAD_REQUEST && Q.body && Q.body["newest-versions"] && Q.body["newest-versions"].length > 0) return Q.body["newest-versions"][0];
            return null
        } catch (Q) {
            return null
        }
    }
}
