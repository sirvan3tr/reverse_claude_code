var OQ0, MQ0, RQ0, _Q0, jQ0, TQ0, PQ0, oP3, SQ0, KBA = (A) => {
        if (!A) return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/;
        return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${A}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`)
    },
    rP3, sP3, tP3, xQ0, eP3, AS3, QS3, BS3, GS3 = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$",
    vQ0, kQ0, bQ0, fQ0, hQ0, _91, gQ0, ZS3, uQ0, vdB = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))",
    mQ0, cQ0 = (A) => {
        let Q = A ? `[\\s\\S]{${A?.minimum??0},${A?.maximum??""}}` : "[\\s\\S]*";
        return new RegExp(`^${Q}$`)
    },
    lQ0, iQ0, nQ0, aQ0, oQ0, rQ0, sQ0, tQ0;
