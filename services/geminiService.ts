
import { GoogleGenAI, Type } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

/**
 * Membuat Bio Profesional Berdasarkan Data Guru (Nuansa Sumatera Barat)
 */
export const getProfessionalBio = async (fullName: string, subject: string, level: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Buatkan bio profesional singkat (max 25 kata) untuk guru bernama ${fullName} (Mapel: ${subject}, Tingkat: ${level}). Bio harus mencerminkan nilai 'Adat Basandi Syarak, Syarak Basandi Kitabullah' dan dedikasi pendidikan di Pasaman, Sumatera Barat. Gunakan Bahasa Indonesia yang sangat formal dan menginspirasi.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Berdedikasi dalam mencerdaskan kehidupan bangsa di Kabupaten Pasaman.";
  }
};

/**
 * AI Assistant Chat: Menjawab pertanyaan terkait PGRI LBS
 */
export const getChatResponse = async (userMessage: string, history: { role: 'user' | 'model', parts: string }[]) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: "Anda adalah Asisten Digital PGRI Lubuk Sikaping. Anda bertugas membantu guru-guru di Kecamatan Lubuk Sikaping, Kabupaten Pasaman. Gunakan bahasa yang ramah, sopan, dan formal. Jawablah pertanyaan seputar organisasi PGRI, pendaftaran anggota, iuran (Rp 8.000/bulan), dan pengembangan karir guru. Jika ditanya di luar konteks PGRI atau Pasaman, arahkan kembali dengan sopan."
      },
      history: history.map(h => ({ role: h.role, content: [{ text: h.parts }] }))
    });

    const result = await chat.sendMessage({ message: userMessage });
    return result.text;
  } catch (error) {
    console.error("Chat Error:", error);
    return "Maaf, sistem sedang sibuk. Silakan coba beberapa saat lagi.";
  }
};

export const lookupTeacherData = async (identifier: string) => {
  if (!identifier || (identifier.length !== 16 && identifier.length !== 18)) {
    return { isVerified: false, message: "Format tidak valid. Gunakan 16 digit NUPTK atau 18 digit NIP." };
  }

  try {
    // Menggunakan model Pro untuk penalaran data yang lebih dalam
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: `Validasi data guru dengan NIP/NUPTK: ${identifier}. 
      Cari informasi publik terkait data GTK ini pada portal Kemendikdasmen untuk wilayah KABUPATEN PASAMAN, SUMATERA BARAT.
      
      KRITERIA VALIDASI:
      1. Sekolah HARUS sekolah nyata di Pasaman (Contoh: SMAN 1 Lubuk Sikaping, SMPN 2 Bonjol, SDN 01 Pauh, dll).
      2. Nama Lengkap harus sesuai dengan database kependidikan/GTK.
      3. Jabatan harus relevan dengan jenjang pendidikan di Indonesia.
      4. Lokasi sekolah harus berada dalam salah satu kecamatan di Pasaman.

      Jika data ditemukan dan valid di wilayah Pasaman, set isVerified ke true. Jika fiktif atau di luar wilayah Pasaman, set isVerified ke false.`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            fullName: { type: Type.STRING },
            schoolName: { type: Type.STRING, description: 'Nama sekolah resmi di Kab. Pasaman' },
            level: { type: Type.STRING, description: 'SD, SLTP, atau SLTA' },
            subject: { type: Type.STRING },
            nip: { type: Type.STRING },
            nuptk: { type: Type.STRING },
            isVerified: { type: Type.BOOLEAN },
            district: { type: Type.STRING, description: 'Kecamatan di Pasaman' }
          },
          required: ["fullName", "schoolName", "level", "subject", "isVerified"]
        }
      }
    });
    
    try {
      return JSON.parse(response.text);
    } catch (e) {
      // Clean potential markdown wrap
      const jsonStr = response.text.replace(/```json|```/g, '').trim();
      return JSON.parse(jsonStr);
    }
  } catch (error) {
    console.error("Advanced Data Lookup Error:", error);
    return null;
  }
};
