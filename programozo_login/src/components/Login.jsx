import { useState } from "react";
export default function Login() {

    const [formData, setFormData] = useState({
        login: {
            username: "",
            password: "",
        },
        gender: "",
        skills: [],
        fruit: "apple",
        comment: ""
    })

    function handleLoginChange(e) {
        const {name, value} = e.target;
        setFormData(prev => ({
            ...prev, login: {...prev.login, [name]: value}
        }))
    }

    function handleChange(e) {
        const { name, value, type, checked } = e.target;

        setFormData(prev => ({...prev, [name]: type === "checkbox" ? checked : value }))
    }

    function handleSkill(e) {
        const { value, checked } = e.target;

        setFormData(prev => ({...prev, skills: checked ? [...prev.skills, value] : prev.skills.filter(h => h !== value)}))
    }

    function handleSubmit(e) {
        e.preventDefault()
        console.log(formData)
    }

    return (
        <div className="form-container">
            <form action="#" method="POST">

                <fieldset>
                    <legend>Login</legend>
                    <label className="label-block" htmlFor="username">Username*</label>
                    <input type="text" id="username" name="username" value={formData.login.username} onChange={handleLoginChange}/>

                    <label className="label-block" htmlFor="password">Password*</label>
                    <input type="password" id="password" name="password" value={formData.login.password} onChange={handleLoginChange}/>
                </fieldset>

                <fieldset>
                    <legend>Gender*</legend>
                    <div className="inline-group">
                        <label><input type="radio" name="gender" value="male" checked={formData.gender === "male"} onChange={handleChange}/> Male</label>
                        <label><input type="radio" name="gender" value="female" checked={formData.gender === "female"} onChange={handleChange} /> Female</label>
                    </div>
                </fieldset>

                <fieldset>
                    <legend>Programming Skill</legend>
                    <div className="inline-group">
                        <label><input type="checkbox" name="skill" value="java" checked={formData.skills.includes("java")} onChange={handleSkill} /> Java</label>
                        <label><input type="checkbox" name="skill" value="cpp" checked={formData.skills.includes("cpp")} onChange={handleSkill} /> C++</label>
                        <label><input type="checkbox" name="skill" value="csharp" checked={formData.skills.includes("csharp")} onChange={handleSkill} /> C#</label>
                    </div>
                </fieldset>

                <fieldset>
                    <legend>Fruit</legend>
                    <label htmlFor="fruit">Choose a fruit: </label>
                    <select id="fruit" name="fruit" value={formData.fruit} onChange={handleChange}>
                        <option value="apple">Apple</option>
                        <option value="banana">Banana</option>
                        <option value="orange">Orange</option>
                    </select>
                </fieldset>

                <textarea name="comment" placeholder="Enter your comment here" value={formData.comment} onChange={handleChange}/>

                <div className="button-group">
                    <input type="submit" value="SEND" onClick={handleSubmit}/>
                    <input type="reset" value="RESET" />
                </div>

            </form>
        </div>
    )
}