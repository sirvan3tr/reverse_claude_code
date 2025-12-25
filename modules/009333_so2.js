function so2({
    attachment: A,
    addMargin: Q,
    verbose: B
}) {
    switch (A.type) {
        case "directory":
            return y8.default.createElement(yW, null, "Listed directory", " ", y8.default.createElement(C, {
                bold: !0
            }, NDA(t1(), A.path) + xA7));
        case "file":
        case "already_read_file":
            if (A.content.type === "notebook") return y8.default.createElement(yW, null, "Read ", y8.default.createElement(C, {
                bold: !0
            }, NDA(t1(), A.filename)), " (", A.content.file.cells.length, " cells)");
            return y8.default.createElement(yW, null, "Read ", y8.default.createElement(C, {
                bold: !0
            }, NDA(t1(), A.filename)), " (", A.content.type === "text" ? `${A.content.file.numLines}${A.truncated?"+":""} lines` : HI(A.content.file.originalSize), ")");
        case "compact_file_reference":
            return y8.default.createElement(yW, null, "Referenced file", " ", y8.default.createElement(C, {
                bold: !0
            }, NDA(t1(), A.filename)));
        case "selected_lines_in_ide":
            return y8.default.createElement(yW, null, "⧉ Selected", " ", y8.default.createElement(C, {
                bold: !0
            }, A.lineEnd - A.lineStart + 1), " ", "lines from ", y8.default.createElement(C, {
                bold: !0
            }, NDA(t1(), A.filename)), " ", "in ", A.ideName);
        case "nested_memory":
            return y8.default.createElement(yW, null, "Loaded ", y8.default.createElement(C, {
                bold: !0
            }, NDA(t1(), A.path)));
        case "queued_command": {
            let G = typeof A.prompt === "string" ? A.prompt : O4A(A.prompt) || "";
            return y8.default.createElement(L4A, {
                addMargin: Q,
                param: {
                    text: G,
                    type: "text"
                },
                verbose: B
            })
        }
        case "todo":
            if (A.context === "post-compact") return y8.default.createElement(yW, null, "Todo list read (", A.itemCount, " ", A.itemCount === 1 ? "item" : "items", ")");
            return null;
        case "plan_file_reference":
            return y8.default.createElement(yW, null, "Plan file referenced (", r3(A.planFilePath), ")");
        case "invoked_skills": {
            if (A.skills.length === 0) return null;
            let G = A.skills.map((Y) => Y.name).join(", ");
            return y8.default.createElement(yW, null, "Slash commands restored", " (", G, ")")
        }
        case "diagnostics":
            return y8.default.createElement(oo2, {
                attachment: A,
                verbose: B
            });
        case "mcp_resource":
            return y8.default.createElement(yW, null, "Read MCP resource ", y8.default.createElement(C, {
                bold: !0
            }, A.name), " from", " ", A.server);
        case "command_permissions":
            return null;
        case "async_hook_response": {
            if (A.hookEvent === "SessionStart" && !B) return null;
            let G = A.response;
            return y8.default.createElement(yW, null, "Async hook ", y8.default.createElement(C, {
                bold: !0
            }, A.hookEvent), " completed", B && y8.default.createElement(y8.default.Fragment, null, ":", `
`, G.systemMessage ? G.systemMessage : G.hookSpecificOutput && ("additionalContext" in G.hookSpecificOutput) && G.hookSpecificOutput.additionalContext ? G.hookSpecificOutput.additionalContext : null))
        }
        case "hook_blocking_error": {
            if (A.hookEvent === "Stop" || A.hookEvent === "SubagentStop") return null;
            if (B) return y8.default.createElement(yW, {
                color: "error"
            }, A.hookName, " hook returned blocking error:", " ", A.blockingError.blockingError);
            return y8.default.createElement(yW, {
                color: "error"
            }, A.hookName, " hook returned blocking error")
        }
        case "hook_non_blocking_error": {
            if (A.hookEvent === "Stop" || A.hookEvent === "SubagentStop") return null;
            if (B) return y8.default.createElement(yW, {
                color: "error"
            }, A.hookName, " hook error: ", A.stderr);
            return y8.default.createElement(yW, {
                color: "error"
            }, A.hookName, " hook error")
        }
        case "hook_error_during_execution":
            if (A.hookEvent === "Stop" || A.hookEvent === "SubagentStop") return null;
            if (B) return y8.default.createElement(yW, null, A.hookName, " hook warning: ", A.content);
            return y8.default.createElement(yW, null, A.hookName, " hook warning");
        case "hook_success":
            if (A.hookEvent === "Stop" || A.hookEvent === "SubagentStop") return null;
            if (B) return y8.default.createElement(yW, null, A.hookName, " hook succeeded: ", A.content);
            return null;
        case "hook_stopped_continuation":
            if (A.hookEvent === "Stop" || A.hookEvent === "SubagentStop") return null;
            return y8.default.createElement(yW, {
                color: "warning"
            }, A.hookName, " hook stopped continuation: ", A.message);
        case "hook_system_message":
            return y8.default.createElement(yW, null, A.hookName, " says: ", A.content);
        case "hook_permission_decision": {
            let G = A.decision === "allow" ? "Allowed" : "Denied";
            return y8.default.createElement(yW, null, G, " by ", y8.default.createElement(C, {
                bold: !0
            }, A.hookEvent), " hook")
        }
        case "task_status": {
            let G = A.status === "completed" ? "completed in background" : A.status;
            return y8.default.createElement(T, {
                flexDirection: "row",
                width: "100%",
                marginTop: 1,
                paddingLeft: 2
            }, y8.default.createElement(C, {
                dimColor: !0
            }, 'Task "', y8.default.createElement(C, {
                bold: !0
            }, A.description), '"', " ", G, A.deltaSummary ? `: ${A.deltaSummary}` : ""))
        }
        case "task_progress":
            return null;
        case "agent_mention":
        case "budget_usd":
        case "critical_system_reminder":
        case "delegate_mode":
        case "delegate_mode_exit":
        case "edited_image_file":
        case "edited_text_file":
        case "hook_additional_context":
        case "hook_cancelled":
        case "memory":
        case "opened_file_in_ide":
        case "output_style":
        case "plan_mode":
        case "plan_mode_exit":
        case "plan_mode_reentry":
        case "structured_output":
        case "team_context":
        case "todo_reminder":
        case "ultramemory":
        case "token_usage":
            return null
    }
}

