
export interface Event {
    id: string;
    title: string;
    category: string;
    organizer: string;
    description: string;
    registrationOpen: string;
    registrationClose: string;
    eventDate: string;
    fee: number;
    location: string;
    image: string;
    requirements: string[];
}

export const events: Event[] = [
    {
        id: "EVT001",
        title: "National Technology Competition 2027",
        category: "Teknologi",
        organizer: "HMPS Teknik Informatika",
        description:
            "Kompetisi teknologi tingkat nasional yang memberikan kesempatan kepada mahasiswa untuk menunjukkan kemampuan dalam bidang teknologi informasi, pemrograman, dan inovasi digital.",
        registrationOpen: "2026-12-01",
        registrationClose: "2027-01-10",
        eventDate: "2027-01-20",
        fee: 25000,
        location: "Universitas Kanjuruhan Malang",
        image:
            "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900",
        requirements: [
            "Mahasiswa aktif perguruan tinggi.",
            "Memiliki kartu identitas mahasiswa.",
            "Mengikuti ketentuan penyelenggara.",
            "Melengkapi formulir pendaftaran.",
        ],
    },
    {
        id: "EVT002",
        title: "UI/UX Design Competition",
        category: "Desain",
        organizer: "Creative Design Community",
        description:
            "Kompetisi desain antarmuka dan pengalaman pengguna untuk mengembangkan solusi digital yang inovatif, menarik, dan mudah digunakan.",
        registrationOpen: "2026-12-05",
        registrationClose: "2027-01-15",
        eventDate: "2027-01-25",
        fee: 50000,
        location: "Online",
        image:
            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
        requirements: [
            "Terbuka untuk mahasiswa.",
            "Peserta dapat mendaftar secara individu atau tim.",
            "Mengumpulkan hasil desain sesuai ketentuan.",
            "Mengikuti seluruh tahapan kompetisi.",
        ],
    },
    {
        id: "EVT003",
        title: "Creative Digital Workshop",
        category: "Teknologi",
        organizer: "Digital Innovation Community",
        description:
            "Workshop untuk mempelajari perkembangan teknologi digital, pengembangan keterampilan, dan penerapan teknologi dalam kehidupan sehari-hari.",
        registrationOpen: "2026-11-01",
        registrationClose: "2026-12-01",
        eventDate: "2027-01-05",
        fee: 0,
        location: "Malang",
        image:
            "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900",
        requirements: [
            "Terbuka untuk umum.",
            "Mengisi formulir pendaftaran.",
            "Mengikuti kegiatan sampai selesai.",
        ],
    },
    {
        id: "EVT004",
        title: "International Startup Competition",
        category: "Bisnis",
        organizer: "Startup Innovation Center",
        description:
            "Kompetisi pengembangan ide bisnis dan startup untuk mendorong kreativitas, inovasi, dan kemampuan kewirausahaan generasi muda.",
        registrationOpen: "2027-01-01",
        registrationClose: "2027-02-10",
        eventDate: "2027-02-20",
        fee: 75000,
        location: "Online",
        image:
            "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=900",
        requirements: [
            "Peserta merupakan mahasiswa atau umum.",
            "Membentuk tim sesuai ketentuan.",
            "Menyiapkan proposal ide bisnis.",
            "Mengikuti proses seleksi.",
        ],
    },
    {
        id: "EVT005",
        title: "National Scientific Paper Competition",
        category: "Akademik",
        organizer: "Student Research Community",
        description:
            "Ajang kompetisi karya tulis ilmiah untuk mengembangkan kemampuan penelitian, berpikir kritis, dan menghasilkan inovasi berbasis ilmu pengetahuan.",
        registrationOpen: "2026-12-15",
        registrationClose: "2027-02-01",
        eventDate: "2027-02-15",
        fee: 30000,
        location: "Universitas Kanjuruhan Malang",
        image:
            "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=900",
        requirements: [
            "Mahasiswa aktif.",
            "Karya merupakan hasil penelitian sendiri.",
            "Mengikuti format penulisan yang ditentukan.",
            "Mengumpulkan karya sebelum batas waktu.",
        ],
    },
    {
        id: "EVT006",
        title: "Mobile App Development Challenge",
        category: "Teknologi",
        organizer: "Developer Student Community",
        description:
            "Kompetisi pengembangan aplikasi mobile untuk menghasilkan solusi digital yang bermanfaat dan inovatif.",
        registrationOpen: "2027-02-01",
        registrationClose: "2027-03-01",
        eventDate: "2027-03-15",
        fee: 40000,
        location: "Online",
        image:
            "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900",
        requirements: [
            "Terbuka untuk mahasiswa.",
            "Peserta memiliki kemampuan dasar pemrograman.",
            "Membuat aplikasi sesuai tema kompetisi.",
            "Melakukan presentasi hasil karya.",
        ],
    },
];

// Mengubah tanggal menjadi format Indonesia
export function formatDate(date: string) {
    return new Date(`${date}T00:00:00`).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

// Format biaya pendaftaran
export function formatPrice(price: number) {
    if (price === 0) return "Gratis";

    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(price);
}

// Status pendaftaran
export function getRegistrationStatus(
    registrationOpen: string,
    registrationClose: string
) {
    const now = new Date();

    const today = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0"),
    ].join("-");

    if (today < registrationOpen) {
        return {
            label: "Belum Dibuka",
            color: "blue",
        };
    }

    if (today <= registrationClose) {
        return {
            label: "Pendaftaran Dibuka",
            color: "green",
        };
    }

    return {
        label: "Pendaftaran Ditutup",
        color: "red",
    };
}
