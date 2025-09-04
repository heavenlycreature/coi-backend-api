import prisma from '../prisma/client.js';
import fs from 'fs/promises';
import path from 'path';

/**
 * Mengambil semua data yang dibutuhkan untuk halaman utama publik.
 * @returns {Promise<object>} Objek berisi data carousel, testimonials, dll.
 */
export const fetchHomePageData = async () => {
    const [carousel, testimonials, sponsors, mainEvents, sponsorBanners] = await Promise.all([
        prisma.homeCarouselItem.findMany({
            where: { is_published: true },
            orderBy: { sort_order: 'asc' },
        }),
        prisma.testimonial.findMany({
            where: { is_published: true },
            orderBy: { sort_order: 'asc' },
        }),
        prisma.sponsor.findMany({
            where: { is_published: true },
            orderBy: { sort_order: 'asc' },
        }),
        prisma.mainEvent.findMany({
            orderBy: { created_at: 'desc' },
        }),
        prisma.sponsorBanner.findMany({
            where: { is_published: true },
            orderBy: { sort_order: 'asc' },
        }),
    ]);
    return { carousel, testimonials, mainEvents, sponsors, sponsorBanners };
};

// --- Carousel Admin Services ---

/**
 * Mengambil semua item carousel untuk admin.
 * @returns {Promise<Array>} List semua item carousel.
 */
export const getAllCarouselItems = () => {
    return prisma.homeCarouselItem.findMany({ orderBy: { sort_order: 'asc' } });
};

/**
 * Membuat item carousel baru.
 * @param {object} data - Data untuk item baru.
 * @returns {Promise<object>} Item yang baru dibuat.
 */
export const createCarouselItem = (data) => {
    return prisma.homeCarouselItem.create({ data });
};

/**
 * Memperbarui item carousel berdasarkan ID.
 * @param {number} id - ID item yang akan diupdate.
 * @param {object} data - Data baru untuk item.
 * @returns {Promise<object>} Item yang sudah diupdate.
 */
export const updateCarouselItem = async (id, data) => {
    const oldItem = await prisma.homeCarouselItem.findUnique({ where: { id } });

    const updatedItem = await prisma.homeCarouselItem.update({
        where: { id },
        data,
    });
    
    if (data.image_url && oldItem.image_url && oldItem.image_url !== updatedItem.image_url) {
        try {
            const relativePath = oldItem.image_url.startsWith('/')
                ? oldItem.image_url.substring(1)
                : oldItem.image_url;
            
            const oldFilePath = path.join(process.cwd(), 'public', relativePath);
            
            await fs.unlink(oldFilePath);
            console.log(`File lama berhasil dihapus: ${oldFilePath}`);

        } catch (err) {
            console.error(`Gagal menghapus file lama (mungkin sudah tidak ada): ${oldItem.image_url}`, err.code);
        }
    }

    return updatedItem;
};

/**
 * Menghapus item carousel berdasarkan ID.
 * @param {number} id - ID item yang akan dihapus.
 * @returns {Promise<void>}
 */
export const deleteCarouselItem = async (id) => {
    const itemToDelete = await prisma.homeCarouselItem.findUnique({
        where: { id },
    });

    if (!itemToDelete) {
        const error = new Error('Item carousel tidak ditemukan.');
        error.code = 'NOT_FOUND';
        throw error;
    }

    if (itemToDelete.image_url) {
        const relativePath = itemToDelete.image_url.startsWith('/')
            ? itemToDelete.image_url.substring(1)
            : itemToDelete.image_url;
        
        const filePath = path.join(process.cwd(), 'public', relativePath);

        try {
            await fs.unlink(filePath);
        } catch (err) {
            console.error(`Gagal menghapus file fisik: ${filePath}`, err);
            
            const error = new Error(`Gagal menghapus file gambar di server. Data di database tidak dihapus. Error code: ${err.code}`);
            error.code = 'FILE_DELETE_FAILED';
            throw error;
        }
    }

    return prisma.homeCarouselItem.delete({
        where: { id },
    });
};


