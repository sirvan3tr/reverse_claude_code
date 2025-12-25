var Wu2 = U((KnZ, Iu2) => {
    Iu2.exports = function(Q) {
        var B = 0,
            G = Q.length,
            Z = 0,
            Y;
        while (Z < G)
            if (B++, Y = Q.charCodeAt(Z++), Y >= 55296 && Y <= 56319 && Z < G) {
                if (Y = Q.charCodeAt(Z), (Y & 64512) == 56320) Z++
            } return B
    }
});
