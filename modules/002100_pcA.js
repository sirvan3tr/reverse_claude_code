function pcA(A) {
    try {
        let Q = String(A),
            B = process.platform === "win32" ? `powershell.exe -NoProfile -Command "(Get-CimInstance Win32_Process -Filter \\"ProcessId=${Q}\\").ParentProcessId"` : `ps -o ppid= -p ${Q}`,
            G = xZ(B, {
                timeout: 1000
            });
        return G ? G.trim() : null
    } catch {
        return null
    }
}

