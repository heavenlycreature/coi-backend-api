import fs from 'fs/promises';
import path from 'path'; // 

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

/**
 * Menghapus sebuah file dari sistem file secara aman.
 * @param {string} relativeUrlPath - Path URL relatif yang tersimpan di database (misal: /uploads/events/file.jpg).
 */
export const deleteFile = async (relativeUrlPath) => {
    // 1. Lakukan pengecekan jika path yang diberikan kosong atau tidak valid
    if (!relativeUrlPath) {
        console.log('Tidak ada path file yang diberikan, tidak ada yang dihapus.');
        return;
    }

    try {
        // 2. Buat path absolut ke file di server
        // Menghapus garis miring di awal path agar path.join berfungsi benar
        const pathFromPublic = relativeUrlPath.startsWith('/')
            ? relativeUrlPath.substring(1)
            : relativeUrlPath;
        
        const absolutePath = path.join(process.cwd(), 'public', pathFromPublic);

        // 3. Hapus file menggunakan fs/promises
        await fs.unlink(absolutePath);
        console.log(`File berhasil dihapus: ${absolutePath}`);

    } catch (error) {
        // 4. Tangani error, terutama jika file memang sudah tidak ada (ENOENT)
        if (error.code === 'ENOENT') {
            // Ini bukan error kritis, file yang ingin dihapus memang sudah tidak ada.
            console.warn(`File tidak ditemukan saat mencoba menghapus: ${relativeUrlPath}`);
        } else {
            // Untuk error lain (misal: permission denied), tampilkan di console server
            console.error(`Terjadi error saat menghapus file ${relativeUrlPath}:`, error);
        }
    }
};