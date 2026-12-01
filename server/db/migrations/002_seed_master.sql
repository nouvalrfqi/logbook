INSERT INTO kekuatan_master (kategori, nomor_urut, deskripsi, memiliki_target) VALUES
  ('HATI', 1, 'Taubat, jaga wudhu, clean penyakit hati (Sombong, ria, takabbur, hasad, hasud cinta dunia berlebihan), menjaga lisan senantiasa berdzikir', TRUE),
  ('HATI', 2, 'Shalat lima waktu awal waktu dan shalat rawatib', TRUE),
  ('HATI', 3, 'Shalat dhuha dan tahajud', TRUE),
  ('HATI', 4, 'Baca Al Qur''an', TRUE),
  ('HATI', 5, 'Puasa wajib, puasa sunnah (senin kamis, daud)', TRUE),
  ('PIKIRAN', 1, 'Visi akhirat dengan menggunakan dunia', FALSE),
  ('PIKIRAN', 2, 'Misi Akhirat dengan menggunakan dunia', FALSE),
  ('PIKIRAN', 3, 'Tujuan Akhirat dengan menggunakan dunia', FALSE),
  ('PIKIRAN', 4, 'Jaga cara berpikir akhirat dengan menggunakan dunia', FALSE),
  ('PIKIRAN', 5, 'Baca buku ahirat dan dunia, prioritas, pahami produk BSI dan program kerja sesuai dengan bagian', TRUE),
  ('FISIK', 1, 'Berbuat baik dengan orang tua dan dengan makhluk Allah (Hewan, tumbuhan dan alam semesta)', FALSE),
  ('FISIK', 2, 'Sedekah', FALSE),
  ('FISIK', 3, 'Jaga pola makan, tidur, olah raga', FALSE),
  ('FISIK', 4, 'Menjalankan Usaha dengan sebaik-baiknya', FALSE),
  ('FISIK', 5, 'Pola evaluasi yang baik terhadap aktivitas', FALSE)
ON CONFLICT (kategori, nomor_urut) DO NOTHING;
