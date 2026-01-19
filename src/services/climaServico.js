export async function obterClima(latitude, longitude) {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

    const resposta = await fetch(url);

    if (!resposta.ok) {
      throw new Error("Erro ao buscar dados do clima");
    }

    const dados = await resposta.json();
    return dados.current_weather;
  } catch (erro) {
    console.error("Erro no serviço de clima:", erro.message);
    return null;
  }
}
