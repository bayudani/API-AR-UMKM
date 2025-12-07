import prisma from '../db/prisma.js'; // Pastikan path ini bener ke file prisma client lo
import bcrypt from 'bcryptjs';

async function main() {
    console.log("🌱 Mulai bercocok tanam data (Seeding)...");

    // === 1. BIKIN AKUN ADMIN ===
    // Cek dulu, admin udah ada belom?
    const existingAdmin = await prisma.admin.findUnique({
        where: { username: 'admin' }
    });

    if (!existingAdmin) {
        // Nah ini kuncinya! Kita hash dulu passwordnya.
        // '10' itu salt rounds, biar enkripsinya kuat.
        const hashedPassword = await bcrypt.hash('admin123', 10);

        await prisma.admin.create({
            data: {
                username: 'admin',
                password: hashedPassword // Simpen yang udah di-hash
            }
        });
        console.log("✅ Akun Admin berhasil dibuat!");
        console.log("   👉 Username: admin");
        console.log("   👉 Password: admin123");
    } else {
        console.log("ℹ️ Admin udah ada, skip bikin admin baru.");
    }

    // === 2. BIKIN PRODUK DUMMY (Biar gak sepi) ===
    // Kita cek kalo belum ada produk sama sekali, kita isi satu
    const productCheck = await prisma.product.findFirst();

    if (!productCheck) {
        await prisma.product.create({
            data: {
                slug: 'keripik-nangka-premium',
                name: 'Keripik Nangka Premium',
                price: 'Rp 18.000',
                description: 'Oleh-oleh wajib, nangka matang digoreng dengan vacuum frying. Rasanya valid no debat!',
                image_url: 'https://images.unsplash.com/photo-1599525622055-635e6c70308d?q=80&w=300&auto=format&fit=crop',
                video_url: '' // Kosongin aja dlu
            }
        });
        console.log("✅ Produk dummy 'Keripik Nangka' berhasil dibuat!");
    } else {
        console.log("ℹ️ Produk udah ada, skip bikin produk dummy.");
    }

    console.log("🌱 Seeding selesai! Ready to run 🚀");
}

main()
    .catch((e) => {
        console.error("❌ Waduh, error pas seeding:", e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });