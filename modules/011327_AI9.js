async function AI9() {
    if (!Hd()) return;
    if (await $X("tengu_session_memory")) {
        let A = await iy("tengu_sm_config", {}),
            Q = {
                minimumMessageTokensToInit: A.minimumMessageTokensToInit && A.minimumMessageTokensToInit > 0 ? A.minimumMessageTokensToInit : IyA.minimumMessageTokensToInit,
                minimumTokensBetweenUpdate: A.minimumTokensBetweenUpdate && A.minimumTokensBetweenUpdate > 0 ? A.minimumTokensBetweenUpdate : IyA.minimumTokensBetweenUpdate,
                toolCallsBetweenUpdates: A.toolCallsBetweenUpdates && A.toolCallsBetweenUpdates > 0 ? A.toolCallsBetweenUpdates : IyA.toolCallsBetweenUpdates
            };
        tj2(Q), zX1(tG7)
    }
}

