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
        <div>
            <input
                onChange={handler}
                value={value?.name}
                placeholder={placeholder}
                className={`${
                    value?.id ? "text-white" : "text-gray-300"
                } m-2 bg-blue-800 shadow-xl rounded p-2 lg:w-3/6 w-5/6 `}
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
