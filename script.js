$(document).ready(function() {
    
    alert('Selamat datang di Dzae Store');
    if ($('#formPesan').length) {
        
        // Saat produk atau jumlah berubah
        $('#pilihProduk, #jumlah').on('change input', function() {
            let harga = $('#pilihProduk').find(':selected').data('harga') || 0;
            let qty = $('#jumlah').val();
            let total = harga * qty;

            // Format Rupiah
            let formatted = new Intl.NumberFormat('id-ID', {
                style: 'currency', 
                currency: 'IDR'
            }).format(total);

            $('#totalHarga').text(formatted);
        });

        // Submit Pesanan
        $('#formPesan').on('submit', function(e) {
            e.preventDefault();
            alert("Terima kasih! Pesanan Anda sedang diproses.");
            // Reset form
            this.reset();
            $('#totalHarga').text("Rp 0");
        });
    }

    // 2. LOGIKA VALIDASI WEBINAR (Hanya jalan di webinar.html)
    if ($('#formWebinar').length) {
        
        // Validasi Email (No Yahoo)
        $('#email').on('input blur', function() {
            let email = $(this).val();
            if (email.includes('@yahoo.com')) {
                $(this).addClass('is-invalid');
                $('#msgEmail').text('Domain Yahoo tidak didukung.');
            } else {
                $(this).removeClass('is-invalid');
            }
        });

        // Submit Webinar
        $('#formWebinar').on('submit', function(e) {
            e.preventDefault();
            // Cek validitas sederhana
            if ($('.is-invalid').length === 0 && $('#nama').val() !== "") {
                alert("Pendaftaran Berhasil! Tiket dikirim ke email Anda.");
                this.reset();
            } else {
                alert("Harap periksa kembali isian Anda.");
            }
        });
    }

});


    // LOGIKA GALERI 
    if ($('.gallery-item').length) {
        
        // Efek Hover Menggunakan jQuery
        $('.gallery-item').hover(
            function() {
                // Saat mouse masuk (mouseenter)
                $(this).addClass('shadow-lg border-warning').css('transform', 'scale(1.03)');
                $(this).find('.caption').css('color', '#c0a375'); // Ubah warna teks jadi Gold
            }, 
            function() {
                // Saat mouse keluar (mouseleave)
                $(this).removeClass('shadow-lg border-warning').css('transform', 'scale(1)');
                $(this).find('.caption').css('color', '#333'); // Kembali ke hitam
            }
        );

        // Efek Klik pada Gambar
        $('.gallery-img').click(function() {
            let altText = $(this).attr('alt');
            let captionEl = $(this).closest('.card').find('.caption');
            
            // Ubah teks caption sesaat
            let originalText = captionEl.text();
            captionEl.text("Terpilih: " + altText).addClass('text-danger');
            
            // Kembalikan setelah 2 detik
            setTimeout(function() {
                captionEl.text(originalText).removeClass('text-danger');
            }, 5000);
        });
    }