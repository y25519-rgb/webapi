const pokeName = document.getElementById('poke-name');
const pokeImg = document.getElementById('poke-img');
const pokeDesc = document.getElementById('poke-desc');
const pokeTypes = document.getElementById('poke-types');
const nextBtn = document.getElementById('next-btn');

async function getRandomPokemon(){
    nextBtn.disabled = true;
    pokeName.innerText = "探しています...";

    try {
        const id = Math.floor(Math.random() * 1025) + 1;
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const data = await response.json();

        const speciesRes = await fetch(data.species.url);
        const speciesData = await speciesRes.json();

        // 【修正1】日本語の名前がない場合の対策
        const nameObj = speciesData.names.find(n => n.language.name === "ja-Hrkt");
        const jpName = nameObj ? nameObj.name : data.name; // 無ければ英語名を表示

        // 【修正2】日本語の説明文がない場合の対策
        const descObj = speciesData.flavor_text_entries.find(e => e.language.name === "ja-Hrkt");
        const jpDesc = descObj ? descObj.flavor_text : "このポケモンの説明文はまだ登録されていません。";

        // 【修正3】タイプの表示も追加（おまけ）
        const typeNames = data.types.map(t => t.type.name).join(' / ');
        pokeTypes.innerText = typeNames.toUpperCase();

        // 画面に反映
        pokeImg.src = data.sprites.other['official-artwork'].front_default || data.sprites.front_default;
        pokeName.innerText = jpName;
        pokeDesc.innerText = jpDesc.replace(/\f/g, ' '); 
        
    } catch (error) {
        pokeName.innerText = "エラーが発生しました";
        console.error("Error details:", error);
    } finally {
        nextBtn.disabled = false;
    }
}

nextBtn.addEventListener('click', getRandomPokemon);
getRandomPokemon();