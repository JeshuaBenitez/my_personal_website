import otpImage from '../assets/Sistema-OTP.jpg';
import pyImage from '../assets/Certificado_python.png';
import uvfitImage from '../assets/UVFit.jpg';

export const PROJECTS = [
    {
      titulo: "Sistema OTP con autenticación segura",
      desc: "Implementación de un sistema One Time Password (OTP) para verificación de usuarios. Uso de tokens temporales y cifrado JWT.",
      img: otpImage,
      tech: ["React", "Node.js", "SprinBoot", "OTP", "POSTGRESQL"],
      link: "https://github.com/JeshuaBenitez/Implementacion_de_login_con_MFA.git"
    },
    {
      titulo: 'Certificación de curso de Python en Kaggle',
      desc: 'Curso introductorio para el Machine Learning utlizando lenguage python',
      img: pyImage,
      tech: ['PYTHON'],
      link: 'https://github.com/JeshuaBenitez/InteligenciaArtificial_Cursos.git'
    },
    {
      titulo: 'Proyecto UVFit',
      desc: 'Proeycto para Expociencias regional realizada en Córdoba Veracruz en la que presenté una app movil para rutinas de ejercicio personalziadas impulsada con IA.',
      img: uvfitImage,
      tech: ['REACT', 'EXPO GO', 'NODE.JS', 'POSTGRESQL'],
      link: 'https://github.com/JeshuaBenitez/UVFIT_Procesos.git'
    }
  ]
  