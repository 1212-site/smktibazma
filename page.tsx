'use client';

import { Image, Accordion, AccordionItem, Snippet } from '@nextui-org/react';
import Description from '@/components/desc';
import Footer from '@/components/footer';
import BlurFade from '@/components/magicui/blur-fade';
import StepperPpdb from '@/components/stepper';
import { DaftarMitra } from './partner';
import Cta from '@/components/cta';
import { CoolMode } from '@/components/magicui/cool-mode';
import Banner from '@/components/banner';
import { Navbar } from '@/components/navbar';
import Chatbot from '@/components/chatbot';
import ComingSoon from '@/components/coming-soon';

export default function PPDB() {
  const selectedCtas = [
    {
      title: 'Profil',
      img: '/cta/sekolah.webp',
      href: '/about',
    },
    {
      title: 'Kontak',
      img: '/cta/kontak.jpg',
      href: '/kontak',
    },
  ];

  // Hero section
  const profileContent = (
    <section className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 md:px-8 lg:px-16 my-12 bg-white">
      <div className="relative flex flex-col md:flex-row items-center justify-between bg-black/70 rounded-3xl overflow-hidden h-auto md:h-[500px] w-full">
        {/* Background */}
        <img src="./cta/sekolah.webp" alt="Gedung Sekolah" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" /> {/* Overlay */}
        {/* Content */}
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between w-full h-full px-6 md:px-16 py-10">
          {/* Left (Image Siswa) */}
          <div className="flex-1 flex justify-center md:justify-end ">
            <img src="./ppdb.png" alt="Siswa SMK TI Bazma" className="max-h-[400px] md:h-[800px] w-auto object-contain md:-mb-[30%] border-b-1" />
          </div>

          {/* Right (Text + CTA) */}
          <div className="flex-1 text-white md:pl-12 mt-8 md:mt-0 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-6">SPMB TP 2026–2027 SMK TI Bazma</h2>
            <p className="text-base sm:text-lg leading-relaxed mb-8 max-w-xl mx-auto md:mx-0">Bergabunglah dengan SMK TI BAZMA dan raih masa depan gemilang di dunia Teknologi Informasi.</p>
            <a href="https://wa.me/6285591575527" className="inline-flex items-center px-6 py-3 border border-white text-white rounded-full hover:bg-white hover:text-black transition">
              Gabung Sekarang
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );

  // Accordion content
  const ppdbContent = (
    <section className="flex flex-col justify-center items-center bg-white">
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 md:px-8 lg:px-16 py-12">
        <h1 className="text-2xl sm:text-3xl md:text-4xl text-blue font-extrabold mt-3 text-center">Cara Dan Ketentuan Pendaftaran</h1>

        <Accordion variant="light" className="mt-6 gap-3 [&_*]:text-black ">
          <AccordionItem key="1" title="Persyaratan Pendaftar" className="border-black text-black [&]:border-b  [&]:border-black">
            <ul className="list-disc px-6 sm:px-8 mb-4 space-y-2 text-sm sm:text-base">
              {[
                "Laki-laki muslim dan mampu membaca Al-Qur'an dengan baik,",
                'Berasal dari keluarga dhuafa (dibuktikan dengan SKTM dari Masjid setempat),',
                'Lulus jenjang SMP/MTs/Sederajat pada TP 2026 atau 2025,',
                'Usia maksimal 17 tahun pada tanggal 30 Juni 2026,',
                'Sehat jasmani dan rohani (tidak buta warna, tidak merokok dan tidak mempunyai penyakit menular),',
                'Berkelakuan baik dan tidak memiliki riwayat kejahatan,',
                'Mendapat persetujuan Orangtua/Wali untuk tinggal di asrama selama masa pendidikan (4tahun),',
                'Memiliki minat yang tinggi terhadap dunia digital dan teknologi informasi.',
                'Mengisi formulir pendaftaran & melengkapi seluruh dokumen yang dipersyaratkan.',
              ].map((req, idx) => (
                <li key={idx}>{req}</li>
              ))}
            </ul>
          </AccordionItem>

          <AccordionItem key="2" title="Dokumen Pendukung" className="border-black text-black [&]:border-b  [&]:border-black">
            <ul className="list-disc px-6 sm:px-8 space-y-2 text-sm sm:text-base">
              {[
                'Scan Akta Kelahiran',
                'Scan Kartu Keluarga',
                'Pas foto berwarna terbaru',
                'SKTM dari Masjid Setempat*',
                'Surat rekomendasi Wali Kelas/Guru SMP*',
                'Membuat Video Reels Instagram*',
                'Foto berwarna rumah yang ditempati (tampak depan, samping, kamar tidur, ruang tamu, dapur, kamar mandi)',
              ].map((doc, idx) => (
                <li key={idx}>{doc}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm sm:text-base">* Template surat rekomendasi, SKTM dan ketentuan video, dapat diunduh pada link :</p>
            <a href="https://s.id/PPDBSMKTIBAZMA25-26" target="_blank" rel="noreferrer" className="text-black hover:text-gray-700 underline text-sm sm:text-base">
              https://s.id/PPDBSMKTIBAZMA25-26
            </a>
          </AccordionItem>

          <AccordionItem key="3" title="Ketentuan Video" className="border-black text-black [&]:border-b  [&]:border-black">
            <div className="px-5">
              <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
                {['Follow akun resmi Instagram @smktibazma,', 'Caption Reels: Saya sudah mendaftar PPDB SMK TI BAZMA! ...', 'Mention 3 temanmu dan @smktibazma.'].map((doc, idx) => (
                  <li key={idx}>{doc}</li>
                ))}
              </ul>
            </div>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
  return (
    <section className="flex flex-col items-center justify-center bg-white">
      <Navbar />
      {/* Banner */}
      <div className="w-full h-auto">
        <Banner imgSrc="/banner/ppdb.webp" heading="SPMB" />
      </div>
      <Chatbot />
      {/* Hero */}
      <Description description={profileContent} />

      {/* Accordion */}
      <div className="w-full">{ppdbContent}</div>

      <section className="w-full">
        <ComingSoon />
      </section>

      {/* Timeline */}
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 md:px-8 lg:px-16 my-10">
        <h1 className="text-2xl sm:text-3xl md:text-4xl text-blue font-extrabold">Timeline SPMB</h1>
      </div>

      <StepperPpdb />

      {/* Call to Action */}
      <div className="container mx-auto max-w-5xl my-10 text-center px-4">
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-blue">Daftarkan Dirimu Sekarang!</h1>
        <p className="mt-6 text-base sm:text-lg text-gray-600 leading-relaxed">
          <span className="font-bold">Segera Daftar sebelum tanggal 28 Desember.</span> <br />
          Pendaftar yang mengalami kesulitan dapat menghubungi kami.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <CoolMode>
            <a href="https://wa.me/6285591575527" className="rounded-md bg-blue px-4 py-2 text-sm font-semibold text-white hover:bg-blue-900">
              Daftar &rarr;
            </a>
          </CoolMode>
        </div>
      </div>

      {/* CTA & Footer */}
      <Cta items={selectedCtas} />
      <Footer />
    </section>
  );
}
