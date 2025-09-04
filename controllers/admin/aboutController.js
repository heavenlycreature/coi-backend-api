import * as aboutService from '../../services/aboutService.js';

export const getAllPrograms = async (req, res) => {
    try {
        const data = await aboutService.getPrograms();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createCrudController = (service) => ({
    create: async (req, res) => {
        try {
            const data = { ...req.body };
            if (req.file) data[Object.keys(data).find(k => k.includes('_url'))] = getFilePath(req.file);
            const item = await service.create(data);
            res.status(201).json(item);
        } catch (error) { res.status(400).json({ message: error.message }); }
    },
    getAll: async (req, res) => {
        try {
            const items = await service.getAll();
            res.json(items);
        } catch (error) { res.status(500).json({ message: error.message }); }
    },
    update: async (req, res) => {
        try {
            const data = { ...req.body };
            if (req.file) data[Object.keys(data).find(k => k.includes('_url'))] = getFilePath(req.file);
            const item = await service.update(req.params.id, data);
            res.json(item);
        } catch (error) { res.status(400).json({ message: error.message }); }
    },
    delete: async (req, res) => {
        try {
            await service.delete(req.params.id);
            res.status(204).send();
        } catch (error) { res.status(400).json({ message: error.message }); }
    }
});

export const aboutController = createCrudController({
    create: aboutService.createProgram,
    getAll: aboutService.getPrograms,
    update: aboutService.updateProgram,
    delete: aboutService.deleteProgram
});
