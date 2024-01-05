import utils from "../../api-src/utils.js";
import { useState } from "react";

export default function DetailedConnection({ c, back, onClick }) {
    const [rideData, setRideData] = useState("Loading...");

    try {
        onClick(c)?.then((r) => {
            const data = { carts: [], url: "" };
            Object.entries(r).forEach(([k, v]) => {
                if (k === "url") data.url = v;
                else data.carts.push({ cart: k, ...v });
            });
            setRideData(data);
        });
    } catch (e) {
        console.error(e);
    }
    return (
        <div className={`bg-green-800 hover:bg-green-700 rounded shadow-xl h-full w-full p-5`}>
            <button onClick={back} className="text-gray-400">{`<`}</button>
            <div>
                <h1 className={`text-xl my-2`}>Um {utils.cleanTime(c?.startTime)} Uhr</h1>
                <h2>· {c?.changesRequired === 0 ? "Kein Mal" : `${c?.changesRequired}x`} umsteigen</h2>
                {c?.parts?.map((part) => (
                    <h2 className={`ml-10`}>
                        · Um {utils.cleanTime(part.stops[0].actualTime)} Uhr mit {part.vehicle} nach
                        {` ${part.stops.at(-1).name} (Gleis ${part.stops[0].platform})`}
                    </h2>
                ))}
                <h2>· Ankunft um {utils.cleanTime(c?.actualEndTime)}</h2>
                <h1 className={`text-xl my-2`}>Auslastung</h1>
                {rideData.carts && !rideData.error
                    ? rideData.carts.map((c) =>
                          c.totalSeats ? (
                              <h2>
                                  Wagen {c.cart}: {c.availableSeats}/{c.totalSeats} frei (
                                  {Math.round((c.availableSeats / c.totalSeats) * 100)}%)
                              </h2>
                          ) : (
                              <h2>Wagen {c.cart}: 1. Klasse</h2>
                          ),
                      )
                    : rideData}
                <p className="mt-2 text-sm">
                    {rideData.url ? (
                        <a href={rideData.url} target="_blank" rel="noreferrer noopener">
                            Bahn.de
                        </a>
                    ) : null}
                </p>
            </div>
        </div>
    );
}
