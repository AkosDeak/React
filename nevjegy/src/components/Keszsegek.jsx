export default function Keszsegek({keszsegek}) {

    return(
        <div className="kartya" style={{display: 'flex', gap: 8, flexWrap: 'wrap', listStyle: 'none'}}>
            <h5>Készségeim</h5>
            <ul>
                {keszsegek.keszseg.map((keszsegnev,index) => {
                    return(
                        <li key = {index}>{keszsegnev}</li>
                    )
                })} 
            </ul>
        </div>
    )
}