/**
 * Mencari item carousel berdasarkan ID.
 * @param {number} id - ID item.
 * @returns {Promise<object|null>}
*/
export const findCarouselItemById = (id) => {
    return prisma.homeCarouselItem.findUnique({ where: { id } });
}

// --- Sponsor Admin Services ---
/**
 * Mengambil semua item sponsor untuk admin.
 * @returns {Promise<Array>} List semua item sponsor.
 */
export const getAllSponsorItems = () => {
    return prisma.sponsor.findMany({ orderBy: { sort_order: 'asc' } });
};

/**
 * Membuat item sponsor baru.
 * @param {object} data - Data untuk item baru.
 * @returns {Promise<object>} Item yang baru dibuat.
 */
export const createSponsorItem = (data) => {
    return prisma.sponsor.create({ data });
};

/**
 * Memperbarui item sponsor berdasarkan ID.
 * @param {number} id - ID item yang akan diupdate.
 * @param {object} data - Data baru untuk item.
 * @returns {Promise<object>} Item yang sudah diupdate.
 */
export const updateSponsorItem = async (id, data) => {
     const oldItem = await prisma.sponsor.findUnique({ where: { id } });

    const updatedItem = await prisma.sponsor.update({
        where: { id },
        data,
    });
    
    if (data.logo_url && oldItem.logo_url && oldItem.logo_url !== updatedItem.logo_url) {
        try {
            const relativePath = oldItem.logo_url.startsWith('/')
                ? oldItem.logo_url.substring(1)
                : oldItem.logo_url;
            
            const oldFilePath = path.join(process.cwd(), 'public', relativePath);
            
            await fs.unlink(oldFilePath);
            console.log(`File lama berhasil dihapus: ${oldFilePath}`);

        } catch (err) {
            console.error(`Gagal menghapus file lama (mungkin sudah tidak ada): ${oldItem.logo_url}`, err.code);
        }
    }

    return updatedItem;
};

/**
 * Menghapus item sponsor berdasarkan ID.
 * @param {number} id - ID item yang akan dihapus.
 * @returns {Promise<void>}
 */
export const deleteSponsorItem = async (id) => {
    const itemToDelete = await prisma.sponsor.findUnique({
        where: { id },
    });

    if (!itemToDelete) {
        const error = new Error('Item carousel tidak ditemukan.');
        error.code = 'NOT_FOUND';
        throw error;
    }

    if (itemToDelete.logo_url) {
        const relativePath = itemToDelete.logo_url.startsWith('/')
            ? itemToDelete.logo_url.substring(1)
            : itemToDelete.logo_url;
        
        const filePath = path.join(process.cwd(), 'public', relativePath);

        try {
            await fs.unlink(filePath);
        } catch (err) {
            console.error(`Gagal menghapus file fisik: ${filePath}`, err);
            
            const error = new Error(`Gagal menghapus file gambar di server. Data di database tidak dihapus. Error code: ${err.code}`);
            error.code = 'FILE_DELETE_FAILED';
            throw error;
        }
    }

    return prisma.sponsor.delete({
        where: { id },
    });
};

/**
 * Mencari item sponsor berdasarkan ID.
 * @param {number} id - ID item.
 * @returns {Promise<object|null>}
 */
export const findSponsorItemById = (id) => {
    return prisma.sponsor.findUnique({ where: { id } });
}

// testimonial admin services

/**
 * Mengambil semua item testimonial untuk admin.
 * @returns {Promise<Array>} List semua item testimonial.
 */
export const getAllTestimonials = () => {
    return prisma.testimonial.findMany({ orderBy: { sort_order: 'asc' } });
};

/**
 * Membuat item testimonial baru.
 * @param {object} data - Data untuk item baru.
 * @returns {Promise<object>} Item yang baru dibuat.
 */
export const createTestimonial = (data) => {
    return prisma.testimonial.create({ data });
};

/**
 * Memperbarui item testimonial berdasarkan ID.
 * @param {number} id - ID item yang akan diupdate.
 * @param {object} data - Data baru untuk item.
 * @returns {Promise<object>} Item yang sudah diupdate.
 */
