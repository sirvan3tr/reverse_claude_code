var ON1 = U((N4Q) => {
    Object.defineProperty(N4Q, "__esModule", {
        value: !0
    });
    var m54 = fq1(),
        d54 = GCA(),
        w4Q = xO();

    function p54(A, Q = []) {
        return [A, Q]
    }

    function c54(A, Q) {
        let [B, G] = A;
        return [B, [...G, Q]]
    }

    function q4Q(A, Q) {
        let B = A[1];
        for (let G of B) {
            let Z = G[0].type;
            if (Q(G, Z)) return !0
        }
        return !1
    }

    function l54(A, Q) {
        return q4Q(A, (B, G) => Q.includes(G))
    }

    function LN1(A, Q) {
        return (Q || new TextEncoder).encode(A)
    }

    function i54(A, Q) {
        let [B, G] = A, Z = JSON.stringify(B);

        function Y(J) {
            if (typeof Z === "string") Z = typeof J === "string" ? Z + J : [LN1(Z, Q), J];
            else Z.push(typeof J === "string" ? LN1(J, Q) : J)
        }
        for (let J of G) {
            let [X, I] = J;
            if (Y(`
${JSON.stringify(X)}
`), typeof I === "string" || I instanceof Uint8Array) Y(I);
            else {
                let W;
                try {
                    W = JSON.stringify(I)
                } catch (K) {
                    W = JSON.stringify(d54.normalize(I))
                }
                Y(W)
            }
        }
        return typeof Z === "string" ? Z : n54(Z)
    }

    function n54(A) {
        let Q = A.reduce((Z, Y) => Z + Y.length, 0),
            B = new Uint8Array(Q),
            G = 0;
        for (let Z of A) B.set(Z, G), G += Z.length;
        return B
    }

    function a54(A, Q, B) {
        let G = typeof A === "string" ? Q.encode(A) : A;

        function Z(I) {
            let W = G.subarray(0, I);
            return G = G.subarray(I + 1), W
        }

        function Y() {
            let I = G.indexOf(10);
            if (I < 0) I = G.length;
            return JSON.parse(B.decode(Z(I)))
        }
        let J = Y(),
            X = [];
        while (G.length) {
            let I = Y(),
                W = typeof I.length === "number" ? I.length : void 0;
            X.push([I, W ? Z(W) : Y()])
        }
        return [J, X]
    }

    function o54(A, Q) {
        let B = typeof A.data === "string" ? LN1(A.data, Q) : A.data;
        return [w4Q.dropUndefinedKeys({
            type: "attachment",
            length: B.length,
            filename: A.filename,
            content_type: A.contentType,
            attachment_type: A.attachmentType
        }), B]
    }
    var r54 = {
        session: "session",
        sessions: "session",
        attachment: "attachment",
        transaction: "transaction",
        event: "error",
        client_report: "internal",
        user_report: "default",
        profile: "profile",
        replay_event: "replay",
        replay_recording: "replay",
        check_in: "monitor",
        feedback: "feedback",
        span: "span",
        statsd: "metric_bucket"
    };

    function s54(A) {
        return r54[A]
    }

    function t54(A) {
        if (!A || !A.sdk) return;
        let {
            name: Q,
            version: B
        } = A.sdk;
        return {
            name: Q,
            version: B
        }
    }

    function e54(A, Q, B, G) {
        let Z = A.sdkProcessingMetadata && A.sdkProcessingMetadata.dynamicSamplingContext;
        return {
            event_id: A.event_id,
            sent_at: new Date().toISOString(),
            ...Q && {
                sdk: Q
            },
            ...!!B && G && {
                dsn: m54.dsnToString(G)
            },
            ...Z && {
                trace: w4Q.dropUndefinedKeys({
                    ...Z
                })
            }
        }
    }
    N4Q.addItemToEnvelope = c54;
    N4Q.createAttachmentEnvelopeItem = o54;
    N4Q.createEnvelope = p54;
    N4Q.createEventEnvelopeHeaders = e54;
    N4Q.envelopeContainsItemType = l54;
    N4Q.envelopeItemTypeToDataCategory = s54;
    N4Q.forEachEnvelopeItem = q4Q;
    N4Q.getSdkMetadataForEnvelopeHeader = t54;
    N4Q.parseEnvelope = a54;
    N4Q.serializeEnvelope = i54
});
