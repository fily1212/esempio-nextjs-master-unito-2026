type Country = {
    "abbreviation":string,
    "capital":string,
    "currency":string,
    "name":string,
    "phone":string,
    "population":number,
    "media":{
        "flag":string,
        "emblem":string,
        "orthographic":string},
    "id":number
}

async function getCountries():Promise<Country[]>{
    const res = await fetch("https://api.sampleapis.com/countries/countries")
    if (!res.ok) throw new Error("Errore nel caricamento")
    return res.json()
}

export default async function CountriesPage(){
    const countries = await getCountries();
    return (
        <main>
            <h1>Paesi del mondo</h1>
            <ul>
                {
                    countries.map(country => 
                        (<li key={country.id} >{country.name} - <img src={country.media.flag}className="flag" ></img></li>)
                    )
                }
            </ul>
        </main>
    )
}