document.addEventListener("DOMContentLoaded", function () {
    
    const form = document.getElementById("formWebinar");
    
    // Seleksi Input
    const namaInput = document.getElementById("nama");
    const emailInput = document.getElementById("email");
    const hpInput = document.getElementById("noHp");
    const topikInput = document.getElementById("topik");
    const syaratInput = document.getElementById("syarat");

    
    // Validasi Checkbox (Event: change)
    syaratInput.addEventListener("change", function() {
        if (!this.checked) {
            setError("errSyarat", "Anda wajib menyetujui syarat & ketentuan.", this);
        } else {
            document.getElementById("errSyarat").textContent = ""; 
        }
    });
    // Submit Form
    form.addEventListener("submit", function (e) {
        e.preventDefault(); 
        let isValid = true;
        // Validasi Nama
        if (namaInput.value.trim().length < 3) {
            setError("errNama", "Nama wajib diisi (min 3 karakter).", namaInput);
            isValid = false;
        }
        // Validasi Email
        const emailVal = emailInput.value.trim();
        if (emailVal === "" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal) || emailVal.toLowerCase().endsWith("@yahoo.com")) {
            if(emailVal.toLowerCase().endsWith("@yahoo.com")) {
                 setError("errEmail", "Maaf, domain @yahoo.com tidak didukung.", emailInput);
            } else {
                 setError("errEmail", "Email valid wajib diisi.", emailInput);
            }
            isValid = false;
        }
        // Validasi No HP
        if (hpInput.value.trim() === "" || /[^0-9]/.test(hpInput.value)) {
            setError("errHp", "Nomor HP wajib diisi angka.", hpInput);
            isValid = false;
        }
        // Validasi Topik
        if (topikInput.value === "") {
            setError("errTopik", "Pilih salah satu topik.", topikInput);
            isValid = false;
        }
    //   Validasi Checkbox
        if (!syaratInput.checked) {
            setError("errSyarat", "Centang persetujuan syarat & ketentuan.", syaratInput);
            isValid = false;
        }

        // If all valid, submit form (simulated here with alert)
        if (isValid) {
            alert("Pendaftaran Berhasil! Tiket webinar akan dikirim ke " + emailInput.value);
            form.reset();
            const inputs = document.querySelectorAll("input, select");
            inputs.forEach(i => i.style.borderColor = "#ccc");
        }
    });

// Helper Functions
    function setError(elementId, message, inputElement) {
        const errorEl = document.getElementById(elementId);
        errorEl.textContent = message;
        if(inputElement) {
            inputElement.style.borderColor = "#e74c3c"; 
            inputElement.style.backgroundColor = "#fff8f8";
        }
    }
// Helper Functions
    function setSuccess(elementId, inputElement) {
        const errorEl = document.getElementById(elementId);
        errorEl.textContent = ""; 
        if(inputElement) {
            inputElement.style.borderColor = "#2ecc71"; 
            inputElement.style.backgroundColor = "#f0fff4";
        }
    }
// Helper Functions
    function resetField(elementId, inputElement) {
        const errorEl = document.getElementById(elementId);
        errorEl.textContent = "";
        if(inputElement) {
            inputElement.style.borderColor = "#ccc";
            inputElement.style.backgroundColor = "#fff";
        }
    }

});