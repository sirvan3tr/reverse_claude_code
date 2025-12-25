var Ed0 = O(() => {
    tt = [];
    tt.push("SIGHUP", "SIGINT", "SIGTERM");
    if (process.platform !== "win32") tt.push("SIGALRM", "SIGABRT", "SIGVTALRM", "SIGXCPU", "SIGXFSZ", "SIGUSR2", "SIGTRAP", "SIGSYS", "SIGQUIT", "SIGIOT");
    if (process.platform === "linux") tt.push("SIGIO", "SIGPOLL", "SIGPWR", "SIGSTKFLT")
});
