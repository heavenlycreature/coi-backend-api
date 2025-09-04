import prisma from '../prisma/client.js';
import slugify from '../utils/slugify.js';
import { deleteFile } from '../utils/fileHelper.js'; // Asumsi ada fungsi ini

// Helper untuk paginasi
const getPaginatedResults = async (model, page, pageSize, where = {}, orderBy = {}) => {
    const skip = (page - 1) * pageSize;
    const take = pageSize;
    const [data, total] = await Promise.all([
        model.findMany({ where, skip, take, orderBy }),
        model.count({ where })
    ]);
    const totalPages = Math.ceil(total / pageSize);
    return { data, total, page, pageSize, totalPages };
};

// --- Untuk Halaman Publik ---
export const getPublicEventsPageData = async (page = 1, pageSize = 4) => {
    // 1. Ambil semua event yang di-feature (untuk slider "Upcoming")
    const featuredEvents = await prisma.event.findMany({
        where: { is_published: true, is_featured: true },
        orderBy: { start_date: 'asc' },
    });

    // 2. Ambil semua event yang published dengan paginasi (untuk daftar "All Events")
    const paginatedEvents = await getPaginatedResults(
        prisma.event,
        page,
        pageSize,
        { is_published: true },
        { start_date: 'desc' }
    );
    
    return { featuredEvents, paginatedEvents };
};

// --- Untuk Dasbor Admin ---
export const createEvent = async (data) => {
    if (!data.title) throw new Error('Judul event wajib diisi.');
    
    // Buat slug otomatis dari judul
    data.slug = slugify(data.title);
    // Tambahkan angka acak jika slug sudah ada untuk memastikan keunikan
    const existingSlug = await prisma.event.count({ where: { slug: data.slug }});
    if (existingSlug > 0) {
        data.slug = `${data.slug}-${Date.now()}`;
    }

    return prisma.event.create({ data });
};

export const getAllEventsAdmin = (page = 1, pageSize = 10) => {
    return getPaginatedResults(prisma.event, page, pageSize, {}, { start_date: 'desc' });
};

export const updateEvent = async (id, data) => {
    if (data.title) {
        data.slug = slugify(data.title);
    }
    // Logika hapus file lama jika file baru diupload
    if (data.hero_image_url) {
        const oldItem = await prisma.event.findUnique({ where: { id } });
        if (oldItem && oldItem.hero_image_url) {
            await deleteFile(oldItem.hero_image_url);
        }
    }
    return prisma.event.update({ where: { id }, data });
};

export const deleteEvent = async (id) => {
    const event = await prisma.event.findUnique({ where: { id }});
    if (event && event.hero_image_url) {
        await deleteFile(event.hero_image_url);
    }
    return prisma.event.delete({ where: { id } });
};