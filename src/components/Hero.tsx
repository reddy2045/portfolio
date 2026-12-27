import React from 'react';
import Elias from './ui/elias-author-hero';

export const Hero: React.FC = () => {
  return (
    <Elias
      brand={{ name: 'RG', href: '#home' }}
      navLinks={{
        left: [
          { label: 'Home', href: '#home', active: true },
          { label: 'About', href: '#about' },
        ],
        right: [
          { label: 'Projects', href: '#projects' },
          { label: 'Skills', href: '#skills' },
        ],
      }}
      navCta={{ label: 'Contact', href: '#contact' }}
      navStatus={{ label: 'Available', detail: 'Data Analyst & Analytics Engineer' }}
      name={{ first: 'Reddy', last: 'Ganesh' }}
      intro={{
        roles: ['Data Analyst', 'Python Developer', 'SQL Developer', 'Power BI Developer'],
        headline: ['Creating solutions', 'that connect technology,', 'data, and innovation.'],
        description: '',
      }}
      portrait={{
        src: '/portfolio/75fed817-1773-44d9-9d52-b9c0f2361063.png',
        width: 1072,
        height: 1336,
        alt: 'Reddy Ganesh, Data Analyst and Analytics Engineer',
      }}
      socialLinks={[
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/gundluru-reddy-ganesh-437b59309/' },
        { label: 'GitHub', href: 'https://github.com/reddy2045' },
        { label: 'Email', href: 'mailto:reddyganesh.analytics@gmail.com' },
      ]}
      motion={{
        depth: { portrait: 10, first: 5, last: 7 },
      }}
      splash={{
        fontTimeout: 1.2,
      }}
    />
  );
};
