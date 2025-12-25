function mj2(A) {
    let Q = {
        total_tokens: A.total,
        human_message_tokens: A.humanMessages,
        assistant_message_tokens: A.assistantMessages,
        local_command_output_tokens: A.localCommandOutputs,
        other_tokens: A.other
    };
    A.attachments.forEach((G, Z) => {
        Q[`attachment_${Z}_count`] = G
    }), A.toolRequests.forEach((G, Z) => {
        Q[`tool_request_${Z}_tokens`] = G
    }), A.toolResults.forEach((G, Z) => {
        Q[`tool_result_${Z}_tokens`] = G
    });
    let B = [...A.duplicateFileReads.values()].reduce((G, Z) => G + Z.tokens, 0);
    if (Q.duplicate_read_tokens = B, Q.duplicate_read_file_count = A.duplicateFileReads.size, A.total > 0) {
        Q.human_message_percent = Math.round(A.humanMessages / A.total * 100), Q.assistant_message_percent = Math.round(A.assistantMessages / A.total * 100), Q.local_command_output_percent = Math.round(A.localCommandOutputs / A.total * 100), Q.duplicate_read_percent = Math.round(B / A.total * 100);
        let G = [...A.toolRequests.values()].reduce((Y, J) => Y + J, 0),
            Z = [...A.toolResults.values()].reduce((Y, J) => Y + J, 0);
        Q.tool_request_percent = Math.round(G / A.total * 100), Q.tool_result_percent = Math.round(Z / A.total * 100), A.toolRequests.forEach((Y, J) => {
            Q[`tool_request_${J}_percent`] = Math.round(Y / A.total * 100)
        }), A.toolResults.forEach((Y, J) => {
            Q[`tool_result_${J}_percent`] = Math.round(Y / A.total * 100)
        })
    }
    return Q
}
