function vT0(A, Q) {
    r0.meter = A, r0.sessionCounter = Q("claude_code.session.count", {
        description: "Count of CLI sessions started"
    }), r0.locCounter = Q("claude_code.lines_of_code.count", {
        description: "Count of lines of code modified, with the 'type' attribute indicating whether lines were added or removed"
    }), r0.prCounter = Q("claude_code.pull_request.count", {
        description: "Number of pull requests created"
    }), r0.commitCounter = Q("claude_code.commit.count", {
        description: "Number of git commits created"
    }), r0.costCounter = Q("claude_code.cost.usage", {
        description: "Cost of the Claude Code session",
        unit: "USD"
    }), r0.tokenCounter = Q("claude_code.token.usage", {
        description: "Number of tokens used",
        unit: "tokens"
    }), r0.codeEditToolDecisionCounter = Q("claude_code.code_edit_tool.decision", {
        description: "Count of code editing tool permission decisions (accept/reject) for Edit, Write, and NotebookEdit tools"
    }), r0.activeTimeCounter = Q("claude_code.active_time.total", {
        description: "Total active time in seconds",
        unit: "s"
    })
}

