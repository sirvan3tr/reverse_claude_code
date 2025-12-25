class jRA {
    constructor(A, Q) {
        this.proxyUrl = A || "", this.customAgentOptions = Q || {}
    }
    async sendGetRequestAsync(A, Q, B) {
        if (this.proxyUrl) return RkB(A, this.proxyUrl, AJ.GET, Q, this.customAgentOptions, B);
        else return _kB(A, AJ.GET, Q, this.customAgentOptions, B)
    }
    async sendPostRequestAsync(A, Q) {
        if (this.proxyUrl) return RkB(A, this.proxyUrl, AJ.POST, Q, this.customAgentOptions);
        else return _kB(A, AJ.POST, Q, this.customAgentOptions)
    }
}
