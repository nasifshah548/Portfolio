import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";

const socialList = [
  {
    id: 1,
    name: "GitHub",
    label: "GitHub",
    icon: FaGithub,
    color: "hover:text-green-500 hover:border-green-500/40",
    url: "https://github.com/nasifshah548",
  },
  {
    id: 2,
    name: "LinkedIn",
    label: "LinkedIn",
    icon: FaLinkedin,
    color: "hover:text-cyan-500 hover:border-cyan-500/40",
    url: "www.linkedin.com/in/nasif-ali-shah/",
  },
  {
    id: 3,
    name: "Instagram",
    label: "Instagram",
    icon: FaInstagram,
    color: "hover:text-pink-500 hover:border-pink-500/40",
    url: "www.instagram.com/nasif.shah",
  },
  {
    id: 4,
    name: "Facebook",
    label: "Facebook",
    icon: FaFacebook,
    color: "hover:text-blue-500 hover:border-blue-500/40",
    url: "www.facebook.com/nasifali.15",
  },
  {
    id: 5,
    name: "TikTok",
    label: "TikTok",
    icon: FaTiktok,
    color: "hover:text-purple-500 hover:border-purple-500/40",
    url: "www.tiktok.com/@themobilephilosopher",
  },
  {
    id: 6,
    name: "YouTube",
    label: "YouTube",
    icon: FaYoutube,
    color: "hover:text-red-500 hover:border-red-500/40",
    url: "www.youtube.com/@the-mobile-philosopher",
  },
];

export default socialList;
