var wYB = O(() => {
    Tp1();
    Sp1();
    xp1 = {
        fromJSON(A) {
            return {
                event_id: sj(A.event_id) ? globalThis.String(A.event_id) : "",
                event_timestamp: sj(A.event_timestamp) ? UYB(A.event_timestamp) : void 0,
                timestamp: sj(A.timestamp) ? UYB(A.timestamp) : void 0,
                experiment_id: sj(A.experiment_id) ? globalThis.String(A.experiment_id) : "",
                variation_id: sj(A.variation_id) ? globalThis.Number(A.variation_id) : 0,
                environment: sj(A.environment) ? globalThis.String(A.environment) : "",
                user_attributes: sj(A.user_attributes) ? globalThis.String(A.user_attributes) : "",
                experiment_metadata: sj(A.experiment_metadata) ? globalThis.String(A.experiment_metadata) : "",
                device_id: sj(A.device_id) ? globalThis.String(A.device_id) : "",
                auth: sj(A.auth) ? $g.fromJSON(A.auth) : void 0,
                session_id: sj(A.session_id) ? globalThis.String(A.session_id) : ""
            }
        },
        toJSON(A) {
            let Q = {};
            if (A.event_id !== void 0) Q.event_id = A.event_id;
            if (A.event_timestamp !== void 0) Q.event_timestamp = A.event_timestamp.toISOString();
            if (A.timestamp !== void 0) Q.timestamp = A.timestamp.toISOString();
            if (A.experiment_id !== void 0) Q.experiment_id = A.experiment_id;
            if (A.variation_id !== void 0) Q.variation_id = Math.round(A.variation_id);
            if (A.environment !== void 0) Q.environment = A.environment;
            if (A.user_attributes !== void 0) Q.user_attributes = A.user_attributes;
            if (A.experiment_metadata !== void 0) Q.experiment_metadata = A.experiment_metadata;
            if (A.device_id !== void 0) Q.device_id = A.device_id;
            if (A.auth !== void 0) Q.auth = $g.toJSON(A.auth);
            if (A.session_id !== void 0) Q.session_id = A.session_id;
            return Q
        },
        create(A) {
            return xp1.fromPartial(A ?? {})
        },
        fromPartial(A) {
            let Q = Bo8();
            return Q.event_id = A.event_id ?? "", Q.event_timestamp = A.event_timestamp ?? void 0, Q.timestamp = A.timestamp ?? void 0, Q.experiment_id = A.experiment_id ?? "", Q.variation_id = A.variation_id ?? 0, Q.environment = A.environment ?? "", Q.user_attributes = A.user_attributes ?? "", Q.experiment_metadata = A.experiment_metadata ?? "", Q.device_id = A.device_id ?? "", Q.auth = A.auth !== void 0 && A.auth !== null ? $g.fromPartial(A.auth) : void 0, Q.session_id = A.session_id ?? "", Q
        }
    }
});
