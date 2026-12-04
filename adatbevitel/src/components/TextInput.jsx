import { useState } from "react"
export default function TextInput() {
    const [TextInputValue, setTextInputValue] = useState('')

    console.log('current input value:', TextInputValue)

    return(
        <section>
            <h2>Szövegbevitel</h2>
            <label htmlFor="textInput">Text Input: </label>
            <input id="textInput" name="textInput" value={TextInputValue} onChange={(e) => setTextInputValue(e.target.value)} type="text" placeholder="asdfasd"/>
        </section>
    )
}