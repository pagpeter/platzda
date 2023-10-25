import { useState } from "react";
import AutocompleteComponent from "./components/autocomplete";

// const [to, setTo] = useState("");
const autocompleteCache = {};

export default function Home() {
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [stations, setStations] = useState([]);

    const autocomplete = async (q) => {
        if (q.length < 3) return setStations([]);
        if (q in autocompleteCache) return setStations(autocompleteCache[q]);
        console.log(q, "not cached, requesting");
        const res = await fetch(`/api/autocomplete?q=${q}`);
        const r = await res.json();
        autocompleteCache[q] = r.result;
        console.log(q, autocompleteCache);
        setStations(r.result);
    };

    let completeTimeout;
    const handleFrom = async (e) => {
        setFrom(e.target.value);
        clearTimeout(completeTimeout);
        completeTimeout = setTimeout(() => autocomplete(e.target.value), 200);
    };
    const handleTo = async (e) => {
        setTo(e.target.value);
        clearTimeout(completeTimeout);
        completeTimeout = setTimeout(() => autocomplete(e.target.value), 200);
    };
    return (
        <main className={`flex min-h-screen flex-col items-center justify-between p-24`}>
            <div className={`m-10 bg-blue-900 p-5 rounded-xl`}>
                <span>I am travelling from</span>
                <AutocompleteComponent />
                {/* <input value={from} onChange={handleFrom} className={`text-black m-2`}></input> */}
                <span>to</span>
                <input value={to} onChange={handleTo} className={`text-black m-2`}></input>
            </div>
            <div>
                {stations.map((s) => (
                    <p>{s.name}</p>
                ))}
            </div>
        </main>
    );
}
