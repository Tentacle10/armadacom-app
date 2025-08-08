import {
  faScrewdriverWrench,
  faPuzzlePiece,
  faVideo,
  faHandSparkles,
} from "@fortawesome/free-solid-svg-icons";
import {
  faWhatsapp,
  faWindows,
  faUncharted,
} from "@fortawesome/free-brands-svg-icons";

export const servis_data = {
  title: "Layanan Perbaikan & Maintenance",
  subtitle: "Kami melayani berbagai jenis perbaikan dengan teknisi handal",
  items: [
    { id: 1, icon: faWindows, title: "Install Ulang" },
    { id: 2, icon: faScrewdriverWrench, title: "Servis Hardware" },
    { id: 3, icon: faUncharted, title: "Maintenance Software" },
    { id: 4, icon: faPuzzlePiece, title: "Upgrade Sparepart" },
    { id: 5, icon: faVideo, title: "CCTV & Jaringan" },
    { id: 6, icon: faHandSparkles, title: "Clean Up Hardware" },
  ],
  contact: {
    text: "Hubungi Kami",
    to: "http://wa.me/6285842027019",
    icon: faWhatsapp,
  },
};
