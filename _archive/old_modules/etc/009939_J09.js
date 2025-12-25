var J09 = O(() => {
    $Q7 = /^(\d+)(th|st|nd|rd)?/i, UQ7 = /\d+/i, wQ7 = {
        narrow: /^(b|a)/i,
        abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
        wide: /^(before christ|before common era|anno domini|common era)/i
    }, qQ7 = {
        any: [/^b/i, /^(a|c)/i]
    }, NQ7 = {
        narrow: /^[1234]/i,
        abbreviated: /^q[1234]/i,
        wide: /^[1234](th|st|nd|rd)? quarter/i
    }, LQ7 = {
        any: [/1/i, /2/i, /3/i, /4/i]
    }, OQ7 = {
        narrow: /^[jfmasond]/i,
        abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
        wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
    }, MQ7 = {
        narrow: [/^j/i, /^f/i, /^m/i, /^a/i, /^m/i, /^j/i, /^j/i, /^a/i, /^s/i, /^o/i, /^n/i, /^d/i],
        any: [/^ja/i, /^f/i, /^mar/i, /^ap/i, /^may/i, /^jun/i, /^jul/i, /^au/i, /^s/i, /^o/i, /^n/i, /^d/i]
    }, RQ7 = {
        narrow: /^[smtwf]/i,
        short: /^(su|mo|tu|we|th|fr|sa)/i,
        abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
        wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
    }, _Q7 = {
        narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
        any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
    }, jQ7 = {
        narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
        any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
    }, TQ7 = {
        any: {
            am: /^a/i,
            pm: /^p/i,
            midnight: /^mi/i,
            noon: /^no/i,
            morning: /morning/i,
            afternoon: /afternoon/i,
            evening: /evening/i,
            night: /night/i
        }
    }, Y09 = {
        ordinalNumber: Z09({
            matchPattern: $Q7,
            parsePattern: UQ7,
            valueCallback: (A) => parseInt(A, 10)
        }),
        era: bDA({
            matchPatterns: wQ7,
            defaultMatchWidth: "wide",
            parsePatterns: qQ7,
            defaultParseWidth: "any"
        }),
        quarter: bDA({
            matchPatterns: NQ7,
            defaultMatchWidth: "wide",
            parsePatterns: LQ7,
            defaultParseWidth: "any",
            valueCallback: (A) => A + 1
        }),
        month: bDA({
            matchPatterns: OQ7,
            defaultMatchWidth: "wide",
            parsePatterns: MQ7,
            defaultParseWidth: "any"
        }),
        day: bDA({
            matchPatterns: RQ7,
            defaultMatchWidth: "wide",
            parsePatterns: _Q7,
            defaultParseWidth: "any"
        }),
        dayPeriod: bDA({
            matchPatterns: jQ7,
            defaultMatchWidth: "any",
            parsePatterns: TQ7,
            defaultParseWidth: "any"
        })
    }
});