export const updateTestimonial = async (id, data) => {
     const oldItem = await prisma.testimonial.findUnique({ where: { id } });

    const updatedItem = await prisma.testimonial.update({
        where: { id },
        data,
    });
    
    if (data.avatar_url && oldItem.avatar_url && oldItem.avatar_url !== updatedItem.avatar_url) {
        try {
            const relativePath = oldItem.avatar_url.startsWith('/')
                ? oldItem.avatar_url.substring(1)
                : oldItem.avatar_url;
            
            const oldFilePath = path.join(process.cwd(), 'public', relativePath);
            
            await fs.unlink(oldFilePath);
            console.log(`File lama berhasil dihapus: ${oldFilePath}`);

        } catch (err) {
            console.error(`Gagal menghapus file lama (mungkin sudah tidak ada): ${oldItem.avatar_url}`, err.code);
        }
    }

    return updatedItem;
};

/**
 * Menghapus item testimonial berdasarkan ID.
 * @param {number} id - ID item yang akan dihapus.
 * @returns {Promise<void>}
 */
export const deleteTestimonial = async (id) => {
   const itemToDelete = await prisma.testimonial.findUnique({
        where: { id },
    });

    if (!itemToDelete) {
        const error = new Error('Item carousel tidak ditemukan.');
        error.code = 'NOT_FOUND';
        throw error;
    }

    if (itemToDelete.avatar_url) {
        const relativePath = itemToDelete.avatar_url.startsWith('/')
            ? itemToDelete.avatar_url.substring(1)
            : itemToDelete.avatar_url;
        
        const filePath = path.join(process.cwd(), 'public', relativePath);

        try {
            await fs.unlink(filePath);
        } catch (err) {
            console.error(`Gagal menghapus file fisik: ${filePath}`, err);
            
            const error = new Error(`Gagal menghapus file gambar di server. Data di database tidak dihapus. Error code: ${err.code}`);
            error.code = 'FILE_DELETE_FAILED';
            throw error;
        }
    }

    return prisma.testimonial.delete({
        where: { id },
    });
};

/**
 * Mencari item testimonial berdasarkan ID.
 * @param {number} id - ID item.
 * @returns {Promise<object|null>}
 */
export const findTestimonialById = (id) => {
    return prisma.testimonial.findUnique({ where: { id } });
}

// banner admin services

/**
 * Mengambil semua item testimonial untuk admin.
 * @returns {Promise<Array>} List semua item testimonial.
 */
export const getAllBanners = () => {
    return prisma.sponsorBanner.findMany({ orderBy: { sort_order: 'asc' } });
};

/**
 * Membuat item testimonial baru.
 * @param {object} data - Data untuk item baru.
 * @returns {Promise<object>} Item yang baru dibuat.
 */
export const createBanner = (data) => {
    return prisma.sponsorBanner.create({ data });
};

/**
 * Memperbarui item testimonial berdasarkan ID.
 * @param {number} id - ID item yang akan diupdate.
 * @param {object} data - Data baru untuk item.
 * @returns {Promise<object>} Item yang sudah diupdate.
 */
export const updateBanner = async (id, data) => {
     const oldItem = await prisma.sponsorBanner.findUnique({ where: { id } });

    const updatedItem = await prisma.sponsorBanner.update({
        where: { id },
        data,
    });
    
    if (data.image_url && oldItem.image_url && oldItem.image_url !== updatedItem.image_url) {
        try {
            const relativePath = oldItem.image_url.startsWith('/')
                ? oldItem.image_url.substring(1)
                : oldItem.image_url;
            
            const oldFilePath = path.join(process.cwd(), 'public', relativePath);
            
            await fs.unlink(oldFilePath);
            console.log(`File lama berhasil dihapus: ${oldFilePath}`);

        } catch (err) {
            console.error(`Gagal menghapus file lama (mungkin sudah tidak ada): ${oldItem.image_url}`, err.code);
        }
    }

    return updatedItem;
};

/**
 * Menghapus item testimonial berdasarkan ID.
 * @param {number} id - ID item yang akan dihapus.
 * @returns {Promise<void>}
 */
