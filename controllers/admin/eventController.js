import * as eventService from '../../services/eventService.js';
import slugify from '../../utils/slugify.js';

export const createEvent = async (req, res) => {
    try {
        const { title, start_date, ...rest } = req.body;
        const slug = slugify(title, { lower: true, strict: true });
        const data = {
            title,
            slug,
            start_date: new Date(start_date),
            ...rest,
            is_featured: rest.is_featured === 'true',
            is_published: rest.is_published === 'true',
            hero_image_url: req.file ? getFilePath(req.file) : null
        };
        const event = await eventService.createEvent(data);
        res.status(201).json(event);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const getAllEvents = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const pageSize = parseInt(req.query.pageSize) || 12;
        const result = await eventService.getEvents(page, pageSize, true); // Public view
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};