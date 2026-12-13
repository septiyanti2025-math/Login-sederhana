
let tugas = JSON.parse(localStorage.getItem("tugas")) || [];

function tampil() {
    document.getElementById("daftar").innerHTML =
    tugas.map(t => `<li>${t}</li>`).join("");
}

function simpan() {
    let isi = document.getElementById("tugas").value;

    if (isi !== "") {
        tugas.push(isi);
        localStorage.setItem("tugas", JSON.stringify(tugas));
        document.getElementById("tugas").value = "";
        tampil();
    }
}

tampil();
