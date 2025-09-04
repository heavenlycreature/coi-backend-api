import prisma from '../../prisma/client.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        // 1. Cari user (tetap sama, ini sudah baik)
        const user = await prisma.user.findUnique({ where: { email } });

        // 2. Validasi dasar (tetap sama)
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: 'Email atau password salah.' });
        }


        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '5h' }
        );

        // 4. Buat respons yang akan dikirim, termasuk token
        const responsePayload = {
            message: 'Otentikasi berhasil.', // Pesan lebih netral
            token,
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role,
            }
        };

        // 5. Selalu kembalikan status 200 OK jika kredensial benar
        // Biarkan frontend yang memutuskan apa yang harus dilakukan berdasarkan 'status'
        return res.status(200).json(responsePayload);

    } catch (error) {
        console.error('Login error:', error);
        return res.status(500).json({
            message: 'Terjadi kesalahan saat login.',
        });
    }
};
