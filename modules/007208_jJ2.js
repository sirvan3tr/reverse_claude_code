var jJ2 = U((RJ2) => {
    Object.defineProperty(RJ2, "__esModule", {
        value: !0
    });
    RJ2.Buckets = void 0;
    class jJ0 {
        backing;
        indexBase;
        indexStart;
        indexEnd;
        constructor(A = new TJ0, Q = 0, B = 0, G = 0) {
            this.backing = A, this.indexBase = Q, this.indexStart = B, this.indexEnd = G
        }
        get offset() {
            return this.indexStart
        }
        get length() {
            if (this.backing.length === 0) return 0;
            if (this.indexEnd === this.indexStart && this.at(0) === 0) return 0;
            return this.indexEnd - this.indexStart + 1
        }
        counts() {
            return Array.from({
                length: this.length
            }, (A, Q) => this.at(Q))
        }
        at(A) {
            let Q = this.indexBase - this.indexStart;
            if (A < Q) A += this.backing.length;
            return A -= Q, this.backing.countAt(A)
        }
        incrementBucket(A, Q) {
            this.backing.increment(A, Q)
        }
        decrementBucket(A, Q) {
            this.backing.decrement(A, Q)
        }
        trim() {
            for (let A = 0; A < this.length; A++)
                if (this.at(A) !== 0) {
                    this.indexStart += A;
                    break
                } else if (A === this.length - 1) {
                this.indexStart = this.indexEnd = this.indexBase = 0;
                return
            }
            for (let A = this.length - 1; A >= 0; A--)
                if (this.at(A) !== 0) {
                    this.indexEnd -= this.length - A - 1;
                    break
                } this._rotate()
        }
        downscale(A) {
            this._rotate();
            let Q = 1 + this.indexEnd - this.indexStart,
                B = 1 << A,
                G = 0,
                Z = 0;
            for (let Y = this.indexStart; Y <= this.indexEnd;) {
                let J = Y % B;
                if (J < 0) J += B;
                for (let X = J; X < B && G < Q; X++) this._relocateBucket(Z, G), G++, Y++;
                Z++
            }
            this.indexStart >>= A, this.indexEnd >>= A, this.indexBase = this.indexStart
        }
        clone() {
            return new jJ0(this.backing.clone(), this.indexBase, this.indexStart, this.indexEnd)
        }
        _rotate() {
            let A = this.indexBase - this.indexStart;
            if (A === 0) return;
            else if (A > 0) this.backing.reverse(0, this.backing.length), this.backing.reverse(0, A), this.backing.reverse(A, this.backing.length);
            else this.backing.reverse(0, this.backing.length), this.backing.reverse(0, this.backing.length + A);
            this.indexBase = this.indexStart
        }
        _relocateBucket(A, Q) {
            if (A === Q) return;
            this.incrementBucket(A, this.backing.emptyBucket(Q))
        }
    }
    RJ2.Buckets = jJ0;
    class TJ0 {
        _counts;
        constructor(A = [0]) {
            this._counts = A
        }
        get length() {
            return this._counts.length
        }
        countAt(A) {
            return this._counts[A]
        }
        growTo(A, Q, B) {
            let G = Array(A).fill(0);
            G.splice(B, this._counts.length - Q, ...this._counts.slice(Q)), G.splice(0, Q, ...this._counts.slice(0, Q)), this._counts = G
        }
        reverse(A, Q) {
            let B = Math.floor((A + Q) / 2) - A;
            for (let G = 0; G < B; G++) {
                let Z = this._counts[A + G];
                this._counts[A + G] = this._counts[Q - G - 1], this._counts[Q - G - 1] = Z
            }
        }
        emptyBucket(A) {
            let Q = this._counts[A];
            return this._counts[A] = 0, Q
        }
        increment(A, Q) {
            this._counts[A] += Q
        }
        decrement(A, Q) {
            if (this._counts[A] >= Q) this._counts[A] -= Q;
            else this._counts[A] = 0
        }
        clone() {
            return new TJ0([...this._counts])
        }
    }
});
