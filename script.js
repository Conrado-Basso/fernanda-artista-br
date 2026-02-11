const translations = {
  'pt-BR': {
    languageLabel: 'Idioma',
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
    footer: '© 2026 Fernanda Arte Contemporânea. Todos os direitos reservados.',
  },
  en: {
    languageLabel: 'Language',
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
let currentLanguage = 'pt-BR';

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
