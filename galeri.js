 $(document).ready(function() {
    // Inisialisasi efek hover dan klik pada gambar galeri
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
            
        });
    }});
    //    
const images = document.querySelectorAll('.gallery-img');
// Setup gallery after DOM is ready
const setupGallery = () => {
    for (const img of images) {
        // Menambahkan efek hover saat mouse masuk
        img.addEventListener('mouseenter', () => {
            img.classList.add('efek-hover');
        });
        // Menghapus efek hover saat mouse keluar
        img.addEventListener('mouseleave', () => {
            img.classList.remove('efek-hover');
        });
        // Klik pada Gambar
        img.addEventListener('click', (event) => {
            const { target } = event;
            const namaProduk = target.alt;
            // Menampilkan nama produk di bawah gambar
            const captionElement = target.nextElementSibling;
            // Mengubah teks dan warna caption
            captionElement.textContent = `Produk Terpilih: ${namaProduk}`;
            captionElement.style.color = '#1234ccff';
        });
    }
};
// Setup gallery after DOM is ready
setupGallery();
export { setupGallery };