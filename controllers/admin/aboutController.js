import * as programService from '../../services/aboutService.js';
import { getFilePath } from '../../utils/fileHelper.js';

// --- Controllers untuk Publik (About Us Page) ---
export const getPublicPrograms = async (req, res) => {
    try {
        const programs = await programService.getAllPrograms(false); // Ambil hanya yang published
        res.status(200).json(programs);
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil data program.', error: error.message });
    }
};

// --- Controllers untuk Admin Dashboard ---
export const getAllProgramsAdmin = async (req, res) => {
    try {
        const programs = await programService.getAllPrograms(true); // Ambil semua data
        res.status(200).json(programs);
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil data program untuk admin.', error: error.message });
    }
};

export const createProgram = async (req, res) => {
    try {
        const data = {
            ...req.body,
            sort_order: parseInt(req.body.sort_order, 10) || 0,
            is_published: req.body.is_published === 'true',
            icon_url: req.file ? getFilePath(req.file) : null,
        };
        const newProgram = await programService.createProgram(data);
        res.status(201).json(newProgram);
    } catch (error) {
        res.status(400).json({ message: 'Gagal membuat program baru.', error: error.message });
    }
};

export const updateProgram = async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) return res.status(400).json({ message: 'ID tidak valid.' });

    try {
        const data = { ...req.body };
        if (req.file) {
            data.icon_url = getFilePath(req.file);
        }
        if (data.sort_order) {
            data.sort_order = parseInt(data.sort_order, 10);
        }
        if (Object.prototype.hasOwnProperty.call(data, 'is_published')) {
            data.is_published = data.is_published === 'true';
        }

        const updatedProgram = await programService.updateProgram(id, data);
        res.status(200).json(updatedProgram);
    } catch (error) {
        res.status(400).json({ message: 'Gagal memperbarui program.', error: error.message });
    }
};

export const deleteProgram = async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) return res.status(400).json({ message: 'ID tidak valid.' });

    try {
        await programService.deleteProgram(id);
        res.status(204).send();
    } catch (error) {
        res.status(400).json({ message: 'Gagal menghapus program.', error: error.message });
    }
};