var kZ1 = U((eC2) => {
    Object.defineProperty(eC2, "__esModule", {
        value: !0
    });
    eC2.FilterStackFactory = eC2.FilterStack = void 0;
    class EW0 {
        constructor(A) {
            this.filters = A
        }
        sendMetadata(A) {
            let Q = A;
            for (let B = 0; B < this.filters.length; B++) Q = this.filters[B].sendMetadata(Q);
            return Q
        }
        receiveMetadata(A) {
            let Q = A;
            for (let B = this.filters.length - 1; B >= 0; B--) Q = this.filters[B].receiveMetadata(Q);
            return Q
        }
        sendMessage(A) {
            let Q = A;
            for (let B = 0; B < this.filters.length; B++) Q = this.filters[B].sendMessage(Q);
            return Q
        }
        receiveMessage(A) {
            let Q = A;
            for (let B = this.filters.length - 1; B >= 0; B--) Q = this.filters[B].receiveMessage(Q);
            return Q
        }
        receiveTrailers(A) {
            let Q = A;
            for (let B = this.filters.length - 1; B >= 0; B--) Q = this.filters[B].receiveTrailers(Q);
            return Q
        }
        push(A) {
            this.filters.unshift(...A)
        }
        getFilters() {
            return this.filters
        }
    }
    eC2.FilterStack = EW0;
    class zW0 {
        constructor(A) {
            this.factories = A
        }
        push(A) {
            this.factories.unshift(...A)
        }
        clone() {
            return new zW0([...this.factories])
        }
        createFilter() {
            return new EW0(this.factories.map((A) => A.createFilter()))
        }
    }
    eC2.FilterStackFactory = zW0
});
