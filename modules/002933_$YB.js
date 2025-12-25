var $YB = O(() => {
    Tp1();
    Sp1();
    csA = {
        fromJSON(A) {
            return {
                actor_id: t4(A.actor_id) ? globalThis.String(A.actor_id) : "",
                repository_id: t4(A.repository_id) ? globalThis.String(A.repository_id) : "",
                repository_owner_id: t4(A.repository_owner_id) ? globalThis.String(A.repository_owner_id) : ""
            }
        },
        toJSON(A) {
            let Q = {};
            if (A.actor_id !== void 0) Q.actor_id = A.actor_id;
            if (A.repository_id !== void 0) Q.repository_id = A.repository_id;
            if (A.repository_owner_id !== void 0) Q.repository_owner_id = A.repository_owner_id;
            return Q
        },
        create(A) {
            return csA.fromPartial(A ?? {})
        },
        fromPartial(A) {
            let Q = ta8();
            return Q.actor_id = A.actor_id ?? "", Q.repository_id = A.repository_id ?? "", Q.repository_owner_id = A.repository_owner_id ?? "", Q
        }
    };
    lsA = {
        fromJSON(A) {
            return {
                platform: t4(A.platform) ? globalThis.String(A.platform) : "",
                node_version: t4(A.node_version) ? globalThis.String(A.node_version) : "",
                terminal: t4(A.terminal) ? globalThis.String(A.terminal) : "",
                package_managers: t4(A.package_managers) ? globalThis.String(A.package_managers) : "",
                runtimes: t4(A.runtimes) ? globalThis.String(A.runtimes) : "",
                is_running_with_bun: t4(A.is_running_with_bun) ? globalThis.Boolean(A.is_running_with_bun) : !1,
                is_ci: t4(A.is_ci) ? globalThis.Boolean(A.is_ci) : !1,
                is_claubbit: t4(A.is_claubbit) ? globalThis.Boolean(A.is_claubbit) : !1,
                is_github_action: t4(A.is_github_action) ? globalThis.Boolean(A.is_github_action) : !1,
                is_claude_code_action: t4(A.is_claude_code_action) ? globalThis.Boolean(A.is_claude_code_action) : !1,
                is_claude_ai_auth: t4(A.is_claude_ai_auth) ? globalThis.Boolean(A.is_claude_ai_auth) : !1,
                version: t4(A.version) ? globalThis.String(A.version) : "",
                github_event_name: t4(A.github_event_name) ? globalThis.String(A.github_event_name) : "",
                github_actions_runner_environment: t4(A.github_actions_runner_environment) ? globalThis.String(A.github_actions_runner_environment) : "",
                github_actions_runner_os: t4(A.github_actions_runner_os) ? globalThis.String(A.github_actions_runner_os) : "",
                github_action_ref: t4(A.github_action_ref) ? globalThis.String(A.github_action_ref) : "",
                wsl_version: t4(A.wsl_version) ? globalThis.String(A.wsl_version) : "",
                github_actions_metadata: t4(A.github_actions_metadata) ? csA.fromJSON(A.github_actions_metadata) : void 0,
                arch: t4(A.arch) ? globalThis.String(A.arch) : "",
                is_claude_code_remote: t4(A.is_claude_code_remote) ? globalThis.Boolean(A.is_claude_code_remote) : !1,
                remote_environment_type: t4(A.remote_environment_type) ? globalThis.String(A.remote_environment_type) : "",
                claude_code_container_id: t4(A.claude_code_container_id) ? globalThis.String(A.claude_code_container_id) : "",
                claude_code_remote_session_id: t4(A.claude_code_remote_session_id) ? globalThis.String(A.claude_code_remote_session_id) : "",
                tags: globalThis.Array.isArray(A?.tags) ? A.tags.map((Q) => globalThis.String(Q)) : [],
                deployment_environment: t4(A.deployment_environment) ? globalThis.String(A.deployment_environment) : ""
            }
        },
        toJSON(A) {
            let Q = {};
            if (A.platform !== void 0) Q.platform = A.platform;
            if (A.node_version !== void 0) Q.node_version = A.node_version;
            if (A.terminal !== void 0) Q.terminal = A.terminal;
            if (A.package_managers !== void 0) Q.package_managers = A.package_managers;
            if (A.runtimes !== void 0) Q.runtimes = A.runtimes;
            if (A.is_running_with_bun !== void 0) Q.is_running_with_bun = A.is_running_with_bun;
            if (A.is_ci !== void 0) Q.is_ci = A.is_ci;
            if (A.is_claubbit !== void 0) Q.is_claubbit = A.is_claubbit;
            if (A.is_github_action !== void 0) Q.is_github_action = A.is_github_action;
            if (A.is_claude_code_action !== void 0) Q.is_claude_code_action = A.is_claude_code_action;
            if (A.is_claude_ai_auth !== void 0) Q.is_claude_ai_auth = A.is_claude_ai_auth;
            if (A.version !== void 0) Q.version = A.version;
            if (A.github_event_name !== void 0) Q.github_event_name = A.github_event_name;
            if (A.github_actions_runner_environment !== void 0) Q.github_actions_runner_environment = A.github_actions_runner_environment;
            if (A.github_actions_runner_os !== void 0) Q.github_actions_runner_os = A.github_actions_runner_os;
            if (A.github_action_ref !== void 0) Q.github_action_ref = A.github_action_ref;
            if (A.wsl_version !== void 0) Q.wsl_version = A.wsl_version;
            if (A.github_actions_metadata !== void 0) Q.github_actions_metadata = csA.toJSON(A.github_actions_metadata);
            if (A.arch !== void 0) Q.arch = A.arch;
            if (A.is_claude_code_remote !== void 0) Q.is_claude_code_remote = A.is_claude_code_remote;
            if (A.remote_environment_type !== void 0) Q.remote_environment_type = A.remote_environment_type;
            if (A.claude_code_container_id !== void 0) Q.claude_code_container_id = A.claude_code_container_id;
            if (A.claude_code_remote_session_id !== void 0) Q.claude_code_remote_session_id = A.claude_code_remote_session_id;
            if (A.tags?.length) Q.tags = A.tags;
            if (A.deployment_environment !== void 0) Q.deployment_environment = A.deployment_environment;
            return Q
        },
        create(A) {
            return lsA.fromPartial(A ?? {})
        },
        fromPartial(A) {
            let Q = ea8();
            return Q.platform = A.platform ?? "", Q.node_version = A.node_version ?? "", Q.terminal = A.terminal ?? "", Q.package_managers = A.package_managers ?? "", Q.runtimes = A.runtimes ?? "", Q.is_running_with_bun = A.is_running_with_bun ?? !1, Q.is_ci = A.is_ci ?? !1, Q.is_claubbit = A.is_claubbit ?? !1, Q.is_github_action = A.is_github_action ?? !1, Q.is_claude_code_action = A.is_claude_code_action ?? !1, Q.is_claude_ai_auth = A.is_claude_ai_auth ?? !1, Q.version = A.version ?? "", Q.github_event_name = A.github_event_name ?? "", Q.github_actions_runner_environment = A.github_actions_runner_environment ?? "", Q.github_actions_runner_os = A.github_actions_runner_os ?? "", Q.github_action_ref = A.github_action_ref ?? "", Q.wsl_version = A.wsl_version ?? "", Q.github_actions_metadata = A.github_actions_metadata !== void 0 && A.github_actions_metadata !== null ? csA.fromPartial(A.github_actions_metadata) : void 0, Q.arch = A.arch ?? "", Q.is_claude_code_remote = A.is_claude_code_remote ?? !1, Q.remote_environment_type = A.remote_environment_type ?? "", Q.claude_code_container_id = A.claude_code_container_id ?? "", Q.claude_code_remote_session_id = A.claude_code_remote_session_id ?? "", Q.tags = A.tags?.map((B) => B) || [], Q.deployment_environment = A.deployment_environment ?? "", Q
        }
    };
    isA = {
        fromJSON(A) {
            return {
                event_name: t4(A.event_name) ? globalThis.String(A.event_name) : "",
                client_timestamp: t4(A.client_timestamp) ? CYB(A.client_timestamp) : void 0,
                model: t4(A.model) ? globalThis.String(A.model) : "",
                session_id: t4(A.session_id) ? globalThis.String(A.session_id) : "",
                user_type: t4(A.user_type) ? globalThis.String(A.user_type) : "",
                betas: t4(A.betas) ? globalThis.String(A.betas) : "",
                env: t4(A.env) ? lsA.fromJSON(A.env) : void 0,
                entrypoint: t4(A.entrypoint) ? globalThis.String(A.entrypoint) : "",
                agent_sdk_version: t4(A.agent_sdk_version) ? globalThis.String(A.agent_sdk_version) : "",
                is_interactive: t4(A.is_interactive) ? globalThis.Boolean(A.is_interactive) : !1,
                client_type: t4(A.client_type) ? globalThis.String(A.client_type) : "",
                process: t4(A.process) ? globalThis.String(A.process) : "",
                additional_metadata: t4(A.additional_metadata) ? globalThis.String(A.additional_metadata) : "",
                auth: t4(A.auth) ? $g.fromJSON(A.auth) : void 0,
                server_timestamp: t4(A.server_timestamp) ? CYB(A.server_timestamp) : void 0,
                event_id: t4(A.event_id) ? globalThis.String(A.event_id) : "",
                device_id: t4(A.device_id) ? globalThis.String(A.device_id) : "",
                swe_bench_run_id: t4(A.swe_bench_run_id) ? globalThis.String(A.swe_bench_run_id) : "",
                swe_bench_instance_id: t4(A.swe_bench_instance_id) ? globalThis.String(A.swe_bench_instance_id) : "",
                swe_bench_task_id: t4(A.swe_bench_task_id) ? globalThis.String(A.swe_bench_task_id) : "",
                email: t4(A.email) ? globalThis.String(A.email) : ""
            }
        },
        toJSON(A) {
            let Q = {};
            if (A.event_name !== void 0) Q.event_name = A.event_name;
            if (A.client_timestamp !== void 0) Q.client_timestamp = A.client_timestamp.toISOString();
            if (A.model !== void 0) Q.model = A.model;
            if (A.session_id !== void 0) Q.session_id = A.session_id;
            if (A.user_type !== void 0) Q.user_type = A.user_type;
            if (A.betas !== void 0) Q.betas = A.betas;
            if (A.env !== void 0) Q.env = lsA.toJSON(A.env);
            if (A.entrypoint !== void 0) Q.entrypoint = A.entrypoint;
            if (A.agent_sdk_version !== void 0) Q.agent_sdk_version = A.agent_sdk_version;
            if (A.is_interactive !== void 0) Q.is_interactive = A.is_interactive;
            if (A.client_type !== void 0) Q.client_type = A.client_type;
            if (A.process !== void 0) Q.process = A.process;
            if (A.additional_metadata !== void 0) Q.additional_metadata = A.additional_metadata;
            if (A.auth !== void 0) Q.auth = $g.toJSON(A.auth);
            if (A.server_timestamp !== void 0) Q.server_timestamp = A.server_timestamp.toISOString();
            if (A.event_id !== void 0) Q.event_id = A.event_id;
            if (A.device_id !== void 0) Q.device_id = A.device_id;
            if (A.swe_bench_run_id !== void 0) Q.swe_bench_run_id = A.swe_bench_run_id;
            if (A.swe_bench_instance_id !== void 0) Q.swe_bench_instance_id = A.swe_bench_instance_id;
            if (A.swe_bench_task_id !== void 0) Q.swe_bench_task_id = A.swe_bench_task_id;
            if (A.email !== void 0) Q.email = A.email;
            return Q
        },
        create(A) {
            return isA.fromPartial(A ?? {})
        },
        fromPartial(A) {
            let Q = Ao8();
            return Q.event_name = A.event_name ?? "", Q.client_timestamp = A.client_timestamp ?? void 0, Q.model = A.model ?? "", Q.session_id = A.session_id ?? "", Q.user_type = A.user_type ?? "", Q.betas = A.betas ?? "", Q.env = A.env !== void 0 && A.env !== null ? lsA.fromPartial(A.env) : void 0, Q.entrypoint = A.entrypoint ?? "", Q.agent_sdk_version = A.agent_sdk_version ?? "", Q.is_interactive = A.is_interactive ?? !1, Q.client_type = A.client_type ?? "", Q.process = A.process ?? "", Q.additional_metadata = A.additional_metadata ?? "", Q.auth = A.auth !== void 0 && A.auth !== null ? $g.fromPartial(A.auth) : void 0, Q.server_timestamp = A.server_timestamp ?? void 0, Q.event_id = A.event_id ?? "", Q.device_id = A.device_id ?? "", Q.swe_bench_run_id = A.swe_bench_run_id ?? "", Q.swe_bench_instance_id = A.swe_bench_instance_id ?? "", Q.swe_bench_task_id = A.swe_bench_task_id ?? "", Q.email = A.email ?? "", Q
        }
    }
});

