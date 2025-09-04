import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Tentukan direktori upload utama. Kita akan buat subfolder di dalamnya.
const mainUploadDir = 'public/uploads';

const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const mimetype = allowedTypes.test(file.mimetype);
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());

    if (mimetype && extname) {
        return cb(null, true);
    }
    cb(new Error('Error: Tipe file tidak didukung. Hanya izinkan ' + allowedTypes));
};

/**
 * Fungsi untuk membuat instance multer yang dinamis.
 * @param {string} subfolder - Nama subfolder tujuan (misal: 'carousel', 'avatars').
 * @returns {multer} - Instance multer yang sudah dikonfigurasi.
 */
export const createUploader = (subfolder) => {
    const storage = multer.diskStorage({
        destination: (req, file, cb) => {
            // Gabungkan direktori utama dengan subfolder yang diinginkan
            const fullPath = path.join(mainUploadDir, subfolder);
            
            // Buat folder jika belum ada
            fs.mkdirSync(fullPath, { recursive: true });
            
            cb(null, fullPath);
        },
        filename: (req, file, cb) => {
            // Membuat nama file yang lebih bersih tanpa 'fieldname'
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
            cb(null, uniqueSuffix + path.extname(file.originalname));
        }
    });

    return multer({
        storage: storage,
        limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB limit
        fileFilter: fileFilter
    });
};