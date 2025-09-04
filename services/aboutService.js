import prisma from '../prisma/client.js';

export const createProgram = (data) => prisma.program.create({ data });
export const getPrograms = (is_published) => {
    const where = is_published ? { is_published: true } : {};
    return prisma.program.findMany({ where, orderBy: { sort_order: 'asc' } });
};
export const getProgramById = (id) => prisma.program.findUnique({ where: { id: parseInt(id) } });
export const updateProgram = (id, data) => prisma.program.update({ where: { id: parseInt(id) }, data });
export const deleteProgram = (id) => prisma.program.delete({ where: { id: parseInt(id) } });