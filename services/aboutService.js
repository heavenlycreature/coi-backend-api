import prisma from '../prisma/client.js';
import { deleteFile } from '../utils/fileHelper.js'; // Menggunakan helper yang sudah ada

/**
 * Mengambil semua program. Bisa difilter untuk publik atau admin.
 * @param {boolean} [forAdmin=false] - Jika true, ambil semua data. Jika false, hanya yang published.
 * @returns {Promise<Array>} Daftar program.
 */
export const getAllPrograms = (forAdmin = false) => {
    const whereClause = forAdmin ? {} : { is_published: true };
    return prisma.program.findMany({
        where: whereClause,
        orderBy: { sort_order: 'asc' },
    });
};

/**
 * Mengambil satu program berdasarkan ID.
 * @param {number} id - ID program.
 * @returns {Promise<object|null>} Data program.
 */
export const getProgramById = (id) => {
    return prisma.program.findUnique({ where: { id } });
};

/**
 * Membuat program baru.
 * @param {object} data - Data untuk program baru.
 * @returns {Promise<object>} Program yang baru dibuat.
 */
export const createProgram = (data) => {
    return prisma.program.create({ data });
};

/**
 * Memperbarui program yang ada.
 * @param {number} id - ID program yang akan diupdate.
 * @param {object} data - Data baru untuk program.
 * @returns {Promise<object>} Program yang sudah diupdate.
 */
export const updateProgram = async (id, data) => {
    // Jika ada ikon baru yang diupload, hapus ikon lama.
    if (data.icon_url) {
        const oldProgram = await prisma.program.findUnique({ where: { id } });
        if (oldProgram && oldProgram.icon_url) {
            await deleteFile(oldProgram.icon_url);
        }
    }
    return prisma.program.update({
        where: { id },
        data,
    });
};

/**
 * Menghapus program berdasarkan ID.
 * @param {number} id - ID program yang akan dihapus.
 * @returns {Promise<void>}
 */
export const deleteProgram = async (id) => {
    // Hapus file ikon terlebih dahulu jika ada.
    const program = await prisma.program.findUnique({ where: { id } });
    if (program && program.icon_url) {
        await deleteFile(program.icon_url);
    }
    // Hapus record dari database.
    return prisma.program.delete({ where: { id } });
};