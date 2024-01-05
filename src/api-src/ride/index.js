import utils from "../utils";
import parseNuxt from "./parseNuxt";

const parseCarts = (data) => {
    const out = {};
    data.data.parsedDataAndZugfahrt.zugfahrt.zugteile.forEach((t) => {
        t.wagen.forEach((wagen) => {
            let available = 0;
            try {
                available = wagen?.plaetze?.filter((p) => p.status !== 0)?.length;
            } catch {}
            out[wagen.nummer] = {
                type: wagen.wagentyp,
                availableSeats: available,
                totalSeats: wagen?.plaetze?.length,
            };
        });
    });
    out.url = `https://www.bahn.de/web/api/gsd${data.path}`;
    // console.log(data);
    return out;
};

export default class Ride {
    constructor(connection) {
        this.conn = connection;
        console.log("new ride! :", this.conn.from, "-", this.conn.to);
    }
    async getSeats(part = 0) {
        const c = this.conn.parts[part];
        const start = utils.formatTime(c.stops[0].time);
        const end = utils.formatTime(c.stops.at(-1).time);
        // console.log(c);
        const zn = c.vehicle.match(/\d+/g)[0];

        const data = {
            displayinformation: {
                zugbezeichnung: c.vehicle.replace(/ /g, "+"),
                abfahrtsbahnhof: c.stops.at(0).name.replace(/ /g, "+"),
                ankunftsbahnhof: c.stops.at(-1).name.replace(/ /g, "+"),
            },
            buchungskontext: {
                quellSystem: "SIMA",
                buchungsKontextDaten: {
                    zugnummer: zn,
                    zugfahrtKey: `EPA#${zn}_${start.split("T")[0]}`,
                    abfahrtHalt: { locationId: c.stops.at(0).id.match(/L=(.+?)@/)[1], abfahrtZeit: start },
                    ankunftHalt: { locationId: c.stops.at(-1).id.match(/L=(.+?)@/)[1], ankunftZeit: end },
                    servicekategorieCode: "KLASSE_2",
                    serviceKategorie: "SITZPLATZ_KLASSE_2",
                    anzahlReisende: 1,
                    inventarsystem: "EPA",
                    inklusiveLastMinuteReservierung: false,
                    gruppenReservierung: false,
                    kombinationsId: "",
                },
            },
            correlationID: "",
            lang: "de",
            theme: "web",
        };

        // console.log(JSON.stringify(data, null, "\t"));
        // console.log(JSON.stringify(this.conn, null, "\t"));
        // console.log(c.stops.at(0).id.match(/L=(.+?)@/));
        let r;

        const url = `https://www.bahn.de/web/api/gsd/gsd_v3/?data=${encodeURIComponent(JSON.stringify(data))}`;
        console.log("URL:", url);
        try {
            r = await fetch(url, {
                headers: {
                    "accept":
                        "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
                    "accept-language": "en-DE,en-US;q=0.9,en;q=0.8",
                    "cache-control": "no-cache",
                    "pragma": "no-cache",
                    "sec-ch-ua": '"Google Chrome";v="117", "Not;A=Brand";v="8", "Chromium";v="117"',
                    "sec-ch-ua-mobile": "?0",
                    "sec-ch-ua-platform": '"macOS"',
                    "sec-fetch-dest": "document",
                    "sec-fetch-mode": "navigate",
                    "sec-fetch-site": "none",
                    "sec-fetch-user": "?1",
                    "upgrade-insecure-requests": "1",
                    "cookie":
                        "request_consent_v=3; s_ecid=MCMID%7C00584962737935758179028256624475583501; AMCVS_5FA50A5953FB37E50A4C98BC%40AdobeOrg=1; AMCV_5FA50A5953FB37E50A4C98BC%40AdobeOrg=179643557%7CMCIDTS%7C19656%7CMCMID%7C00584962737935758179028256624475583501%7CMCAID%7CNONE%7CMCOPTOUT-1698258148s%7CNONE%7CvVersion%7C5.5.0; s_cc=true; CONSENTMGR=c1:1%7Cc2:0%7Cc3:0%7Cc4:0%7Cc5:0%7Cc6:0%7Cc7:0%7Cc8:0%7Cc9:0%7Cc10:0%7Cc11:0%7Cc12:0%7Cc13:0%7Cc14:0%7Cc15:0%7Cts:1698250951242%7Cconsent:true; iid=2b82d64c-e708-49a9-8fc1-88070fdc5fa1; S_IID=2b82d64c-e708-49a9-8fc1-88070fdc5fa1; QSI_HistorySession=https%3A%2F%2Fwww.bahn.de%2Fbuchung%2Ffahrplan%2Fangebotsauswahl~1698254972563%7Chttps%3A%2F%2Fwww.bahn.de%2Fbuchung%2Ffahrplan%2Fsuche%23sts%3Dtrue%26so%3DBER-%26zo%3DHamburg%2520Hbf%26kl%3D2%26r%3D13%3A16%3AKLASSENLOS%3A1%26soid%3DA%253D1%2540O%253DBER-%2540X%253D13592643%2540Y%253D52675565%2540U%253D80%2540L%253D8013470%2540B%253D1%2540p%253D1698089186%2540%26zoid%3DA%253D1%2540O%253DHamburg%2520Hbf%2540X%253D10006909%2540Y%253D53552733%2540U%253D80%2540L%253D8002549%2540B%253D1%2540p%253D1698089186%2540%26sot%3DST%26zot%3DST%26soei%3D8013470%26zoei%3D8002549%26hd%3D2023-10-25T18%3A54%3A42%26hza%3DD%26ar%3Dfalse%26s%3Dtrue%26d%3Dfalse%26hz%3D%255B%255D%26fm%3Dfalse%26bp%3Dfalse~1698254979110%7Chttps%3A%2F%2Fwww.bahn.de%2Fbuchung%2Ffahrplan%2Fangebotsauswahl~1698254992848%7Chttps%3A%2F%2Fwww.bahn.de%2Fbuchung%2Ffahrplan%2Fsuche%23sts%3Dtrue%26so%3DBER-%26zo%3DHamburg%2520Hbf%26kl%3D2%26r%3D13%3A16%3AKLASSENLOS%3A1%26soid%3DA%253D1%2540O%253DBER-%2540X%253D13592643%2540Y%253D52675565%2540U%253D80%2540L%253D8013470%2540B%253D1%2540p%253D1698089186%2540%26zoid%3DA%253D1%2540O%253DHamburg%2520Hbf%2540X%253D10006909%2540Y%253D53552733%2540U%253D80%2540L%253D8002549%2540B%253D1%2540p%253D1698089186%2540%26sot%3DST%26zot%3DST%26soei%3D8013470%26zoei%3D8002549%26hd%3D2023-10-25T18%3A54%3A42%26hza%3DD%26ar%3Dfalse%26s%3Dtrue%26d%3Dfalse%26hz%3D%255B%255D%26fm%3Dfalse%26bp%3Dfalse~1698255009669; utag_main=v_id:018b67a4fd4d0004a7c4bf01e26a05075001406d00c48$_sn:2$_se:13$_ss:0$_st:1698257137330$vapi_domain:bahn.de$ses_id:1698254964534%3Bexp-session$_pn:1%3Bexp-session; TS01309da6=0144e11a91e4ad8b01f619f151ae437c328ad506bb315f1d402518fb7ac4904e33ee2fa40daca7f215268da8e44538b9e934c4b4c4",
                },
                referrerPolicy: "strict-origin-when-cross-origin",
                body: null,
                method: "GET",
            });
        } catch (e) {
            console.log(e);
            // console.log(r);
            // return e.message;
            throw new Error("Could not make HTTP Request");
        }

        console.log(r.status);
        if (r.status !== 200) {
            // console.log(await r.text());
            console.error("Error getting ride!", r.status);
            throw new Error(`Could not get data: response not 200 (${r.status})`);
            return;
        }

        const raw = JSON.parse((await r.text()).split(`data-ssr="true">`)[1].split("</script>")[0]);
        const parsed = parseNuxt(raw);
        const out = parseCarts(parsed);
        console.log(out);
        return out;
    }
}
