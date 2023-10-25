const Search = require("./search");
const Ride = require("./ride");

const main = async () => {
    const s = new Search();

    const to = (await s.autocomplete("hamburg"))[0];
    const from = (await s.autocomplete("berlin"))[0];

    const connections = await s.connections(from, to, Date.now());

    console.log(`${from.name} --> ${to.name} (Jetzt)`);
    // connections.results.forEach((c) => {
    //     console.log("\n-------\n");
    //     console.log(`Umstiege: ${c.changesRequired}`);
    //     const p = c.parts[0];
    //     console.log(
    //         `${p.vehicle}: ${p.stops.length} halte, ${new Date(p.stops[0].actualTime)} - ${new Date(
    //             p.stops.at(-1).actualTime,
    //         )}`,
    //     );
    // });

    console.log("Benutze die erste route!");
    const r = new Ride(connections.results[1]);
    await r.getSeats();
};

(async () => await main())();
