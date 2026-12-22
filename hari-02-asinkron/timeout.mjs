const url = "https://httpbin.org/delay/10";

console.time("Durasi");

try {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(5000)
  });

  const data = await response.json();
  console.log(data);
} catch (error) {
  console.log(error.name);
  console.log(error.message);
} finally {
  console.timeEnd("Durasi");
}