var bv = U((ijB) => {
    Object.defineProperty(ijB, "__esModule", {
        value: !0
    });
    ijB.AuthClient = ijB.DEFAULT_EAGER_REFRESH_THRESHOLD_MILLIS = ijB.DEFAULT_UNIVERSE = void 0;
    var RF3 = LA("events"),
        pjB = TT(),
        cjB = cOA(),
        _F3 = Ln();
    ijB.DEFAULT_UNIVERSE = "googleapis.com";
    ijB.DEFAULT_EAGER_REFRESH_THRESHOLD_MILLIS = 300000;
    class ljB extends RF3.EventEmitter {
        constructor(A = {}) {
            var Q, B, G, Z, Y;
            super();
            this.credentials = {}, this.eagerRefreshThresholdMillis = ijB.DEFAULT_EAGER_REFRESH_THRESHOLD_MILLIS, this.forceRefreshOnFailure = !1, this.universeDomain = ijB.DEFAULT_UNIVERSE;
            let J = (0, _F3.originalOrCamelOptions)(A);
            if (this.apiKey = A.apiKey, this.projectId = (Q = J.get("project_id")) !== null && Q !== void 0 ? Q : null, this.quotaProjectId = J.get("quota_project_id"), this.credentials = (B = J.get("credentials")) !== null && B !== void 0 ? B : {}, this.universeDomain = (G = J.get("universe_domain")) !== null && G !== void 0 ? G : ijB.DEFAULT_UNIVERSE, this.transporter = (Z = A.transporter) !== null && Z !== void 0 ? Z : new cjB.DefaultTransporter, A.transporterOptions) this.transporter.defaults = A.transporterOptions;
            if (A.eagerRefreshThresholdMillis) this.eagerRefreshThresholdMillis = A.eagerRefreshThresholdMillis;
            this.forceRefreshOnFailure = (Y = A.forceRefreshOnFailure) !== null && Y !== void 0 ? Y : !1
        }
        get gaxios() {
            if (this.transporter instanceof pjB.Gaxios) return this.transporter;
            else if (this.transporter instanceof cjB.DefaultTransporter) return this.transporter.instance;
            else if ("instance" in this.transporter && this.transporter.instance instanceof pjB.Gaxios) return this.transporter.instance;
            return null
        }
        setCredentials(A) {
            this.credentials = A
        }
        addSharedMetadataHeaders(A) {
            if (!A["x-goog-user-project"] && this.quotaProjectId) A["x-goog-user-project"] = this.quotaProjectId;
            return A
        }
        static get RETRY_CONFIG() {
            return {
                retry: !0,
                retryConfig: {
                    httpMethodsToRetry: ["GET", "PUT", "POST", "HEAD", "OPTIONS", "DELETE"]
                }
            }
        }
    }
    ijB.AuthClient = ljB
});
