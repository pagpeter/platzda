const utils = require("../utils").default;

class Search {
    constructor() {
        this.corrId = `${utils.uuid()}_${utils.uuid()}`;
        this.vehicels = ["ICE", "EC_IC", "IR", "REGIONAL", "SBAHN", "BUS", "SCHIFF", "UBAHN", "TRAM", "ANRUFPFLICHTIG"];
    }
    async autocomplete(query) {
        if (!query || !query?.length) throw new Error("Query needs to be a string longer than 0 chars");
        const r = await fetch(`https://www.bahn.de/web/api/reiseloesung/orte?suchbegriff=${query}&typ=ALL&limit=10`, {
            headers: {
                "accept": "application/json",
                "accept-language": "de",
                "cache-control": "no-cache",
                "pragma": "no-cache",
                "sec-ch-ua": '"Google Chrome";v="117", "Not;A=Brand";v="8", "Chromium";v="117"',
                "sec-ch-ua-mobile": "?0",
                "sec-ch-ua-platform": '"macOS"',
                "sec-fetch-dest": "empty",
                "sec-fetch-mode": "cors",
                "sec-fetch-site": "same-origin",
                "x-correlation-id": this.corrId,
                "Referer": "https://www.bahn.de/",
                "Referrer-Policy": "strict-origin-when-cross-origin",
            },
            body: null,
            method: "GET",
        });
        const data = await r.json();
        return data.filter((s) => !utils.isUpper(s.name));
    }

    async connections(from, to, when) {
        if (from?.id) from = from.id;
        if (to?.id) to = to.id;

        if (!from || !to || !when) throw new Error("Missing from, to or when");
        if (typeof when !== "number") throw new Error(`"when" needs to be a unix number`);

        const body = {
            anfrageZeitpunkt: utils.formatTime(when),
            abfahrtsHalt: from,
            ankunftsHalt: to,
            ankunftSuche: "ABFAHRT",
            klasse: "KLASSE_2",
            produktgattungen: this.vehicels,
            reisende: [
                {
                    typ: "ERWACHSENER",
                    ermaessigungen: [{ art: "KEINE_ERMAESSIGUNG", klasse: "KLASSENLOS" }],
                    alter: [],
                    anzahl: 1,
                },
            ],
            rueckfahrtAnfrageFolgt: false,
            schnelleVerbindungen: true,
            sitzplatzOnly: false,
            bikeCarriage: false,
            reservierungsKontingenteVorhanden: false,
        };

        const r = await fetch("https://www.bahn.de/web/api/angebote/fahrplan", {
            headers: {
                "accept": "application/json",
                "accept-language": "de",
                "cache-control": "no-cache",
                "content-type": "application/json; charset=UTF-8",
                "pragma": "no-cache",
                "sec-ch-ua": '"Google Chrome";v="117", "Not;A=Brand";v="8", "Chromium";v="117"',
                "sec-ch-ua-mobile": "?0",
                "sec-ch-ua-platform": '"macOS"',
                "sec-fetch-dest": "empty",
                "sec-fetch-mode": "cors",
                "sec-fetch-site": "same-origin",
                "x-correlation-id": this.corrId,
                "Referer": "https://www.bahn.de/buchung/fahrplan/suche",
                "Referrer-Policy": "strict-origin-when-cross-origin",
            },
            body: JSON.stringify(body),
            method: "POST",
        });

        if (![200, 201].includes(r.status)) {
            console.log(body);
            console.log("ERROR:", r.status, await r.text());
            return { results: [], meta: {}, error: "Status not 200!" };
        }

        const b = await r.json();

        return {
            results: b.verbindungen.map((r) => {
                const res = {
                    from: from,
                    to: to,
                    changesRequired: r.umstiegsAnzahl,
                    id: r.tripId,
                    parts: r.verbindungsAbschnitte.map((v) => {
                        return {
                            id: v.journeyId,
                            vehicle: v.verkehrsmittel.mittelText,
                            stops: v.halte.map((s) => {
                                const t =
                                    utils.parseUnix(s.abfahrtsZeitpunkt) || utils.parseUnix(s.ezAnkunftsZeitpunkt);
                                return {
                                    id: s.id,
                                    name: s.name,
                                    time: t,
                                    actualTime:
                                        utils.parseUnix(s.ezAbfahrtsZeitpunkt) ||
                                        utils.parseUnix(s.ezAnkunftsZeitpunkt) ||
                                        t, // In the rare case that there is no delay!
                                    platform: s.gleis,
                                };
                            }),
                        };
                    }),
                };

                res.startTime = res.parts[0].stops[0].time;
                res.actualStartTime = res.parts[0].stops[0].actualTime;
                res.endTime = res.parts.at(-1).stops.at(-1).time;
                res.actualEndTime = res.parts.at(-1).stops.at(-1).actualTime;
                return res;
            }),
            meta: b.verbindungReference,
        };
    }
}

export default Search;
