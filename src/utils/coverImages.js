const uniqueImageMapping = {
  // Programs (11 items)
  'IT Support Certificate Program': 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=600&q=80',
  'Cybersecurity Analyst Certificate Program': 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80',
  'Systems Engineer Certificate Program': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80',
  'Azure Cloud Engineer Certificate Program': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
  'AWS Cloud Engineer Certificate Program': 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?auto=format&fit=crop&w=600&q=80',
  'Cisco Network Engineer Certificate Program': 'https://images.unsplash.com/photo-1597733336794-12d05021d510?auto=format&fit=crop&w=600&q=80',
  'Become a Freelancer | Skills-to-Income Program': 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80',
  'Data Analytics Certificate Program': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
  'Data Scientist Certificate Program': 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=600&q=80',
  'AI Engineering Certificate Program': 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80',
  'Working as an IT Support Technician | Free Program': 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80',

  // Courses (19 items)
  'Modern IT Support Training: Part 1 | A+ (220-1102)': 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80',
  'Modern IT Support Training: Part 2 | A+ (220-1101)': 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
  'IT Support: Active Directory and Tech Skills': 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80',
  'IT Support: People Skills for IT Professionals': 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80',
  'IT Support Resume, Applying for Jobs and Communities': 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=600&q=80',
  'Advance IT Support | Modern Desktop Administrator': 'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=600&q=80',
  'AI for IT Professionals': 'https://images.unsplash.com/photo-1527474305487-b87b222841cc?auto=format&fit=crop&w=600&q=80',
  'AWS Cloud Administrator': 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=600&q=80',
  'AWS DevOps Engineer Certificate': 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
  'Azure DevOps: Real-World Case Studies': 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=600&q=80',
  'Cisco CCNA (200-301) Networking Skills': 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80',
  'Cisco Core Networking | Packet Tracer': 'https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?auto=format&fit=crop&w=600&q=80',
  'Cloud Administrator | Basics': 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80',
  'CompTIA Linux+ (XK0-005)': 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=600&q=80',
  'CompTIA Security+ Training (SY0-701) Part 1': 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80',
  'CompTIA Security+ Training (SY0-701) Part 2': 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=600&q=80',
  'Cybersecurity Technical Skills by an Expert': 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
  'Freelancing - Sell Your Skills and Make Money Online': 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=600&q=80',
  'Microsoft 365 for IT Professionals': 'https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=600&q=80'
};

export const getCoverImage = (thumb, title) => {
  if (title && uniqueImageMapping[title]) {
    return uniqueImageMapping[title];
  }
  
  // Broader fallback search logic
  if (title) {
    const t = title.toLowerCase();
    if (t.includes('cyber') || t.includes('security')) return uniqueImageMapping['Cybersecurity Analyst Certificate Program'];
    if (t.includes('network') || t.includes('cisco') || t.includes('ccna')) return uniqueImageMapping['Cisco Network Engineer Certificate Program'];
    if (t.includes('azure')) return uniqueImageMapping['Azure Cloud Engineer Certificate Program'];
    if (t.includes('aws') || t.includes('amazon')) return uniqueImageMapping['AWS Cloud Engineer Certificate Program'];
    if (t.includes('linux')) return uniqueImageMapping['CompTIA Linux+ (XK0-005)'];
    if (t.includes('support') || t.includes('helpdesk')) return uniqueImageMapping['IT Support Certificate Program'];
    if (t.includes('freelanc')) return uniqueImageMapping['Become a Freelancer | Skills-to-Income Program'];
    if (t.includes('data analytics')) return uniqueImageMapping['Data Analytics Certificate Program'];
    if (t.includes('data scientist')) return uniqueImageMapping['Data Scientist Certificate Program'];
    if (t.includes('ai') || t.includes('artificial')) return uniqueImageMapping['AI Engineering Certificate Program'];
    if (t.includes('people')) return uniqueImageMapping['IT Support: People Skills for IT Professionals'];
  }
  return uniqueImageMapping['IT Support Certificate Program'];
};
