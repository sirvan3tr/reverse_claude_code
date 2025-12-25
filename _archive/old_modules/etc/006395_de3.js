function de3(A) {
    if (!A || A.trim() === "") return {
        valid: !1,
        error: "Permission rule cannot be empty"
    };
    let Q = p02(A, "("),
        B = p02(A, ")");
    if (Q !== B) return {
        valid: !1,
        error: "Mismatched parentheses",
        suggestion: "Ensure all opening parentheses have matching closing parentheses"
    };
    if (A.includes("()")) {
        let J = A.substring(0, A.indexOf("("));
        if (!J) return {
            valid: !1,
            error: "Empty parentheses with no tool name",
            suggestion: "Specify a tool name before the parentheses"
        };
        return {
            valid: !1,
            error: "Empty parentheses",
            suggestion: `Either specify a pattern or use just "${J}" without parentheses`,
            examples: [`${J}`, `${J}(some-pattern)`]
        }
    }
    let G = gM(A),
        Z = jF(G.toolName);
    if (Z) {
        if (G.ruleContent !== void 0) return {
            valid: !1,
            error: "MCP rules do not support patterns in parentheses",
            suggestion: `Use "${G.toolName}" without parentheses, or use "mcp__${Z.serverName}__*" for all tools`,
            examples: [`mcp__${Z.serverName}`, `mcp__${Z.serverName}__*`, Z.toolName && Z.toolName !== "*" ? `mcp__${Z.serverName}__${Z.toolName}` : void 0].filter(Boolean)
        };
        return {
            valid: !0
        }
    }
    if (!G.toolName || G.toolName.length === 0) return {
        valid: !1,
        error: "Tool name cannot be empty"
    };
    if (G.toolName[0] !== G.toolName[0]?.toUpperCase()) return {
        valid: !1,
        error: "Tool names must start with uppercase",
        suggestion: `Use "${String(G.toolName).charAt(0).toUpperCase()+String(G.toolName).slice(1)}"`
    };
    let Y = m02(G.toolName);
    if (Y && G.ruleContent !== void 0) {
        let J = Y(G.ruleContent);
        if (!J.valid) return J
    }
    if (u02(G.toolName) && G.ruleContent !== void 0) {
        let J = G.ruleContent;
        if (J.includes(":*") && !J.endsWith(":*")) return {
            valid: !1,
            error: "The :* pattern must be at the end",
            suggestion: "Move :* to the end for prefix matching",
            examples: ["Bash(npm run:*)", "Bash(git commit:*)"]
        };
        if (J.includes(" * ") && !J.endsWith(":*")) return {
            valid: !1,
            error: "Wildcards in the middle of commands are not supported",
            suggestion: 'Use prefix matching with ":*" or specify exact commands',
            examples: ["Bash(npm run:*) - allows any npm run command", "Bash(npm install express) - allows exact command", "Bash - allows all commands"]
        };
        if (J === ":*") return {
            valid: !1,
            error: "Prefix cannot be empty before :*",
            suggestion: "Specify a command prefix before :*",
            examples: ["Bash(npm:*)", "Bash(git:*)"]
        };
        let X = ['"', "'"];
        for (let W of X)
            if ((J.match(new RegExp(W, "g")) || []).length % 2 !== 0) return {
                valid: !1,
                error: `Unmatched ${W} in Bash pattern`,
                suggestion: "Ensure all quotes are properly paired"
            };
        if (J === "*") return {
            valid: !1,
            error: 'Use "Bash" without parentheses to allow all commands',
            suggestion: "Remove the parentheses or specify a command pattern",
            examples: ["Bash", "Bash(npm:*)", "Bash(npm install)"]
        };
        let I = J.indexOf("*");
        if (I !== -1 && !J.includes("/")) {
            let W = J.substring(0, I),
                V = J.substring(I + 1).startsWith("."),
                H = W.endsWith(":");
            if (!V && !H) return {
                valid: !1,
                error: 'Use ":*" for prefix matching, not just "*"',
                suggestion: `Change to "Bash(${String(J).replace(/\*/g,":*")})" for prefix matching`,
                examples: ["Bash(npm run:*)", "Bash(git:*)"]
            }
        }
    }
    if (g02(G.toolName) && G.ruleContent !== void 0) {
        let J = G.ruleContent;
        if (J.includes(":*")) return {
            valid: !1,
            error: 'The ":*" syntax is only for Bash prefix rules',
            suggestion: 'Use glob patterns like "*" or "**" for file matching',
            examples: [`${G.toolName}(*.ts) - matches .ts files`, `${G.toolName}(src/**) - matches all files in src`, `${G.toolName}(**/*.test.ts) - matches test files`]
        };
        if (J.includes("*") && !J.match(/^\*|\*$|\*\*|\/\*|\*\.|\*\)/) && !J.includes("**")) return {
            valid: !1,
            error: "Wildcard placement might be incorrect",
            suggestion: "Wildcards are typically used at path boundaries",
            examples: [`${G.toolName}(*.js) - all .js files`, `${G.toolName}(src/*) - all files directly in src`, `${G.toolName}(src/**) - all files recursively in src`]
        }
    }
    return {
        valid: !0
    }
}
