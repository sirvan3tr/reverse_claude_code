var YZB = U((GZB) => {
    Object.defineProperty(GZB, "__esModule", {
        value: !0
    });
    GZB.processDetector = void 0;
    var Wa8 = y9(),
        Cg = ZNA(),
        Ka8 = LA("os");
    class BZB {
        detect(A) {
            let Q = {
                [Cg.ATTR_PROCESS_PID]: process.pid,
                [Cg.ATTR_PROCESS_EXECUTABLE_NAME]: process.title,
                [Cg.ATTR_PROCESS_EXECUTABLE_PATH]: process.execPath,
                [Cg.ATTR_PROCESS_COMMAND_ARGS]: [process.argv[0], ...process.execArgv, ...process.argv.slice(1)],
                [Cg.ATTR_PROCESS_RUNTIME_VERSION]: process.versions.node,
                [Cg.ATTR_PROCESS_RUNTIME_NAME]: "nodejs",
                [Cg.ATTR_PROCESS_RUNTIME_DESCRIPTION]: "Node.js"
            };
            if (process.argv.length > 1) Q[Cg.ATTR_PROCESS_COMMAND] = process.argv[1];
            try {
                let B = Ka8.userInfo();
                Q[Cg.ATTR_PROCESS_OWNER] = B.username
            } catch (B) {
                Wa8.diag.debug(`error obtaining process owner: ${B}`)
            }
            return {
                attributes: Q
            }
        }
    }
    GZB.processDetector = new BZB
});
