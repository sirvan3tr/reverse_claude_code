function mX9({
    onComplete: A,
    path: Q
}) {
    return uX9.useEffect(() => {
        async function B() {
            if (!Q) {
                A(`Usage: /plugin validate <path>

Validate a plugin or marketplace manifest file or directory.

Examples:
  /plugin validate .claude-plugin/plugin.json
  /plugin validate /path/to/plugin-directory
  /plugin validate .

When given a directory, automatically validates .claude-plugin/marketplace.json
or .claude-plugin/plugin.json (prefers marketplace if both exist).

Or from the command line:
  claude plugin validate <path>`);
                return
            }
            try {
                let G = rH1(Q),
                    Z = "";
                if (Z += `Validating ${G.fileType} manifest: ${G.filePath}

`, G.errors.length > 0) Z += `${G1.cross} Found ${G.errors.length} error${G.errors.length===1?"":"s"}:

`, G.errors.forEach((Y) => {
                    Z += `  ${G1.pointer} ${Y.path}: ${Y.message}
`
                }), Z += `
`;
                if (G.warnings.length > 0) Z += `${G1.warning} Found ${G.warnings.length} warning${G.warnings.length===1?"":"s"}:

`, G.warnings.forEach((Y) => {
                    Z += `  ${G1.pointer} ${Y.path}: ${Y.message}
`
                }), Z += `
`;
                if (G.success) {
                    if (G.warnings.length > 0) Z += `${G1.tick} Validation passed with warnings
`;
                    else Z += `${G1.tick} Validation passed
`;
                    process.exitCode = 0
                } else Z += `${G1.cross} Validation failed
`, process.exitCode = 1;
                A(Z)
            } catch (G) {
                process.exitCode = 2, t(G instanceof Error ? G : Error(String(G))), A(`${G1.cross} Unexpected error during validation: ${G instanceof Error?G.message:String(G)}`)
            }
        }
        B()
    }, [A, Q]), ebA.createElement(T, {
        flexDirection: "column"
    }, ebA.createElement(C, null, "Running validation..."))
}
