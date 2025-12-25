var q11 = O(() => {
    hg();
    Za1();
    v0A = class v0A extends Promise {
        constructor(A, Q, B = w11) {
            super((G) => {
                G(null)
            });
            this.responsePromise = Q, this.parseResponse = B, QOA.set(this, void 0), M2(this, QOA, A, "f")
        }
        _thenUnwrap(A) {
            return new v0A(p0(this, QOA, "f"), this.responsePromise, async (Q, B) => Ga1(A(await this.parseResponse(Q, B), B), B.response))
        }
        asResponse() {
            return this.responsePromise.then((A) => A.response)
        }
        async withResponse() {
            let [A, Q] = await Promise.all([this.parse(), this.asResponse()]);
            return {
                data: A,
                response: Q,
                request_id: Q.headers.get("request-id")
            }
        }
        parse() {
            if (!this.parsedPromise) this.parsedPromise = this.responsePromise.then((A) => this.parseResponse(p0(this, QOA, "f"), A));
            return this.parsedPromise
        }
        then(A, Q) {
            return this.parse().then(A, Q)
        } catch (A) {
            return this.parse().catch(A)
        } finally(A) {
            return this.parse().finally(A)
        }
    };
    QOA = new WeakMap
});
