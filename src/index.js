import { obterClima } from "./services/climaServico.js";
import { celsiusParaFahrenheit } from "./utilitarios/formatadores.js";

async function executar() {
  const latitude = -23.55;
  const longitude = -46.63;

  const clima = await obterClima(latitude, longitude);

  if (clima) {
    console.log("Temperatura em Celsius:", clima.temperature);
    console.log(
      "Temperatura em Fahrenheit:",
      celsiusParaFahrenheit(clima.temperature)
    );
  } else {
    console.log("Não foi possível obter o clima.");
  }
}

executar();
