function simpanJurnal() {
  let judul = document.getElementById("judul").value;
  let isi = document.getElementById("isi").value;

  if (judul === "" || isi === "") {
    alert("judul dan isi jurnal gak boleh kosong yaa 😭");
    return;
  }

  let jurnal = {
    judul: judul,
    isi: isi,
    tanggal: new Date().toLocaleDateString()
  };

  let data = JSON.parse(localStorage.getItem("jurnal")) || [];
  data.push(jurnal);
  localStorage.setItem("jurnal", JSON.stringify(data));

  document.getElementById("judul").value = "";
  document.getElementById("isi").value = "";

  tampilkanJurnal();
}

function tampilkanJurnal() {
  let data = JSON.parse(localStorage.getItem("jurnal")) || [];
  let daftar = document.getElementById("daftarJurnal");
  daftar.innerHTML = "";

  data.forEach((j, i) => {
    daftar.innerHTML += `
      <h3>${j.judul}</h3>
      <small>${j.tanggal}</small>
      <p>${j.isi}</p>
      <hr>
    `;
  });
}

tampilkanJurnal();