export const deleteBanner = async (id) => {
   const itemToDelete = await prisma.sponsorBanner.findUnique({
        where: { id },
    });

    if (!itemToDelete) {
        const error = new Error('Item carousel tidak ditemukan.');
        error.code = 'NOT_FOUND';
        throw error;
    }

    if (itemToDelete.image_url) {
        const relativePath = itemToDelete.image_url.startsWith('/')
            ? itemToDelete.image_url.substring(1)
            : itemToDelete.image_url;
        
        const filePath = path.join(process.cwd(), 'public', relativePath);

        try {
            await fs.unlink(filePath);
        } catch (err) {
            console.error(`Gagal menghapus file fisik: ${filePath}`, err);
            
            const error = new Error(`Gagal menghapus file gambar di server. Data di database tidak dihapus. Error code: ${err.code}`);
            error.code = 'FILE_DELETE_FAILED';
            throw error;
        }
    }

    return prisma.sponsorBanner.delete({
        where: { id },
    });
};

/**
 * Mencari item testimonial berdasarkan ID.
 * @param {number} id - ID item.
 * @returns {Promise<object|null>}
 */
export const findBannerById = (id) => {
    return prisma.sponsorBanner.findUnique({ where: { id } });
}

// main event admin services

/**
 * Mengambil semua item testimonial untuk admin.
 * @returns {Promise<Array>} List semua item testimonial.
 */
export const getAllMainEvents = () => {
    return prisma.mainEvent.findMany();
};

/**
 * Membuat item testimonial baru.
 * @param {object} data - Data untuk item baru.
 * @returns {Promise<object>} Item yang baru dibuat.
 */
export const createMainEvent = (data) => {
    return prisma.mainEvent.create({ data });
};

/**
 * Memperbarui item testimonial berdasarkan ID.
 * @param {number} id - ID item yang akan diupdate.
 * @param {object} data - Data baru untuk item.
 * @returns {Promise<object>} Item yang sudah diupdate.
 */
export const updateMainEvent = async (id, data) => {
     const oldItem = await prisma.mainEvent.findUnique({ where: { id } });

    const updatedItem = await prisma.mainEvent.update({
        where: { id },
        data,
    });
    
    if (data.hero_image_url && oldItem.hero_image_url && oldItem.hero_image_url !== updatedItem.hero_image_url) {
        try {
            const relativePath = oldItem.hero_image_url.startsWith('/')
                ? oldItem.hero_image_url.substring(1)
                : oldItem.hero_image_url;
            
            const oldFilePath = path.join(process.cwd(), 'public', relativePath);
            
            await fs.unlink(oldFilePath);
            console.log(`File lama berhasil dihapus: ${oldFilePath}`);

        } catch (err) {
            console.error(`Gagal menghapus file lama (mungkin sudah tidak ada): ${oldItem.hero_image_url}`, err.code);
        }
    }

    return updatedItem;
};

/**
 * Menghapus item testimonial berdasarkan ID.
 * @param {number} id - ID item yang akan dihapus.
 * @returns {Promise<void>}
 */
export const deleteMainEvent = async (id) => {
    const itemToDelete = await prisma.mainEvent.findUnique({
        where: { id },
    });

    if (!itemToDelete) {
        const error = new Error('Item carousel tidak ditemukan.');
        error.code = 'NOT_FOUND';
        throw error;
    }

    if (itemToDelete.hero_image_url) {
        const relativePath = itemToDelete.hero_image_url.startsWith('/')
            ? itemToDelete.hero_image_url.substring(1)
            : itemToDelete.hero_image_url;
        
        const filePath = path.join(process.cwd(), 'public', relativePath);

        try {
            await fs.unlink(filePath);
        } catch (err) {
            console.error(`Gagal menghapus file fisik: ${filePath}`, err);
            
            const error = new Error(`Gagal menghapus file gambar di server. Data di database tidak dihapus. Error code: ${err.code}`);
            error.code = 'FILE_DELETE_FAILED';
            throw error;
        }
    }

    return prisma.mainEvent.delete({
        where: { id },
    });
};

/**
 * Mencari item testimonial berdasarkan ID.
 * @param {number} id - ID item.
 * @returns {Promise<object|null>}
 */
export const findMainEventById = (id) => {
    return prisma.mainEvent.findUnique({ where: { id } });
}
