// script.js

//===togle===
document.addEventListener('DOMContentLoaded', function() {
    const toggleButton = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-menu');

    toggleButton.addEventListener('click', function() {
        // Menambahkan atau menghapus class 'active'
        navLinks.classList.toggle('active');
        
        // Opsional: Untuk accessibility, ubah status aria-expanded
        const isExpanded = toggleButton.getAttribute('aria-expanded') === 'true' || false;
        toggleButton.setAttribute('aria-expanded', !isExpanded);
    });
});


// ===== 1. SETUP AWAL =====
console.log("Selamat datang di Console Kopi Linty!");

// ===== 4. TUGAS FUNGSI (Hitung Belanja) =====
function hitungTotal(harga, jumlah) {
  return harga * jumlah;
}

function prosesBelanja(event) {
  // Mencegah reload jika tombol berada dalam form
  event.preventDefault();

  const harga = parseFloat(document.getElementById("harga").value) || 0;
  const jumlah = parseInt(document.getElementById("jumlah").value) || 0;
  const total = hitungTotal(harga, jumlah);

  document.getElementById(
    "totalBelanja"
  ).textContent = `Total Belanja: Rp ${total.toLocaleString("id-ID")}`;
}

// ===== 5. VALIDASI FORM KONTAK (BAGIAN UTAMA) =====
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("kontakForm");

  // Ambil elemen input
  const nama = document.getElementById("nama");
  const email = document.getElementById("email");
  const hp = document.getElementById("hp");
  const pesan = document.getElementById("pesan");

  // Ambil elemen pesan error
  const errorNama = document.getElementById("errorNama");
  const errorEmail = document.getElementById("errorEmail");
  const errorHp = document.getElementById("errorHp");
  const errorPesan = document.getElementById("errorPesan");
  const feedback = document.getElementById("feedback");

  // Fungsi reset pesan error
  function resetErrors() {
    errorNama.textContent = "";
    errorEmail.textContent = "";
    errorHp.textContent = "";
    errorPesan.textContent = "";
    feedback.textContent = "";
    feedback.className = "";
  }

  // Event Listener saat Form di-Submit
  form.addEventListener("submit", function (e) {
    e.preventDefault(); // Mencegah form kirim data ke server dulu
    resetErrors(); // Hapus error lama

    let valid = true;

    // Validasi Nama (Tidak boleh kosong)
    if (nama.value.trim() === "") {
      errorNama.textContent = "Nama wajib diisi!";
      valid = false;
    }

    // Validasi Email (Regex sederhana)
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email.value)) {
      errorEmail.textContent = "Format email tidak valid (contoh: a@b.com)";
      valid = false;
    }

    // Validasi HP (Hanya angka & minimal digit)
    const hpPattern = /^[0-9]+$/;
    if (!hpPattern.test(hp.value)) {
      errorHp.textContent = "Nomor HP hanya boleh angka!";
      valid = false;
    }

    // Validasi Pesan (Minimal 10 karakter)
    if (pesan.value.trim().length < 10) {
      errorPesan.textContent = "Pesan terlalu pendek (minimal 10 karakter).";
      valid = false;
    }

    // Cek Hasil Akhir
    if (valid) {
      feedback.textContent = "Pesan berhasil dikirim! Terima kasih.";
      feedback.className = "feedback-success";
      // form.reset(); // Bersihkan form jika sukses
    } else {
      feedback.textContent = "Harap perbaiki kesalahan di atas.";
      feedback.className = "feedback-error";
    }

    const checkTopik = () => {
      if (topik.value === "") {
        return setError(topik, null);
      } else {
        return setSuccess(topik);
      }
    };

    const checkSyarat = () => {
      const errorSyarat = document.getElementById("errorSyarat");
      if (!syarat.checked) {
        errorSyarat.classList.add("show-error");
        return false;
      } else {
        errorSyarat.classList.remove("show-error");
        return true;
      }
    };
  });

  // Tombol Clear Data
  document.getElementById("clearBTN").addEventListener("click", function () {
    form.reset();
    resetErrors();
    feedback.textContent = "Form telah dibersihkan.";
    feedback.className = "feedback-success";
  });

  const setError = (element, messageElement, message = null) => {
    const small =
      element.parentElement.querySelector(".error-message") || messageElement;
    if (message) small.innerText = message;

    element.classList.add("input-error");
    element.classList.remove("input-success");
    small.classList.add("show-error");
    return false; // Mengembalikan false untuk status validasi
  };

  const setSuccess = (element, messageElement) => {
    const small =
      element.parentElement.querySelector(".error-message") || messageElement;

    element.classList.add("input-success");
    element.classList.remove("input-error");
    small.classList.remove("show-error");
    return true; // Mengembalikan true untuk status validasi
  };

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // Mencegah form kirim data ke server dulu

    // Validasi setiap field
    const isNamaValid = checkNama();
    const isEmailValid = checkEmail();
    const isHpValid = checkHp();
    const isTopikValid = checkTopik();
    const isSyaratValid = checkSyarat();
    // Cek Hasil Akhir
    if (
      isNamaValid &&
      isEmailValid &&
      isHpValid &&
      isTopikValid &&
      isSyaratValid
    ) {
      feedback.textContent = "pesan berhasil dikirim! Terima Kasih.";
      feedback.className = "feeback-success";
      // form.reset(); // Bersihkan form jika sukses
    }
  });
});


