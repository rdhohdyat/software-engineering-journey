// Prediksi urutan A, B, C, dan D sebelum menjalankan file ini.
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve().then(() => {
  console.log("C");
});

console.log("D");
