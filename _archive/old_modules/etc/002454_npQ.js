var npQ = U((W1G, ipQ) => {
    var {
        staticPropertyDescriptors: BZA,
        readOperation: doA,
        fireAProgressEvent: cpQ
    } = ppQ(), {
        kState: G1A,
        kError: lpQ,
        kResult: poA,
        kEvents: r7,
        kAborted: SK8
    } = eh1(), {
        webidl: WZ
    } = BF(), {
        kEnumerableProperty: fU
    } = N3();
    class mG extends EventTarget {
        constructor() {
            super();
            this[G1A] = "empty", this[poA] = null, this[lpQ] = null, this[r7] = {
                loadend: null,
                error: null,
                abort: null,
                load: null,
                progress: null,
                loadstart: null
            }
        }
        readAsArrayBuffer(A) {
            WZ.brandCheck(this, mG), WZ.argumentLengthCheck(arguments, 1, "FileReader.readAsArrayBuffer"), A = WZ.converters.Blob(A, {
                strict: !1
            }), doA(this, A, "ArrayBuffer")
        }
        readAsBinaryString(A) {
            WZ.brandCheck(this, mG), WZ.argumentLengthCheck(arguments, 1, "FileReader.readAsBinaryString"), A = WZ.converters.Blob(A, {
                strict: !1
            }), doA(this, A, "BinaryString")
        }
        readAsText(A, Q = void 0) {
            if (WZ.brandCheck(this, mG), WZ.argumentLengthCheck(arguments, 1, "FileReader.readAsText"), A = WZ.converters.Blob(A, {
                    strict: !1
                }), Q !== void 0) Q = WZ.converters.DOMString(Q, "FileReader.readAsText", "encoding");
            doA(this, A, "Text", Q)
        }
        readAsDataURL(A) {
            WZ.brandCheck(this, mG), WZ.argumentLengthCheck(arguments, 1, "FileReader.readAsDataURL"), A = WZ.converters.Blob(A, {
                strict: !1
            }), doA(this, A, "DataURL")
        }
        abort() {
            if (this[G1A] === "empty" || this[G1A] === "done") {
                this[poA] = null;
                return
            }
            if (this[G1A] === "loading") this[G1A] = "done", this[poA] = null;
            if (this[SK8] = !0, cpQ("abort", this), this[G1A] !== "loading") cpQ("loadend", this)
        }
        get readyState() {
            switch (WZ.brandCheck(this, mG), this[G1A]) {
                case "empty":
                    return this.EMPTY;
                case "loading":
                    return this.LOADING;
                case "done":
                    return this.DONE
            }
        }
        get result() {
            return WZ.brandCheck(this, mG), this[poA]
        }
        get error() {
            return WZ.brandCheck(this, mG), this[lpQ]
        }
        get onloadend() {
            return WZ.brandCheck(this, mG), this[r7].loadend
        }
        set onloadend(A) {
            if (WZ.brandCheck(this, mG), this[r7].loadend) this.removeEventListener("loadend", this[r7].loadend);
            if (typeof A === "function") this[r7].loadend = A, this.addEventListener("loadend", A);
            else this[r7].loadend = null
        }
        get onerror() {
            return WZ.brandCheck(this, mG), this[r7].error
        }
        set onerror(A) {
            if (WZ.brandCheck(this, mG), this[r7].error) this.removeEventListener("error", this[r7].error);
            if (typeof A === "function") this[r7].error = A, this.addEventListener("error", A);
            else this[r7].error = null
        }
        get onloadstart() {
            return WZ.brandCheck(this, mG), this[r7].loadstart
        }
        set onloadstart(A) {
            if (WZ.brandCheck(this, mG), this[r7].loadstart) this.removeEventListener("loadstart", this[r7].loadstart);
            if (typeof A === "function") this[r7].loadstart = A, this.addEventListener("loadstart", A);
            else this[r7].loadstart = null
        }
        get onprogress() {
            return WZ.brandCheck(this, mG), this[r7].progress
        }
        set onprogress(A) {
            if (WZ.brandCheck(this, mG), this[r7].progress) this.removeEventListener("progress", this[r7].progress);
            if (typeof A === "function") this[r7].progress = A, this.addEventListener("progress", A);
            else this[r7].progress = null
        }
        get onload() {
            return WZ.brandCheck(this, mG), this[r7].load
        }
        set onload(A) {
            if (WZ.brandCheck(this, mG), this[r7].load) this.removeEventListener("load", this[r7].load);
            if (typeof A === "function") this[r7].load = A, this.addEventListener("load", A);
            else this[r7].load = null
        }
        get onabort() {
            return WZ.brandCheck(this, mG), this[r7].abort
        }
        set onabort(A) {
            if (WZ.brandCheck(this, mG), this[r7].abort) this.removeEventListener("abort", this[r7].abort);
            if (typeof A === "function") this[r7].abort = A, this.addEventListener("abort", A);
            else this[r7].abort = null
        }
    }
    mG.EMPTY = mG.prototype.EMPTY = 0;
    mG.LOADING = mG.prototype.LOADING = 1;
    mG.DONE = mG.prototype.DONE = 2;
    Object.defineProperties(mG.prototype, {
        EMPTY: BZA,
        LOADING: BZA,
        DONE: BZA,
        readAsArrayBuffer: fU,
        readAsBinaryString: fU,
        readAsText: fU,
        readAsDataURL: fU,
        abort: fU,
        readyState: fU,
        result: fU,
        error: fU,
        onloadstart: fU,
        onprogress: fU,
        onload: fU,
        onabort: fU,
        onerror: fU,
        onloadend: fU,
        [Symbol.toStringTag]: {
            value: "FileReader",
            writable: !1,
            enumerable: !1,
            configurable: !0
        }
    });
    Object.defineProperties(mG, {
        EMPTY: BZA,
        LOADING: BZA,
        DONE: BZA
    });
    ipQ.exports = {
        FileReader: mG
    }
});
