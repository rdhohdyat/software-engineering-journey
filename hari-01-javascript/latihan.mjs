function pertama() {
    console.log("A");
    kedua();
    console.log("B");
}

function kedua() {
    console.log("C");
    ketiga();
    console.log("D");
}

function ketiga() {
    console.log("E");
}

pertama();