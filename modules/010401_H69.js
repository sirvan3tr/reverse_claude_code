var H69 = O(() => {
    o2();
    Gn();
    M27 = m.strictObject({
        taskId: m.string().describe("The ID of the task to retrieve")
    }), R27 = m.object({
        task: m.object({
            id: m.string(),
            subject: m.string(),
            description: m.string(),
            status: m.enum(["open", "resolved"]),
            references: m.array(m.string()),
            blocks: m.array(m.string()),
            blockedBy: m.array(m.string()),
            comments: m.array(m.object({
                author: m.string(),
                content: m.string()
            }))
        }).nullable()
    }), V69 = {
        name: pV1,
        async description() {
            return Z69
        },
        async prompt() {
            return Y69
        },
        inputSchema: M27,
        outputSchema: R27,
        userFacingName() {
            return "TaskGet"
        },
        isEnabled() {
            return sU()
        },
        isConcurrencySafe() {
            return !0
        },
        isReadOnly() {
            return !0
        },
        async checkPermissions(A) {
            return {
                behavior: "allow",
                updatedInput: A
            }
        },
        renderToolUseMessage: J69,
        renderToolUseProgressMessage: X69,
        renderToolUseRejectedMessage: I69,
        renderToolUseErrorMessage: W69,
        renderToolResultMessage: K69,
        async call({
            taskId: A
        }) {
            let Q = wT(),
                B = pg(Q, A);
            if (!B) return {
                data: {
                    task: null
                }
            };
            return {
                data: {
                    task: {
                        id: B.id,
                        subject: B.subject,
                        description: B.description,
                        status: B.status,
                        references: B.references,
                        blocks: B.blocks,
                        blockedBy: B.blockedBy,
                        comments: B.comments
                    }
                }
            }
        },
        mapToolResultToToolResultBlockParam(A, Q) {
            let {
                task: B
            } = A;
            if (!B) return {
                tool_use_id: Q,
                type: "tool_result",
                content: "Task not found",
                is_error: !0
            };
            let G = [`Task #${B.id}: ${B.subject}`, `Status: ${B.status}`, `Description: ${B.description}`];
            if (B.blockedBy.length > 0) G.push(`Blocked by: ${B.blockedBy.map((Z)=>`#${Z}`).join(", ")}`);
            if (B.blocks.length > 0) G.push(`Blocks: ${B.blocks.map((Z)=>`#${Z}`).join(", ")}`);
            if (B.references.length > 0) G.push(`References: ${B.references.map((Z)=>`#${Z}`).join(", ")}`);
            if (B.comments.length > 0) {
                G.push("Comments:");
                for (let Z of B.comments) G.push(`  [${Z.author}]: ${Z.content}`)
            }
            return {
                tool_use_id: Q,
                type: "tool_result",
                content: G.join(`
`)
            }
        }
    }
});
