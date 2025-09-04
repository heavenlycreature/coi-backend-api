import prisma from '../prisma/client.js';

export const createMessage = (data) => prisma.contactMessage.create({ data });
export const getMessages = () => prisma.contactMessage.findMany({ orderBy: { created_at: 'desc' } });
export const updateMessageStatus = (id, status) => prisma.contactMessage.update({
    where: { id: parseInt(id) },
    data: { status }
});
export const deleteMessage = (id) => prisma.contactMessage.delete({ where: { id: parseInt(id) } });