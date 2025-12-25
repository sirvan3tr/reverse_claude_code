function ZKA(A) {
    let {
        filePath: Q,
        expandVars: B,
        scope: G
    } = A, Z = jA();
    if (!Z.existsSync(Q)) return {
        config: null,
        errors: [{
            file: Q,
            path: "",
            message: `MCP config file not found: ${Q}`,
            suggestion: "Check that the file path is correct",
            mcpErrorMetadata: {
                scope: G,
                severity: "fatal"
            }
        }]
    };
    let Y;
    try {
        Y = Z.readFileSync(Q, {
            encoding: "utf8"
        })
    } catch (X) {
        return {
            config: null,
            errors: [{
                file: Q,
                path: "",
                message: `Failed to read file: ${X}`,
                suggestion: "Check file permissions and ensure the file exists",
                mcpErrorMetadata: {
                    scope: G,
                    severity: "fatal"
                }
            }]
        }
    }
    let J = R5(Y);
    if (!J) return {
        config: null,
        errors: [{
            file: Q,
            path: "",
            message: "MCP config is not a valid JSON",
            suggestion: "Fix the JSON syntax errors in the file",
            mcpErrorMetadata: {
                scope: G,
                severity: "fatal"
            }
        }]
    };
    return OPA({
        configObject: J,
        expandVars: B,
        scope: G,
        filePath: Q
    })
}

