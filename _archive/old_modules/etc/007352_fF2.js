var fF2 = U((kF2) => {
    Object.defineProperty(kF2, "__esModule", {
        value: !0
    });
    kF2.recognizedOptions = void 0;
    kF2.channelOptionsEqual = hC5;
    kF2.recognizedOptions = {
        "grpc.ssl_target_name_override": !0,
        "grpc.primary_user_agent": !0,
        "grpc.secondary_user_agent": !0,
        "grpc.default_authority": !0,
        "grpc.keepalive_time_ms": !0,
        "grpc.keepalive_timeout_ms": !0,
        "grpc.keepalive_permit_without_calls": !0,
        "grpc.service_config": !0,
        "grpc.max_concurrent_streams": !0,
        "grpc.initial_reconnect_backoff_ms": !0,
        "grpc.max_reconnect_backoff_ms": !0,
        "grpc.use_local_subchannel_pool": !0,
        "grpc.max_send_message_length": !0,
        "grpc.max_receive_message_length": !0,
        "grpc.enable_http_proxy": !0,
        "grpc.enable_channelz": !0,
        "grpc.dns_min_time_between_resolutions_ms": !0,
        "grpc.enable_retries": !0,
        "grpc.per_rpc_retry_buffer_size": !0,
        "grpc.retry_buffer_size": !0,
        "grpc.max_connection_age_ms": !0,
        "grpc.max_connection_age_grace_ms": !0,
        "grpc-node.max_session_memory": !0,
        "grpc.service_config_disable_resolution": !0,
        "grpc.client_idle_timeout_ms": !0,
        "grpc-node.tls_enable_trace": !0,
        "grpc.lb.ring_hash.ring_size_cap": !0,
        "grpc-node.retry_max_attempts_limit": !0,
        "grpc-node.flow_control_window": !0,
        "grpc.server_call_metric_recording": !0
    };

    function hC5(A, Q) {
        let B = Object.keys(A).sort(),
            G = Object.keys(Q).sort();
        if (B.length !== G.length) return !1;
        for (let Z = 0; Z < B.length; Z += 1) {
            if (B[Z] !== G[Z]) return !1;
            if (A[B[Z]] !== Q[G[Z]]) return !1
        }
        return !0
    }
});
