-- Database Schema for PGRI Lubuk Sikaping Portal
-- Generated on 2026-04-19

-- 1. Table for Members
CREATE TABLE IF NOT EXISTS members (
    id VARCHAR(50) PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    nip VARCHAR(50),
    nuptk VARCHAR(50),
    school_name VARCHAR(255),
    level ENUM('SD', 'SLTP', 'SLTA') NOT NULL,
    subject VARCHAR(100),
    phone_number VARCHAR(20),
    photo_url TEXT,
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('PENDING', 'APPROVED', 'REJECTED') DEFAULT 'PENDING'
);

-- 2. Table for Transactions
CREATE TABLE IF NOT EXISTS transactions (
    id VARCHAR(50) PRIMARY KEY,
    type ENUM('INCOME', 'EXPENSE') NOT NULL,
    category ENUM('IURAN_WAJIB', 'IURAN_POKOK', 'SOSIAL', 'OPERASIONAL', 'LAINNYA') NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    description TEXT,
    member_id VARCHAR(50),
    member_name VARCHAR(255),
    FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE SET NULL
);

-- 3. Table for News
CREATE TABLE IF NOT EXISTS news (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    date DATE NOT NULL,
    image TEXT,
    category VARCHAR(100),
    content TEXT
);

-- 4. Table for Agenda
CREATE TABLE IF NOT EXISTS agenda (
    id VARCHAR(50) PRIMARY KEY,
    day VARCHAR(10),
    month VARCHAR(20),
    event VARCHAR(255) NOT NULL,
    time VARCHAR(50),
    description TEXT
);

-- 5. Table for Agenda Syllabus (Struktur Materi)
CREATE TABLE IF NOT EXISTS agenda_syllabus (
    id INT AUTO_INCREMENT PRIMARY KEY,
    agenda_id VARCHAR(50) NOT NULL,
    topic VARCHAR(255) NOT NULL,
    hours INT NOT NULL,
    FOREIGN KEY (agenda_id) REFERENCES agenda(id) ON DELETE CASCADE
);

-- 6. Table for Certificates
CREATE TABLE IF NOT EXISTS certificates (
    id VARCHAR(50) PRIMARY KEY,
    certificate_number VARCHAR(100) UNIQUE NOT NULL,
    member_id VARCHAR(50) NOT NULL,
    member_name VARCHAR(255) NOT NULL,
    agenda_id VARCHAR(50) NOT NULL,
    agenda_title VARCHAR(255) NOT NULL,
    issue_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    hours INT DEFAULT 32,
    grade VARCHAR(50) DEFAULT 'Sangat Baik',
    FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE,
    FOREIGN KEY (agenda_id) REFERENCES agenda(id) ON DELETE CASCADE
);

-- 7. Table for Certificate Syllabus (Back of the Certificate)
CREATE TABLE IF NOT EXISTS certificate_syllabus (
    id INT AUTO_INCREMENT PRIMARY KEY,
    certificate_id VARCHAR(50) NOT NULL,
    topic VARCHAR(255) NOT NULL,
    hours INT NOT NULL,
    FOREIGN KEY (certificate_id) REFERENCES certificates(id) ON DELETE CASCADE
);

-- 8. Table for Documents
CREATE TABLE IF NOT EXISTS documents (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    size VARCHAR(20),
    url TEXT NOT NULL,
    category VARCHAR(50),
    upload_date DATE
);

-- 9. Table for Site Settings (Chairperson & Social Media)
CREATE TABLE IF NOT EXISTS site_settings (
    setting_key VARCHAR(50) PRIMARY KEY,
    setting_value TEXT
);

-- Initial Data for Site Settings
INSERT INTO site_settings (setting_key, setting_value) VALUES 
('chairperson_name', 'Harsandi, S.Pd'),
('chairperson_nip', '19850101 201001 1 001'),
('chairperson_photo', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400'),
('youtube_video_id', 'dQw4w9WgXcQ'),
('instagram_url', 'https://instagram.com/pgri.lubuksikaping');

-- Initial Sample News
INSERT INTO news (id, title, date, image, category, content) VALUES
('news-1', 'Penyaluran Dana Sosial untuk Guru Purna Bakti', '2024-03-15', 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800', 'Sosial', 'Pengurus Cabang PGRI Lubuk Sikaping menyalurkan santunan sosial...'),
('news-2', 'Sosialisasi Implementasi Kurikulum Merdeka Fase B', '2024-03-10', 'https://images.unsplash.com/photo-1524178232363-1fb28f74b581?auto=format&fit=crop&q=80&w=800', 'Pendidikan', 'Ratusan guru sekolah dasar mengikuti workshop di aula gedung guru...');

-- Initial Sample Agenda
INSERT INTO agenda (id, day, month, event, time, description) VALUES
('agenda-1', '25', 'APR', 'Rapat Koordinasi Pengurus Cabang', '14:00 WIB', 'Gedung Guru Lubuk Sikaping');

-- Initial Syllabus for Agenda
INSERT INTO agenda_syllabus (agenda_id, topic, hours) VALUES
('agenda-1', 'Kebijakan Anggaran PGRI 2024', 2),
('agenda-1', 'Evaluasi Program Kerja Triwulan I', 4);
