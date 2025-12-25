var BG9 = U((BtY, XL0) => {
    var ybA = {
        single_source_shortest_paths: function(A, Q, B) {
            var G = {},
                Z = {};
            Z[Q] = 0;
            var Y = ybA.PriorityQueue.make();
            Y.push(Q, 0);
            var J, X, I, W, K, V, H, D, F;
            while (!Y.empty()) {
                J = Y.pop(), X = J.value, W = J.cost, K = A[X] || {};
                for (I in K)
                    if (K.hasOwnProperty(I)) {
                        if (V = K[I], H = W + V, D = Z[I], F = typeof Z[I] > "u", F || D > H) Z[I] = H, Y.push(I, H), G[I] = X
                    }
            }
            if (typeof B < "u" && typeof Z[B] > "u") {
                var E = ["Could not find a path from ", Q, " to ", B, "."].join("");
                throw Error(E)
            }
            return G
        },
        extract_shortest_path_from_predecessor_list: function(A, Q) {
            var B = [],
                G = Q,
                Z;
            while (G) B.push(G), Z = A[G], G = A[G];
            return B.reverse(), B
        },
        find_path: function(A, Q, B) {
            var G = ybA.single_source_shortest_paths(A, Q, B);
            return ybA.extract_shortest_path_from_predecessor_list(G, B)
        },
        PriorityQueue: {
            make: function(A) {
                var Q = ybA.PriorityQueue,
                    B = {},
                    G;
                A = A || {};
                for (G in Q)
                    if (Q.hasOwnProperty(G)) B[G] = Q[G];
                return B.queue = [], B.sorter = A.sorter || Q.default_sorter, B
            },
            default_sorter: function(A, Q) {
                return A.cost - Q.cost
            },
            push: function(A, Q) {
                var B = {
                    value: A,
                    cost: Q
                };
                this.queue.push(B), this.queue.sort(this.sorter)
            },
            pop: function() {
                return this.queue.shift()
            },
            empty: function() {
                return this.queue.length === 0
            }
        }
    };
    if (typeof XL0 < "u") XL0.exports = ybA
});
