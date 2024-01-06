import { useState } from "react";
import utils from "../../api-src/utils";

function Autocomplete({ auto, onChange, value, placeholder }) {
    const [results, setResults] = useState([]);

    const handler = async (e) => {
        const v = e.target.value;
        onChange({ name: v });
        const r = await auto(v);
        setResults(r);
    };

    return (
        <div class="m-5 my-7">
            <input
                onChange={handler}
                value={value?.name}
                placeholder={placeholder}
                className={`w-full bg-gradient-to-r from-cyan-500 to-teal-500 p-3 ${
                    results.length ? "rounded-t-lg" : "rounded-lg"
                }  placeholder-gray-100 text-bold shadow-lg focus:shadow-xl`}
            ></input>
            <div className={`text-left bg-gradient-to-r from-cyan-700 to-teal-700 rounded-b-lg shadow-lg`}>
                {results.map((e) => (
                    <p
                        className="px-3 py-1 pointer-cursor"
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
