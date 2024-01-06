import { useState } from "react";
import AutocompleteComponent from "./components/autocomplete";
import Connection from "./components/connection";
import DetailedConnection from "./components/detailedConnection";
import utils from "../api-src/utils.js";
import data from "../static/constant";
const autocompleteCache = { ...data.prefilledAutofill };
const rideDataCache = {};

const ph1 = utils.choice(data.examples);
const ph2 = utils.choice(data.examples);

export default function Home() {
    const [from, setFrom] = useState({ name: "" });
    const [to, setTo] = useState({ name: "" });
    const [connections, setConnections] = useState({});
    const [chosenConnection, setChosenConnection] = useState({});

    const getRideData = async (conn) => {
        const id = `${conn.startTime}${conn.endTime}${conn.id}${conn.from}${conn.to}`;
        if (rideDataCache[id]) return rideDataCache[id];
        const r = await fetch("/api/ride", {
            method: "POST",
            body: JSON.stringify(conn),
            headers: { "content-type": "application/json" },
        });
        const j = await r.json();
        rideDataCache[id] = j;
        return j;
    };

    const autocomplete = async (q) => {
        setConnections({});
        if (q in autocompleteCache) return autocompleteCache[q];
        if (q.length < 3) return [];
        const res = await fetch(`/api/autocomplete?q=${q}`);
        const r = await res.json();
        autocompleteCache[q] = r.result;
        return r.result;
    };

    const findConnections = async () => {
        setConnections({});
        if (!from.id || !to.id) return console.log("No to/from!");
        const res = await fetch(`/api/connections?from=${from.id}&to=${to.id}`);
        const r = await res.json();

        setConnections(r);
        setChosenConnection({});
    };

    const choseConnection = async (conn) => {
        setChosenConnection(conn);
        console.log("chosenConnection:", chosenConnection, conn);
    };

    return (
        <main className={`min-h-screen bg-gray-50 text-black`}>
            <h1 className="pl-10 py-8 text-4xl font-black">PlatzDa!</h1>
            <div className={`bg-gradient-to-r from-cyan-400 to-teal-400 p-8 text-white text-center shadow`}>
                <span className={`text-3xl m-3 font-light font-serif`}>Wo bist du gerade?</span>
                <AutocompleteComponent value={from} onChange={setFrom} auto={autocomplete} placeholder={ph1} />
                <span className={`text-3xl m-3 font-light font-serif`}>Wohin geht die Reise?</span>
                <AutocompleteComponent value={to} onChange={setTo} auto={autocomplete} placeholder={ph2} />

                {from.id && to.id ? (
                    <button
                        className={`py-2 m-2 bg-gradient-to-r hover:bg-gradient-to-l from-cyan-500 to-teal-500 p-3 px-10 text-lg shadow-lg hover:shadow-xl rounded-xl`}
                        onClick={findConnections}
                    >
                        Meine Verbindung finden
                    </button>
                ) : null}
            </div>

            <div className=" ">
                <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-5/6 gap-7 mt-7 mx-auto`}>
                    {connections?.results?.length && !chosenConnection.id
                        ? connections.results.map((c) => <Connection c={c} onClick={() => choseConnection(c)} />)
                        : null}
                </div>
                <div className={`p-14 rounded w-5/6 mx-auto`}>
                    {chosenConnection.id ? (
                        <DetailedConnection
                            c={chosenConnection}
                            onClick={getRideData}
                            back={() => choseConnection({})}
                        />
                    ) : null}
                </div>
            </div>
        </main>
    );
}
