import prisma from '../prisma/client.js';

// Helper function from eventService, could be moved to a common utility file
const getPaginatedResults = async (model, page, pageSize, where = {}, orderBy = {}) => {
    const skip = (page - 1) * pageSize;
    const take = pageSize;
    const [data, total] = await Promise.all([
        model.findMany({ where, skip, take, orderBy }),
        model.count({ where })
    ]);
    return { data, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
};

export const createNewsLink = (data) => prisma.newsLink.create({ data });
export const getNewsLinks = (page, pageSize, is_published) => {
    const where = is_published ? { is_published: true } : {};
    const orderBy = { published_at: 'desc' };
    return getPaginatedResults(prisma.newsLink, page, pageSize, where, orderBy);
};
export const getNewsLinkById = (id) => prisma.newsLink.findUnique({ where: { id: parseInt(id) } });
export const updateNewsLink = (id, data) => prisma.newsLink.update({ where: { id: parseInt(id) }, data });
export const deleteNewsLink = (id) => prisma.newsLink.delete({ where: { id: parseInt(id) } });