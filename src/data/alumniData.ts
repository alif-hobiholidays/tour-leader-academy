export interface Alumni {
    id: number;
    name: string;
    photo: string;
    batch: string;
    class: string;
    origin: string;
    currentJob: string;
    company: string;
    destinations: string[];
    rating: number;
    testimonial: string;
    instagram?: string;
    verified: boolean;
  }
  
  const alumniData: Alumni[] = [
    {
      id: 1,
      name: "Gabby",
      photo: "/images/alumni/gabby.jpg",
      batch: "Batch 3",
      class: "Kelas Eksekutif",
      origin: "Jakarta",
      currentJob: "Tour Leader Profesional",
      company: "Hobiholidays",
      destinations: ["Paris", "Turki", "Jepang", "Korea"],
      rating: 5,
      testimonial:
        "Sejak lulus dari LSPR aku belum pernah kerja di sebuah perusahaan lebih dari 3 bulan. Karena kaki aku emang lincah banget, aku lebih suka kerja yang flexible seperti event organizer dan part time job. Bersyukur aku mendapatkan apa yang aku harapkan dengan menjadi pekerja lepas yang menyenangkan karena banyak bertemu dengan teman dan mendapatkan uang saku dollar atau euro. Terima kasih TLA",
      instagram: "@gabby_tourleader",
      verified: true,
    },
    {
      id: 2,
      name: "Fernanda",
      photo: "/images/alumni/fernanda.jpg",
      batch: "Batch 4",
      class: "Kelas Regular",
      origin: "Bandung",
      currentJob: "Tour Leader Senior",
      company: "Hobiholidays",
      destinations: ["Eropa", "Jepang", "Australia", "Dubai"],
      rating: 5,
      testimonial:
        "Saya seorang mantan PNS yang memiliki kesibukan rutin dan saya tidak terlalu menyukai hal ini. Selain hobi jalan-jalan saya suka membuat konten dan saya diperkenalkan oleh teman saya untuk ikut TLA ini. Saya belajar dengan cepat untuk membuktikan bahwa tour leader adalah pilihan hidup saya karena saya suka jalan-jalan, bertemu orang dan ingin memiliki rumah dan mobil seperti senior saya. Terima kasih TLA",
      instagram: "@fernanda_tl",
      verified: true,
    },
    {
      id: 3,
      name: "Rovan",
      photo: "/images/alumni/rovan.jpg",
      batch: "Batch 2",
      class: "Kelas Eksekutif",
      origin: "Jakarta",
      currentJob: "Tour Leader Senior",
      company: "Hobiholidays",
      destinations: ["Australia", "Eropa", "Amerika", "Jepang"],
      rating: 5,
      testimonial:
        "Demi apa saya berani meninggalkan pekerjaan saya di Australia! Istri dan anak di Indonesia dan saya terpisah ribuan kilometer dan baru bisa bertemu belum tentu satu tahun sekali. Sekarang walaupun kerjanya ribuan kilometer meninggalkan anak istri tapi saya sekarang lebih punya quality time dengan mereka. Waktu saya fleksible, bebas saya atur sendiri. Seandainya saya tidak bertemu dengan Academy Tour Leader, hidup saya tentu tidak akan seperti saat ini. Thanks TLA",
      instagram: "@rovan_tourleader",
      verified: true,
    },
    {
      id: 4,
      name: "Vera",
      photo: "/images/alumni/vera.jpg",
      batch: "Batch 5",
      class: "Kelas Regular",
      origin: "Surabaya",
      currentJob: "Tour Leader Aktif",
      company: "Hobiholidays",
      destinations: ["Jepang", "Korea", "Turki", "Eropa"],
      rating: 5,
      testimonial:
        "Saya ibu rumah tangga yang aktif melakukan traveling dan saya suka berinteraksi dengan banyak orang. Awalnya iseng tanya gimana cara keliling dunia gratis hingga saya ketemu TLA dan dibimbing oleh banyak mentor dan mensuport saya. Puji Tuhan sekarang kegiatan saya positif dan banyak dikelilingi orang yang mau support saya. Mobil baru pun sudah saya dapat dan siap menemani mobilitas kegiatan saya untuk terus menambah ilmu. Thanks TLA atas support nya",
      instagram: "@vera_tl",
      verified: true,
    },
    {
      id: 5,
      name: "Budi Santoso",
      photo: "/images/alumni/budi.jpg",
      batch: "Batch 1",
      class: "Kelas Eksekutif",
      origin: "Yogyakarta",
      currentJob: "Tour Leader Senior",
      company: "Hobiholidays",
      destinations: ["Eropa", "Afrika", "Amerika Latin", "Asia Tengah"],
      rating: 5,
      testimonial:
        "Bergabung di TLA adalah keputusan terbaik dalam hidup saya. Saya yang dulunya hanya seorang karyawan biasa, kini bisa keliling dunia sambil mendapatkan penghasilan yang jauh lebih besar. Impian saya untuk menjelajahi dunia akhirnya terwujud berkat TLA.",
      instagram: "@budi_tourleader",
      verified: true,
    },
    {
      id: 6,
      name: "Sari Dewi",
      photo: "/images/alumni/sari.jpg",
      batch: "Batch 6",
      class: "Kelas Regular",
      origin: "Medan",
      currentJob: "Tour Leader Aktif",
      company: "Hobiholidays",
      destinations: ["Jepang", "Korea", "China", "Taiwan"],
      rating: 5,
      testimonial:
        "Tidak pernah terbayangkan sebelumnya saya bisa jadi tour leader profesional. Berkat bimbingan mentor-mentor berpengalaman di TLA, saya kini percaya diri memimpin grup wisata ke berbagai negara. Terima kasih TLA sudah mengubah hidup saya!",
      instagram: "@sari_tourleader",
      verified: false,
    },
    {
      id: 7,
      name: "Dimas Pratama",
      photo: "/images/alumni/dimas.jpg",
      batch: "Batch 3",
      class: "Kelas Eksekutif",
      origin: "Semarang",
      currentJob: "Tour Leader Senior",
      company: "Hobiholidays",
      destinations: ["Timur Tengah", "Eropa", "Asia"],
      rating: 4,
      testimonial:
        "Dulu saya pikir jadi tour leader itu susah dan butuh kemampuan khusus. Tapi di TLA semua diajarkan dari nol dengan cara yang menyenangkan dan praktis. Sekarang saya sudah memimpin lebih dari 20 trip ke berbagai negara!",
      instagram: "@dimas_tl",
      verified: true,
    },
    {
      id: 8,
      name: "Rina Kusuma",
      photo: "/images/alumni/rina.jpg",
      batch: "Batch 7",
      class: "Kelas Regular",
      origin: "Bali",
      currentJob: "Tour Leader Aktif",
      company: "Hobiholidays",
      destinations: ["Australia", "Selandia Baru", "Jepang"],
      rating: 5,
      testimonial:
        "Sebagai perempuan muda, saya sempat ragu apakah bisa jadi tour leader. Tapi mentor-mentor di TLA sangat supportif dan membantu saya berkembang. Sekarang saya bangga bisa mandiri secara finansial sambil terus traveling!",
      instagram: "@rina_tourleader",
      verified: true,
    },
  ];
  
  export default alumniData;