import {
  FaHome,
  FaProjectDiagram,
  FaUser,
  FaCode,
  FaCertificate,
  FaEnvelope,
} from "react-icons/fa";

const navigationBarList = [
  {
    id: 1,
    name: "Home",
    link: "#home",
    icon: FaHome,
  },
  {
    id: 2,
    name: "About",
    link: "#about",
    icon: FaUser,
  },
  {
    id: 3,
    name: "Skills",
    link: "#skills",
    icon: FaCode,
  },
  {
    id: 4,
    name: "Certificates",
    link: "#certificates",
    icon: FaCertificate,
  },
  {
    id: 5,
    name: "Projects",
    link: "#projects",
    icon: FaProjectDiagram,
  },
  {
    id: 6,
    name: "Contact",
    link: "#contact",
    icon: FaEnvelope,
  },
];

export default navigationBarList;
