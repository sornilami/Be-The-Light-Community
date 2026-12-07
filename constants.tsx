
import React from 'react';
import { Activity, Member, FinancialReport, GrowthMaterial } from './types';

export const BIBLE_VERSE_HERO = {
  reference: "MATIUS 5:16",
  text: "Demikianlah hendaknya terangmu bercahaya di depan orang, supaya mereka melihat perbuatanmu yang baik dan memuliakan Bapamu yang di sorga."
};

export const VISI = "Menjadi komunitas yang peduli dan berdampak, berkomitmen untuk memberdayakan dan meningkatkan kualitas hidup masyarakat yang membutuhkan melalui pelayanan penuh kasih.";

export const MISI = [
  "Melaksanakan program bantuan yang berkelanjutan untuk memenuhi kebutuhan dasar masyarakat (makanan, pakaian, kesehatan).",
  "Menyebarkan nilai-nilai kasih, empati, dan persaudaraan melalui setiap aksi sosial.",
  "Memperkenalkan Tuhan Yesus melalui tindakan nyata."
];

export const PROGRAMS = [
  {
    id: 'p1',
    title: "Program Pemberian Makanan Gratis",
    desc: "Pelayanan berbagi kasih ke jalan-jalan, kunjungan ke penjara dan panti asuhan.",
    icon: "🍱"
  },
  {
    id: 'p2',
    title: "Kegiatan Sosial & Keagamaan",
    desc: "Acara inklusif, doa bersama, dan motivasi spiritual untuk memberikan semangat bagi yang dilayani.",
    icon: "⛪"
  },
  {
    id: 'p3',
    title: "Bantuan Sosial & Kesejahteraan",
    desc: "Pembagian sembako, pakaian, dan peralatan sekolah bagi keluarga kurang mampu.",
    icon: "📦"
  },
  {
    id: 'p4',
    title: "Kunjungan ke Penjara",
    desc: "Mendoakan, memberi kesaksian tentang Kasih Yesus, dan mengajarkan hidup yang takut akan Tuhan.",
    icon: "🕊️"
  }
];

export const INITIAL_MEMBERS: Member[] = [
  {
    id: 'm1',
    name: 'Anggota Be The Light',
    role: 'Koordinator Pelayanan',
    photoUrl: 'https://picsum.photos/seed/service/200/200',
    testimony: 'Melayani sesama memberikan saya kedamaian yang tidak bisa dibeli dengan uang. Yesus sungguh baik.'
  },
  {
    id: 'm2',
    name: 'Anggota Be The Light',
    role: 'Mentor Rohani',
    photoUrl: 'https://picsum.photos/seed/mentor/200/200',
    testimony: 'Melalui Be The Light, saya belajar bahwa iman tanpa perbuatan adalah mati.'
  }
];

export const INITIAL_GROWTH_MATERIALS: GrowthMaterial[] = [
  {
    id: 'g1',
    title: 'Pentingnya Doa Pagi',
    category: 'Disiplin Rohani',
    author: 'Anggota Be The Light',
    date: '2024-03-20',
    content: 'Doa pagi adalah kunci untuk menyerahkan seluruh hari kita ke dalam tangan Tuhan. Mulailah dengan ucapan syukur sebelum meminta apa pun.'
  },
  {
    id: 'g2',
    title: 'Melayani Dengan Kasih',
    category: 'Pelayanan',
    author: 'Anggota Be The Light',
    date: '2024-03-18',
    content: 'Pelayanan sejati bukan tentang apa yang kita berikan, tapi tentang hati yang mengasihi seperti Kristus mengasihi kita.'
  }
];

export const INITIAL_REPORTS: FinancialReport[] = [];

export const BANK_INFO = {
  bankName: "BCA",
  accountNumber: "---",
  accountHolder: "---"
};
