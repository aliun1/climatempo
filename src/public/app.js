const botao = document.getElementById("buscar");
const resultado = document.getElementById("resultado");

botao.addEventListener("click", async () => {
  const cidade = document.getElementById("cidade").value.trim();

  if (!cidade) {
    resultado.innerText = "Digite uma cidade.";
    return;
  }

  resultado.innerText = "Buscando clima...";

  try {
    // 1️⃣ Buscar latitude e longitude da cidade
    const geoResposta = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${cidade}&count=1&language=pt`
    );

    const geoDados = await geoResposta.json();

    if (!geoDados.results || geoDados.results.length === 0) {
      resultado.innerText = "Cidade não encontrada.";
      return;
    }

    const { latitude, longitude, name } = geoDados.results[0];

    // 2️⃣ Buscar clima usando latitude e longitude
    const climaResposta = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );

    const climaDados = await climaResposta.json();

    const temperatura = climaDados.current_weather.temperature;

    // 3️⃣ Mostrar resultado
    resultado.innerText = `Temperatura em ${name}: ${temperatura}°C`;

  } catch (erro) {
    console.error(erro);
    resultado.innerText = "Erro ao consultar o clima.";
  }
});
