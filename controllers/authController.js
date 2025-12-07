import prisma from '../db/prisma.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import 'dotenv/config';


const JWT_SECRET = process.env.JWT_SECRET ;

export const login = async (req, res) => {
    const { username, password } = req.body;

    // Validasi input
    if (!username || !password) {
        return res.status(400).json({
            status: 'fail',
            message: "Username & Password wajib diisi bestie!"
        });
    }

    try {
        // 1. Cari user di database
        const admin = await prisma.admin.findUnique({
            where: { username }
        });

        // 2. Cek user ada gak?
        if (!admin) {
            return res.status(401).json({ status: 'fail', message: "Username atau Password salah!" });
        }

        // 3. Cek password cocok gak? (Compare hash)
        const isPasswordValid = await bcrypt.compare(password, admin.password);
        if (!isPasswordValid) {
            return res.status(401).json({ status: 'fail', message: "Username atau Password salah!" });
        }

        // 4. Login sukses -> Bikin Token (Berlaku 1 hari)
        const token = jwt.sign(
            { id: admin.id, username: admin.username },
            JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({
            status: 'success',
            message: 'Login berhasil! Jangan lupa simpen tokennya ya.',
            data: {
                username: admin.username,
                token: token // <--- Tiket masuk VIP
            }
        });

    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};