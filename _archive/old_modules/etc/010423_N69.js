var N69 = O(() => {
    o2();
    w69();
    Gn();
    _27 = m.strictObject({
        taskId: m.string().describe("The ID of the task to update"),
        subject: m.string().optional().describe("New subject for the task"),
        description: m.string().optional().describe("New description for the task"),
        status: m.enum(["open", "resolved"]).optional().describe("New status for the task"),
        addComment: m.object({
            author: m.string().describe("Author of the comment"),
            content: m.string().describe("Content of the comment")
        }).optional().describe("Add a comment to the task"),
        addReferences: m.array(m.string()).optional().describe("Task IDs to add as references"),
        addBlocks: m.array(m.string()).optional().describe("Task IDs that this task blocks"),
        addBlockedBy: m.array(m.string()).optional().describe("Task IDs that block this task")
    }), j27 = m.object({
        success: m.boolean(),
        taskId: m.string(),
        updatedFields: m.array(m.string()),
        error: m.string().optional(),
        wasResolved: m.boolean().optional()
    }), q69 = {
        name: cV1,
        async description() {
            return D69
        },
        async prompt() {
            return F69
        },
        inputSchema: _27,
        outputSchema: j27,
        userFacingName() {
            return "TaskUpdate"
        },
        isEnabled() {
            return sU()
        },
        isConcurrencySafe() {
            return !0
        },
        isReadOnly() {
            return !1
        },
        async checkPermissions(A) {
            return {
                behavior: "allow",
                updatedInput: A
            }
        },
        renderToolUseMessage: E69,
        renderToolUseProgressMessage: z69,
        renderToolUseRejectedMessage: C69,
        renderToolUseErrorMessage: $69,
        renderToolResultMessage: U69,
        async call({
            taskId: A,
            subject: Q,
            description: B,
            status: G,
            addComment: Z,
            addReferences: Y,
            addBlocks: J,
            addBlockedBy: X
        }, I) {
            let W = wT(),
                K = wM2(),
                V = pg(W, A);
            if (!V) return {
                data: {
                    success: !1,
                    taskId: A,
                    updatedFields: [],
                    error: "Task not found"
                }
            };
            if (K && V.owner !== K) {
                if (!(process.env.CLAUDE_CODE_AGENT_TYPE === "team-lead" || !process.env.CLAUDE_CODE_TEAM_NAME)) return {
                    data: {
                        success: !1,
                        taskId: A,
                        updatedFields: [],
                        error: `Task #${A} cannot be updated.`
                    }
                }
            }
            let H = [],
                D = {};
            if (Q !== void 0) D.subject = Q, H.push("subject");
            if (B !== void 0) D.description = B, H.push("description");
            if (G !== void 0) D.status = G, H.push("status");
            if (Object.keys(D).length > 0) CJA(W, A, D);
            if (Z) zCB(W, A, Z), H.push("comments");
            if (Y && Y.length > 0) {
                for (let F of Y) z11(W, A, F, "references");
                H.push("references")
            }
            if (J && J.length > 0) {
                for (let F of J) z11(W, A, F, "blocks");
                H.push("blocks")
            }
            if (X && X.length > 0) {
                for (let F of X) z11(W, F, A, "blocks");
                H.push("blockedBy")
            }
            return {
                data: {
                    success: !0,
                    taskId: A,
                    updatedFields: H,
                    wasResolved: G === "resolved"
                }
            }
        },
        mapToolResultToToolResultBlockParam(A, Q) {
            let {
                success: B,
                taskId: G,
                updatedFields: Z,
                error: Y,
                wasResolved: J
            } = A;
            if (!B) return {
                tool_use_id: Q,
                type: "tool_result",
                content: Y || `Task #${G} not found`,
                is_error: !0
            };
            let X = `Updated task #${G} ${Z.join(", ")}`;
            if (J && process.env.CLAUDE_CODE_AGENT_ID) X += `

Task completed. Call TaskList now to find your next available task or see if your work unblocked others.`;
            return {
                tool_use_id: Q,
                type: "tool_result",
                content: X
            }
        }
    }
});
