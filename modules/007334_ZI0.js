var ZI0 = U((zF2) => {
    Object.defineProperty(zF2, "__esModule", {
        value: !0
    });
    zF2.validateRetryThrottling = FF2;
    zF2.validateServiceConfig = EF2;
    zF2.extractAndSelectServiceConfig = JC5;
    var sz5 = LA("os"),
        rG1 = E3(),
        sG1 = /^\d+(\.\d{1,9})?s$/,
        tz5 = "node";

    function ez5(A) {
        if ("service" in A && A.service !== "") {
            if (typeof A.service !== "string") throw Error(`Invalid method config name: invalid service: expected type string, got ${typeof A.service}`);
            if ("method" in A && A.method !== "") {
                if (typeof A.method !== "string") throw Error(`Invalid method config name: invalid method: expected type string, got ${typeof A.service}`);
                return {
                    service: A.service,
                    method: A.method
                }
            } else return {
                service: A.service
            }
        } else {
            if ("method" in A && A.method !== void 0) throw Error("Invalid method config name: method set with empty or unset service");
            return {}
        }
    }

    function AC5(A) {
        if (!("maxAttempts" in A) || !Number.isInteger(A.maxAttempts) || A.maxAttempts < 2) throw Error("Invalid method config retry policy: maxAttempts must be an integer at least 2");
        if (!("initialBackoff" in A) || typeof A.initialBackoff !== "string" || !sG1.test(A.initialBackoff)) throw Error("Invalid method config retry policy: initialBackoff must be a string consisting of a positive integer or decimal followed by s");
        if (!("maxBackoff" in A) || typeof A.maxBackoff !== "string" || !sG1.test(A.maxBackoff)) throw Error("Invalid method config retry policy: maxBackoff must be a string consisting of a positive integer or decimal followed by s");
        if (!("backoffMultiplier" in A) || typeof A.backoffMultiplier !== "number" || A.backoffMultiplier <= 0) throw Error("Invalid method config retry policy: backoffMultiplier must be a number greater than 0");
        if (!(("retryableStatusCodes" in A) && Array.isArray(A.retryableStatusCodes))) throw Error("Invalid method config retry policy: retryableStatusCodes is required");
        if (A.retryableStatusCodes.length === 0) throw Error("Invalid method config retry policy: retryableStatusCodes must be non-empty");
        for (let Q of A.retryableStatusCodes)
            if (typeof Q === "number") {
                if (!Object.values(rG1.Status).includes(Q)) throw Error("Invalid method config retry policy: retryableStatusCodes value not in status code range")
            } else if (typeof Q === "string") {
            if (!Object.values(rG1.Status).includes(Q.toUpperCase())) throw Error("Invalid method config retry policy: retryableStatusCodes value not a status code name")
        } else throw Error("Invalid method config retry policy: retryableStatusCodes value must be a string or number");
        return {
            maxAttempts: A.maxAttempts,
            initialBackoff: A.initialBackoff,
            maxBackoff: A.maxBackoff,
            backoffMultiplier: A.backoffMultiplier,
            retryableStatusCodes: A.retryableStatusCodes
        }
    }

    function QC5(A) {
        if (!("maxAttempts" in A) || !Number.isInteger(A.maxAttempts) || A.maxAttempts < 2) throw Error("Invalid method config hedging policy: maxAttempts must be an integer at least 2");
        if ("hedgingDelay" in A && (typeof A.hedgingDelay !== "string" || !sG1.test(A.hedgingDelay))) throw Error("Invalid method config hedging policy: hedgingDelay must be a string consisting of a positive integer followed by s");
        if ("nonFatalStatusCodes" in A && Array.isArray(A.nonFatalStatusCodes))
            for (let B of A.nonFatalStatusCodes)
                if (typeof B === "number") {
                    if (!Object.values(rG1.Status).includes(B)) throw Error("Invalid method config hedging policy: nonFatalStatusCodes value not in status code range")
                } else if (typeof B === "string") {
            if (!Object.values(rG1.Status).includes(B.toUpperCase())) throw Error("Invalid method config hedging policy: nonFatalStatusCodes value not a status code name")
        } else throw Error("Invalid method config hedging policy: nonFatalStatusCodes value must be a string or number");
        let Q = {
            maxAttempts: A.maxAttempts
        };
        if (A.hedgingDelay) Q.hedgingDelay = A.hedgingDelay;
        if (A.nonFatalStatusCodes) Q.nonFatalStatusCodes = A.nonFatalStatusCodes;
        return Q
    }

    function BC5(A) {
        var Q;
        let B = {
            name: []
        };
        if (!("name" in A) || !Array.isArray(A.name)) throw Error("Invalid method config: invalid name array");
        for (let G of A.name) B.name.push(ez5(G));
        if ("waitForReady" in A) {
            if (typeof A.waitForReady !== "boolean") throw Error("Invalid method config: invalid waitForReady");
            B.waitForReady = A.waitForReady
        }
        if ("timeout" in A)
            if (typeof A.timeout === "object") {
                if (!("seconds" in A.timeout) || typeof A.timeout.seconds !== "number") throw Error("Invalid method config: invalid timeout.seconds");
                if (!("nanos" in A.timeout) || typeof A.timeout.nanos !== "number") throw Error("Invalid method config: invalid timeout.nanos");
                B.timeout = A.timeout
            } else if (typeof A.timeout === "string" && sG1.test(A.timeout)) {
            let G = A.timeout.substring(0, A.timeout.length - 1).split(".");
            B.timeout = {
                seconds: G[0] | 0,
                nanos: ((Q = G[1]) !== null && Q !== void 0 ? Q : 0) | 0
            }
        } else throw Error("Invalid method config: invalid timeout");
        if ("maxRequestBytes" in A) {
            if (typeof A.maxRequestBytes !== "number") throw Error("Invalid method config: invalid maxRequestBytes");
            B.maxRequestBytes = A.maxRequestBytes
        }
        if ("maxResponseBytes" in A) {
            if (typeof A.maxResponseBytes !== "number") throw Error("Invalid method config: invalid maxRequestBytes");
            B.maxResponseBytes = A.maxResponseBytes
        }
        if ("retryPolicy" in A)
            if ("hedgingPolicy" in A) throw Error("Invalid method config: retryPolicy and hedgingPolicy cannot both be specified");
            else B.retryPolicy = AC5(A.retryPolicy);
        else if ("hedgingPolicy" in A) B.hedgingPolicy = QC5(A.hedgingPolicy);
        return B
    }

    function FF2(A) {
        if (!("maxTokens" in A) || typeof A.maxTokens !== "number" || A.maxTokens <= 0 || A.maxTokens > 1000) throw Error("Invalid retryThrottling: maxTokens must be a number in (0, 1000]");
        if (!("tokenRatio" in A) || typeof A.tokenRatio !== "number" || A.tokenRatio <= 0) throw Error("Invalid retryThrottling: tokenRatio must be a number greater than 0");
        return {
            maxTokens: +A.maxTokens.toFixed(3),
            tokenRatio: +A.tokenRatio.toFixed(3)
        }
    }

    function GC5(A) {
        if (!(typeof A === "object" && A !== null)) throw Error(`Invalid loadBalancingConfig: unexpected type ${typeof A}`);
        let Q = Object.keys(A);
        if (Q.length > 1) throw Error(`Invalid loadBalancingConfig: unexpected multiple keys ${Q}`);
        if (Q.length === 0) throw Error("Invalid loadBalancingConfig: load balancing policy name required");
        return {
            [Q[0]]: A[Q[0]]
        }
    }

    function EF2(A) {
        let Q = {
            loadBalancingConfig: [],
            methodConfig: []
        };
        if ("loadBalancingPolicy" in A)
            if (typeof A.loadBalancingPolicy === "string") Q.loadBalancingPolicy = A.loadBalancingPolicy;
            else throw Error("Invalid service config: invalid loadBalancingPolicy");
        if ("loadBalancingConfig" in A)
            if (Array.isArray(A.loadBalancingConfig))
                for (let G of A.loadBalancingConfig) Q.loadBalancingConfig.push(GC5(G));
            else throw Error("Invalid service config: invalid loadBalancingConfig");
        if ("methodConfig" in A) {
            if (Array.isArray(A.methodConfig))
                for (let G of A.methodConfig) Q.methodConfig.push(BC5(G))
        }
        if ("retryThrottling" in A) Q.retryThrottling = FF2(A.retryThrottling);
        let B = [];
        for (let G of Q.methodConfig)
            for (let Z of G.name) {
                for (let Y of B)
                    if (Z.service === Y.service && Z.method === Y.method) throw Error(`Invalid service config: duplicate name ${Z.service}/${Z.method}`);
                B.push(Z)
            }
        return Q
    }

    function ZC5(A) {
        if (!("serviceConfig" in A)) throw Error("Invalid service config choice: missing service config");
        let Q = {
            serviceConfig: EF2(A.serviceConfig)
        };
        if ("clientLanguage" in A)
            if (Array.isArray(A.clientLanguage)) {
                Q.clientLanguage = [];
                for (let G of A.clientLanguage)
                    if (typeof G === "string") Q.clientLanguage.push(G);
                    else throw Error("Invalid service config choice: invalid clientLanguage")
            } else throw Error("Invalid service config choice: invalid clientLanguage");
        if ("clientHostname" in A)
            if (Array.isArray(A.clientHostname)) {
                Q.clientHostname = [];
                for (let G of A.clientHostname)
                    if (typeof G === "string") Q.clientHostname.push(G);
                    else throw Error("Invalid service config choice: invalid clientHostname")
            } else throw Error("Invalid service config choice: invalid clientHostname");
        if ("percentage" in A)
            if (typeof A.percentage === "number" && 0 <= A.percentage && A.percentage <= 100) Q.percentage = A.percentage;
            else throw Error("Invalid service config choice: invalid percentage");
        let B = ["clientLanguage", "percentage", "clientHostname", "serviceConfig"];
        for (let G in A)
            if (!B.includes(G)) throw Error(`Invalid service config choice: unexpected field ${G}`);
        return Q
    }

    function YC5(A, Q) {
        if (!Array.isArray(A)) throw Error("Invalid service config list");
        for (let B of A) {
            let G = ZC5(B);
            if (typeof G.percentage === "number" && Q > G.percentage) continue;
            if (Array.isArray(G.clientHostname)) {
                let Z = !1;
                for (let Y of G.clientHostname)
                    if (Y === sz5.hostname()) Z = !0;
                if (!Z) continue
            }
            if (Array.isArray(G.clientLanguage)) {
                let Z = !1;
                for (let Y of G.clientLanguage)
                    if (Y === tz5) Z = !0;
                if (!Z) continue
            }
            return G.serviceConfig
        }
        throw Error("No matching service config found")
    }

    function JC5(A, Q) {
        for (let B of A)
            if (B.length > 0 && B[0].startsWith("grpc_config=")) {
                let G = B.join("").substring(12),
                    Z = JSON.parse(G);
                return YC5(Z, Q)
            } return null
    }
});
