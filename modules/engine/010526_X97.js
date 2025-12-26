function X97(A) {
    switch (A.type) {
        case "directory":
            return d7([FbA(M9.name, {
                command: `ls ${t6([A.path])}`,
                description: `Lists files in ${A.path}`
            }), DbA(M9, {
                stdout: A.content,
                stderr: "",
                interrupted: !1
            })]);
        case "edited_text_file":
            return d7([f0({
                content: `Note: ${A.filename} was modified, either by the user or by a linter. This change was intentional, so make sure to take it into account as you proceed (ie. don't revert it unless the user asks you to). Don't tell the user this, since they are already aware. Here are the relevant changes (shown with line numbers):
${A.snippet}`,
                isMeta: !0
            })]);
        case "file": {
            let B = A.content;
            switch (B.type) {
                case "image":
                    return d7([FbA(W3.name, {
                        file_path: A.filename
                    }), DbA(W3, B)]);
                case "text":
                    return d7([FbA(W3.name, {
                        file_path: A.filename
                    }), DbA(W3, B), ...A.truncated ? [f0({
                        content: `Note: The file ${A.filename} was too large and has been truncated to the first ${yLA} lines. Don't tell the user about this truncation. Use ${W3.name} to read more of the file if you need.`,
                        isMeta: !0
                    })] : []]);
                case "notebook":
                    return d7([FbA(W3.name, {
                        file_path: A.filename
                    }), DbA(W3, B)]);
                case "pdf":
                    return d7([FbA(W3.name, {
                        file_path: A.filename
                    }), DbA(W3, B)])
            }
            break
        }
        case "compact_file_reference":
            return d7([f0({
                content: `Note: ${A.filename} was read before the last conversation was summarized, but the contents are too large to include. Use ${W3.name} tool if you need to access it.`,
                isMeta: !0
            })]);
        case "selected_lines_in_ide": {
            let G = A.content.length > 2000 ? A.content.substring(0, 2000) + `
... (truncated)` : A.content;
            return d7([f0({
                content: `The user selected the lines ${A.lineStart} to ${A.lineEnd} from ${A.filename}:
${G}

This may or may not be related to the current task.`,
                isMeta: !0
            })])
        }
        case "opened_file_in_ide":
            return d7([f0({
                content: `The user opened the file ${A.filename} in the IDE. This may or may not be related to the current task.`,
                isMeta: !0
            })]);
        case "todo":
            if (A.itemCount === 0) return d7([f0({
                content: `This is a reminder that your todo list is currently empty. DO NOT mention this to the user explicitly because they are already aware. If you are working on tasks that would benefit from a todo list please use the ${MX.name} tool to create one. If not, please feel free to ignore. Again do not mention this message to the user.`,
                isMeta: !0
            })]);
            else return d7([f0({
                content: `Your todo list has changed. DO NOT mention this explicitly to the user. Here are the latest contents of your todo list:

${JSON.stringify(A.content)}. Continue on with the tasks at hand if applicable.`,
                isMeta: !0
            })]);
        case "plan_file_reference":
            return d7([f0({
                content: `A plan file exists from plan mode at: ${A.planFilePath}

Plan contents:

${A.planContent}

If this plan is relevant to the current work and not already complete, continue working on it.`,
                isMeta: !0
            })]);
        case "invoked_skills": {
            if (A.skills.length === 0) return [];
            let B = A.skills.map((G) => `### Skill: ${G.name}
Path: ${G.path}

${G.content}`).join(`

---

`);
            return d7([f0({
                content: `The following skills were invoked in this session. Continue to follow these guidelines:

${B}`,
                isMeta: !0
            })])
        }
        case "todo_reminder": {
            let B = A.content.map((Z, Y) => `${Y+1}. [${Z.status}] ${Z.content}`).join(`
`),
                G = `The TodoWrite tool hasn't been used recently. If you're working on tasks that would benefit from tracking progress, consider using the TodoWrite tool to track progress. Also consider cleaning up the todo list if has become stale and no longer matches what you are working on. Only use it if it's relevant to the current work. This is just a gentle reminder - ignore if not applicable. Make sure that you NEVER mention this reminder to the user
`;
            if (B.length > 0) G += `

Here are the existing contents of your todo list:

[${B}]`;
            return d7([f0({
                content: G,
                isMeta: !0
            })])
        }
        case "nested_memory":
            return d7([f0({
                content: `Contents of ${A.content.path}:

${A.content.content}`,
                isMeta: !0
            })]);
        case "queued_command": {
            let B = Array.isArray(A.prompt) ? A.prompt.map((G) => G.type === "text" ? G.text : "").join(`
`) : A.prompt;
            return d7([f0({
                content: `The user sent the following message:
${B}

Please address this message and continue with your tasks.`,
                isMeta: !0
            })])
        }
        case "ultramemory":
            return d7([f0({
                content: A.content,
                isMeta: !0
            })]);
        case "output_style": {
            let B = x4A[A.style];
            if (!B) return [];
            return d7([f0({
                content: `${B.name} output style is active. Remember to follow the specific guidelines for this style.`,
                isMeta: !0
            })])
        }
        case "diagnostics": {
            if (A.files.length === 0) return [];
            let B = MP.formatDiagnosticsSummary(A.files);
            return d7([f0({
                content: `<new-diagnostics>The following new diagnostic issues were detected:

${B}</new-diagnostics>`,
                isMeta: !0
            })])
        }
        case "plan_mode":
            return Z97(A);
        case "plan_mode_reentry": {
            let B = `## Re-entering Plan Mode

You are returning to plan mode after having previously exited it. A plan file exists at ${A.planFilePath} from your previous planning session.

**Before proceeding with any new planning, you should:**
1. Read the existing plan file to understand what was previously planned
2. Evaluate the user's current request against that plan
3. Decide how to proceed:
   - **Different task**: If the user's request is for a different task—even if it's similar or related—start fresh by overwriting the existing plan
   - **Same task, continuing**: If this is explicitly a continuation or refinement of the exact same task, modify the existing plan while cleaning up outdated or irrelevant sections
4. Continue on with the plan process and most importantly you should always edit the plan file one way or the other before calling ${TL.name}

Treat this as a fresh planning session. Do not assume the existing plan is relevant without evaluating it first.`;
            return d7([f0({
                content: B,
                isMeta: !0
            })])
        }
        case "plan_mode_exit": {
            let G = `## Exited Plan Mode

You have exited plan mode. You can now make edits, run tools, and take actions.${A.planExists?` The plan file is located at ${A.planFilePath} if you need to reference it.`:""}`;
            return d7([f0({
                content: G,
                isMeta: !0
            })])
        }
        case "delegate_mode":
            return [];
        case "delegate_mode_exit":
            return d7([f0({
                content: `## Exited Delegate Mode

You have exited delegate mode. You can now use all tools (Bash, Read, Write, Edit, etc.) and take actions directly. Continue with your tasks.`,
                isMeta: !0
            })]);
        case "critical_system_reminder":
            return d7([f0({
                content: A.content,
                isMeta: !0
            })]);
        case "mcp_resource": {
            let B = A.content;
            if (!B || !B.contents || B.contents.length === 0) return d7([f0({
                content: `<mcp-resource server="${A.server}" uri="${A.uri}">(No content)</mcp-resource>`,
                isMeta: !0
            })]);
            let G = [];
            for (let Z of B.contents)
                if (Z && typeof Z === "object") {
                    if ("text" in Z && typeof Z.text === "string") G.push({
                        type: "text",
                        text: "Full contents of resource:"
                    }, {
                        type: "text",
                        text: Z.text
                    }, {
                        type: "text",
                        text: "Do NOT read this resource again unless you think it may have changed, since you already have the full contents."
                    });
                    else if ("blob" in Z) {
                        let Y = "mimeType" in Z ? String(Z.mimeType) : "application/octet-stream";
                        G.push({
                            type: "text",
                            text: `[Binary content: ${Y}]`
                        })
                    }
                } if (G.length > 0) return d7([f0({
                content: G,
                isMeta: !0
            })]);
            else return QQ(A.server, `No displayable content found in MCP resource ${A.uri}.`), d7([f0({
                content: `<mcp-resource server="${A.server}" uri="${A.uri}">(No displayable content)</mcp-resource>`,
                isMeta: !0
            })])
        }
        case "agent_mention":
            return d7([f0({
                content: `The user has expressed a desire to invoke the agent "${A.agentType}". Please invoke the agent appropriately, passing in the required context to it. `,
                isMeta: !0
            })]);
        case "task_status": {
            let B = [`Task ${A.taskId}`, `(type: ${A.taskType})`, `(status: ${A.status})`, `(description: ${A.description})`];
            if (A.deltaSummary) B.push(`Delta: ${A.deltaSummary}`);
            return B.push("You can check its output using the TaskOutput tool."), [f0({
                content: cb(B.join(" ")),
                isMeta: !0
            })]
        }
        case "task_progress":
            return [f0({
                content: cb(A.message),
                isMeta: !0
            })];
        case "async_hook_response": {
            let B = A.response,
                G = [];
            if (B.systemMessage) G.push(f0({
                content: B.systemMessage,
                isMeta: !0
            }));
            if (B.hookSpecificOutput && "additionalContext" in B.hookSpecificOutput && B.hookSpecificOutput.additionalContext) G.push(f0({
                content: B.hookSpecificOutput.additionalContext,
                isMeta: !0
            }));
            return d7(G)
        }
        case "memory": {
            let B = A.memories.map((G) => {
                let Z = G.remainingLines && G.remainingLines > 0 ? ` (${G.remainingLines} more lines in full file)` : "";
                return `## Previous Session (${(G.lastModified instanceof Date?G.lastModified:new Date(G.lastModified)).toLocaleDateString()})
Full session notes: ${G.fullPath}${Z}

${G.content}`
            }).join(`

---

`);
            return d7([f0({
                content: `<session-memory>
These session summaries are from PAST sessions that might not be related to the current task and may have outdated info. Do not assume the current task is related to these summaries, until the user's messages indicate so or reference similar tasks. Only a preview of each memory is shown - use the Read tool with the provided path to access full session memory when a session is relevant.

${B}
</session-memory>`,
                isMeta: !0
            })])
        }
        case "token_usage":
            return [f0({
                content: cb(`Token usage: ${A.used}/${A.total}; ${A.remaining} remaining`),
                isMeta: !0
            })];
        case "budget_usd":
            return [f0({
                content: cb(`USD budget: $${A.used}/$${A.total}; $${A.remaining} remaining`),
                isMeta: !0
            })];
        case "hook_blocking_error":
            return [f0({
                content: cb(`${A.hookName} hook blocking error from command: "${A.blockingError.command}": ${A.blockingError.blockingError}`),
                isMeta: !0
            })];
        case "hook_success":
            if (A.hookEvent !== "SessionStart" && A.hookEvent !== "UserPromptSubmit") return [];
            if (A.content === "") return [];
            return [f0({
                content: cb(`${A.hookName} hook success: ${A.content}`),
                isMeta: !0
            })];
        case "hook_additional_context": {
            if (A.content.length === 0) return [];
            return [f0({
                content: cb(`${A.hookName} hook additional context: ${A.content.join(`
`)}`),
                isMeta: !0
            })]
        }
        case "hook_stopped_continuation":
            return [f0({
                content: cb(`${A.hookName} hook stopped continuation: ${A.message}`),
                isMeta: !0
            })];
        case "already_read_file":
        case "command_permissions":
        case "edited_image_file":
        case "hook_cancelled":
        case "hook_error_during_execution":
        case "hook_non_blocking_error":
        case "hook_system_message":
        case "structured_output":
        case "hook_permission_decision":
            return []
    }
    if (["autocheckpointing", "background_task_status"].includes(A.type)) return [];
    return OO("normalizeAttachmentForAPI", Error(`Unknown attachment type: ${A.type}`)), []
}

