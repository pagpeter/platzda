import { useState } from "react";
import AutocompleteComponent from "./components/autocomplete";
import utils from "../api-src/utils";

const cleanTime = (unix) => utils.formatTime(unix).split("T")[1].replace(/:00$/, "");

const autocompleteCache = {};

export default function Home() {
    const [from, setFrom] = useState({ name: "" });
    const [to, setTo] = useState({ name: "" });
    const [connections, setConnections] = useState({});

    const autocomplete = async (q) => {
        setConnections({});
        if (q.length < 3) return [];
        if (q in autocompleteCache) return autocompleteCache[q];
        const res = await fetch(`/api/autocomplete?q=${q}`);
        const r = await res.json();
        autocompleteCache[q] = r.result;
        return r.result;
    };

    const findConnections = async () => {
        if (!from.id || !to.id) return console.log("No to/from!");
        const res = await fetch(`/api/connections?from=${from.id}&to=${to.id}`);
        const r = await res.json();
        setConnections(r);
    };

    return (
        <main className={`flex min-h-screen flex-col items-center justify-between `}>
            <div className={`m-14 bg-blue-900 p-14 rounded `}>
                <span className={`text-3xl`}>📌 Ich bin in</span>
                <AutocompleteComponent value={from} onChange={setFrom} auto={autocomplete} />
                <span className={`text-3xl`}>und will nach 🎯</span>
                <AutocompleteComponent value={to} onChange={setTo} auto={autocomplete} />

                {from.id && to.id ? (
                    <button className={`p-3 m-3 bg-red-600 shadow-xl rounded`} onClick={findConnections}>
                        Verbindung finden 🚝
                    </button>
                ) : null}
            </div>

            <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4`}>
                {connections?.results?.length
                    ? connections.results.map((c) => (
                          <div className={`bg-green-800 hover:bg-green-700 p-5 m-5 rounded shadow-xl`} key={c.id}>
                              <h1 className={`text-xl`}>Um {cleanTime(c.startTime)} Uhr</h1>
                              <h2>{c.changesRequired === 0 ? "Kein Mal" : `${c.changesRequired}x`} umsteigen</h2>
                              <h2>Auf Gleis {c.parts[0].stops[0].platform}</h2>
                              <h2>Mit: {c.parts.map((e) => e.vehicle).join(", ")}</h2>
                              <h2>Ankunft um {cleanTime(c.actualEndTime)}</h2>
                          </div>
                      ))
                    : null}
            </div>
        </main>
    );
}
