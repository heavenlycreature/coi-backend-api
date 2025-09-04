// src/services/galleryService.js
import prisma from '../prisma/client.js';

// --- Album ---
export const createAlbum = (data) => prisma.album.create({ data });
export const getAlbums = (is_published) => {
    const where = is_published ? { is_published: true } : {};
    return prisma.album.findMany({ where, orderBy: { sort_order: 'asc' } });
};
export const getAlbumWithPhotos = (id, is_published) => {
    const photoWhere = is_published ? { is_published: true } : {};
    return prisma.album.findUnique({
        where: { id: parseInt(id) },
        include: {
            photos: {
                where: photoWhere,
                orderBy: { sort_order: 'asc' }
            }
        }
    });
};
export const updateAlbum = (id, data) => prisma.album.update({ where: { id: parseInt(id) }, data });
export const deleteAlbum = (id) => prisma.album.delete({ where: { id: parseInt(id) } });

// --- Photo ---
export const createPhoto = (data) => prisma.photo.create({ data });
export const getPhotoById = (id) => prisma.photo.findUnique({ where: { id: parseInt(id) } });
export const updatePhoto = (id, data) => prisma.photo.update({ where: { id: parseInt(id) }, data });
export const deletePhoto = (id) => prisma.photo.delete({ where: { id: parseInt(id) } });