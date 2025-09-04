import * as eventService from '../../services/eventService.js';
import { getFilePath } from '../../utils/fileHelper.js';

// Controller untuk halaman publik
export const getPublicEvents = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const data = await eventService.getPublicEventsPageData(page);
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil data event.', error: error.message });
    }
};

// Controller untuk admin
export const createEvent = async (req, res) => {
    try {
        const data = {
            ...req.body,
            start_date: new Date(req.body.start_date),
            end_date: req.body.end_date ? new Date(req.body.end_date) : null,
            is_featured: req.body.is_featured === 'true',
            is_published: req.body.is_published === 'true',
            hero_image_url: req.file ? getFilePath(req.file) : null,
        };
        const event = await eventService.createEvent(data);
        res.status(201).json(event);
    } catch (error) {
        res.status(400).json({ message: 'Gagal membuat event.', error: error.message });
    }
};

export const getAllEvents = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const events = await eventService.getAllEventsAdmin(page);
        res.status(200).json(events);
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil data event admin.', error: error.message });
    }
};

/**
 * Controller untuk memperbarui (UPDATE) sebuah event.
 */
export const updateEvent = async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
        return res.status(400).json({ message: 'ID event tidak valid.' });
    }

    try {
        // Salin data dari body request
        const data = { ...req.body };

        // 1. Cek jika ada file baru yang diupload
        if (req.file) {
            data.hero_image_url = getFilePath(req.file);
        }

        // 2. Konversi tipe data string dari form-data ke tipe data yang benar
        if (data.start_date) {
            data.start_date = new Date(data.start_date);
        }
        if (Object.prototype.hasOwnProperty.call(data, 'end_date')) {
            data.end_date = data.end_date ? new Date(data.end_date) : null;
        }
        if (Object.prototype.hasOwnProperty.call(data, 'is_featured')) {
            data.is_featured = data.is_featured === 'true';
        }
        if (Object.prototype.hasOwnProperty.call(data, 'is_published')) {
            data.is_published = data.is_published === 'true';
        }
        
        // 3. Panggil service untuk update data di database
        const updatedEvent = await eventService.updateEvent(id, data);
        
        res.status(200).json(updatedEvent);

    } catch (error) {
        res.status(400).json({ message: 'Gagal memperbarui event.', error: error.message });
    }
};

/**
 * Controller untuk MENGHAPUS (DELETE) sebuah event.
 */
export const deleteEvent = async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
        return res.status(400).json({ message: 'ID event tidak valid.' });
    }

    try {
        // Panggil service untuk menghapus file dan data dari database
        await eventService.deleteEvent(id);
        
        // Kirim respons 204 No Content yang menandakan sukses tanpa body
        res.status(204).send();

    } catch (error) {
        res.status(400).json({ message: 'Gagal menghapus event.', error: error.message });
    }
};
