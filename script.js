const translations = {
  'pt-BR': {
    languageLabel: 'Idioma',
    menuHome: 'Início',
    menuAbout: 'Sobre a artista',
    brand: 'Fernanda Arte Contemporânea',
    heroTitle: 'Expressões visuais que transformam espaços e sentimentos',
    heroDescription:
      'Uma galeria digital com obras autorais marcadas por cor, textura e narrativa. Explore as coleções e descubra peças que conectam arte e emoção.',
    cta: 'Ver obras',
    galleryTitle: 'Galeria em destaque',
    galleryDescription:
      'Cada obra traz título e descrição para aproximar você da inspiração por trás da criação.',
    contactTitle: 'Entre em contato',
    contactDescription:
      'Gostou de uma obra ou quer encomendar um trabalho exclusivo? Envie sua mensagem para a artista.',
    formName: 'Nome',
    formEmail: 'E-mail',
    formSubject: 'Assunto',
    formMessage: 'Mensagem',
    formButton: 'Enviar e-mail',
    aboutHeroTitle: 'Conheça a artista por trás das obras',
    aboutHeroDescription:
      'Uma página dedicada à trajetória, linguagem visual e exposições que marcam o trabalho autoral de Fernanda.',
    aboutTitle: 'Sobre Fernanda',
    aboutDescription:
      'Fernanda é uma artista visual brasileira que explora memória, natureza e movimento por meio de camadas cromáticas e texturas expressivas.',
    aboutJourneyTitle: 'Trajetória',
    aboutJourneyText:
      'Com formação em artes visuais e atuação em projetos independentes, Fernanda desenvolveu uma assinatura estética que combina abstrato contemporâneo e referências orgânicas.',
    aboutStyleTitle: 'Estilo artístico',
    aboutStyleText:
      'Suas obras unem pinceladas gestuais, contrastes de luz e paletas intensas para criar composições imersivas que convidam o público à contemplação.',
    aboutExhibitionsTitle: 'Exposições e projetos',
    aboutExhibitionsText:
      'Participou de mostras coletivas e residências criativas, além de produzir peças comissionadas para ambientes residenciais e corporativos.',
    footer: '© 2026 Fernanda Arte Contemporânea. Todos os direitos reservados.',
  },
  en: {
    languageLabel: 'Language',
    menuHome: 'Home',
    menuAbout: 'About the artist',
    brand: 'Fernanda Contemporary Art',
    heroTitle: 'Visual expressions that transform spaces and feelings',
    heroDescription:
      'A digital gallery featuring original artworks shaped by color, texture, and storytelling. Explore the collection and discover pieces that connect art and emotion.',
    cta: 'View artworks',
    galleryTitle: 'Featured gallery',
    galleryDescription:
      'Each artwork includes a title and description to bring you closer to the inspiration behind the creation.',
    contactTitle: 'Get in touch',
    contactDescription:
      'Interested in an artwork or a commissioned piece? Send your message directly to the artist.',
    formName: 'Name',
    formEmail: 'Email',
    formSubject: 'Subject',
    formMessage: 'Message',
    formButton: 'Send email',
    aboutHeroTitle: 'Meet the artist behind the artworks',
    aboutHeroDescription:
      'A dedicated page with Fernanda’s journey, visual language, and exhibitions behind her original body of work.',
    aboutTitle: 'About Fernanda',
    aboutDescription:
      'Fernanda is a Brazilian visual artist exploring memory, nature, and movement through expressive textures and layered color.',
    aboutJourneyTitle: 'Journey',
    aboutJourneyText:
      'With a background in visual arts and independent projects, Fernanda developed a signature style blending contemporary abstraction with organic references.',
    aboutStyleTitle: 'Artistic style',
    aboutStyleText:
      'Her artworks combine gestural brushstrokes, light contrast, and intense palettes to create immersive compositions that invite contemplation.',
    aboutExhibitionsTitle: 'Exhibitions and projects',
    aboutExhibitionsText:
      'She has taken part in collective exhibitions and creative residencies, while also producing commissioned works for residential and corporate spaces.',
    footer: '© 2026 Fernanda Contemporary Art. All rights reserved.',
  },
};

const artworks = {
  'pt-BR': [
    {
      title: 'Aurora Urbana',
      description: 'Acrílica sobre tela com contraste entre luzes metropolitanas e movimentos orgânicos.',
      image:
        'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Silêncio Azul',
      description: 'Camadas de tons frios evocam serenidade e contemplação em composição abstrata.',
      image:
        'https://images.unsplash.com/photo-1577083552431-6e5fd01988f1?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Ritmo Natural',
      description: 'Texturas e pinceladas inspiradas em formas botânicas, celebrando equilíbrio e energia.',
      image:
        'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80',
    },
  ],
  en: [
    {
      title: 'Urban Aurora',
      description: 'Acrylic on canvas contrasting metropolitan lights and organic movement.',
      image:
        'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Blue Silence',
      description: 'Layered cool tones evoke calm and contemplation in an abstract composition.',
      image:
        'https://images.unsplash.com/photo-1577083552431-6e5fd01988f1?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Natural Rhythm',
      description: 'Textures and brushwork inspired by botanical forms, celebrating balance and energy.',
      image:
        'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80',
    },
  ],
};

const languageSelect = document.getElementById('language-select');
const galleryGrid = document.getElementById('gallery-grid');
const contactForm = document.getElementById('contact-form');
const navLinks = document.querySelectorAll('.nav-link');
const pageSections = document.querySelectorAll('[data-page]');
let currentLanguage = 'pt-BR';
let currentPage = 'home';

function applyTranslations() {
  const t = translations[currentLanguage];
  document.documentElement.lang = currentLanguage;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.getAttribute('data-i18n');
    element.textContent = t[key];
  });

  renderGallery();
}

function renderGallery() {
  galleryGrid.innerHTML = '';

  artworks[currentLanguage].forEach((item) => {
    const card = document.createElement('article');
    card.className = 'art-card';

    card.innerHTML = `
      <img src="${item.image}" alt="${item.title}" loading="lazy" />
      <div class="card-content">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
    `;

    galleryGrid.appendChild(card);
  });
}

function setPage(route) {
  currentPage = route;

  pageSections.forEach((section) => {
    const shouldShow = section.getAttribute('data-page') === route;
    section.classList.toggle('is-hidden', !shouldShow);
  });

  navLinks.forEach((link) => {
    const active = link.getAttribute('data-route') === route;
    link.classList.toggle('is-active', active);
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    setPage(link.getAttribute('data-route'));
  });
});

languageSelect.addEventListener('change', (event) => {
  currentLanguage = event.target.value;
  applyTranslations();
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const t = translations[currentLanguage];

  const subject = encodeURIComponent(formData.get('subject'));
  const body = encodeURIComponent(
    `${t.formName}: ${formData.get('name')}\n${t.formEmail}: ${formData.get('email')}\n\n${formData.get('message')}`,
  );

  window.location.href = `mailto:contato@fernandaarte.com?subject=${subject}&body=${body}`;
});

applyTranslations();
setPage(currentPage);
