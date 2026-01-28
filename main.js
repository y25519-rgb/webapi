const pokeName = document.getElementById('poke-name');
const pokeImg = document.getElementById('poke-img');
const nextBtn = document.getElementById('next-btn');

async function getRandomPokemon(){
    nextBtn.disabled = true;
    pokeName.innerText = "だれかな...？";

    try {
        const id = Math.floor(Math.random() * 1025) + 1;
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const data = await response.json();

        // 日本語の名前を取得するためだけにSpecies APIを叩く
        const speciesRes = await fetch(data.species.url);
        const speciesData = await speciesRes.json();
        const nameObj = speciesData.names.find(n => n.language.name === "ja-Hrkt");
        const jpName = nameObj ? nameObj.name : data.name;

        // 画像と名前だけを反映
        pokeImg.src = data.sprites.other['official-artwork'].front_default || data.sprites.front_default;
        pokeName.innerText = jpName;
        
    } catch (error) {
        pokeName.innerText = "エラー！もう一度押してね";
        console.error(error);
    } finally {
        nextBtn.disabled = false;
    }
}

nextBtn.addEventListener('click', getRandomPokemon);
getRandomPokemon();