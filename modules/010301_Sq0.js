var Sq0 = O(() => {
    o2();
    bA();
    SJ();
    lH();
    TK();
    k4();
    Fw();
    xo();
    DK1();
    Nq0();
    o8 = l(JA(), 1), hB7 = m.strictObject({
        task_id: m.string().describe("The task ID to get output from"),
        block: m.boolean().default(!0).describe("Whether to wait for completion"),
        timeout: m.number().min(0).max(600000).default(30000).describe("Max wait time in ms")
    });
    fV1 = {
        name: uw,
        aliases: ["AgentOutputTool", "BashOutputTool"],
        userFacingName() {
            return "Task Output"
        },
        inputSchema: hB7,
        async description() {
            return "Retrieves output from a running or completed task"
        },
        isConcurrencySafe(A) {
            return this.isReadOnly(A)
        },
        isEnabled() {
            return !0
        },
        isReadOnly(A) {
            return !0
        },
        async checkPermissions(A, Q) {
            return {
                behavior: "allow",
                updatedInput: A
            }
        },
        async prompt() {
            return `- Retrieves output from a running or completed task (background shell, agent, or remote session)
- Takes a task_id parameter identifying the task
- Returns the task output along with status information
- Use block=true (default) to wait for task completion
- Use block=false for non-blocking check of current status
- Task IDs can be found using the /tasks command
- Works with all task types: background shells, async agents, and remote sessions`
        },
        async validateInput({
            task_id: A
        }, {
            getAppState: Q
        }) {
            if (!A) return {
                result: !1,
                message: "Task ID is required",
                errorCode: 1
            };
            if (!(await Q()).tasks?.[A]) return {
                result: !1,
                message: `No task found with ID: ${A}`,
                errorCode: 2
            };
            return {
                result: !0
            }
        },
        async call(A, Q, B, G, Z) {
            let {
                task_id: Y,
                block: J,
                timeout: X
            } = A, W = (await Q.getAppState()).tasks?.[Y];
            if (!W) throw Error(`No task found with ID: ${Y}`);
            if (!J) {
                if (W.status !== "running" && W.status !== "pending") return UW(Y, Q.setAppState, (V) => ({
                    ...V,
                    notified: !0
                })), {
                    data: {
                        retrieval_status: "success",
                        task: bV1(W)
                    }
                };
                return {
                    data: {
                        retrieval_status: "not_ready",
                        task: bV1(W)
                    }
                }
            }
            if (Z) Z({
                toolUseID: `task-output-waiting-${Date.now()}`,
                data: {
                    type: "waiting_for_task",
                    taskDescription: W.description,
                    taskType: W.type
                }
            });
            let K = await gB7(Y, Q.getAppState, X, Q.abortController);
            if (!K) return {
                data: {
                    retrieval_status: "timeout",
                    task: null
                }
            };
            if (K.status === "running" || K.status === "pending") return {
                data: {
                    retrieval_status: "timeout",
                    task: bV1(K)
                }
            };
            return UW(Y, Q.setAppState, (V) => ({
                ...V,
                notified: !0
            })), {
                data: {
                    retrieval_status: "success",
                    task: bV1(K)
                }
            }
        },
        mapToolResultToToolResultBlockParam(A, Q) {
            let B = [];
            if (B.push(`<retrieval_status>${A.retrieval_status}</retrieval_status>`), A.task) {
                if (B.push(`<task_id>${A.task.task_id}</task_id>`), B.push(`<task_type>${A.task.task_type}</task_type>`), B.push(`<status>${A.task.status}</status>`), A.task.exitCode !== void 0 && A.task.exitCode !== null) B.push(`<exit_code>${A.task.exitCode}</exit_code>`);
                if (A.task.output?.trim()) B.push(`<output>
${A.task.output.trimEnd()}
</output>`);
                if (A.task.error) B.push(`<error>${A.task.error}</error>`)
            }
            return {
                tool_use_id: Q,
                type: "tool_result",
                content: B.join(`

`)
            }
        },
        renderToolUseMessage(A) {
            let {
                block: Q = !0
            } = A;
            if (!Q) return "non-blocking";
            return ""
        },
        renderToolUseTag(A) {
            if (!A.task_id) return null;
            return o8.default.createElement(T, {
                flexWrap: "nowrap",
                marginLeft: 1
            }, o8.default.createElement(C, {
                dimColor: !0
            }, A.task_id))
        },
        renderToolUseProgressMessage(A) {
            let B = A[A.length - 1]?.data;
            return o8.default.createElement(T, {
                flexDirection: "column"
            }, B?.taskDescription && o8.default.createElement(C, null, "  ", B.taskDescription), o8.default.createElement(C, null, "     Waiting for task", " ", o8.default.createElement(C, {
                dimColor: !0
            }, "(esc to give additional instructions)")))
        },
        renderToolResultMessage(A, Q, {
            verbose: B,
            theme: G
        }) {
            return o8.default.createElement(uB7, {
                content: A,
                verbose: B,
                theme: G
            })
        },
        renderToolUseRejectedMessage() {
            return o8.default.createElement(t5, null)
        },
        renderToolUseErrorMessage(A, {
            verbose: Q
        }) {
            return o8.default.createElement(o3, {
                result: A,
                verbose: Q
            })
        }
    }
});

