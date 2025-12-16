
document.addEventListener("DOMContentLoaded", function () {
    // Mengambil elemen form dan feedback message
    const form = document.getElementById("formKontak");
    const feedbackMsg = document.getElementById("feedbackMsg");
    // Mengambil elemen input
    const nama = document.getElementById("nama");
    const email = document.getElementById("email");
    const nomorHp = document.getElementById("nomorHp");
    const pesan = document.getElementById("pesan");
//   Validasi dan Submit Form
    form.addEventListener("submit", function (event) {
        event.preventDefault(); 
        // Validasi dan Submit Form
        clearFeedback();
        clearErrors();

        let isValid = true;
        // Validasi Nama
        if (nama.value.trim() === "") {
            showError("errorNama", "Nama wajib diisi.");
            isValid = false;
        }

        if (email.value.trim() === "") {
            showError("errorEmail", "Email wajib diisi.");
            isValid = false;
        } else if (!isValidEmail(email.value)) {
            showError("errorEmail", "Format email tidak valid.");
            isValid = false;
        }

        const hpValue = nomorHp.value.trim();
        if (hpValue === "") {
            showError("errorHp", "Nomor HP wajib diisi.");
            isValid = false;
        } else if (!/^\d+$/.test(hpValue)) {
            showError("errorHp", "Nomor HP harus berupa angka.");
            isValid = false;
        }

        if (pesan.value.trim() === "") {
            showError("errorPesan", "Pesan wajib diisi.");
            isValid = false;
        }
        
        if (isValid) {
            alert("Pesan berhasil dikirim!");
            form.reset();
            feedbackMsg.textContent = "Pesan Anda telah dikirim dengan sukses!";
            feedbackMsg.className = "feedback-msg success";
        } else {
            feedbackMsg.textContent = "Gagal mengirim pesan. Harap periksa kembali isian Anda.";
            feedbackMsg.className = "feedback-msg error";
        }
    });

    form.addEventListener("reset", function() {
        clearErrors();
        clearFeedback();
    });

    function showError(elementId, message) {
        document.getElementById(elementId).textContent = message;
    }

    function clearErrors() {
        const errorSpans = document.querySelectorAll(".error-text");
        errorSpans.forEach(span => {
            span.textContent = "";
        });
    }

    function clearFeedback() {
        feedbackMsg.textContent = "";
        feedbackMsg.className = "feedback-msg";
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
});