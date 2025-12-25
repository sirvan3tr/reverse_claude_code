function Q07(A, Q) {
    if (Q === "query_user_input_received") return "";
    if (A > 1000) return " ⚠️  VERY SLOW";
    if (A > 100) return " ⚠️  SLOW";
    if (Q.includes("git_status") && A > 50) return " ⚠️  git status";
    if (Q.includes("tool_schema") && A > 50) return " ⚠️  tool schemas";
    if (Q.includes("client_creation") && A > 50) return " ⚠️  client creation";
    return ""
}

