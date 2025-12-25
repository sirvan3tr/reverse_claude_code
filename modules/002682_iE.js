class iE {
    static instance = null;
    status = {
        isAuthenticating: !1,
        output: []
    };
    listeners = new Set;
    static getInstance() {
        if (!iE.instance) iE.instance = new iE;
        return iE.instance
    }
    getStatus() {
        return {
            ...this.status,
            output: [...this.status.output]
        }
    }
    startAuthentication() {
        this.status = {
            isAuthenticating: !0,
            output: []
        }, this.notifyListeners()
    }
    addOutput(A) {
        this.status.output.push(A), this.notifyListeners()
    }
    setError(A) {
        this.status.error = A, this.notifyListeners()
    }
    endAuthentication(A) {
        if (A) this.status = {
            isAuthenticating: !1,
            output: []
        };
        else this.status.isAuthenticating = !1;
        this.notifyListeners()
    }
    subscribe(A) {
        return this.listeners.add(A), () => {
            this.listeners.delete(A)
        }
    }
    notifyListeners() {
        this.listeners.forEach((A) => A(this.getStatus()))
    }
    static reset() {
        if (iE.instance) iE.instance.listeners.clear(), iE.instance = null
    }
}
