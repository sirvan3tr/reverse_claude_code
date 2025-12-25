function NK9() {
    if (_FA) clearInterval(_FA), _FA = null;
    if (jFA) process.removeListener("beforeExit", jFA), jFA = null
}
