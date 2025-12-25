function BmA(A, Q, B) {
    let G = A.key,
        Z = A.variations.length;
    if (Z < 2) return {
        result: PJ(B, A, -1, !1, Q)
    };
    if (B.global.enabled === !1 || B.user.enabled === !1) return {
        result: PJ(B, A, -1, !1, Q)
    };
    if (A = NA4(A, B), A.urlPatterns && !muA(B.user.url || "", A.urlPatterns)) return {
        result: PJ(B, A, -1, !1, Q)
    };
    let Y = fe0(G, B.user.url || "", Z);
    if (Y !== null) return {
        result: PJ(B, A, Y, !1, Q)
    };
    let J = UA4(B);
    if (G in J) {
        let z = J[G];
        return {
            result: PJ(B, A, z, !1, Q)
        }
    }
    if (A.status === "draft" || A.active === !1) return {
        result: PJ(B, A, -1, !1, Q)
    };
    let {
        hashAttribute: X,
        hashValue: I
    } = Ie(B, A.hashAttribute, B.user.saveStickyBucketAssignmentDoc && !A.disableStickyBucketing ? A.fallbackAttribute : void 0);
    if (!I) return {
        result: PJ(B, A, -1, !1, Q)
    };
    let W = -1,
        K = !1,
        V = !1;
    if (B.user.saveStickyBucketAssignmentDoc && !A.disableStickyBucketing) {
        let {
            variation: z,
            versionIsBlocked: $
        } = MA4({
            ctx: B,
            expKey: A.key,
            expBucketVersion: A.bucketVersion,
            expHashAttribute: A.hashAttribute,
            expFallbackAttribute: A.fallbackAttribute,
            expMinBucketVersion: A.minBucketVersion,
            expMeta: A.meta
        });
        K = z >= 0, W = z, V = !!$
    }
    if (!K) {
        if (A.filters) {
            if (FAQ(A.filters, B)) return {
                result: PJ(B, A, -1, !1, Q)
            }
        } else if (A.namespace && !ve0(I, A.namespace)) return {
            result: PJ(B, A, -1, !1, Q)
        };
        if (A.include && !he0(A.include)) return {
            result: PJ(B, A, -1, !1, Q)
        };
        if (A.condition && !DAQ(A.condition, B)) return {
            result: PJ(B, A, -1, !1, Q)
        };
        if (A.parentConditions) {
            let z = new Set(B.stack.evaluatedFeatures);
            for (let $ of A.parentConditions) {
                B.stack.evaluatedFeatures = new Set(z);
                let L = QmA($.id, B);
                if (L.source === "cyclicPrerequisite") return {
                    result: PJ(B, A, -1, !1, Q)
                };
                let N = {
                    value: L.value
                };
                if (!Tc(N, $.condition || {})) return {
                    result: PJ(B, A, -1, !1, Q)
                }
            }
        }
        if (A.groups && !OA4(A.groups, B)) return {
            result: PJ(B, A, -1, !1, Q)
        }
    }
    if (A.url && !LA4(A.url, B)) return {
        result: PJ(B, A, -1, !1, Q)
    };
    let H = VzA(A.seed || G, I, A.hashVersion || 1);
    if (H === null) return {
        result: PJ(B, A, -1, !1, Q)
    };
    if (!K) {
        let z = A.ranges || be0(Z, A.coverage === void 0 ? 1 : A.coverage, A.weights);
        W = ke0(H, z)
    }
    if (V) return {
        result: PJ(B, A, -1, !1, Q, void 0, !0)
    };
    if (W < 0) return {
        result: PJ(B, A, -1, !1, Q)
    };
    if ("force" in A) return {
        result: PJ(B, A, A.force === void 0 ? -1 : A.force, !1, Q)
    };
    if (B.global.qaMode || B.user.qaMode) return {
        result: PJ(B, A, -1, !1, Q)
    };
    if (A.status === "stopped") return {
        result: PJ(B, A, -1, !1, Q)
    };
    let D = PJ(B, A, W, !0, Q, H, K);
    if (B.user.saveStickyBucketAssignmentDoc && !A.disableStickyBucketing) {
        let {
            changed: z,
            key: $,
            doc: L
        } = _A4(B, X, HzA(I), {
            [mU1(A.key, A.bucketVersion)]: D.key
        });
        if (z) B.user.stickyBucketAssignmentDocs = B.user.stickyBucketAssignmentDocs || {}, B.user.stickyBucketAssignmentDocs[$] = L, B.user.saveStickyBucketAssignmentDoc(L)
    }
    let F = VAQ(B, A, D);
    if (F.length === 0 && B.global.saveDeferredTrack) B.global.saveDeferredTrack({
        experiment: A,
        result: D
    });
    let E = !F.length ? void 0 : F.length === 1 ? F[0] : Promise.all(F).then(() => {});
    return "changeId" in A && A.changeId && B.global.recordChangeId && B.global.recordChangeId(A.changeId), {
        result: D,
        trackingCall: E
    }
}

