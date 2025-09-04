import * as homeService from '../../services/homeService.js';
import prisma from '../../prisma/client.js';
import { getFilePath } from '../../utils/fileHelper.js'; // Kita akan buat file ini



// === PUBLIC CONTROLLER ===
export const getHomePageData = async (req, res) => {
    try {
        const data = await homeService.fetchHomePageData();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil data halaman utama.', error: error.message });
    }
};

// === ADMIN CAROUSEL CONTROLLERS ===

export const getAllCarouselItems = async (req, res) => {
    try {
        const items = await homeService.getAllCarouselItems();
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil data carousel.', error: error.message });
    }
};

export const createCarouselItem = async (req, res) => {
    const MAX_ITEMS = 4;
    const currentItemCount = await prisma.homeCarouselItem.count();
    if (currentItemCount >= MAX_ITEMS) {
        return res.status(400).json({
            message: `Upload gagal. Jumlah item carousel sudah mencapai batas maksimal (${MAX_ITEMS}).`
        });
    }
    // --- AKHIR VALIDASI BARU ---

    if (!req.file) {
        return res.status(400).json({ 
            message: 'Validasi gagal.', 
            errors: { image_url: 'File gambar wajib diunggah.' } 
        });
    }

    try {
        const data = {
            ...req.body,
            image_url: getFilePath(req.file),
            sort_order: currentItemCount + 1, // Default ke urutan terakhir
            is_published: true,
        };
        const newItem = await homeService.createCarouselItem(data);
        res.status(201).json(newItem);
    } catch (error) {
        res.status(400).json({ message: 'Gagal membuat item carousel.', error: error.message });
    }
};

export const updateCarouselItem = async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
        return res.status(400).json({ message: 'ID tidak valid.' });
    }

    try {
        const itemExists = await homeService.findCarouselItemById(id);
        if (!itemExists) {
            return res.status(404).json({ message: `Item carousel dengan ID ${id} tidak ditemukan.` });
        }

        const data = { ...req.body };
        if (req.file) {
            data.image_url = getFilePath(req.file);
        }
        if (data.sort_order) {
            data.sort_order = parseInt(data.sort_order, 10);
        }
        if (Object.prototype.hasOwnProperty.call(data, 'is_published')) {
            data.is_published = data.is_published === 'true' || data.is_published === true;
        }

        const updatedItem = await homeService.updateCarouselItem(id, data);
        res.status(200).json(updatedItem);

    } catch (error) {
        res.status(400).json({ message: 'Gagal memperbarui item carousel.', error: error.message });
    }
};

export const deleteCarouselItem = async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
        return res.status(400).json({ message: 'ID tidak valid.' });
    }
    
    try {
        await homeService.deleteCarouselItem(id);
        res.status(204).send();
    } catch (error) {
        if (error.message === 'NOT_FOUND') {
            return res.status(404).json({ message: `Item carousel dengan ID ${id} tidak ditemukan.` });
        }
        res.status(500).json({ message: 'Gagal menghapus item carousel.', error: error.message });
    }
};

// === ADMIN sponsor CONTROLLERS ===

export const getAllSponsorItems = async (req, res) => {
    try {
        const items = await homeService.getAllSponsorItems();
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil data sponsor.', error: error.message });
    }
};

export const createSponsorItem = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ 
            message: 'Validasi gagal.', 
            errors: { logo_url: 'File gambar wajib diunggah.' } 
        });
    }

    try {
        const data = {
            ...req.body,
            logo_url: getFilePath(req.file),
            sort_order: parseInt(req.body.sort_order, 10) || 0,
            is_published: req.body.is_published === 'true',
        };
        const newItem = await homeService.createSponsorItem(data);
        res.status(201).json(newItem);
    } catch (error) {
        res.status(400).json({ message: 'Gagal membuat item sponsor.', error: error.message });
    }
};

export const updateSponsorItem = async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
        return res.status(400).json({ message: 'ID tidak valid.' });
    }

    try {
        const itemExists = await homeService.findSponsorItemById(id);
        if (!itemExists) {
            return res.status(404).json({ message: `Item sponsor dengan ID ${id} tidak ditemukan.` });
        }

        const data = { ...req.body };
        if (req.file) {
            data.logo_url = getFilePath(req.file);
        }
        if (data.sort_order) {
            data.sort_order = parseInt(data.sort_order, 10);
        }
        if (data.is_published) {
            data.is_published = data.is_published === 'true';
        }

        const updatedItem = await homeService.updateSponsorItem(id, data);
        res.status(200).json(updatedItem);

    } catch (error) {
        res.status(400).json({ message: 'Gagal memperbarui item sponsor.', error: error.message });
    }
};

export const deleteSponsorItem = async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
        return res.status(400).json({ message: 'ID tidak valid.' });
    }
    
    try {
        await homeService.deleteSponsorItem(id);
        res.status(204).send();
    } catch (error) {
        if (error.message === 'NOT_FOUND') {
            return res.status(404).json({ message: `Item sponsor dengan ID ${id} tidak ditemukan.` });
        }
        res.status(500).json({ message: 'Gagal menghapus item carousel.', error: error.message });
    }
};


// === ADMIN banner CONTROLLERS ===

export const getAllBanners = async (req, res) => {
    try {
        const items = await homeService.getAllBanners();
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil data banner.', error: error.message });
    }
};

