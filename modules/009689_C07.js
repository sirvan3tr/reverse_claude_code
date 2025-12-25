function* C07(A) {
    switch (A.type) {
        case "assistant":
            for (let Q of GX([A])) yield {
                type: "assistant",
                message: Q.message,
                parent_tool_use_id: null,
                session_id: h0(),
                uuid: Q.uuid,
                error: Q.error
            };
            return;
        case "progress":
            if (A.data.type === "agent_progress")
                for (let Q of GX([A.data.message])) switch (Q.type) {
                    case "assistant":
                        yield {
                            type: "assistant", message: Q.message, parent_tool_use_id: A.parentToolUseID, session_id: h0(), uuid: Q.uuid, error: Q.error
                        };
                        break;
                    case "user":
                        yield {
                            type: "user", message: Q.message, parent_tool_use_id: A.parentToolUseID, session_id: h0(), uuid: Q.uuid, isSynthetic: Q.isMeta || Q.isVisibleInTranscriptOnly, tool_use_result: Q.toolUseResult
                        };
                        break
                } else if (A.data.type === "bash_progress") {
                    if (!process.env.CLAUDE_CODE_REMOTE && !process.env.CLAUDE_CODE_CONTAINER_ID) break;
                    let Q = A.parentToolUseID,
                        B = Date.now(),
                        G = dkA.get(Q) || 0;
                    if (B - G >= z07) {
                        if (dkA.size >= E07) {
                            let Y = dkA.keys().next().value;
                            if (Y !== void 0) dkA.delete(Y)
                        }
                        dkA.set(Q, B), yield {
                            type: "tool_progress",
                            tool_use_id: A.toolUseID,
                            tool_name: "Bash",
                            parent_tool_use_id: A.parentToolUseID,
                            elapsed_time_seconds: A.data.elapsedTimeSeconds,
                            session_id: h0(),
                            uuid: A.uuid
                        }
                    }
                } break;
        case "user":
            for (let Q of GX([A])) yield {
                type: "user",
                message: Q.message,
                parent_tool_use_id: null,
                session_id: h0(),
                uuid: Q.uuid,
                isSynthetic: Q.isMeta || Q.isVisibleInTranscriptOnly,
                tool_use_result: Q.toolUseResult
            };
            return;
        default:
    }
}

