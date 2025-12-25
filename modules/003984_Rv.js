var Rv = O(() => {
    hg();
    xC();
    Za1();
    q11();
    R0A();
    Ya1 = class Ya1 {
        constructor(A, Q, B, G) {
            N11.set(this, void 0), M2(this, N11, A, "f"), this.options = G, this.response = Q, this.body = B
        }
        hasNextPage() {
            if (!this.getPaginatedItems().length) return !1;
            return this.nextPageRequestOptions() != null
        }
        async getNextPage() {
            let A = this.nextPageRequestOptions();
            if (!A) throw new U2("No next page expected; please check `.hasNextPage()` before calling `.getNextPage()`.");
            return await p0(this, N11, "f").requestAPIList(this.constructor, A)
        }
        async * iterPages() {
            let A = this;
            yield A;
            while (A.hasNextPage()) A = await A.getNextPage(), yield A
        }
        async * [(N11 = new WeakMap, Symbol.asyncIterator)]() {
            for await (let A of this.iterPages()) for (let Q of A.getPaginatedItems()) yield Q
        }
    };
    L11 = class L11 extends v0A {
        constructor(A, Q, B) {
            super(A, Q, async (G, Z) => new B(G, Z.response, await w11(G, Z), Z.options))
        }
        async * [Symbol.asyncIterator]() {
            let A = await this;
            for await (let Q of A) yield Q
        }
    };
    NT = class NT extends Ya1 {
        constructor(A, Q, B, G) {
            super(A, Q, B, G);
            this.data = B.data || [], this.has_more = B.has_more || !1, this.first_id = B.first_id || null, this.last_id = B.last_id || null
        }
        getPaginatedItems() {
            return this.data ?? []
        }
        hasNextPage() {
            if (this.has_more === !1) return !1;
            return super.hasNextPage()
        }
        nextPageRequestOptions() {
            if (this.options.query?.before_id) {
                let Q = this.first_id;
                if (!Q) return null;
                return {
                    ...this.options,
                    query: {
                        ...rA1(this.options.query),
                        before_id: Q
                    }
                }
            }
            let A = this.last_id;
            if (!A) return null;
            return {
                ...this.options,
                query: {
                    ...rA1(this.options.query),
                    after_id: A
                }
            }
        }
    };
    BOA = class BOA extends Ya1 {
        constructor(A, Q, B, G) {
            super(A, Q, B, G);
            this.data = B.data || [], this.has_more = B.has_more || !1, this.next_page = B.next_page || null
        }
        getPaginatedItems() {
            return this.data ?? []
        }
        hasNextPage() {
            if (this.has_more === !1) return !1;
            return super.hasNextPage()
        }
        nextPageRequestOptions() {
            let A = this.next_page;
            if (!A) return null;
            return {
                ...this.options,
                query: {
                    ...rA1(this.options.query),
                    page: A
                }
            }
        }
    }
});

