const url = "https://pokeapi.co/api/v2/pokemon?limit=10";
const fetchPokemon = async () => {
    try{
        const response = await fetch(url);
        if(!response.ok){
            throw new Error("Response Status : ", response.status)
        }
        const data = await response.json()
        const result = data.results
        const result2 = result.map(async (value) => {
                let response2 = await fetch(value.url)
                if(!response2.ok){
                    throw new Error("Response2 status : ", response2.status)
                }
                const data2 = await response2.json()
                const hasil =  data2.abilities.map(value => value.ability.name)
                return { name : value.name, ability : hasil}  
            })
            Promise.all(result2).then((values) => {
                console.log(values)
});
    }catch(err){
        console.log("Fetch Data Gagal" , err)
    }
}

fetchPokemon()
