var MdA = U((j6Q) => {
    Object.defineProperty(j6Q, "__esModule", {
        value: !0
    });
    var DCA = CQ(),
        NI4 = _e(),
        LI4 = U5A(),
        _6Q = DU();

    function OI4(A, Q) {
        let {
            fingerprint: B,
            span: G,
            breadcrumbs: Z,
            sdkProcessingMetadata: Y
        } = Q;
        if (RI4(A, Q), G) TI4(A, G);
        PI4(A, B), _I4(A, Z), jI4(A, Y)
    }

    function MI4(A, Q) {
        let {
            extra: B,
            tags: G,
            user: Z,
            contexts: Y,
            level: J,
            sdkProcessingMetadata: X,
            breadcrumbs: I,
            fingerprint: W,
            eventProcessors: K,
            attachments: V,
            propagationContext: H,
            transactionName: D,
            span: F
        } = Q;
        if (w5A(A, "extra", B), w5A(A, "tags", G), w5A(A, "user", Z), w5A(A, "contexts", Y), w5A(A, "sdkProcessingMetadata", X), J) A.level = J;
        if (D) A.transactionName = D;
        if (F) A.span = F;
        if (I.length) A.breadcrumbs = [...A.breadcrumbs, ...I];
        if (W.length) A.fingerprint = [...A.fingerprint, ...W];
        if (K.length) A.eventProcessors = [...A.eventProcessors, ...K];
        if (V.length) A.attachments = [...A.attachments, ...V];
        A.propagationContext = {
            ...A.propagationContext,
            ...H
        }
    }

    function w5A(A, Q, B) {
        if (B && Object.keys(B).length) {
            A[Q] = {
                ...A[Q]
            };
            for (let G in B)
                if (Object.prototype.hasOwnProperty.call(B, G)) A[Q][G] = B[G]
        }
    }

    function RI4(A, Q) {
        let {
            extra: B,
            tags: G,
            user: Z,
            contexts: Y,
            level: J,
            transactionName: X
        } = Q, I = DCA.dropUndefinedKeys(B);
        if (I && Object.keys(I).length) A.extra = {
            ...I,
            ...A.extra
        };
        let W = DCA.dropUndefinedKeys(G);
        if (W && Object.keys(W).length) A.tags = {
            ...W,
            ...A.tags
        };
        let K = DCA.dropUndefinedKeys(Z);
        if (K && Object.keys(K).length) A.user = {
            ...K,
            ...A.user
        };
        let V = DCA.dropUndefinedKeys(Y);
        if (V && Object.keys(V).length) A.contexts = {
            ...V,
            ...A.contexts
        };
        if (J) A.level = J;
        if (X) A.transaction = X
    }

    function _I4(A, Q) {
        let B = [...A.breadcrumbs || [], ...Q];
        A.breadcrumbs = B.length ? B : void 0
    }

    function jI4(A, Q) {
        A.sdkProcessingMetadata = {
            ...A.sdkProcessingMetadata,
            ...Q
        }
    }

    function TI4(A, Q) {
        A.contexts = {
            trace: _6Q.spanToTraceContext(Q),
            ...A.contexts
        };
        let B = LI4.getRootSpan(Q);
        if (B) {
            A.sdkProcessingMetadata = {
                dynamicSamplingContext: NI4.getDynamicSamplingContextFromSpan(Q),
                ...A.sdkProcessingMetadata
            };
            let G = _6Q.spanToJSON(B).description;
            if (G) A.tags = {
                transaction: G,
                ...A.tags
            }
        }
    }

    function PI4(A, Q) {
        if (A.fingerprint = A.fingerprint ? DCA.arrayify(A.fingerprint) : [], Q) A.fingerprint = A.fingerprint.concat(Q);
        if (A.fingerprint && !A.fingerprint.length) delete A.fingerprint
    }
    j6Q.applyScopeDataToEvent = OI4;
    j6Q.mergeAndOverwriteScopeData = w5A;
    j6Q.mergeScopeData = MI4
});
