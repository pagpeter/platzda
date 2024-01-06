import utils from "../../api-src/utils.js";
import { useState } from "react";

export default function DetailedConnection({ c, back, onClick }) {
    const [rideData, setRideData] = useState("Loading...");

    try {
        onClick(c)?.then((r) => {
            const data = { carts: [], url: "" };
            Object.entries(r).forEach(([k, v]) => {
                if (k === "url") data.url = v;
                else
                    data.carts.push({
                        cart: k,
                        ...v,
                        percentage: Math.round((v.availableSeats / v.totalSeats) * 100) || 0,
                    });
            });
            setRideData(data);
        });
    } catch (e) {
        console.error(e);
    }

    const getCartColor = (cart) => {
        if (cart.percentage === 0) return "bg-red-500";
        if (cart.percentage < 15) return "bg-red-300";
        if (cart.percentage < 50) return "bg-yellow-500";
        if (cart.percentage < 75) return "bg-green-300";
        else return "bg-green-500";
    };

    return (
        <div className={`bg-gradient-to-t from-cyan-300 to-teal-300 rounded shadow-xl h-full w-full p-5`}>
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
                    ? rideData.carts.map((c) => (
                          <div className={`p-4 ${getCartColor(c)}`}>
                              <span>
                                  {c.cart} ({c.availableSeats} Frei)
                              </span>
                          </div>
                      ))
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
