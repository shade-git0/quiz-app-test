let quiz = [
{
  soal: "Method untuk menambah array?",
  jawaban: "push"
},
{
  soal: "Untuk mengambil element HTML pakai?",
  jawaban: "getelementbyid"
},
{
  soal: "Event ketika button diklik?",
  jawaban: "click"
},
{
    soal: "HTML digunakan untuk?",
    jawaban: "struktur web"
  }
]

let sekarang = 0
let score = 0

function tampilSoal() {
  document.getElementById("soal").innerHTML =
    quiz[sekarang].soal
}


function cekJawaban() {
  let jawab = document.getElementById("jawaban").value.trim().toLowerCase()
  let jawaban = quiz[sekarang].jawaban
  
  if(jawab === "") {
    document.getElementById("hasil").innerHTML = "Hasil: input belum diisi"
  return;
  }else if(jawab === jawaban) {
  let benar = document.getElementById("hasil")
  benar.innerHTML = "Hasil: benar!"
  benar.classList.remove("salah")
  benar.classList.add("benar")
  document.getElementById("jawaban").value = ""
  score++
  document.getElementById("score").innerHTML = "Score: " + score
  sekarang++
  if (sekarang >= quiz.length) {
    document.getElementById("hasil").innerHTML =
  "Quiz selesai!"
  return;
  }
  document.getElementById("score").innerHTML = "Score: " + score
  document.getElementById("nomor").innerHTML = "Soal " + (sekarang + 1)
  tampilSoal()
  } else {
  let salah = document.getElementById("hasil")
  salah.innerHTML = "Hasil: salah!"
  salah.classList.remove("benar")
  salah.classList.add("salah")
  return;
  }
}
document.getElementById("cek").addEventListener("click", cekJawaban)

tampilSoal()
