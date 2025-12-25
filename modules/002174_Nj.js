var Nj = U((el4) => {
    var q_1 = DEQ();
    class FEQ {
        capacity;
        data = new Map;
        parameters = [];
        constructor({
            size: A,
            params: Q
        }) {
            if (this.capacity = A ?? 50, Q) this.parameters = Q
        }
        get(A, Q) {
            let B = this.hash(A);
            if (B === !1) return Q();
            if (!this.data.has(B)) {
                if (this.data.size > this.capacity + 10) {
                    let G = this.data.keys(),
                        Z = 0;
                    while (!0) {
                        let {
                            value: Y,
                            done: J
                        } = G.next();
                        if (this.data.delete(Y), J || ++Z > 10) break
                    }
                }
                this.data.set(B, Q())
            }
            return this.data.get(B)
        }
        size() {
            return this.data.size
        }
        hash(A) {
            let Q = "",
                {
                    parameters: B
                } = this;
            if (B.length === 0) return !1;
            for (let G of B) {
                let Z = String(A[G] ?? "");
                if (Z.includes("|;")) return !1;
                Q += Z + "|;"
            }
            return Q
        }
    }
    var vl4 = new RegExp("^(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}$"),
        EEQ = (A) => vl4.test(A) || A.startsWith("[") && A.endsWith("]"),
        kl4 = new RegExp("^(?!.*-$)(?!-)[a-zA-Z0-9-]{1,63}$"),
        L_1 = (A, Q = !1) => {
            if (!Q) return kl4.test(A);
            let B = A.split(".");
            for (let G of B)
                if (!L_1(G)) return !1;
            return !0
        },
        N_1 = {},
        u$A = "endpoints";

    function Yl(A) {
        if (typeof A !== "object" || A == null) return A;
        if ("ref" in A) return `$${Yl(A.ref)}`;
        if ("fn" in A) return `${A.fn}(${(A.argv||[]).map(Yl).join(", ")})`;
        return JSON.stringify(A, null, 2)
    }
    class DC extends Error {
        constructor(A) {
            super(A);
            this.name = "EndpointError"
        }
    }
    var bl4 = (A, Q) => A === Q,
        fl4 = (A) => {
            let Q = A.split("."),
                B = [];
            for (let G of Q) {
                let Z = G.indexOf("[");
                if (Z !== -1) {
                    if (G.indexOf("]") !== G.length - 1) throw new DC(`Path: '${A}' does not end with ']'`);
                    let Y = G.slice(Z + 1, -1);
                    if (Number.isNaN(parseInt(Y))) throw new DC(`Invalid array index: '${Y}' in path: '${A}'`);
                    if (Z !== 0) B.push(G.slice(0, Z));
                    B.push(Y)
                } else B.push(G)
            }
            return B
        },
        zEQ = (A, Q) => fl4(Q).reduce((B, G) => {
            if (typeof B !== "object") throw new DC(`Index '${G}' in '${Q}' not found in '${JSON.stringify(A)}'`);
            else if (Array.isArray(B)) return B[parseInt(G)];
            return B[G]
        }, A),
        hl4 = (A) => A != null,
        gl4 = (A) => !A,
        w_1 = {
            [q_1.EndpointURLScheme.HTTP]: 80,
            [q_1.EndpointURLScheme.HTTPS]: 443
        },
        ul4 = (A) => {
            let Q = (() => {
                try {
                    if (A instanceof URL) return A;
                    if (typeof A === "object" && "hostname" in A) {
                        let {
                            hostname: H,
                            port: D,
                            protocol: F = "",
                            path: E = "",
                            query: z = {}
                        } = A, $ = new URL(`${F}//${H}${D?`:${D}`:""}${E}`);
                        return $.search = Object.entries(z).map(([L, N]) => `${L}=${N}`).join("&"), $
                    }
                    return new URL(A)
                } catch (H) {
                    return null
                }
            })();
            if (!Q) return console.error(`Unable to parse ${JSON.stringify(A)} as a whatwg URL.`), null;
            let B = Q.href,
                {
                    host: G,
                    hostname: Z,
                    pathname: Y,
                    protocol: J,
                    search: X
                } = Q;
            if (X) return null;
            let I = J.slice(0, -1);
            if (!Object.values(q_1.EndpointURLScheme).includes(I)) return null;
            let W = EEQ(Z),
                K = B.includes(`${G}:${w_1[I]}`) || typeof A === "string" && A.includes(`${G}:${w_1[I]}`),
                V = `${G}${K?`:${w_1[I]}`:""}`;
            return {
                scheme: I,
                authority: V,
                path: Y,
                normalizedPath: Y.endsWith("/") ? Y : `${Y}/`,
                isIp: W
            }
        },
        ml4 = (A, Q) => A === Q,
        dl4 = (A, Q, B, G) => {
            if (Q >= B || A.length < B) return null;
            if (!G) return A.substring(Q, B);
            return A.substring(A.length - B, A.length - Q)
        },
        pl4 = (A) => encodeURIComponent(A).replace(/[!*'()]/g, (Q) => `%${Q.charCodeAt(0).toString(16).toUpperCase()}`),
        cl4 = {
            booleanEquals: bl4,
            getAttr: zEQ,
            isSet: hl4,
            isValidHostLabel: L_1,
            not: gl4,
            parseURL: ul4,
            stringEquals: ml4,
            substring: dl4,
            uriEncode: pl4
        },
        CEQ = (A, Q) => {
            let B = [],
                G = {
                    ...Q.endpointParams,
                    ...Q.referenceRecord
                },
                Z = 0;
            while (Z < A.length) {
                let Y = A.indexOf("{", Z);
                if (Y === -1) {
                    B.push(A.slice(Z));
                    break
                }
                B.push(A.slice(Z, Y));
                let J = A.indexOf("}", Y);
                if (J === -1) {
                    B.push(A.slice(Y));
                    break
                }
                if (A[Y + 1] === "{" && A[J + 1] === "}") B.push(A.slice(Y + 1, J)), Z = J + 2;
                let X = A.substring(Y + 1, J);
                if (X.includes("#")) {
                    let [I, W] = X.split("#");
                    B.push(zEQ(G[I], W))
                } else B.push(G[X]);
                Z = J + 1
            }
            return B.join("")
        },
        ll4 = ({
            ref: A
        }, Q) => {
            return {
                ...Q.endpointParams,
                ...Q.referenceRecord
            } [A]
        },
        wlA = (A, Q, B) => {
            if (typeof A === "string") return CEQ(A, B);
            else if (A.fn) return UEQ.callFunction(A, B);
            else if (A.ref) return ll4(A, B);
            throw new DC(`'${Q}': ${String(A)} is not a string, function or reference.`)
        },
        $EQ = ({
            fn: A,
            argv: Q
        }, B) => {
            let G = Q.map((Y) => ["boolean", "number"].includes(typeof Y) ? Y : UEQ.evaluateExpression(Y, "arg", B)),
                Z = A.split(".");
            if (Z[0] in N_1 && Z[1] != null) return N_1[Z[0]][Z[1]](...G);
            return cl4[A](...G)
        },
        UEQ = {
            evaluateExpression: wlA,
            callFunction: $EQ
        },
        il4 = ({
            assign: A,
            ...Q
        }, B) => {
            if (A && A in B.referenceRecord) throw new DC(`'${A}' is already defined in Reference Record.`);
            let G = $EQ(Q, B);
            return B.logger?.debug?.(`${u$A} evaluateCondition: ${Yl(Q)} = ${Yl(G)}`), {
                result: G === "" ? !0 : !!G,
                ...A != null && {
                    toAssign: {
                        name: A,
                        value: G
                    }
                }
            }
        },
        O_1 = (A = [], Q) => {
            let B = {};
            for (let G of A) {
                let {
                    result: Z,
                    toAssign: Y
                } = il4(G, {
                    ...Q,
                    referenceRecord: {
                        ...Q.referenceRecord,
                        ...B
                    }
                });
                if (!Z) return {
                    result: Z
                };
                if (Y) B[Y.name] = Y.value, Q.logger?.debug?.(`${u$A} assign: ${Y.name} := ${Yl(Y.value)}`)
            }
            return {
                result: !0,
                referenceRecord: B
            }
        },
        nl4 = (A, Q) => Object.entries(A).reduce((B, [G, Z]) => ({
            ...B,
            [G]: Z.map((Y) => {
                let J = wlA(Y, "Header value entry", Q);
                if (typeof J !== "string") throw new DC(`Header '${G}' value '${J}' is not a string`);
                return J
            })
        }), {}),
        wEQ = (A, Q) => Object.entries(A).reduce((B, [G, Z]) => ({
            ...B,
            [G]: NEQ.getEndpointProperty(Z, Q)
        }), {}),
        qEQ = (A, Q) => {
            if (Array.isArray(A)) return A.map((B) => qEQ(B, Q));
            switch (typeof A) {
                case "string":
                    return CEQ(A, Q);
                case "object":
                    if (A === null) throw new DC(`Unexpected endpoint property: ${A}`);
                    return NEQ.getEndpointProperties(A, Q);
                case "boolean":
                    return A;
                default:
                    throw new DC(`Unexpected endpoint property type: ${typeof A}`)
            }
        },
        NEQ = {
            getEndpointProperty: qEQ,
            getEndpointProperties: wEQ
        },
        al4 = (A, Q) => {
            let B = wlA(A, "Endpoint URL", Q);
            if (typeof B === "string") try {
                return new URL(B)
            } catch (G) {
                throw console.error(`Failed to construct URL with ${B}`, G), G
            }
            throw new DC(`Endpoint URL must be a string, got ${typeof B}`)
        },
        ol4 = (A, Q) => {
            let {
                conditions: B,
                endpoint: G
            } = A, {
                result: Z,
                referenceRecord: Y
            } = O_1(B, Q);
            if (!Z) return;
            let J = {
                    ...Q,
                    referenceRecord: {
                        ...Q.referenceRecord,
                        ...Y
                    }
                },
                {
                    url: X,
                    properties: I,
                    headers: W
                } = G;
            return Q.logger?.debug?.(`${u$A} Resolving endpoint from template: ${Yl(G)}`), {
                ...W != null && {
                    headers: nl4(W, J)
                },
                ...I != null && {
                    properties: wEQ(I, J)
                },
                url: al4(X, J)
            }
        },
        rl4 = (A, Q) => {
            let {
                conditions: B,
                error: G
            } = A, {
                result: Z,
                referenceRecord: Y
            } = O_1(B, Q);
            if (!Z) return;
            throw new DC(wlA(G, "Error", {
                ...Q,
                referenceRecord: {
                    ...Q.referenceRecord,
                    ...Y
                }
            }))
        },
        LEQ = (A, Q) => {
            for (let B of A)
                if (B.type === "endpoint") {
                    let G = ol4(B, Q);
                    if (G) return G
                } else if (B.type === "error") rl4(B, Q);
            else if (B.type === "tree") {
                let G = OEQ.evaluateTreeRule(B, Q);
                if (G) return G
            } else throw new DC(`Unknown endpoint rule: ${B}`);
            throw new DC("Rules evaluation failed")
        },
        sl4 = (A, Q) => {
            let {
                conditions: B,
                rules: G
            } = A, {
                result: Z,
                referenceRecord: Y
            } = O_1(B, Q);
            if (!Z) return;
            return OEQ.evaluateRules(G, {
                ...Q,
                referenceRecord: {
                    ...Q.referenceRecord,
                    ...Y
                }
            })
        },
        OEQ = {
            evaluateRules: LEQ,
            evaluateTreeRule: sl4
        },
        tl4 = (A, Q) => {
            let {
                endpointParams: B,
                logger: G
            } = Q, {
                parameters: Z,
                rules: Y
            } = A;
            Q.logger?.debug?.(`${u$A} Initial EndpointParams: ${Yl(B)}`);
            let J = Object.entries(Z).filter(([, W]) => W.default != null).map(([W, K]) => [W, K.default]);
            if (J.length > 0)
                for (let [W, K] of J) B[W] = B[W] ?? K;
            let X = Object.entries(Z).filter(([, W]) => W.required).map(([W]) => W);
            for (let W of X)
                if (B[W] == null) throw new DC(`Missing required parameter: '${W}'`);
            let I = LEQ(Y, {
                endpointParams: B,
                logger: G,
                referenceRecord: {}
            });
            return Q.logger?.debug?.(`${u$A} Resolved endpoint: ${Yl(I)}`), I
        };
    el4.EndpointCache = FEQ;
    el4.EndpointError = DC;
    el4.customEndpointFunctions = N_1;
    el4.isIpAddress = EEQ;
    el4.isValidHostLabel = L_1;
    el4.resolveEndpoint = tl4
});
