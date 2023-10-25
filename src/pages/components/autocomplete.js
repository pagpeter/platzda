import { useState } from "react";

function Autocomplete({ auto, onChange, value }) {
    const [results, setResults] = useState([]);

    const handler = async (e) => {
        const v = e.target.value;
        onChange({ name: v });
        const r = await auto(v);
        setResults(r);
    };

    return (
        <div>
            <input
                onChange={handler}
                value={value?.name}
                className={`${value?.id ? "text-white" : "text-gray-300"} m-2 bg-blue-800 shadow-xl rounded-xl p-2`}
            ></input>
            <div className={``}>
                {results.map((e) => (
                    <p
                        key={e.id}
                        onClick={() => {
                            onChange(e);
                            setResults([]);
                        }}
                    >
                        {e.name}
                    </p>
                ))}
            </div>
        </div>
    );
}

export default Autocomplete;
