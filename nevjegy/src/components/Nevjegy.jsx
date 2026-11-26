export default function Nevjegy({nev, osztaly, kor, email, bemutatkozas}) {
    return(
        <div className="kartya">
            <p style={{ width: 80, height: 80, borderRadius: '50%', display: 'grid', placeItems: 'center',backgroundColor: "blue" }}>{nev.split(' ').map(r => r[0]).join('')}</p>
            <p>{nev}</p>
            <p>{osztaly}</p>
            <p>{kor}</p>
            <p><a href={email}>{email}</a></p>
            <p>{bemutatkozas}</p>
        </div>
    )
}