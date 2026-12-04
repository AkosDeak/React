import { useState } from "react"

export default function Login() {

    const [formData, setFormData] = useState({
        username: "",
        password: "",
        city: "",
        server: "",
        role: "",
        single: []
    })

    const handleChange = (e) => {

        const { name, type, value, checked } = e.target;
        
        setFormData(prev => ({...prev, [name]: type === "checkbox" ? checked : value}));

    }

    const handleSingleChange = (e) => {
        
        const { value, checked } = e.target;

        setFormData(prev => ({...prev, single: checked ? [...prev.single, value] : prev.single.filter(h => h !== value)}))

    }

    const hanleSubmit = (e) => {
        e.preventDefault()
        console.log(formData)
    }

    return (
        <div className="container">
            <h1>Novell Services Login</h1>

            <form action="#" method="post">

                <div className="form-row">
                    <div className="label-col">Username:</div>
                    <div className="input-col">
                        <input type="text" name="username" value={formData.username} onChange={handleChange}/>
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Password:</div>
                    <div className="input-col">
                        <input type="password" name="password" value={formData.password} onChange={handleChange}/>
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">City of<br/>Employment:</div>
                    <div className="input-col">
                        <input type="text" name="city" value={formData.city} onChange={handleChange}/>
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col" style={{ paddingTop: "5px" }}>Web server:</div>
                    <div className="input-col">
                        <select name="server" value={formData.server} onChange={handleChange}>
                            <option value="">-- Choose a server --</option>
                            <option value="server1">Server 1</option>
                            <option value="server2">Server 2</option>
                        </select>
                    </div>
                </div>

                <br/>

                <div className="form-row split-layout">
                    <div className="label-col">Please specify<br/>your role:</div>
                    <div className="input-col radio-group">
                        <label><input type="radio" name="role" value="admin" checked={formData.role === "admin"} onChange={handleChange}/> Admin</label>
                        <label><input type="radio" name="role" value="engineer" checked={formData.role === "engineer"} onChange={handleChange}/> Engineer</label>
                        <label><input type="radio" name="role" value="manager" checked={formData.role === "manager"} onChange={handleChange}/> Manager</label>
                        <label><input type="radio" name="role" value="guest" checked={formData.role === "guest"} onChange={handleChange}/> Guest</label>
                    </div>
                </div>

                <br/>

                <div className="form-row split-layout">
                    <div className="label-col">Single Sign-on<br/>to the following</div>
                    <div className="input-col checkbox-group">
                        <label><input type="checkbox" name="mail" value="mail" checked={formData.single.includes("mail")} onChange={handleSingleChange}/> Mail</label>
                        <label><input type="checkbox" name="payroll" value="payroll" checked={formData.single.includes("payroll")} onChange={handleSingleChange}/> Payroll</label>
                        <label><input type="checkbox" name="selfservice" value="selfservice" checked={formData.single.includes("selfservice")} onChange={handleSingleChange}/> Self-service</label>
                    </div>
                </div>

                <div className="button-row">
                    <input type="submit" value="Login" onClick={hanleSubmit}/>
                    <input type="reset" value="Reset"/>
                </div>
            </form>
        </div>
    )

    
};