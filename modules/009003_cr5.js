function cr5() {
    let A = process.env.PATH;
    if (kQ() === "windows") try {
        A = gr5("echo $PATH", {
            encoding: "utf8"
        }).trim()
    } catch {}
    let Q = mr5(),
        B = pr5(),
        G = "";
    if (G += `
      # Check for rg availability
      echo "# Check for rg availability" >> "$SNAPSHOT_FILE"
      echo "if ! command -v rg >/dev/null 2>&1; then" >> "$SNAPSHOT_FILE"
      echo '  alias rg='"'${Q.replace(/'/g,"'\\''")}'" >> "$SNAPSHOT_FILE"
      echo "fi" >> "$SNAPSHOT_FILE"
  `, B) {
        let Z = t6([B.cliPath]),
            Y = B.args.map((X) => t6([X])),
            J = `${Z} ${Y.join(" ")}`;
        G += `

      # Check for mcp-cli availability
      echo "# Check for mcp-cli availability" >> "$SNAPSHOT_FILE"
      echo "if ! command -v mcp-cli >/dev/null 2>&1; then" >> "$SNAPSHOT_FILE"
      echo '  alias mcp-cli='"'${J.replace(/'/g,"'\\''")}'" >> "$SNAPSHOT_FILE"
      echo "fi" >> "$SNAPSHOT_FILE"
    `
    }
    return G += `

      # Add PATH to the file
      echo "export PATH=${t6([A||""])}" >> "$SNAPSHOT_FILE"
  `, G
}

