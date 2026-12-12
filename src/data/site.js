// Single source of truth for contact details and navigation.
const phoneDigits = '923482434581';

export const site = {
  name: 'Hassan Shah',
  email: 'hs002941@gmail.com',
  phone: {
    href: `tel:+${phoneDigits}`,
    label: `+${phoneDigits.slice(0, 2)} ${phoneDigits.slice(2, 5)} ${phoneDigits.slice(5)}`,
  },
  github: 'https://github.com/Hassan-Shah2003',
  linkedin: 'https://www.linkedin.com/in/hassan-shah-21292934b/',
  photo: '/hassan-shah.jpg',
  avatar: '/hassan-avatar.jpg',
  resume: '/Hassan-Shah-Resume.pdf',
};

export const navItems = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Backend', '#backend'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
];
