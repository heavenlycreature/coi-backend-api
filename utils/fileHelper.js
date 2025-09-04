/**
 * Mengonversi path file dari multer menjadi URL path yang bisa diakses publik.
 * Menghapus 'public' dan menormalkan garis miring.
 * @param {object} file - Objek file dari multer.
 * @returns {string|null} - URL path yang siap disimpan ke database.
 */
export const getFilePath = (file) => {
    if (!file) return null;
    // Contoh file.path: 'public/uploads/carousel/12345.jpg'
    // Kita ingin menyimpannya sebagai '/uploads/carousel/12345.jpg'
    return file.path.replace('public', '').replace(/\\/g, '/');
};