--
-- PostgreSQL database dump
--

\restrict zmFHPVa1v6aasFXPCMofiybAc3ojfUtsJ85Vvz2sckQSM3EXD9C7lzk31mPR2KF

-- Dumped from database version 18.3 (Homebrew)
-- Dumped by pg_dump version 18.3 (Homebrew)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: areas; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.areas (id, name, created_at, updated_at) VALUES (1, 'Kota Banda Aceh', '2026-12-01 16:36:31.153764+07', '2026-12-01 16:36:31.153764+07');
INSERT INTO public.areas (id, name, created_at, updated_at) VALUES (2, 'Kabupaten Aceh Besar', '2026-12-01 16:36:31.154461+07', '2026-12-01 16:36:31.154461+07');
INSERT INTO public.areas (id, name, created_at, updated_at) VALUES (3, 'Kabupaten Pidie', '2026-12-01 22:32:45.423973+07', '2026-12-04 08:57:15.774388+07');


--
-- Data for Name: branches; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.branches (id, area_id, name, code, created_at, updated_at) VALUES (4, 3, 'KC Sigli', 'KC-SGL', '2026-12-01 22:32:45.429131+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.branches (id, area_id, name, code, created_at, updated_at) VALUES (5, 3, 'KCP Padang Tiji', 'KCP-PDT', '2026-12-01 22:32:45.434091+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.branches (id, area_id, name, code, created_at, updated_at) VALUES (1, 1, 'KC Banda Aceh', 'KC-BAC', '2026-12-01 16:36:31.155245+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.branches (id, area_id, name, code, created_at, updated_at) VALUES (2, 1, 'KCP Banda Aceh Daud Beureueh', 'KCP-DBH', '2026-12-01 16:36:31.155706+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.branches (id, area_id, name, code, created_at, updated_at) VALUES (3, 2, 'KC Jantho', 'KC-JTH', '2026-12-01 16:36:31.155965+07', '2026-12-04 08:57:15.774388+07');


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.users (id, nip, nama, jabatan, password_hash, role, active, branch_id, semboyan_cabang, created_at, updated_at) VALUES (1, '2102006064', 'Administrator Sistem', 'Administrator', 'scrypt$1$c76a9d0e3666812f90c83863598a59bb$8097f5f00526ccad5d319a1135eabe31dc4d784cecff85fb78826d2244b1195e', 'ADMIN', true, NULL, 'BSI.... Butuh Nyali untuk Nyala', '2026-12-01 16:36:31.186454+07', '2026-12-01 16:36:31.186454+07');
INSERT INTO public.users (id, nip, nama, jabatan, password_hash, role, active, branch_id, semboyan_cabang, created_at, updated_at) VALUES (2, '20260301', 'Imsak Ramadhan', 'RCEO RO 1 Aceh', 'scrypt$1$150946f6bf29999e454fb72182da6947$9565158ad7d01ba8fa3f630da9e69dd4ac35ac3b683cbb773966a444cca8002f', 'RCEO', true, NULL, 'BSI.... Butuh Nyali untuk Nyala', '2026-12-01 16:36:31.213158+07', '2026-12-01 16:36:31.213158+07');
INSERT INTO public.users (id, nip, nama, jabatan, password_hash, role, active, branch_id, semboyan_cabang, created_at, updated_at) VALUES (3, '20260201', 'Siti Rahmawati', 'Branch Manager', 'scrypt$1$5796dbf3dc2a4afe34de49e6c949f294$5b0747b6822c33bfa44443aaddf9a861b6dde33da613fc25c96bd449dc05c0f1', 'BM', true, 1, 'Butuh Nyali untuk Nyala', '2026-12-01 16:36:31.239575+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.users (id, nip, nama, jabatan, password_hash, role, active, branch_id, semboyan_cabang, created_at, updated_at) VALUES (4, '20260101', 'Ahmad Fauzi', 'Relationship Manager', 'scrypt$1$a4907a6154f7ee7db16512d2d0622a4c$417af9782bdba6cafe1ee40625de03941fa2362106599bec3a6e89927d33c4b1', 'STAFF', true, 1, 'Butuh Nyali untuk Nyala', '2026-12-01 16:36:31.265884+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.users (id, nip, nama, jabatan, password_hash, role, active, branch_id, semboyan_cabang, created_at, updated_at) VALUES (5, '20260102', 'Fadhil Ramadhan', 'Relationship Manager', 'scrypt$1$a4907a6154f7ee7db16512d2d0622a4c$417af9782bdba6cafe1ee40625de03941fa2362106599bec3a6e89927d33c4b1', 'STAFF', true, 2, 'Melayani Sepenuh Hati', '2026-12-01 16:36:31.291952+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.users (id, nip, nama, jabatan, password_hash, role, active, branch_id, semboyan_cabang, created_at, updated_at) VALUES (6, '20260401', 'Muhammad Iqbal', 'Branch Manager', 'scrypt$1$5796dbf3dc2a4afe34de49e6c949f294$5b0747b6822c33bfa44443aaddf9a861b6dde33da613fc25c96bd449dc05c0f1', 'BM', true, 4, 'Sinergi untuk Negeri', '2026-12-01 22:32:45.475297+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.users (id, nip, nama, jabatan, password_hash, role, active, branch_id, semboyan_cabang, created_at, updated_at) VALUES (7, '20260402', 'Rizky Maulana', 'Relationship Manager', 'scrypt$1$a4907a6154f7ee7db16512d2d0622a4c$417af9782bdba6cafe1ee40625de03941fa2362106599bec3a6e89927d33c4b1', 'STAFF', true, 4, 'Sinergi untuk Negeri', '2026-12-01 22:32:45.502292+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.users (id, nip, nama, jabatan, password_hash, role, active, branch_id, semboyan_cabang, created_at, updated_at) VALUES (8, '20260403', 'Cut Mutia Sari', 'Relationship Manager', 'scrypt$1$a4907a6154f7ee7db16512d2d0622a4c$417af9782bdba6cafe1ee40625de03941fa2362106599bec3a6e89927d33c4b1', 'STAFF', true, 5, 'Berkah dan Profesional', '2026-12-01 22:32:45.528847+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.users (id, nip, nama, jabatan, password_hash, role, active, branch_id, semboyan_cabang, created_at, updated_at) VALUES (9, '20260404', 'Fajar Pratama', 'Relationship Manager', 'scrypt$1$a4907a6154f7ee7db16512d2d0622a4c$417af9782bdba6cafe1ee40625de03941fa2362106599bec3a6e89927d33c4b1', 'STAFF', true, 4, 'Sinergi untuk Negeri', '2026-12-01 22:32:45.554997+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.users (id, nip, nama, jabatan, password_hash, role, active, branch_id, semboyan_cabang, created_at, updated_at) VALUES (10, '20260202', 'Teuku Rizal', 'Branch Manager', 'scrypt$1$5796dbf3dc2a4afe34de49e6c949f294$5b0747b6822c33bfa44443aaddf9a861b6dde33da613fc25c96bd449dc05c0f1', 'BM', true, 2, 'Melayani Sepenuh Hati', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.users (id, nip, nama, jabatan, password_hash, role, active, branch_id, semboyan_cabang, created_at, updated_at) VALUES (11, '20260103', 'Nurul Hidayah', 'Relationship Manager', 'scrypt$1$a4907a6154f7ee7db16512d2d0622a4c$417af9782bdba6cafe1ee40625de03941fa2362106599bec3a6e89927d33c4b1', 'STAFF', true, 2, 'Melayani Sepenuh Hati', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.users (id, nip, nama, jabatan, password_hash, role, active, branch_id, semboyan_cabang, created_at, updated_at) VALUES (12, '20260203', 'Zulkifli Ahmad', 'Branch Manager', 'scrypt$1$5796dbf3dc2a4afe34de49e6c949f294$5b0747b6822c33bfa44443aaddf9a861b6dde33da613fc25c96bd449dc05c0f1', 'BM', true, 3, 'Tumbuh Bersama UMKM Aceh', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.users (id, nip, nama, jabatan, password_hash, role, active, branch_id, semboyan_cabang, created_at, updated_at) VALUES (13, '20260104', 'Muhammad Hafiz', 'Relationship Manager', 'scrypt$1$a4907a6154f7ee7db16512d2d0622a4c$417af9782bdba6cafe1ee40625de03941fa2362106599bec3a6e89927d33c4b1', 'STAFF', true, 3, 'Tumbuh Bersama UMKM Aceh', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.users (id, nip, nama, jabatan, password_hash, role, active, branch_id, semboyan_cabang, created_at, updated_at) VALUES (14, '20260105', 'Rahmat Hidayat', 'Relationship Manager', 'scrypt$1$a4907a6154f7ee7db16512d2d0622a4c$417af9782bdba6cafe1ee40625de03941fa2362106599bec3a6e89927d33c4b1', 'STAFF', true, 3, 'Tumbuh Bersama UMKM Aceh', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.users (id, nip, nama, jabatan, password_hash, role, active, branch_id, semboyan_cabang, created_at, updated_at) VALUES (15, '20260204', 'Syarifuddin', 'Branch Manager', 'scrypt$1$5796dbf3dc2a4afe34de49e6c949f294$5b0747b6822c33bfa44443aaddf9a861b6dde33da613fc25c96bd449dc05c0f1', 'BM', true, 5, 'Berkah dan Profesional', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.users (id, nip, nama, jabatan, password_hash, role, active, branch_id, semboyan_cabang, created_at, updated_at) VALUES (16, '20260106', 'Aulia Rahmi', 'Relationship Manager', 'scrypt$1$a4907a6154f7ee7db16512d2d0622a4c$417af9782bdba6cafe1ee40625de03941fa2362106599bec3a6e89927d33c4b1', 'STAFF', true, 5, 'Berkah dan Profesional', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');


--
-- Data for Name: branch_comments; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.branch_comments (id, branch_id, reviewer_id, body, created_at, updated_at) VALUES (1, 1, 2, 'Pertahankan kualitas layanan dan kelengkapan logbook. Fokus pada akuisisi nasabah payroll dan pembiayaan UMKM.', '2026-12-04 11:13:52.174078+07', '2026-12-04 11:13:52.174078+07');
INSERT INTO public.branch_comments (id, branch_id, reviewer_id, body, created_at, updated_at) VALUES (2, 2, 2, 'Tingkatkan kualitas pipeline dan pastikan dokumentasi kunjungan lengkap. Follow-up nasabah prioritas.', '2026-12-04 11:13:52.183685+07', '2026-12-04 11:13:52.183685+07');
INSERT INTO public.branch_comments (id, branch_id, reviewer_id, body, created_at, updated_at) VALUES (3, 3, 2, 'Area Aceh Besar menunjukkan progres baik. Dampingi staff pada section Prospek agar kelengkapan merata.', '2026-12-04 11:13:52.184631+07', '2026-12-04 11:13:52.184631+07');
INSERT INTO public.branch_comments (id, branch_id, reviewer_id, body, created_at, updated_at) VALUES (5, 5, 2, 'Perhatikan kelengkapan logbook Aulia; lakukan coaching mingguan dan pastikan pipeline terisi.', '2026-12-04 11:13:52.186362+07', '2026-12-04 11:13:52.186362+07');
INSERT INTO public.branch_comments (id, branch_id, reviewer_id, body, created_at, updated_at) VALUES (4, 4, 2, 'Portofolio Sigli sudah baik. Tingkatkan closing rate, kualitas pembiayaan, dan pastikan pipeline seluruh staff terdokumentasi.', '2026-12-04 11:13:52.185413+07', '2026-12-04 11:15:08.57224+07');


--
-- Data for Name: dominant_activities; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (3, 3, NULL, 'Kunjungan dan pendampingan UMKM di Baiturrahman', '2026-10-01', '2026-12-31', '18 kunjungan, 6 prospek baru, 4 pembiayaan cair.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (4, 3, NULL, 'Monitoring kolektibilitas nasabah', '2026-10-01', '2026-12-31', '12 nasabah, kolektibilitas lancar.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (5, 4, NULL, 'Kunjungan dan pendampingan UMKM di Baiturrahman', '2026-10-01', '2026-12-31', '18 kunjungan, 6 prospek baru, 4 pembiayaan cair.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (6, 4, NULL, 'Monitoring kolektibilitas nasabah', '2026-10-01', '2026-12-31', '12 nasabah, kolektibilitas lancar.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (7, 5, NULL, 'Kunjungan dan pendampingan UMKM di Ulee Kareng', '2026-10-01', '2026-12-31', '18 kunjungan, 6 prospek baru, 4 pembiayaan cair.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (8, 5, NULL, 'Monitoring kolektibilitas nasabah', '2026-10-01', '2026-12-31', '12 nasabah, kolektibilitas lancar.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (9, 6, NULL, 'Kunjungan dan pendampingan UMKM di Kota Sigli', '2026-10-01', '2026-12-31', '18 kunjungan, 6 prospek baru, 4 pembiayaan cair.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (10, 6, NULL, 'Monitoring kolektibilitas nasabah', '2026-10-01', '2026-12-31', '12 nasabah, kolektibilitas lancar.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (11, 7, NULL, 'Kunjungan dan pendampingan UMKM di Kota Sigli', '2026-10-01', '2026-12-31', '18 kunjungan, 6 prospek baru, 4 pembiayaan cair.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (12, 7, NULL, 'Monitoring kolektibilitas nasabah', '2026-10-01', '2026-12-31', '12 nasabah, kolektibilitas lancar.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (13, 8, NULL, 'Kunjungan dan pendampingan UMKM di Padang Tiji', '2026-10-01', '2026-12-31', '18 kunjungan, 6 prospek baru, 4 pembiayaan cair.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (14, 8, NULL, 'Monitoring kolektibilitas nasabah', '2026-10-01', '2026-12-31', '12 nasabah, kolektibilitas lancar.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (15, 9, NULL, 'Kunjungan dan pendampingan UMKM di Kota Sigli', '2026-10-01', '2026-12-31', '18 kunjungan, 6 prospek baru, 4 pembiayaan cair.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (16, 9, NULL, 'Monitoring kolektibilitas nasabah', '2026-10-01', '2026-12-31', '12 nasabah, kolektibilitas lancar.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (17, 10, NULL, 'Kunjungan dan pendampingan UMKM di Ulee Kareng', '2026-10-01', '2026-12-31', '18 kunjungan, 6 prospek baru, 4 pembiayaan cair.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (18, 10, NULL, 'Monitoring kolektibilitas nasabah', '2026-10-01', '2026-12-31', '12 nasabah, kolektibilitas lancar.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (19, 11, NULL, 'Kunjungan dan pendampingan UMKM di Ulee Kareng', '2026-10-01', '2026-12-31', '18 kunjungan, 6 prospek baru, 4 pembiayaan cair.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (20, 11, NULL, 'Monitoring kolektibilitas nasabah', '2026-10-01', '2026-12-31', '12 nasabah, kolektibilitas lancar.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (21, 12, NULL, 'Kunjungan dan pendampingan UMKM di Jantho', '2026-10-01', '2026-12-31', '18 kunjungan, 6 prospek baru, 4 pembiayaan cair.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (22, 12, NULL, 'Monitoring kolektibilitas nasabah', '2026-10-01', '2026-12-31', '12 nasabah, kolektibilitas lancar.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (23, 13, NULL, 'Kunjungan dan pendampingan UMKM di Jantho', '2026-10-01', '2026-12-31', '18 kunjungan, 6 prospek baru, 4 pembiayaan cair.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (24, 13, NULL, 'Monitoring kolektibilitas nasabah', '2026-10-01', '2026-12-31', '12 nasabah, kolektibilitas lancar.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (25, 14, NULL, 'Kunjungan dan pendampingan UMKM di Jantho', '2026-10-01', '2026-12-31', '18 kunjungan, 6 prospek baru, 4 pembiayaan cair.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (26, 14, NULL, 'Monitoring kolektibilitas nasabah', '2026-10-01', '2026-12-31', '12 nasabah, kolektibilitas lancar.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (27, 15, NULL, 'Kunjungan dan pendampingan UMKM di Padang Tiji', '2026-10-01', '2026-12-31', '18 kunjungan, 6 prospek baru, 4 pembiayaan cair.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (28, 15, NULL, 'Monitoring kolektibilitas nasabah', '2026-10-01', '2026-12-31', '12 nasabah, kolektibilitas lancar.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (29, 16, NULL, 'Kunjungan dan pendampingan UMKM di Padang Tiji', '2026-10-01', '2026-12-31', '18 kunjungan, 6 prospek baru, 4 pembiayaan cair.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.dominant_activities (id, employee_id, nomor_urut, aktivitas, periode_start, periode_finish, realisasi, created_at, updated_at) VALUES (30, 16, NULL, 'Monitoring kolektibilitas nasabah', '2026-10-01', '2026-12-31', '12 nasabah, kolektibilitas lancar.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');


--
-- Data for Name: kekuatan_master; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.kekuatan_master (id, kategori, nomor_urut, deskripsi, memiliki_target) VALUES (1, 'HATI', 1, 'Taubat, jaga wudhu, clean penyakit hati (Sombong, ria, takabbur, hasad, hasud cinta dunia berlebihan), menjaga lisan senantiasa berdzikir', true);
INSERT INTO public.kekuatan_master (id, kategori, nomor_urut, deskripsi, memiliki_target) VALUES (2, 'HATI', 2, 'Shalat lima waktu awal waktu dan shalat rawatib', true);
INSERT INTO public.kekuatan_master (id, kategori, nomor_urut, deskripsi, memiliki_target) VALUES (3, 'HATI', 3, 'Shalat dhuha dan tahajud', true);
INSERT INTO public.kekuatan_master (id, kategori, nomor_urut, deskripsi, memiliki_target) VALUES (4, 'HATI', 4, 'Baca Al Qur''an', true);
INSERT INTO public.kekuatan_master (id, kategori, nomor_urut, deskripsi, memiliki_target) VALUES (5, 'HATI', 5, 'Puasa wajib, puasa sunnah (senin kamis, daud)', true);
INSERT INTO public.kekuatan_master (id, kategori, nomor_urut, deskripsi, memiliki_target) VALUES (6, 'PIKIRAN', 1, 'Visi akhirat dengan menggunakan dunia', false);
INSERT INTO public.kekuatan_master (id, kategori, nomor_urut, deskripsi, memiliki_target) VALUES (7, 'PIKIRAN', 2, 'Misi Akhirat dengan menggunakan dunia', false);
INSERT INTO public.kekuatan_master (id, kategori, nomor_urut, deskripsi, memiliki_target) VALUES (8, 'PIKIRAN', 3, 'Tujuan Akhirat dengan menggunakan dunia', false);
INSERT INTO public.kekuatan_master (id, kategori, nomor_urut, deskripsi, memiliki_target) VALUES (9, 'PIKIRAN', 4, 'Jaga cara berpikir akhirat dengan menggunakan dunia', false);
INSERT INTO public.kekuatan_master (id, kategori, nomor_urut, deskripsi, memiliki_target) VALUES (10, 'PIKIRAN', 5, 'Baca buku ahirat dan dunia, prioritas, pahami produk BSI dan program kerja sesuai dengan bagian', true);
INSERT INTO public.kekuatan_master (id, kategori, nomor_urut, deskripsi, memiliki_target) VALUES (11, 'FISIK', 1, 'Berbuat baik dengan orang tua dan dengan makhluk Allah (Hewan, tumbuhan dan alam semesta)', false);
INSERT INTO public.kekuatan_master (id, kategori, nomor_urut, deskripsi, memiliki_target) VALUES (12, 'FISIK', 2, 'Sedekah', false);
INSERT INTO public.kekuatan_master (id, kategori, nomor_urut, deskripsi, memiliki_target) VALUES (13, 'FISIK', 3, 'Jaga pola makan, tidur, olah raga', false);
INSERT INTO public.kekuatan_master (id, kategori, nomor_urut, deskripsi, memiliki_target) VALUES (14, 'FISIK', 4, 'Menjalankan Usaha dengan sebaik-baiknya', false);
INSERT INTO public.kekuatan_master (id, kategori, nomor_urut, deskripsi, memiliki_target) VALUES (15, 'FISIK', 5, 'Pola evaluasi yang baik terhadap aktivitas', false);


--
-- Data for Name: kekuatan_realisasi; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (9, 3, 1, '2026-10-01', '2026-12-31', 'Tahajud minimal 3x/minggu dan tilawah 1 juz/minggu', 'Tahajud 3x/minggu, tilawah 30 juz selesai', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (10, 3, 6, '2026-10-01', '2026-12-31', 'Membaca 1 buku manajemen syariah per bulan', '2 buku selesai, 1 buku sedang berjalan', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (11, 3, 11, '2026-10-01', '2026-12-31', 'Olahraga 3x/minggu dan menjaga pola makan', 'Olahraga 3x/minggu, pola makan lebih teratur', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (12, 4, 1, '2026-10-01', '2026-12-31', 'Tahajud minimal 3x/minggu dan tilawah 1 juz/minggu', 'Tahajud 3x/minggu, tilawah 30 juz selesai', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (13, 4, 6, '2026-10-01', '2026-12-31', 'Membaca 1 buku manajemen syariah per bulan', '2 buku selesai, 1 buku sedang berjalan', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (14, 4, 11, '2026-10-01', '2026-12-31', 'Olahraga 3x/minggu dan menjaga pola makan', 'Olahraga 3x/minggu, pola makan lebih teratur', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (15, 5, 1, '2026-10-01', '2026-12-31', 'Tahajud minimal 3x/minggu dan tilawah 1 juz/minggu', 'Tahajud 3x/minggu, tilawah 30 juz selesai', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (16, 5, 6, '2026-10-01', '2026-12-31', 'Membaca 1 buku manajemen syariah per bulan', '2 buku selesai, 1 buku sedang berjalan', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (17, 5, 11, '2026-10-01', '2026-12-31', 'Olahraga 3x/minggu dan menjaga pola makan', 'Olahraga 3x/minggu, pola makan lebih teratur', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (18, 6, 1, '2026-10-01', '2026-12-31', 'Tahajud minimal 3x/minggu dan tilawah 1 juz/minggu', 'Tahajud 3x/minggu, tilawah 30 juz selesai', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (19, 6, 6, '2026-10-01', '2026-12-31', 'Membaca 1 buku manajemen syariah per bulan', '2 buku selesai, 1 buku sedang berjalan', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (20, 6, 11, '2026-10-01', '2026-12-31', 'Olahraga 3x/minggu dan menjaga pola makan', 'Olahraga 3x/minggu, pola makan lebih teratur', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (21, 7, 1, '2026-10-01', '2026-12-31', 'Tahajud minimal 3x/minggu dan tilawah 1 juz/minggu', 'Tahajud 3x/minggu, tilawah 30 juz selesai', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (22, 7, 6, '2026-10-01', '2026-12-31', 'Membaca 1 buku manajemen syariah per bulan', '2 buku selesai, 1 buku sedang berjalan', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (23, 7, 11, '2026-10-01', '2026-12-31', 'Olahraga 3x/minggu dan menjaga pola makan', 'Olahraga 3x/minggu, pola makan lebih teratur', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (24, 8, 1, '2026-10-01', '2026-12-31', 'Tahajud minimal 3x/minggu dan tilawah 1 juz/minggu', 'Tahajud 3x/minggu, tilawah 30 juz selesai', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (25, 8, 6, '2026-10-01', '2026-12-31', 'Membaca 1 buku manajemen syariah per bulan', '2 buku selesai, 1 buku sedang berjalan', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (26, 8, 11, '2026-10-01', '2026-12-31', 'Olahraga 3x/minggu dan menjaga pola makan', 'Olahraga 3x/minggu, pola makan lebih teratur', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (27, 9, 1, '2026-10-01', '2026-12-31', 'Tahajud minimal 3x/minggu dan tilawah 1 juz/minggu', 'Tahajud 3x/minggu, tilawah 30 juz selesai', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (28, 9, 6, '2026-10-01', '2026-12-31', 'Membaca 1 buku manajemen syariah per bulan', '2 buku selesai, 1 buku sedang berjalan', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (29, 9, 11, '2026-10-01', '2026-12-31', 'Olahraga 3x/minggu dan menjaga pola makan', 'Olahraga 3x/minggu, pola makan lebih teratur', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (30, 10, 1, '2026-10-01', '2026-12-31', 'Tahajud minimal 3x/minggu dan tilawah 1 juz/minggu', 'Tahajud 3x/minggu, tilawah 30 juz selesai', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (31, 10, 6, '2026-10-01', '2026-12-31', 'Membaca 1 buku manajemen syariah per bulan', '2 buku selesai, 1 buku sedang berjalan', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (32, 10, 11, '2026-10-01', '2026-12-31', 'Olahraga 3x/minggu dan menjaga pola makan', 'Olahraga 3x/minggu, pola makan lebih teratur', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (33, 11, 1, '2026-10-01', '2026-12-31', 'Tahajud minimal 3x/minggu dan tilawah 1 juz/minggu', 'Tahajud 3x/minggu, tilawah 30 juz selesai', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (34, 11, 6, '2026-10-01', '2026-12-31', 'Membaca 1 buku manajemen syariah per bulan', '2 buku selesai, 1 buku sedang berjalan', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (35, 11, 11, '2026-10-01', '2026-12-31', 'Olahraga 3x/minggu dan menjaga pola makan', 'Olahraga 3x/minggu, pola makan lebih teratur', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (36, 12, 1, '2026-10-01', '2026-12-31', 'Tahajud minimal 3x/minggu dan tilawah 1 juz/minggu', 'Tahajud 3x/minggu, tilawah 30 juz selesai', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (37, 12, 6, '2026-10-01', '2026-12-31', 'Membaca 1 buku manajemen syariah per bulan', '2 buku selesai, 1 buku sedang berjalan', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (38, 12, 11, '2026-10-01', '2026-12-31', 'Olahraga 3x/minggu dan menjaga pola makan', 'Olahraga 3x/minggu, pola makan lebih teratur', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (39, 13, 1, '2026-10-01', '2026-12-31', 'Tahajud minimal 3x/minggu dan tilawah 1 juz/minggu', 'Tahajud 3x/minggu, tilawah 30 juz selesai', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (40, 13, 6, '2026-10-01', '2026-12-31', 'Membaca 1 buku manajemen syariah per bulan', '2 buku selesai, 1 buku sedang berjalan', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (41, 13, 11, '2026-10-01', '2026-12-31', 'Olahraga 3x/minggu dan menjaga pola makan', 'Olahraga 3x/minggu, pola makan lebih teratur', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (42, 14, 1, '2026-10-01', '2026-12-31', 'Tahajud minimal 3x/minggu dan tilawah 1 juz/minggu', 'Tahajud 3x/minggu, tilawah 30 juz selesai', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (43, 14, 6, '2026-10-01', '2026-12-31', 'Membaca 1 buku manajemen syariah per bulan', '2 buku selesai, 1 buku sedang berjalan', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (44, 14, 11, '2026-10-01', '2026-12-31', 'Olahraga 3x/minggu dan menjaga pola makan', 'Olahraga 3x/minggu, pola makan lebih teratur', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (45, 15, 1, '2026-10-01', '2026-12-31', 'Tahajud minimal 3x/minggu dan tilawah 1 juz/minggu', 'Tahajud 3x/minggu, tilawah 30 juz selesai', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (46, 15, 6, '2026-10-01', '2026-12-31', 'Membaca 1 buku manajemen syariah per bulan', '2 buku selesai, 1 buku sedang berjalan', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (47, 15, 11, '2026-10-01', '2026-12-31', 'Olahraga 3x/minggu dan menjaga pola makan', 'Olahraga 3x/minggu, pola makan lebih teratur', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (48, 16, 1, '2026-10-01', '2026-12-31', 'Tahajud minimal 3x/minggu dan tilawah 1 juz/minggu', 'Tahajud 3x/minggu, tilawah 30 juz selesai', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (49, 16, 6, '2026-10-01', '2026-12-31', 'Membaca 1 buku manajemen syariah per bulan', '2 buku selesai, 1 buku sedang berjalan', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.kekuatan_realisasi (id, employee_id, master_id, periode_start, periode_finish, target, realisasi, created_at, updated_at) VALUES (50, 16, 11, '2026-10-01', '2026-12-31', 'Olahraga 3x/minggu dan menjaga pola makan', 'Olahraga 3x/minggu, pola makan lebih teratur', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');


--
-- Data for Name: my_hopes; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (12, 3, 'Penguatan Tim Cabang', 'Membangun tim KC Banda Aceh yang solid, disiplin, dan konsisten memberikan pelayanan terbaik kepada nasabah.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (13, 3, 'Pelayanan Nasabah Prioritas', 'Memastikan seluruh nasabah prioritas KC Banda Aceh mendapatkan respons maksimal 1x24 jam.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (14, 4, 'Peningkatan Portofolio Pembiayaan', 'Menambah portofolio pembiayaan UMKM di Baiturrahman sebesar 15% hingga akhir 2026.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (15, 4, 'Pelayanan Nasabah Prioritas', 'Memastikan seluruh nasabah prioritas KC Banda Aceh mendapatkan respons maksimal 1x24 jam.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (16, 5, 'Peningkatan Portofolio Pembiayaan', 'Menambah portofolio pembiayaan UMKM di Ulee Kareng sebesar 15% hingga akhir 2026.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (17, 5, 'Pelayanan Nasabah Prioritas', 'Memastikan seluruh nasabah prioritas KCP Banda Aceh Daud Beureueh mendapatkan respons maksimal 1x24 jam.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (18, 6, 'Penguatan Tim Cabang', 'Membangun tim KC Sigli yang solid, disiplin, dan konsisten memberikan pelayanan terbaik kepada nasabah.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (19, 6, 'Pelayanan Nasabah Prioritas', 'Memastikan seluruh nasabah prioritas KC Sigli mendapatkan respons maksimal 1x24 jam.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (20, 7, 'Peningkatan Portofolio Pembiayaan', 'Menambah portofolio pembiayaan UMKM di Kota Sigli sebesar 15% hingga akhir 2026.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (21, 7, 'Pelayanan Nasabah Prioritas', 'Memastikan seluruh nasabah prioritas KC Sigli mendapatkan respons maksimal 1x24 jam.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (22, 8, 'Peningkatan Portofolio Pembiayaan', 'Menambah portofolio pembiayaan UMKM di Padang Tiji sebesar 15% hingga akhir 2026.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (23, 8, 'Pelayanan Nasabah Prioritas', 'Memastikan seluruh nasabah prioritas KCP Padang Tiji mendapatkan respons maksimal 1x24 jam.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (24, 9, 'Peningkatan Portofolio Pembiayaan', 'Menambah portofolio pembiayaan UMKM di Kota Sigli sebesar 15% hingga akhir 2026.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (25, 9, 'Pelayanan Nasabah Prioritas', 'Memastikan seluruh nasabah prioritas KC Sigli mendapatkan respons maksimal 1x24 jam.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (26, 10, 'Penguatan Tim Cabang', 'Membangun tim KCP Banda Aceh Daud Beureueh yang solid, disiplin, dan konsisten memberikan pelayanan terbaik kepada nasabah.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (27, 10, 'Pelayanan Nasabah Prioritas', 'Memastikan seluruh nasabah prioritas KCP Banda Aceh Daud Beureueh mendapatkan respons maksimal 1x24 jam.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (28, 11, 'Peningkatan Portofolio Pembiayaan', 'Menambah portofolio pembiayaan UMKM di Ulee Kareng sebesar 15% hingga akhir 2026.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (29, 11, 'Pelayanan Nasabah Prioritas', 'Memastikan seluruh nasabah prioritas KCP Banda Aceh Daud Beureueh mendapatkan respons maksimal 1x24 jam.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (30, 12, 'Penguatan Tim Cabang', 'Membangun tim KC Jantho yang solid, disiplin, dan konsisten memberikan pelayanan terbaik kepada nasabah.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (31, 12, 'Pelayanan Nasabah Prioritas', 'Memastikan seluruh nasabah prioritas KC Jantho mendapatkan respons maksimal 1x24 jam.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (32, 13, 'Peningkatan Portofolio Pembiayaan', 'Menambah portofolio pembiayaan UMKM di Jantho sebesar 15% hingga akhir 2026.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (33, 13, 'Pelayanan Nasabah Prioritas', 'Memastikan seluruh nasabah prioritas KC Jantho mendapatkan respons maksimal 1x24 jam.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (34, 14, 'Peningkatan Portofolio Pembiayaan', 'Menambah portofolio pembiayaan UMKM di Jantho sebesar 15% hingga akhir 2026.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (35, 14, 'Pelayanan Nasabah Prioritas', 'Memastikan seluruh nasabah prioritas KC Jantho mendapatkan respons maksimal 1x24 jam.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (36, 15, 'Penguatan Tim Cabang', 'Membangun tim KCP Padang Tiji yang solid, disiplin, dan konsisten memberikan pelayanan terbaik kepada nasabah.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (37, 15, 'Pelayanan Nasabah Prioritas', 'Memastikan seluruh nasabah prioritas KCP Padang Tiji mendapatkan respons maksimal 1x24 jam.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (38, 16, 'Peningkatan Portofolio Pembiayaan', 'Menambah portofolio pembiayaan UMKM di Padang Tiji sebesar 15% hingga akhir 2026.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.my_hopes (id, employee_id, judul, isi_harapan, created_at, updated_at) VALUES (39, 16, 'Pelayanan Nasabah Prioritas', 'Memastikan seluruh nasabah prioritas KCP Padang Tiji mendapatkan respons maksimal 1x24 jam.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');


--
-- Data for Name: personal_targets; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.personal_targets (id, employee_id, periode_start, periode_finish, target_personal, review_evaluasi, created_at, updated_at) VALUES (3, 3, '2026-01-01', '2026-12-31', 'Pertumbuhan portofolio cabang 12% dan kelengkapan logbook tim 100%', 'Portofolio tumbuh 9,4%; kelengkapan logbook tim 86%.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.personal_targets (id, employee_id, periode_start, periode_finish, target_personal, review_evaluasi, created_at, updated_at) VALUES (4, 4, '2026-01-01', '2026-12-31', 'Pertumbuhan portofolio pembiayaan 15% (Rp 2,5 M)', 'Tercapai 82%; pipeline Rp 600 juta.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.personal_targets (id, employee_id, periode_start, periode_finish, target_personal, review_evaluasi, created_at, updated_at) VALUES (5, 5, '2026-01-01', '2026-12-31', 'Pertumbuhan portofolio pembiayaan 15% (Rp 2,5 M)', 'Tercapai 82%; pipeline Rp 600 juta.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.personal_targets (id, employee_id, periode_start, periode_finish, target_personal, review_evaluasi, created_at, updated_at) VALUES (6, 6, '2026-01-01', '2026-12-31', 'Pertumbuhan portofolio cabang 12% dan kelengkapan logbook tim 100%', 'Portofolio tumbuh 9,4%; kelengkapan logbook tim 86%.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.personal_targets (id, employee_id, periode_start, periode_finish, target_personal, review_evaluasi, created_at, updated_at) VALUES (7, 7, '2026-01-01', '2026-12-31', 'Pertumbuhan portofolio pembiayaan 15% (Rp 2,5 M)', 'Tercapai 82%; pipeline Rp 600 juta.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.personal_targets (id, employee_id, periode_start, periode_finish, target_personal, review_evaluasi, created_at, updated_at) VALUES (8, 8, '2026-01-01', '2026-12-31', 'Pertumbuhan portofolio pembiayaan 15% (Rp 2,5 M)', 'Tercapai 82%; pipeline Rp 600 juta.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.personal_targets (id, employee_id, periode_start, periode_finish, target_personal, review_evaluasi, created_at, updated_at) VALUES (9, 9, '2026-01-01', '2026-12-31', 'Pertumbuhan portofolio pembiayaan 15% (Rp 2,5 M)', 'Tercapai 82%; pipeline Rp 600 juta.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.personal_targets (id, employee_id, periode_start, periode_finish, target_personal, review_evaluasi, created_at, updated_at) VALUES (10, 10, '2026-01-01', '2026-12-31', 'Pertumbuhan portofolio cabang 12% dan kelengkapan logbook tim 100%', 'Portofolio tumbuh 9,4%; kelengkapan logbook tim 86%.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.personal_targets (id, employee_id, periode_start, periode_finish, target_personal, review_evaluasi, created_at, updated_at) VALUES (11, 11, '2026-01-01', '2026-12-31', 'Pertumbuhan portofolio pembiayaan 15% (Rp 2,5 M)', 'Tercapai 82%; pipeline Rp 600 juta.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.personal_targets (id, employee_id, periode_start, periode_finish, target_personal, review_evaluasi, created_at, updated_at) VALUES (12, 12, '2026-01-01', '2026-12-31', 'Pertumbuhan portofolio cabang 12% dan kelengkapan logbook tim 100%', 'Portofolio tumbuh 9,4%; kelengkapan logbook tim 86%.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.personal_targets (id, employee_id, periode_start, periode_finish, target_personal, review_evaluasi, created_at, updated_at) VALUES (13, 13, '2026-01-01', '2026-12-31', 'Pertumbuhan portofolio pembiayaan 15% (Rp 2,5 M)', 'Tercapai 82%; pipeline Rp 600 juta.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.personal_targets (id, employee_id, periode_start, periode_finish, target_personal, review_evaluasi, created_at, updated_at) VALUES (14, 14, '2026-01-01', '2026-12-31', 'Pertumbuhan portofolio pembiayaan 15% (Rp 2,5 M)', 'Tercapai 82%; pipeline Rp 600 juta.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.personal_targets (id, employee_id, periode_start, periode_finish, target_personal, review_evaluasi, created_at, updated_at) VALUES (15, 15, '2026-01-01', '2026-12-31', 'Pertumbuhan portofolio cabang 12% dan kelengkapan logbook tim 100%', 'Portofolio tumbuh 9,4%; kelengkapan logbook tim 86%.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');


--
-- Data for Name: plan_realisasi_log; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (4, 3, 'HARI', '2026-10-01', 'Kunjungan 3 prospek di Baiturrahman', '2 kunjungan, 1 follow-up', 'Prioritaskan nasabah existing', 'Follow-up besok pagi.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (5, 3, 'MINGGU', '2026-10-05', 'Closing 2 pembiayaan UMKM', '1 closing Rp 150 juta', 'Perkuat relasi dengan nasabah', 'Update pipeline setiap hari.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (6, 3, 'BULAN', '2026-10-31', 'Target pembiayaan Rp 300 juta', 'Rp 240 juta (80%)', 'Evaluasi akhir bulan', 'Fokus sektor perdagangan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (7, 4, 'HARI', '2026-10-01', 'Kunjungan 3 prospek di Baiturrahman', '2 kunjungan, 1 follow-up', 'Prioritaskan nasabah existing', 'Follow-up besok pagi.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (8, 4, 'MINGGU', '2026-10-05', 'Closing 2 pembiayaan UMKM', '1 closing Rp 150 juta', 'Perkuat relasi dengan nasabah', 'Update pipeline setiap hari.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (9, 4, 'BULAN', '2026-10-31', 'Target pembiayaan Rp 300 juta', 'Rp 240 juta (80%)', 'Evaluasi akhir bulan', 'Fokus sektor perdagangan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (10, 5, 'HARI', '2026-10-01', 'Kunjungan 3 prospek di Ulee Kareng', '2 kunjungan, 1 follow-up', 'Prioritaskan nasabah existing', 'Follow-up besok pagi.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (11, 5, 'MINGGU', '2026-10-05', 'Closing 2 pembiayaan UMKM', '1 closing Rp 150 juta', 'Perkuat relasi dengan nasabah', 'Update pipeline setiap hari.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (12, 5, 'BULAN', '2026-10-31', 'Target pembiayaan Rp 300 juta', 'Rp 240 juta (80%)', 'Evaluasi akhir bulan', 'Fokus sektor perdagangan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (13, 6, 'HARI', '2026-10-01', 'Kunjungan 3 prospek di Kota Sigli', '2 kunjungan, 1 follow-up', 'Prioritaskan nasabah existing', 'Follow-up besok pagi.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (14, 6, 'MINGGU', '2026-10-05', 'Closing 2 pembiayaan UMKM', '1 closing Rp 150 juta', 'Perkuat relasi dengan nasabah', 'Update pipeline setiap hari.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (15, 6, 'BULAN', '2026-10-31', 'Target pembiayaan Rp 300 juta', 'Rp 240 juta (80%)', 'Evaluasi akhir bulan', 'Fokus sektor perdagangan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (16, 7, 'HARI', '2026-10-01', 'Kunjungan 3 prospek di Kota Sigli', '2 kunjungan, 1 follow-up', 'Prioritaskan nasabah existing', 'Follow-up besok pagi.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (17, 7, 'MINGGU', '2026-10-05', 'Closing 2 pembiayaan UMKM', '1 closing Rp 150 juta', 'Perkuat relasi dengan nasabah', 'Update pipeline setiap hari.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (18, 7, 'BULAN', '2026-10-31', 'Target pembiayaan Rp 300 juta', 'Rp 240 juta (80%)', 'Evaluasi akhir bulan', 'Fokus sektor perdagangan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (19, 9, 'HARI', '2026-10-01', 'Kunjungan 3 prospek di Kota Sigli', '2 kunjungan, 1 follow-up', 'Prioritaskan nasabah existing', 'Follow-up besok pagi.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (20, 9, 'MINGGU', '2026-10-05', 'Closing 2 pembiayaan UMKM', '1 closing Rp 150 juta', 'Perkuat relasi dengan nasabah', 'Update pipeline setiap hari.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (21, 9, 'BULAN', '2026-10-31', 'Target pembiayaan Rp 300 juta', 'Rp 240 juta (80%)', 'Evaluasi akhir bulan', 'Fokus sektor perdagangan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (22, 10, 'HARI', '2026-10-01', 'Kunjungan 3 prospek di Ulee Kareng', '2 kunjungan, 1 follow-up', 'Prioritaskan nasabah existing', 'Follow-up besok pagi.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (23, 10, 'MINGGU', '2026-10-05', 'Closing 2 pembiayaan UMKM', '1 closing Rp 150 juta', 'Perkuat relasi dengan nasabah', 'Update pipeline setiap hari.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (24, 10, 'BULAN', '2026-10-31', 'Target pembiayaan Rp 300 juta', 'Rp 240 juta (80%)', 'Evaluasi akhir bulan', 'Fokus sektor perdagangan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (25, 12, 'HARI', '2026-10-01', 'Kunjungan 3 prospek di Jantho', '2 kunjungan, 1 follow-up', 'Prioritaskan nasabah existing', 'Follow-up besok pagi.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (26, 12, 'MINGGU', '2026-10-05', 'Closing 2 pembiayaan UMKM', '1 closing Rp 150 juta', 'Perkuat relasi dengan nasabah', 'Update pipeline setiap hari.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (27, 12, 'BULAN', '2026-10-31', 'Target pembiayaan Rp 300 juta', 'Rp 240 juta (80%)', 'Evaluasi akhir bulan', 'Fokus sektor perdagangan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (28, 13, 'HARI', '2026-10-01', 'Kunjungan 3 prospek di Jantho', '2 kunjungan, 1 follow-up', 'Prioritaskan nasabah existing', 'Follow-up besok pagi.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (29, 13, 'MINGGU', '2026-10-05', 'Closing 2 pembiayaan UMKM', '1 closing Rp 150 juta', 'Perkuat relasi dengan nasabah', 'Update pipeline setiap hari.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (30, 13, 'BULAN', '2026-10-31', 'Target pembiayaan Rp 300 juta', 'Rp 240 juta (80%)', 'Evaluasi akhir bulan', 'Fokus sektor perdagangan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (31, 14, 'HARI', '2026-10-01', 'Kunjungan 3 prospek di Jantho', '2 kunjungan, 1 follow-up', 'Prioritaskan nasabah existing', 'Follow-up besok pagi.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (32, 14, 'MINGGU', '2026-10-05', 'Closing 2 pembiayaan UMKM', '1 closing Rp 150 juta', 'Perkuat relasi dengan nasabah', 'Update pipeline setiap hari.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (33, 14, 'BULAN', '2026-10-31', 'Target pembiayaan Rp 300 juta', 'Rp 240 juta (80%)', 'Evaluasi akhir bulan', 'Fokus sektor perdagangan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (34, 15, 'HARI', '2026-10-01', 'Kunjungan 3 prospek di Padang Tiji', '2 kunjungan, 1 follow-up', 'Prioritaskan nasabah existing', 'Follow-up besok pagi.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (35, 15, 'MINGGU', '2026-10-05', 'Closing 2 pembiayaan UMKM', '1 closing Rp 150 juta', 'Perkuat relasi dengan nasabah', 'Update pipeline setiap hari.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.plan_realisasi_log (id, employee_id, tipe_periode, tanggal_periode, plan_rencana, riil_realisasi, konseling, komitmen, created_at, updated_at) VALUES (36, 15, 'BULAN', '2026-10-31', 'Target pembiayaan Rp 300 juta', 'Rp 240 juta (80%)', 'Evaluasi akhir bulan', 'Fokus sektor perdagangan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');


--
-- Data for Name: prospek_items; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (12, 3, 'perorangan', 'Budi Santoso', NULL, 'Jl. Baiturrahman No. 12', 'Baiturrahman', 'Banda Aceh', 'Budi Santoso', '0651-123456', NULL, 'budi.santoso@example.com', 'Pembiayaan modal usaha Rp 150 juta', 3, 'Siti Rahmawati', '2026-10-15', 'Tertarik pembiayaan modal kerja', 'Follow-up minggu depan', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (13, 3, 'masjid', 'Masjid Al-Munawarah Baiturrahman', 1, 'Jl. Masjid Raya Baiturrahman', 'Baiturrahman', 'Banda Aceh', 'Ust. Hamdani', '0651-234567', NULL, 'masjid.munawarah@example.com', 'Renovasi ruang ibadah Rp 250 juta', 3, 'Siti Rahmawati', '2026-10-15', 'Sudah berdiskusi dengan pengurus', 'Ajukan proposal pembiayaan', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (14, 3, 'perusahaan', 'PT Aceh Sejahtera', 45, 'Kawasan Industri Baiturrahman', 'Baiturrahman', 'Banda Aceh', 'Andi Wijaya', '0651-345678', NULL, 'finance@acehsejahtera.example.com', 'Payroll 45 karyawan', 3, 'Siti Rahmawati', '2026-10-15', 'Tertarik payroll dan pembiayaan modal kerja', 'Follow-up proposal payroll', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (15, 3, 'sekolah', 'SMA Negeri 1 Baiturrahman', 300, 'Jl. Pendidikan Baiturrahman', 'Baiturrahman', 'Banda Aceh', 'Dra. Marlina', '0651-456789', NULL, 'sman1@example.com', 'Pembiayaan sarana pendidikan', 3, 'Siti Rahmawati', '2026-10-15', 'Perlu rapat komite sekolah', 'Jadwalkan presentasi', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (16, 3, 'koperasi', 'Koperasi Syariah Baiturrahman', 120, 'Jl. Koperasi Baiturrahman', 'Baiturrahman', 'Banda Aceh', 'Hasan Basri', '0651-567890', NULL, 'koperasi.syariah@example.com', 'Pembiayaan anggota Rp 200 juta', 3, 'Siti Rahmawati', '2026-10-15', 'Anggota aktif dan kolektibilitas baik', 'Review dokumen anggota', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (17, 4, 'perorangan', 'Budi Santoso', NULL, 'Jl. Baiturrahman No. 12', 'Baiturrahman', 'Banda Aceh', 'Budi Santoso', '0651-123456', NULL, 'budi.santoso@example.com', 'Pembiayaan modal usaha Rp 150 juta', 3, 'Siti Rahmawati', '2026-10-15', 'Tertarik pembiayaan modal kerja', 'Follow-up minggu depan', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (18, 4, 'masjid', 'Masjid Al-Munawarah Baiturrahman', 1, 'Jl. Masjid Raya Baiturrahman', 'Baiturrahman', 'Banda Aceh', 'Ust. Hamdani', '0651-234567', NULL, 'masjid.munawarah@example.com', 'Renovasi ruang ibadah Rp 250 juta', 3, 'Siti Rahmawati', '2026-10-15', 'Sudah berdiskusi dengan pengurus', 'Ajukan proposal pembiayaan', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (19, 4, 'perusahaan', 'PT Aceh Sejahtera', 45, 'Kawasan Industri Baiturrahman', 'Baiturrahman', 'Banda Aceh', 'Andi Wijaya', '0651-345678', NULL, 'finance@acehsejahtera.example.com', 'Payroll 45 karyawan', 3, 'Siti Rahmawati', '2026-10-15', 'Tertarik payroll dan pembiayaan modal kerja', 'Follow-up proposal payroll', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (20, 4, 'sekolah', 'SMA Negeri 1 Baiturrahman', 300, 'Jl. Pendidikan Baiturrahman', 'Baiturrahman', 'Banda Aceh', 'Dra. Marlina', '0651-456789', NULL, 'sman1@example.com', 'Pembiayaan sarana pendidikan', 3, 'Siti Rahmawati', '2026-10-15', 'Perlu rapat komite sekolah', 'Jadwalkan presentasi', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (21, 4, 'koperasi', 'Koperasi Syariah Baiturrahman', 120, 'Jl. Koperasi Baiturrahman', 'Baiturrahman', 'Banda Aceh', 'Hasan Basri', '0651-567890', NULL, 'koperasi.syariah@example.com', 'Pembiayaan anggota Rp 200 juta', 3, 'Siti Rahmawati', '2026-10-15', 'Anggota aktif dan kolektibilitas baik', 'Review dokumen anggota', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (22, 6, 'perorangan', 'Budi Santoso', NULL, 'Jl. Kota Sigli No. 12', 'Kota Sigli', 'Sigli', 'Budi Santoso', '0651-123456', NULL, 'budi.santoso@example.com', 'Pembiayaan modal usaha Rp 150 juta', 6, 'Muhammad Iqbal', '2026-10-15', 'Tertarik pembiayaan modal kerja', 'Follow-up minggu depan', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (23, 6, 'masjid', 'Masjid Al-Munawarah Kota Sigli', 1, 'Jl. Masjid Raya Kota Sigli', 'Kota Sigli', 'Sigli', 'Ust. Hamdani', '0651-234567', NULL, 'masjid.munawarah@example.com', 'Renovasi ruang ibadah Rp 250 juta', 6, 'Muhammad Iqbal', '2026-10-15', 'Sudah berdiskusi dengan pengurus', 'Ajukan proposal pembiayaan', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (24, 6, 'perusahaan', 'PT Aceh Sejahtera', 45, 'Kawasan Industri Kota Sigli', 'Kota Sigli', 'Sigli', 'Andi Wijaya', '0651-345678', NULL, 'finance@acehsejahtera.example.com', 'Payroll 45 karyawan', 6, 'Muhammad Iqbal', '2026-10-15', 'Tertarik payroll dan pembiayaan modal kerja', 'Follow-up proposal payroll', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (25, 6, 'sekolah', 'SMA Negeri 1 Kota Sigli', 300, 'Jl. Pendidikan Kota Sigli', 'Kota Sigli', 'Sigli', 'Dra. Marlina', '0651-456789', NULL, 'sman1@example.com', 'Pembiayaan sarana pendidikan', 6, 'Muhammad Iqbal', '2026-10-15', 'Perlu rapat komite sekolah', 'Jadwalkan presentasi', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (26, 6, 'koperasi', 'Koperasi Syariah Kota Sigli', 120, 'Jl. Koperasi Kota Sigli', 'Kota Sigli', 'Sigli', 'Hasan Basri', '0651-567890', NULL, 'koperasi.syariah@example.com', 'Pembiayaan anggota Rp 200 juta', 6, 'Muhammad Iqbal', '2026-10-15', 'Anggota aktif dan kolektibilitas baik', 'Review dokumen anggota', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (27, 7, 'perorangan', 'Budi Santoso', NULL, 'Jl. Kota Sigli No. 12', 'Kota Sigli', 'Sigli', 'Budi Santoso', '0651-123456', NULL, 'budi.santoso@example.com', 'Pembiayaan modal usaha Rp 150 juta', 6, 'Muhammad Iqbal', '2026-10-15', 'Tertarik pembiayaan modal kerja', 'Follow-up minggu depan', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (28, 7, 'masjid', 'Masjid Al-Munawarah Kota Sigli', 1, 'Jl. Masjid Raya Kota Sigli', 'Kota Sigli', 'Sigli', 'Ust. Hamdani', '0651-234567', NULL, 'masjid.munawarah@example.com', 'Renovasi ruang ibadah Rp 250 juta', 6, 'Muhammad Iqbal', '2026-10-15', 'Sudah berdiskusi dengan pengurus', 'Ajukan proposal pembiayaan', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (29, 7, 'perusahaan', 'PT Aceh Sejahtera', 45, 'Kawasan Industri Kota Sigli', 'Kota Sigli', 'Sigli', 'Andi Wijaya', '0651-345678', NULL, 'finance@acehsejahtera.example.com', 'Payroll 45 karyawan', 6, 'Muhammad Iqbal', '2026-10-15', 'Tertarik payroll dan pembiayaan modal kerja', 'Follow-up proposal payroll', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (30, 7, 'sekolah', 'SMA Negeri 1 Kota Sigli', 300, 'Jl. Pendidikan Kota Sigli', 'Kota Sigli', 'Sigli', 'Dra. Marlina', '0651-456789', NULL, 'sman1@example.com', 'Pembiayaan sarana pendidikan', 6, 'Muhammad Iqbal', '2026-10-15', 'Perlu rapat komite sekolah', 'Jadwalkan presentasi', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (31, 7, 'koperasi', 'Koperasi Syariah Kota Sigli', 120, 'Jl. Koperasi Kota Sigli', 'Kota Sigli', 'Sigli', 'Hasan Basri', '0651-567890', NULL, 'koperasi.syariah@example.com', 'Pembiayaan anggota Rp 200 juta', 6, 'Muhammad Iqbal', '2026-10-15', 'Anggota aktif dan kolektibilitas baik', 'Review dokumen anggota', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (32, 10, 'perorangan', 'Budi Santoso', NULL, 'Jl. Ulee Kareng No. 12', 'Ulee Kareng', 'Banda Aceh', 'Budi Santoso', '0651-123456', NULL, 'budi.santoso@example.com', 'Pembiayaan modal usaha Rp 150 juta', 10, 'Teuku Rizal', '2026-10-15', 'Tertarik pembiayaan modal kerja', 'Follow-up minggu depan', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (33, 10, 'masjid', 'Masjid Al-Munawarah Ulee Kareng', 1, 'Jl. Masjid Raya Ulee Kareng', 'Ulee Kareng', 'Banda Aceh', 'Ust. Hamdani', '0651-234567', NULL, 'masjid.munawarah@example.com', 'Renovasi ruang ibadah Rp 250 juta', 10, 'Teuku Rizal', '2026-10-15', 'Sudah berdiskusi dengan pengurus', 'Ajukan proposal pembiayaan', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (34, 10, 'perusahaan', 'PT Aceh Sejahtera', 45, 'Kawasan Industri Ulee Kareng', 'Ulee Kareng', 'Banda Aceh', 'Andi Wijaya', '0651-345678', NULL, 'finance@acehsejahtera.example.com', 'Payroll 45 karyawan', 10, 'Teuku Rizal', '2026-10-15', 'Tertarik payroll dan pembiayaan modal kerja', 'Follow-up proposal payroll', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (35, 10, 'sekolah', 'SMA Negeri 1 Ulee Kareng', 300, 'Jl. Pendidikan Ulee Kareng', 'Ulee Kareng', 'Banda Aceh', 'Dra. Marlina', '0651-456789', NULL, 'sman1@example.com', 'Pembiayaan sarana pendidikan', 10, 'Teuku Rizal', '2026-10-15', 'Perlu rapat komite sekolah', 'Jadwalkan presentasi', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (36, 10, 'koperasi', 'Koperasi Syariah Ulee Kareng', 120, 'Jl. Koperasi Ulee Kareng', 'Ulee Kareng', 'Banda Aceh', 'Hasan Basri', '0651-567890', NULL, 'koperasi.syariah@example.com', 'Pembiayaan anggota Rp 200 juta', 10, 'Teuku Rizal', '2026-10-15', 'Anggota aktif dan kolektibilitas baik', 'Review dokumen anggota', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (37, 13, 'perorangan', 'Budi Santoso', NULL, 'Jl. Jantho No. 12', 'Jantho', 'Jantho', 'Budi Santoso', '0651-123456', NULL, 'budi.santoso@example.com', 'Pembiayaan modal usaha Rp 150 juta', 12, 'Zulkifli Ahmad', '2026-10-15', 'Tertarik pembiayaan modal kerja', 'Follow-up minggu depan', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (38, 13, 'masjid', 'Masjid Al-Munawarah Jantho', 1, 'Jl. Masjid Raya Jantho', 'Jantho', 'Jantho', 'Ust. Hamdani', '0651-234567', NULL, 'masjid.munawarah@example.com', 'Renovasi ruang ibadah Rp 250 juta', 12, 'Zulkifli Ahmad', '2026-10-15', 'Sudah berdiskusi dengan pengurus', 'Ajukan proposal pembiayaan', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (39, 13, 'perusahaan', 'PT Aceh Sejahtera', 45, 'Kawasan Industri Jantho', 'Jantho', 'Jantho', 'Andi Wijaya', '0651-345678', NULL, 'finance@acehsejahtera.example.com', 'Payroll 45 karyawan', 12, 'Zulkifli Ahmad', '2026-10-15', 'Tertarik payroll dan pembiayaan modal kerja', 'Follow-up proposal payroll', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (40, 13, 'sekolah', 'SMA Negeri 1 Jantho', 300, 'Jl. Pendidikan Jantho', 'Jantho', 'Jantho', 'Dra. Marlina', '0651-456789', NULL, 'sman1@example.com', 'Pembiayaan sarana pendidikan', 12, 'Zulkifli Ahmad', '2026-10-15', 'Perlu rapat komite sekolah', 'Jadwalkan presentasi', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.prospek_items (id, employee_id, kategori, nama, jumlah, alamat, wilayah, kota, kontak_person, no_hp_kantor, no_fax, alamat_email, potensi, marketing_pic_user_id, marketing_pic_name, tanggal_kunjungan, keterangan_kunjungan, monitoring_rutin, keterangan_umum, created_at, updated_at) VALUES (41, 13, 'koperasi', 'Koperasi Syariah Jantho', 120, 'Jl. Koperasi Jantho', 'Jantho', 'Jantho', 'Hasan Basri', '0651-567890', NULL, 'koperasi.syariah@example.com', 'Pembiayaan anggota Rp 200 juta', 12, 'Zulkifli Ahmad', '2026-10-15', 'Anggota aktif dan kolektibilitas baik', 'Review dokumen anggota', NULL, '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');


--
-- Data for Name: rencana_kerja_tahunan; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (3, 3, 2026, 1, 'Coaching dan monitoring tim', 'Satu-on-one mingguan dengan seluruh staff.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (4, 3, 2026, 2, 'Optimalisasi pipeline prospek', 'Review pipeline dan follow-up nasabah prioritas.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (5, 3, 2026, 3, 'Peningkatan kualitas layanan', 'Standar respons nasabah maksimal 1x24 jam.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (6, 4, 2026, 1, 'Peningkatan portofolio pembiayaan KC Banda Aceh', 'Fokus UMKM dan payroll.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (7, 4, 2026, 2, 'Akuisisi nasabah baru', 'Target 30 nasabah baru hingga akhir tahun.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (8, 4, 2026, 3, 'Penguatan kolektibilitas', 'Menjaga tunggakan di atas 30 hari tetap nol.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (9, 5, 2026, 1, 'Peningkatan portofolio pembiayaan KCP Banda Aceh Daud Beureueh', 'Fokus UMKM dan payroll.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (10, 5, 2026, 2, 'Akuisisi nasabah baru', 'Target 30 nasabah baru hingga akhir tahun.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (11, 5, 2026, 3, 'Penguatan kolektibilitas', 'Menjaga tunggakan di atas 30 hari tetap nol.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (12, 6, 2026, 1, 'Coaching dan monitoring tim', 'Satu-on-one mingguan dengan seluruh staff.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (13, 6, 2026, 2, 'Optimalisasi pipeline prospek', 'Review pipeline dan follow-up nasabah prioritas.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (14, 6, 2026, 3, 'Peningkatan kualitas layanan', 'Standar respons nasabah maksimal 1x24 jam.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (15, 7, 2026, 1, 'Peningkatan portofolio pembiayaan KC Sigli', 'Fokus UMKM dan payroll.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (16, 7, 2026, 2, 'Akuisisi nasabah baru', 'Target 30 nasabah baru hingga akhir tahun.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (17, 7, 2026, 3, 'Penguatan kolektibilitas', 'Menjaga tunggakan di atas 30 hari tetap nol.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (18, 10, 2026, 1, 'Coaching dan monitoring tim', 'Satu-on-one mingguan dengan seluruh staff.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (19, 10, 2026, 2, 'Optimalisasi pipeline prospek', 'Review pipeline dan follow-up nasabah prioritas.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (20, 10, 2026, 3, 'Peningkatan kualitas layanan', 'Standar respons nasabah maksimal 1x24 jam.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (21, 13, 2026, 1, 'Peningkatan portofolio pembiayaan KC Jantho', 'Fokus UMKM dan payroll.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (22, 13, 2026, 2, 'Akuisisi nasabah baru', 'Target 30 nasabah baru hingga akhir tahun.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (23, 13, 2026, 3, 'Penguatan kolektibilitas', 'Menjaga tunggakan di atas 30 hari tetap nol.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (24, 14, 2026, 1, 'Peningkatan portofolio pembiayaan KC Jantho', 'Fokus UMKM dan payroll.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (25, 14, 2026, 2, 'Akuisisi nasabah baru', 'Target 30 nasabah baru hingga akhir tahun.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (26, 14, 2026, 3, 'Penguatan kolektibilitas', 'Menjaga tunggakan di atas 30 hari tetap nol.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (27, 15, 2026, 1, 'Coaching dan monitoring tim', 'Satu-on-one mingguan dengan seluruh staff.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (28, 15, 2026, 2, 'Optimalisasi pipeline prospek', 'Review pipeline dan follow-up nasabah prioritas.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.rencana_kerja_tahunan (id, employee_id, tahun, nomor_urut, program, keterangan, created_at, updated_at) VALUES (29, 15, 2026, 3, 'Peningkatan kualitas layanan', 'Standar respons nasabah maksimal 1x24 jam.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');


--
-- Data for Name: rencana_kerja_mingguan; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (9, 3, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (10, 3, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (11, 3, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (12, 3, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (13, 3, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (14, 3, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (15, 3, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (16, 3, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (17, 3, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (18, 3, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (19, 3, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (20, 3, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (21, 4, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (22, 4, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (23, 4, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (24, 4, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (25, 4, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (26, 4, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (27, 4, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (28, 4, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (29, 4, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (30, 4, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (31, 4, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (32, 4, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (33, 5, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (34, 5, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (35, 5, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (36, 5, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (37, 5, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (38, 5, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (39, 5, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (40, 5, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (41, 5, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (42, 5, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (43, 5, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (44, 5, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (45, 6, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (46, 6, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (47, 6, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (48, 6, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (49, 6, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (50, 6, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (51, 6, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (52, 6, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (53, 6, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (54, 6, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (55, 6, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (56, 6, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (57, 7, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (58, 7, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (59, 7, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (60, 7, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (61, 7, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (62, 7, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (63, 7, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (64, 7, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (65, 7, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (66, 7, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (67, 7, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (68, 7, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (69, 8, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (70, 8, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (71, 8, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (72, 8, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (73, 8, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (74, 8, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (75, 8, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (76, 8, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (77, 8, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (78, 8, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (79, 8, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (80, 8, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (81, 9, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (82, 9, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (83, 9, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (84, 9, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (85, 9, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (86, 9, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (87, 9, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (88, 9, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (89, 9, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (90, 9, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (91, 9, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (92, 9, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (93, 10, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (94, 10, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (95, 10, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (96, 10, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (97, 10, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (98, 10, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (99, 10, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (100, 10, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (101, 10, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (102, 10, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (103, 10, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (104, 10, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (105, 11, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (106, 11, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (107, 11, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (108, 11, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (109, 11, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (110, 11, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (111, 11, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (112, 11, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (113, 11, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (114, 11, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (115, 11, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (116, 11, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (117, 12, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (118, 12, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (119, 12, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (120, 12, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (121, 12, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (122, 12, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (123, 12, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (124, 12, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (125, 12, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (126, 12, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (127, 12, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (128, 12, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (129, 13, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (130, 13, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (131, 13, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (132, 13, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (133, 13, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (134, 13, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (135, 13, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (136, 13, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (137, 13, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (138, 13, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (139, 13, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (140, 13, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (141, 14, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (142, 14, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (143, 14, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (144, 14, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (145, 14, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (146, 14, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (147, 14, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (148, 14, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (149, 14, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (150, 14, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (151, 14, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (152, 14, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (153, 15, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (154, 15, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (155, 15, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (156, 15, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (157, 15, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (158, 15, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (159, 15, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (160, 15, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (161, 15, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (162, 15, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (163, 15, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (164, 15, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (165, 16, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (166, 16, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (167, 16, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (168, 16, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (169, 16, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (170, 16, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (171, 16, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (172, 16, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (173, 16, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (174, 16, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (175, 16, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (176, 16, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (177, 17, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (178, 17, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (179, 17, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (180, 17, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (181, 17, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (182, 17, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (183, 17, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (184, 17, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (185, 17, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (186, 17, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (187, 17, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (188, 17, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (189, 18, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (190, 18, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (191, 18, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (192, 18, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (193, 18, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (194, 18, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (195, 18, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (196, 18, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (197, 18, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (198, 18, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (199, 18, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (200, 18, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (201, 19, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (202, 19, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (203, 19, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (204, 19, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (205, 19, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (206, 19, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (207, 19, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (208, 19, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (209, 19, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (210, 19, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (211, 19, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (212, 19, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (213, 20, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (214, 20, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (215, 20, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (216, 20, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (217, 20, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (218, 20, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (219, 20, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (220, 20, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (221, 20, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (222, 20, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (223, 20, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (224, 20, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (225, 21, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (226, 21, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (227, 21, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (228, 21, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (229, 21, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (230, 21, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (231, 21, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (232, 21, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (233, 21, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (234, 21, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (235, 21, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (236, 21, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (237, 22, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (238, 22, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (239, 22, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (240, 22, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (241, 22, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (242, 22, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (243, 22, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (244, 22, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (245, 22, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (246, 22, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (247, 22, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (248, 22, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (249, 23, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (250, 23, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (251, 23, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (252, 23, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (253, 23, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (254, 23, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (255, 23, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (256, 23, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (257, 23, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (258, 23, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (259, 23, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (260, 23, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (261, 24, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (262, 24, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (263, 24, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (264, 24, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (265, 24, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (266, 24, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (267, 24, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (268, 24, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (269, 24, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (270, 24, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (271, 24, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (272, 24, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (273, 25, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (274, 25, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (275, 25, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (276, 25, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (277, 25, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (278, 25, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (279, 25, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (280, 25, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (281, 25, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (282, 25, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (283, 25, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (284, 25, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (285, 26, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (286, 26, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (287, 26, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (288, 26, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (289, 26, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (290, 26, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (291, 26, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (292, 26, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (293, 26, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (294, 26, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (295, 26, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (296, 26, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (297, 27, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (298, 27, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (299, 27, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (300, 27, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (301, 27, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (302, 27, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (303, 27, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (304, 27, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (305, 27, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (306, 27, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (307, 27, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (308, 27, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (309, 28, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (310, 28, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (311, 28, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (312, 28, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (313, 28, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (314, 28, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (315, 28, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (316, 28, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (317, 28, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (318, 28, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (319, 28, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (320, 28, 12, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (321, 29, 10, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (322, 29, 10, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (323, 29, 10, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (324, 29, 10, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (325, 29, 11, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (326, 29, 11, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (327, 29, 11, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (328, 29, 11, 4, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (329, 29, 12, 1, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (330, 29, 12, 2, 'P', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (331, 29, 12, 3, 'R', true);
INSERT INTO public.rencana_kerja_mingguan (id, rencana_kerja_id, bulan, minggu, kode, checked) VALUES (332, 29, 12, 4, 'R', true);


--
-- Data for Name: schema_migrations; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.schema_migrations (name, applied_at) VALUES ('001_init.sql', '2026-12-01 16:36:31.110083+07');
INSERT INTO public.schema_migrations (name, applied_at) VALUES ('002_seed_master.sql', '2026-12-01 16:36:31.110083+07');
INSERT INTO public.schema_migrations (name, applied_at) VALUES ('003_comment_upsert.sql', '2026-12-01 21:51:22.973838+07');
INSERT INTO public.schema_migrations (name, applied_at) VALUES ('004_branch_comments.sql', '2026-12-04 11:12:02.078829+07');


--
-- Data for Name: supervisory_comments; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (37, 3, 2, 'KEKUATAN', 9, 'Terima kasih, logbook sudah rapi. Fokus pada kualitas pembinaan tim.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (38, 4, 3, 'KEKUATAN', 12, 'Konsisten, pertahankan kualitas kunjungan dan dokumentasi.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (39, 4, 3, 'MY_HOPE', 14, 'Harapan sudah selaras dengan target cabang. Teruskan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (40, 4, 3, 'RENCANA_KERJA', 6, 'Program sudah terarah. Pastikan eksekusi mingguan tercatat.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (41, 4, 2, 'KEKUATAN', 12, 'Pipeline sudah baik. Pastikan follow-up nasabah prioritas.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (42, 4, 2, 'RENCANA_KERJA', 6, 'Rencana kerja sudah jelas. Tingkatkan closing rate bulan depan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (43, 5, 10, 'KEKUATAN', 15, 'Konsisten, pertahankan kualitas kunjungan dan dokumentasi.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (44, 5, 10, 'MY_HOPE', 16, 'Harapan sudah selaras dengan target cabang. Teruskan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (45, 5, 10, 'RENCANA_KERJA', 9, 'Program sudah terarah. Pastikan eksekusi mingguan tercatat.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (46, 5, 2, 'KEKUATAN', 15, 'Pipeline sudah baik. Pastikan follow-up nasabah prioritas.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (47, 6, 2, 'KEKUATAN', 18, 'Terima kasih, logbook sudah rapi. Fokus pada kualitas pembinaan tim.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (48, 7, 6, 'KEKUATAN', 21, 'Konsisten, pertahankan kualitas kunjungan dan dokumentasi.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (49, 7, 6, 'MY_HOPE', 20, 'Harapan sudah selaras dengan target cabang. Teruskan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (50, 7, 6, 'RENCANA_KERJA', 15, 'Program sudah terarah. Pastikan eksekusi mingguan tercatat.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (51, 7, 2, 'KEKUATAN', 21, 'Pipeline sudah baik. Pastikan follow-up nasabah prioritas.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (52, 8, 15, 'KEKUATAN', 24, 'Konsisten, pertahankan kualitas kunjungan dan dokumentasi.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (53, 8, 15, 'MY_HOPE', 22, 'Harapan sudah selaras dengan target cabang. Teruskan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (54, 8, 2, 'KEKUATAN', 24, 'Pipeline sudah baik. Pastikan follow-up nasabah prioritas.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (55, 9, 6, 'KEKUATAN', 27, 'Konsisten, pertahankan kualitas kunjungan dan dokumentasi.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (56, 9, 6, 'MY_HOPE', 24, 'Harapan sudah selaras dengan target cabang. Teruskan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (57, 9, 2, 'KEKUATAN', 27, 'Pipeline sudah baik. Pastikan follow-up nasabah prioritas.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (58, 10, 2, 'KEKUATAN', 30, 'Terima kasih, logbook sudah rapi. Fokus pada kualitas pembinaan tim.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (59, 11, 10, 'KEKUATAN', 33, 'Konsisten, pertahankan kualitas kunjungan dan dokumentasi.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (60, 11, 10, 'MY_HOPE', 28, 'Harapan sudah selaras dengan target cabang. Teruskan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (61, 11, 2, 'KEKUATAN', 33, 'Pipeline sudah baik. Pastikan follow-up nasabah prioritas.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (62, 12, 2, 'KEKUATAN', 36, 'Terima kasih, logbook sudah rapi. Fokus pada kualitas pembinaan tim.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (63, 13, 12, 'KEKUATAN', 39, 'Konsisten, pertahankan kualitas kunjungan dan dokumentasi.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (64, 13, 12, 'MY_HOPE', 32, 'Harapan sudah selaras dengan target cabang. Teruskan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (65, 13, 12, 'RENCANA_KERJA', 21, 'Program sudah terarah. Pastikan eksekusi mingguan tercatat.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (66, 13, 2, 'KEKUATAN', 39, 'Pipeline sudah baik. Pastikan follow-up nasabah prioritas.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (67, 14, 12, 'KEKUATAN', 42, 'Konsisten, pertahankan kualitas kunjungan dan dokumentasi.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (68, 14, 12, 'MY_HOPE', 34, 'Harapan sudah selaras dengan target cabang. Teruskan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (69, 14, 12, 'RENCANA_KERJA', 24, 'Program sudah terarah. Pastikan eksekusi mingguan tercatat.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (70, 14, 2, 'KEKUATAN', 42, 'Pipeline sudah baik. Pastikan follow-up nasabah prioritas.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (71, 14, 2, 'RENCANA_KERJA', 24, 'Rencana kerja sudah jelas. Tingkatkan closing rate bulan depan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (72, 15, 2, 'KEKUATAN', 45, 'Terima kasih, logbook sudah rapi. Fokus pada kualitas pembinaan tim.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (73, 16, 15, 'KEKUATAN', 48, 'Konsisten, pertahankan kualitas kunjungan dan dokumentasi.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (74, 16, 15, 'MY_HOPE', 38, 'Harapan sudah selaras dengan target cabang. Teruskan.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');
INSERT INTO public.supervisory_comments (id, employee_id, reviewer_id, section, record_id, body, created_at, updated_at) VALUES (75, 16, 2, 'KEKUATAN', 48, 'Pipeline sudah baik. Pastikan follow-up nasabah prioritas.', '2026-12-04 08:57:15.774388+07', '2026-12-04 08:57:15.774388+07');


--
-- Name: areas_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.areas_id_seq', 4, true);


--
-- Name: branch_comments_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.branch_comments_id_seq', 6, true);


--
-- Name: branches_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.branches_id_seq', 6, true);


--
-- Name: dominant_activities_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.dominant_activities_id_seq', 30, true);


--
-- Name: kekuatan_master_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.kekuatan_master_id_seq', 15, true);


--
-- Name: kekuatan_realisasi_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.kekuatan_realisasi_id_seq', 50, true);


--
-- Name: my_hopes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.my_hopes_id_seq', 39, true);


--
-- Name: personal_targets_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.personal_targets_id_seq', 15, true);


--
-- Name: plan_realisasi_log_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.plan_realisasi_log_id_seq', 36, true);


--
-- Name: prospek_items_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.prospek_items_id_seq', 41, true);


--
-- Name: rencana_kerja_mingguan_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.rencana_kerja_mingguan_id_seq', 332, true);


--
-- Name: rencana_kerja_tahunan_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.rencana_kerja_tahunan_id_seq', 29, true);


--
-- Name: supervisory_comments_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.supervisory_comments_id_seq', 75, true);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.users_id_seq', 16, true);


--
-- PostgreSQL database dump complete
--

\unrestrict zmFHPVa1v6aasFXPCMofiybAc3ojfUtsJ85Vvz2sckQSM3EXD9C7lzk31mPR2KF

