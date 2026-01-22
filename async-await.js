//------------Part 1------------//

const wait = (time) => {
    return new Promise(resolve => setTimeout(resolve, time));
}

const makePizza = async () => {
  console.log("🫓 Making dough...");
  await wait(1000)

  console.log("🧀 Adding toppings...");
  await wait(1000)

  console.log("🔥 Baking pizza...");
  await wait(2000)

  console.log("🍕 Pizza is ready!");
}

makePizza();

//Example: Real example calling from an api(weather in berlin)! No error handling
// const fetchActivity = async () => {
//     const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current_weather=true');
//     const data = await res.json();
  
//     console.log(`The weather in Berlin:`, data.current_weather);
// };
  
// fetchActivity();


//------------Part 2------------//

//Example: Real example calling from an api(weather in london) - with try/catch


// async function getForecast(lat, lon) {
//     try {
//         const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`)
//         if (!response.ok) {
//             throw new Error(`HTTP error: ${response.status}`)
//         }
//         const data = await response.json();
//         console.log(`The weather in location is:`, data.current_weather);
  
//     } catch (error) {
//         console.error("Failed to fetch forecast:", error);
//     }
// }
  
// getForecast(51.5074, -0.1278); // London
