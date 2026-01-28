const pokeName = document.getElementById('poke-name');
const pokeImg = document.getElementById('plke-img');
const pokeDesc = document.getElementById('poke-desc');
const pokeTypes = document.getElementById('poke-types');
const nextBtn = document.getElementById('next-btn');

async function getRandomPlkemon(){
    nextBtn.disabled = true;
    pokeName.innerText = "探しています...";

    try{

        const id = Math.floor(Math.random() * 1025) + 1;

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const data = await response.json();

        // 日本語情報の取得
        const speciesRes = await fetch(data.species.url);
        const speciesData = await speciesRes.json();

        // 日本語の名前を探す
        const jpName = speciesData.names.find(n => n.language.name === "ja-Hrkt").name;
        // 日本語の説明文を探す（最新のものを取得）
        const jpDesc = speciesData.flavor_text_entries.find(e => e.language.name === "ja-Hrkt").flavor_text;

        // 画面に反映
        pokeImg.src = data.sprites.other['official-artwork'].front_default || data.sprites.front_default;
        pokeName.innerText = jpName;
        pokeDesc.innerText = jpDesc.replace(/\f/g, ' '); 
        
    } catch (error) {
        pokeName.innerText = "エラーが発生しました";
        console.error(error);
    } finally {
        nextBtn.disabled = false;
    }
}

// ボタンをクリックした時に実行
nextBtn.addEventListener('click', getRandomPokemon);

// ページを開いた時にも一回実行
getRandomPokemon();
