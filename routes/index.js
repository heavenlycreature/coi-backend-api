import { Router } from 'express';
import { authenticateAdmin } from '../middleware/authMiddleware.js';
import {createUploader} from '../middleware/upload.js';

// Impor semua controller yang dibutuhkan
import * as authController from '../controllers/auth/authController.js';
import * as homeController from '../controllers/admin/homeController.js';
import * as aboutController from '../controllers/admin/aboutController.js';
import * as eventController from '../controllers/admin/eventController.js';
// import * as galleryController from '../controllers/galleryController.js';
// import * as newsController from '../controllers/newsController.js';
// import * as contactController from '../controllers/contactController.js';

// Buat instance uploader khusus untuk setiap jenis file
const carouselUploader = createUploader('carousel');
const testimonialUploader = createUploader('avatar-testi');
const bannerUploader = createUploader('sponsor-banner');
const sponsorUploader = createUploader('sponsor-logo');
const mainEventUploader = createUploader('main-events');
const eventUploader = createUploader('events-scheduled');
const programUploader = createUploader('programs');

const router = Router();

// =================================================================
// AUTH ROUTES
// =================================================================
router.post('/auth/login', authController.loginUser);
// router.post('/auth/register', authController.registerAdmin); // Sebaiknya di-nonaktifkan setelah setup


// =================================================================
// HOME ROUTES
// =================================================================
// Public
router.get('/home', homeController.getHomePageData);

// Admin: Carousel
router.get('/home/carousel', authenticateAdmin, homeController.getAllCarouselItems);
router.post('/home/carousel', authenticateAdmin, carouselUploader.single('image_url'), homeController.createCarouselItem);
router.put('/home/carousel/:id', authenticateAdmin, carouselUploader.single('image_url'), homeController.updateCarouselItem);
router.delete('/home/carousel/:id', authenticateAdmin, homeController.deleteCarouselItem);

// Admin: Testimonials
router.get('/home/testimonials', authenticateAdmin, homeController.getAllTestimonials);
router.post('/home/testimonials', authenticateAdmin, testimonialUploader.single('avatar_url'), homeController.createTestimonial);
router.put('/home/testimonials/:id', authenticateAdmin, testimonialUploader.single('avatar_url'), homeController.updateTestimonial);
router.delete('/home/testimonials/:id', authenticateAdmin, homeController.deleteTestimonial);

// Admin: Sponsors
router.get('/home/sponsors', authenticateAdmin, homeController.getAllSponsorItems);
router.post('/home/sponsors', authenticateAdmin, sponsorUploader.single('logo_url'), homeController.createSponsorItem);
router.put('/home/sponsors/:id', authenticateAdmin, sponsorUploader.single('logo_url'), homeController.updateSponsorItem);
router.delete('/home/sponsors/:id', authenticateAdmin, homeController.deleteSponsorItem);

// Admin: Sponsor Banners
router.get('/home/sponsor-banners', authenticateAdmin, homeController.getAllBanners);
router.post('/home/sponsor-banners', authenticateAdmin, bannerUploader.single('image_url'), homeController.createBanner);
router.put('/home/sponsor-banners/:id', authenticateAdmin, bannerUploader.single('image_url'), homeController.updateBanner);
router.delete('/home/sponsor-banners/:id', authenticateAdmin, homeController.deleteBanner);

// Admin: Main event
router.get('/home/main-events', authenticateAdmin, homeController.getAllMainEvents);
router.post('/home/main-events', authenticateAdmin, mainEventUploader.single('hero_image_url'), homeController.createMainEvent);
router.put('/home/main-events/:id', authenticateAdmin, mainEventUploader.single('hero_image_url'), homeController.updateMainEvent);
router.delete('/home/main-events/:id', authenticateAdmin, homeController.deleteMainEvent);

// // =================================================================
// // ABOUT (PROGRAMS) ROUTES
// // =================================================================
// Public
router.get('/programs', aboutController.getPublicPrograms);

// Admin
router.get('/admin/programs', authenticateAdmin, aboutController.getAllProgramsAdmin);
// router.get('/programs/admin/:id', authenticateAdmin, aboutController.getProgramById);
router.post('/admin/programs', authenticateAdmin, programUploader.single('icon_url'), aboutController.createProgram);
router.put('/admin/programs/:id', authenticateAdmin, programUploader.single('icon_url'), aboutController.updateProgram);
router.delete('/admin/programs/:id', authenticateAdmin, aboutController.deleteProgram);


// // =================================================================
// // EVENT ROUTES
// // =================================================================
// // Public
router.get('/events', eventController.getPublicEvents);
// router.get('/events/:slug', eventController.getEventBySlug);

// // Admin
router.get('/admin/events', authenticateAdmin, eventController.getAllEvents);
// router.get('/admin/events/:id', authenticateAdmin, eventController.getEventByIdForAdmin);
router.post('/admin/events', authenticateAdmin, eventUploader.single('hero_image_url'), eventController.createEvent);
router.put('/admin/events/:id', authenticateAdmin, eventUploader.single('hero_image_url'), eventController.updateEvent);
router.delete('/admin/events/:id', authenticateAdmin, eventController.deleteEvent);


// // =================================================================
// // GALLERY ROUTES
// // =================================================================
// // --- Albums ---
// // Public
// router.get('/gallery/albums', galleryController.getAllAlbumsPublic);
// router.get('/gallery/albums/:id', galleryController.getAlbumWithPhotosPublic);

// // Admin
// router.get('/gallery/admin/albums', authenticateAdmin, galleryController.getAllAlbumsAdmin);
// router.get('/gallery/admin/albums/:id', authenticateAdmin, galleryController.getAlbumByIdAdmin);
// router.post('/gallery/albums', authenticateAdmin, upload.single('cover_url'), galleryController.createAlbum);
// router.put('/gallery/albums/:id', authenticateAdmin, upload.single('cover_url'), galleryController.updateAlbum);
// router.delete('/gallery/albums/:id', authenticateAdmin, galleryController.deleteAlbum);

// // --- Photos ---
// // Admin (Photo management is typically admin-only)
// router.post('/gallery/albums/:albumId/photos', authenticateAdmin, upload.single('image_url'), galleryController.createPhoto);
// router.put('/gallery/photos/:id', authenticateAdmin, upload.single('image_url'), galleryController.updatePhoto);
// router.delete('/gallery/photos/:id', authenticateAdmin, galleryController.deletePhoto);


// // =================================================================
// // NEWS ROUTES
// // =================================================================
// // Public
// router.get('/news-links', newsController.getAllNewsLinksPublic);

// // Admin
// router.get('/news-links/admin', authenticateAdmin, newsController.getAllNewsLinksAdmin);
// router.get('/news-links/admin/:id', authenticateAdmin, newsController.getNewsLinkById);
// router.post('/news-links', authenticateAdmin, upload.single('image_url'), newsController.createNewsLink);
// router.put('/news-links/:id', authenticateAdmin, upload.single('image_url'), newsController.updateNewsLink);
// router.delete('/news-links/:id', authenticateAdmin, newsController.deleteNewsLink);


// // =================================================================
// // CONTACT ROUTES
// // =================================================================
// // Public
// router.post('/contact', contactController.submitMessage);

// // Admin
// router.get('/contact', authenticateAdmin, contactController.getAllMessages);
// router.put('/contact/:id/status', authenticateAdmin, contactController.updateMessageStatus);
// router.delete('/contact/:id', authenticateAdmin, contactController.deleteMessage);


export default router;