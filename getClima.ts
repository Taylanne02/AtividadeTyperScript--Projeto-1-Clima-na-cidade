

interface WeatherData {
  temperature: string;
  wind: string;
  description: string;
}

async function getClima(cidade: string): Promise<void> {
  try {
    const response = await fetch(`https://goweather.herokuapp.com/weather/${cidade}`);
    const data: WeatherData = await response.json();

    console.log(`Clima em ${cidade}:`);
    console.log(`Temperatura: ${data.temperature}`);
    console.log(`Vento: ${data.wind}`);
    console.log(`Descrição: ${data.description}`);
  } catch (error) {
    console.error("Falha ao buscar clima.", error);
  }
}
console.log();
getClima("Palmas");