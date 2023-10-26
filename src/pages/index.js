import { useState } from "react";
import AutocompleteComponent from "./components/autocomplete";
import Connection from "./components/connection";
import utils from "../api-src/utils.js";
import data from "../static/constant";
const autocompleteCache = { ...data.prefilledAutofill };

const ph1 = utils.choice(data.examples);
const ph2 = utils.choice(data.examples);

export default function Home() {
    const [from, setFrom] = useState({ name: "" });
    const [to, setTo] = useState({ name: "" });
    const [connections, setConnections] = useState({});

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
    };

    return (
        <main className={`flex min-h-screen flex-col items-center justify-between `}>
            <div className={`m-14 bg-blue-900 p-14 rounded w-5/6 mx-auto`}>
                <span className={`text-3xl m-3`}>📌 Ich bin in</span>
                <AutocompleteComponent value={from} onChange={setFrom} auto={autocomplete} placeholder={ph1} />
                <span className={`text-3xl m-3`}>und will nach 🎯</span>
                <AutocompleteComponent value={to} onChange={setTo} auto={autocomplete} placeholder={ph2} />

                {from.id && to.id ? (
                    <button
                        className={`py-2 m-2 bg-red-600 shadow-xl rounded lg:w-3/6 w-5/6`}
                        onClick={findConnections}
                    >
                        Verbindung finden 🚝
                    </button>
                ) : null}
            </div>

            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-5/6 gap-7`}>
                {connections?.results?.length ? connections.results.map((c) => <Connection c={c} />) : null}
            </div>
        </main>
    );
}
