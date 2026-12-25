import avatar1 from "../assets/why-us/avatars/avatar-1.png";
import avatar2 from "../assets/why-us/avatars/avatar-2.png";
import avatar3 from "../assets/why-us/avatars/avatar-3.png";
import avatar4 from "../assets/why-us/avatars/avatar-4.png";
import avatar5 from "../assets/why-us/avatars/avatar-5.png";


const AllData = {
  phoneNumber: "+998507737202",
  email: "info@example.com",
  address: "Tashkent, Uzbekistan",


  stats: [
    { label: "Filiallar", value: 5},
    { label: "Xodimlar", value: 40, suffix: "+" },
    { label: "Faoliyat davri", value: 10, suffix: " yil", note: "" },
    { label: "O‘quvchilar", value: 1000, suffix: "+" },
    { label: "Bitiruvchilar", value: 15000, suffix: "+" },
  ],

   whyUs: {
    title: "Nega ular bizni tanlashyapti?",
    ielts: {
      title: "Natija beradigan o'qitish tizimi",
      text: "O‘qituvchilarimizning barchasi xalqaro sertifikatlarga ega va 7 yildan ko'p tajribaga ega. Darslarning barchasi ishlaydigan tizimda o'tiladi yani qattiqqo'llikda va nazorat kuchli bo'lganligi sabab natija ham shunga yarasha bo'ladi ",
      people: [
        { name: "Eshquvvatov Sanatbek", score: "A+ Matematika-Fizika", avatar: avatar1 },
        { name: "Eshquvvatov Maruf", score: "C1 Ingliz tili", avatar: avatar2 },
        { name: " Ozodillayeva Volida", score: "A+ Ona tili", avatar: avatar3 },
        { name: "Nodirjon Rahmatullayev ", score: "A+ Bialogiya", avatar: avatar4 },
        { name: "Samariddin ustoz", score: "A+ Kimyo", avatar: avatar5 },
        { name: "Eşniyozov Şamşod", score: "A+ Geografiya", avatar: avatar5 },
      ],
    },
    mock: {
      title: "Kuchli Mock va test tizimi",
      text: "Oraliq va yakuniy imtihonlar maxsus test guruhi tomonidan o‘tkaziladi. CD sinov testlari IELTS 9.0 natijasiga ega o‘qituvchilar va ingliz tilida so‘zlashuvchi native speakerlar tomonidan baholanadi.",
    },
    support: {
      title: "Bepul support teacher",
      text: "Mavzularda qiynalayotgan bo‘lsangiz, siz bilan qo‘shimcha shug‘ullanadigan yordamchi o‘qituvchimiz bor. Har bir o‘quvchiga individual yondashuv orqali natijani tezlashtiramiz.",
    },
    price: {
      title: "Hamyonbop narxlar",
      text: "Sifatli ta’lim — hamyonbop va barqaror narxlar asosida.",
    },
    results: {
      title: "Yuqori natijalar",
      text: "300 nafar o‘quvchidan 297 nafari bizda tayyorlanib, o‘qishga kirdi. Har yili natijalarimiz barqaror o‘sib bormoqda.",
      percent: 99,
      caption: "o‘qishga kirganlar",
    },
  },

};

export default AllData;