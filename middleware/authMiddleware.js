import jwt from 'jsonwebtoken';
import 'dotenv/config';


const JWT_SECRET = process.env.JWT_SECRET;

const verifyToken = (req, res, next) => {
    
    const authHeader = req.headers['authorization'];

    //  ambil bagian tokennya aja (setelah kata "Bearer ")
    const token = authHeader && authHeader.split(' ')[1];

    // 2. Cek ada tokennya
    if (!token) {
        return res.status(401).json({
            status: 'fail',
            message: "Token tidak ditemukan! Silakan login dulu."
        });
    }

    // 3. Verifikasi token valid atau enggak
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) {
            // Bisa jadi tokennya expired atau emang token ngasal
            return res.status(403).json({
                status: 'fail',
                message: "Token tidak valid atau udah expired! Login ulang."
            });
        }

        
        req.user = decoded;
        next(); 
    });
};

export default verifyToken;