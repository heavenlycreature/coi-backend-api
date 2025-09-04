import prisma from '../prisma/client.js';

const getPaginatedResults = async (model, page, pageSize, where = {}, orderBy = {}) => {
    const skip = (page - 1) * pageSize;
    const take = pageSize;
    const [data, total] = await Promise.all([
        model.findMany({ where, skip, take, orderBy }),
        model.count({ where })
    ]);
    return { data, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
};

export const createEvent = (data) => prisma.event.create({ data });
export const getEvents = (page, pageSize, is_published) => {
    const where = is_published ? { is_published: true } : {};
    return getPaginatedResults(prisma.event, page, pageSize, where, { start_date: 'desc' });
};
export const getEventBySlug = (slug) => prisma.event.findUnique({ where: { slug, is_published: true } });
export const getEventByIdForAdmin = (id) => prisma.event.findUnique({ where: { id: parseInt(id) } });
export const updateEvent = (id, data) => prisma.event.update({ where: { id: parseInt(id) }, data });
export const deleteEvent = (id) => prisma.event.delete({ where: { id: parseInt(id) } });