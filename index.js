// Variabel & Tipe data
let nama = "Raphael";
let usia = "1";
const kota = "Jakarta";

console.log(nama, usia, kota);

//Operator
console.log(5 + 3);
console.log(10 % 3);
console.log(5 === "5");

//Kondisi
document.getElementById("btn-cek").addEventListener("Click", function(){

    let nilai = Number(document.getElementById("input-nilai").value);

    let hasil;

    if (nilai >= 80){
        hasil = "Nilai A";
    } else if (Nilai >= 70){
        hasil = "Nilai B";
    } else {
        hasil = "tidak lulus";
    }

    document.getElementById("hasil-kondisi").innerHTML = hasil;

});

//Perulangan

document.getElementById("btn-loop").addEventListener("click", function() {

    let teks= "";

    for(let i = 1; i <= 5; i++) {

        teks += "Angka; " + i + "<br>";
        }

        document.getElementById("hasil-loop").innerHTML = teks;

});

//FUNGSI DAN OUTPUT

function sapa(nama) {
    return "Halo, " + nama + "!"
}

document.getElementById("btn-alert").addEventListener("click", function(){
    alert("WOI INI ALERT!!");
});

document.getElementById("btn-tulis").addEventListener("click", function(){
    document.getElementById("hasil-output").innerHTML = sapa("Raphael");
});

// DOM AND EVENT

document.getElementById("btn-sapa").addEventListener("click", function(){

    let nama = document.getElementById("input-nama").value;

    document.getElementById("hasil-dom").innerHTML = "Halo!, " + nama + "!";

});