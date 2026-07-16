// Tombol Dark Mode
const modeBtn = document.getElementById("modeBtn");

modeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        modeBtn.innerHTML = "☀️ Light Mode";
    }else{
        modeBtn.innerHTML = "🌙 Dark Mode";
    }

});

// Tombol Hubungi Saya
function tampilPesan(){
    alert("Terima kasih telah mengunjungi website biografi saya!");
}