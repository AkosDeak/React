
import { useState } from "react";

export default function CheckboxInput() {
    const [kedvenc, setkedvenc] = useState([]);

    const handlekedvencChange = (e) => {
        const { value, checked } = e.target;

        if (checked) {
            setkedvenc(prev => [...prev, value]);
        } else {
            setkedvenc(prev => prev.filter(item => item !== value));
        }
    };

    return (
        <section>
            <h2>Jelölőnégyzet (checkbox)</h2>
            <p>Kedvenc gyümölcs</p>

            {["alma", "banán", "cseresznye", "málna", "szilva"].map((gyumolcs) => (
                <label key={gyumolcs}>
                    <input
                        type="checkbox"
                        name="gyumolcs"
                        value={gyumolcs}
                        checked={kedvenc.includes(gyumolcs)}
                        onChange={handlekedvencChange}
                    />
                    {gyumolcs}
                </label>
            ))}

            <p>Kiválasztott gyümölcsök: {kedvenc.join(", ")}</p>
        </section>
    );
}