export const createBanner = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ 
            message: 'Validasi gagal.', 
            errors: { image_url: 'File gambar wajib diunggah.' } 
        });
    }

    try {
        const data = {
            ...req.body,
            image_url: getFilePath(req.file),
            sort_order: parseInt(req.body.sort_order, 10) || 0,
            is_published: req.body.is_published === 'true',
        };
        const newItem = await homeService.createBanner(data);
        res.status(201).json(newItem);
    } catch (error) {
        res.status(400).json({ message: 'Gagal membuat item banner.', error: error.message });
    }
};

export const updateBanner = async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
        return res.status(400).json({ message: 'ID tidak valid.' });
    }

    try {
        const itemExists = await homeService.findBannerById(id);
        if (!itemExists) {
            return res.status(404).json({ message: `Item carousel dengan ID ${id} tidak ditemukan.` });
        }

        const data = { ...req.body };
        if (req.file) {
            data.image_url = getFilePath(req.file);
        }
        if (data.sort_order) {
            data.sort_order = parseInt(data.sort_order, 10);
        }
        if (data.is_published) {
            data.is_published = data.is_published === 'true';
        }

        const updatedItem = await homeService.updateBanner(id, data);
        res.status(200).json(updatedItem);

    } catch (error) {
        res.status(400).json({ message: 'Gagal memperbarui item banner.', error: error.message });
    }
};

export const deleteBanner = async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
        return res.status(400).json({ message: 'ID tidak valid.' });
    }
    
    try {
        await homeService.deleteBanner(id);
        res.status(204).send();
    } catch (error) {
        if (error.message === 'NOT_FOUND') {
            return res.status(404).json({ message: `Item carousel dengan ID ${id} tidak ditemukan.` });
        }
        res.status(500).json({ message: 'Gagal menghapus item banner.', error: error.message });
    }
};

// === ADMIN Testimoni CONTROLLERS ===

export const getAllTestimonials = async (req, res) => {
    try {
        const items = await homeService.getAllTestimonials();
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil data carousel.', error: error.message });
    }
};

export const createTestimonial = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ 
            message: 'Validasi gagal.', 
            errors: { avatar_url: 'File gambar wajib diunggah.' } 
        });
    }

    try {
        const data = {
            ...req.body,
            avatar_url: getFilePath(req.file),
            sort_order: parseInt(req.body.sort_order, 10) || 0,
            is_published: req.body.is_published === 'true',
        };
        const newItem = await homeService.createTestimonial(data);
        res.status(201).json(newItem);
    } catch (error) {
        res.status(400).json({ message: 'Gagal menambahkan testimoni.', error: error.message });
    }
};

export const updateTestimonial = async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
        return res.status(400).json({ message: 'ID tidak valid.' });
    }

    try {
        const itemExists = await homeService.findTestimonialById(id);
        if (!itemExists) {
            return res.status(404).json({ message: `Testimoni dengan ID ${id} tidak ditemukan.` });
        }

        const data = { ...req.body };
        if (req.file) {
            data.avatar_url = getFilePath(req.file);
        }
        if (data.sort_order) {
            data.sort_order = parseInt(data.sort_order, 10);
        }
        if (data.is_published) {
            data.is_published = data.is_published === 'true';
        }

        const updatedItem = await homeService.updateTestimonial(id, data);
        res.status(200).json(updatedItem);

    } catch (error) {
        res.status(400).json({ message: 'Gagal memperbarui testimonial.', error: error.message });
    }
};

export const deleteTestimonial = async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
        return res.status(400).json({ message: 'ID tidak valid.' });
    }
    
    try {
        await homeService.deleteTestimonial(id);
        res.status(204).send();
    } catch (error) {
        if (error.message === 'NOT_FOUND') {
            return res.status(404).json({ message: `Testimoni dengan ID ${id} tidak ditemukan.` });
        }
        res.status(500).json({ message: 'Gagal menghapus testimoni.', error: error.message });
    }
};

// === ADMIN Main Event CONTROLLERS ===

export const getAllMainEvents = async (req, res) => {
    try {
        const items = await homeService.getAllMainEvents();
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil data acara.', error: error.message });
    }
};

export const createMainEvent = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ 
            message: 'Validasi gagal.', 
            errors: { hero_image_url: 'File gambar wajib diunggah.' } 
        });
    }

    try {
        const data = {
            ...req.body,
            hero_image_url: getFilePath(req.file),
        };
        const newItem = await homeService.createMainEvent(data);
        res.status(201).json(newItem);
    } catch (error) {
        res.status(400).json({ message: 'Gagal menambahkan acara.', error: error.message });
    }
};

export const updateMainEvent = async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
        return res.status(400).json({ message: 'ID tidak valid.' });
    }

    try {
        const itemExists = await homeService.findTestimonialById(id);
        if (!itemExists) {
            return res.status(404).json({ message: `Testimoni dengan ID ${id} tidak ditemukan.` });
        }

        const data = { ...req.body };
        if (req.file) {
            data.hero_image_url = getFilePath(req.file);
        }

        const updatedItem = await homeService.updateMainEvent(id, data);
        res.status(200).json(updatedItem);

    } catch (error) {
        res.status(400).json({ message: 'Gagal memperbarui acara.', error: error.message });
    }
};

export const deleteMainEvent = async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
        return res.status(400).json({ message: 'ID tidak valid.' });
    }
    
    try {
        await homeService.deleteMainEvent(id);
        res.status(204).send();
    } catch (error) {
        if (error.message === 'NOT_FOUND') {
            return res.status(404).json({ message: `Acara dengan ID ${id} tidak ditemukan.` });
        }
        res.status(500).json({ message: 'Gagal menghapus acara.', error: error.message });
    }
};