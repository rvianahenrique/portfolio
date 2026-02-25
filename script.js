/* 
    ========================================
    GUIA COMPLETO DE JAVASCRIPT
    ========================================
    
    JavaScript é a linguagem de programação que adiciona
    interatividade às páginas web.
    
    CONCEITOS BÁSICOS:
    
    1. VARIÁVEIS: Containers para armazenar dados
       - let: variável que pode ser alterada
       - const: constante (não pode ser alterada)
       - var: forma antiga (evitar usar)
    
    2. FUNÇÕES: Blocos de código reutilizáveis
       - function nome() { }
       - Arrow functions: () => { }
    
    3. EVENTOS: Ações que acontecem na página
       - click, hover, submit, scroll, keypress
    
    4. DOM (Document Object Model): Representação da página
       - document.querySelector(): selecionar elementos
       - element.addEventListener(): adicionar eventos
       - element.classList: manipular classes CSS
    
    5. TIMING: Controle de tempo
       - setTimeout(): executar após um tempo
       - setInterval(): executar repetidamente
    
    6. ANIMAÇÕES: requestAnimationFrame(), CSS transitions
*/

/* 
    ========================================
    SELEÇÃO DE ELEMENTOS DO DOM
    ========================================
    
    Guardamos referências aos elementos que
    precisaremos manipular em variáveis.
*/

// Seleciona o header
const header = document.querySelector('.header');

// Seleciona o botão hamburger
const hamburger = document.querySelector('.hamburger');

// Seleciona o menu de navegação
const navMenu = document.querySelector('.nav-menu');

// Seleciona todos os links do menu
const navLinks = document.querySelectorAll('.nav-link');

// Seleciona o formulário de contato
const contactForm = document.getElementById('contactForm');

// Seleciona todos os cards de habilidades
const skillCards = document.querySelectorAll('.skill-card');

// Seleciona as barras de progresso
const skillProgress = document.querySelectorAll('.skill-progress');

/* 
    ========================================
    DARK MODE / LIGHT MODE (MODO ESCURO/CLARO)
    ========================================
    
   Funcionalidade para alternar entre tema escuro
    e tema claro, salvando a preferência do usuário.
*/

/* 
    SELEÇÃO DE ELEMENTOS
    ========================================
    Seleciona o botão de toggle do tema
*/
const themeToggle = document.querySelector('.theme-toggle');

/* 
    VERIFICAÇÃO DO TEMA SALVO
    ========================================
    Ao carregar a página, verifica se há um tema salvo
    no localStorage ou usa a preferência do sistema.
*/
function getPreferredTheme() {
  // Primeiro, verifica se há tema salvo no localStorage
  const savedTheme = localStorage.getItem('portfolio-theme');

  // Se houver tema salvo, retorna ele
  if (savedTheme) {
    return savedTheme;
  }

  // Se não houver, verifica a preferência do sistema
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }

  // Padrão: modo claro
  return 'light';
}

/* 
    APLICAR TEMA
    ========================================
    Função que aplica o tema ao body
    e salva a preferência no localStorage
*/
function applyTheme(theme) {
  // Adiciona ou remove a classe 'dark-mode' do body
  if (theme === 'dark') {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }

  // Salva a preferência no localStorage
  localStorage.setItem('portfolio-theme', theme);

  // Log para debug (opcional)
  console.log(`%cTema alterado para: ${theme}`, 'color: #10b981; font-weight: bold;');
}

/* 
    ALTERNAR TEMA
    ========================================
    Função que alterna entre escuro e claro
*/
function toggleTheme() {
  // Verifica se o tema atual é escuro
  const isDarkMode = document.body.classList.contains('dark-mode');

  // Inverte o tema
  if (isDarkMode) {
    applyTheme('light');
  } else {
    applyTheme('dark');
  }
}

/* 
    EVENTO DE CLIQUE NO BOTÃO
    ========================================
    Adiciona o evento de clique no botão de toggle
*/
themeToggle.addEventListener('click', toggleTheme);

/* 
    DETECTAR MUDANÇA DE TEMA DO SISTEMA
    ========================================
    Ouve mudanças na preferência de tema do sistema
    e atualiza automaticamente (opcional)
*/
if (window.matchMedia) {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    // Se não houver tema salvo pelo usuário, segue o sistema
    if (!localStorage.getItem('portfolio-theme')) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });
}

/* 
    INICIALIZAR TEMA
    ========================================
    Aplica o tema preferido ao carregar a página
*/
const initialTheme = getPreferredTheme();
applyTheme(initialTheme);

/* 
    ========================================
    MENU MOBILE
    ========================================
    
    Funcionalidade para abrir/fechar o menu
    em dispositivos móveis.
*/

// Função para alternar o menu
function toggleMenu() {
  // Toggle = adiciona se não existir, remove se existir
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
}

// Adicionar evento de click no botão hamburger
hamburger.addEventListener('click', toggleMenu);

// Fechar menu ao clicar em um link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    // Remove as classes active
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// 
/*
    ========================================
    SCROLL SUAVE COM HEADER FIXO
    ========================================
    
    Ajusta o scroll para considerar a altura
    do header fixo quando clica nos links.
*/

// Adicionar offset do header nos links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    // Prevenir comportamento padrão do link
    e.preventDefault();

    // Pegar o ID do destino
    const targetId = this.getAttribute('href');

    // Se não for apenas '#', fazer o scroll
    if (targetId !== '#') {
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        // Calcular posição com offset do header (70px)
        const headerHeight = 70;
        const targetPosition = targetElement.offsetTop - headerHeight;

        // Scroll suave até a posição
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  });
});

/* 
    ========================================
    MENU RESPONSIVO COM SCROLL
    ========================================
    
    Muda o estilo do header quando a página
    é rolada para baixo.
*/

// Função para adicionar classe 'scrolled' no scroll
function handleScroll() {
  // window.scrollY retorna a posição vertical do scroll
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

// Adicionar evento de scroll
// 'passive: true' otimiza o desempenho
window.addEventListener('scroll', handleScroll, { passive: true });

/* 
    ========================================
    ANIMAÇÃO DE BARRA DE PROGRESSO
    ========================================
    
    As barras de progresso animam quando
    a seção de habilidades entra na tela.
*/

// Intersection Observer API
// Observa quando elementos entram na área visível
const observerOptions = {
  // Threshold: 0.1 = 10% do elemento visível dispara
  threshold: 0.2,

  // Margem extra para detectar antecipadamente
  rootMargin: '0px 0px -50px 0px'
};

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    // Se o elemento está visível
    if (entry.isIntersecting) {
      // Pegar a barra de progresso dentro do card
      const progressBar = entry.target.querySelector('.skill-progress');

      if (progressBar) {
        // Pegar a largura definida no HTML (style="width: 80%")
        const targetWidth = progressBar.style.width;

        // Temporariamente zerar para iniciar animação
        progressBar.style.width = '0%';

        // Após pequeno delay, animate para o valor original
        setTimeout(() => {
          progressBar.style.width = targetWidth;
        }, 100);
      }

      // Parar de observar apósAnimated (executar só uma vez)
      skillObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observar cada card de habilidade
skillCards.forEach(card => {
  skillObserver.observe(card);
});

/* 
    ========================================
    ANIMAÇÃO DE REVELAÇÃO DE ELEMENTOS
    ========================================
    
    Elementos aparecem suavemente quando
    entram na tela durante o scroll.
*/

// Criar classe para elementos escondidos
const hiddenElements = document.querySelectorAll('.about-content, .skills-grid, .projects-grid, .contact-content');

hiddenElements.forEach(el => {
  el.classList.add('hidden');
});

// Observer para revelação
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

hiddenElements.forEach(el => {
  revealObserver.observe(el);
});

/* 
    ========================================
    VALIDAÇÃO DO FORMULÁRIO
    ========================================
    
    Valida os campos antes de enviar.
*/

// Adicionar evento de submit no formulário
contactForm.addEventListener('submit', function (e) {
  // Prevenir envio padrão (recarregar página)
  e.preventDefault();

  // Pegar valores dos campos
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();

  // Objeto com erros
  const errors = [];

  // Validar nome (mínimo 2 caracteres)
  if (name.length < 2) {
    errors.push('Nome deve ter pelo menos 2 caracteres');
  }

  // Validar email (expressão regular básica)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    errors.push('Email inválido');
  }

  // Validar assunto (mínimo 3 caracteres)
  if (subject.length < 3) {
    errors.push('Assunto deve ter pelo menos 3 caracteres');
  }

  // Validar mensagem (mínimo 10 caracteres)
  if (message.length < 10) {
    errors.push('Mensagem deve ter pelo menos 10 caracteres');
  }

  // Se há erros, mostrar alerta
  if (errors.length > 0) {
    alert('Por favor, corrija os seguintes erros:\n\n' + errors.join('\n'));
    return;
  }

  // Se não há erros, mostrar sucesso
  // Aqui você integraria com um serviço de email (EmailJS, Formspree, etc.)
  alert('Mensagem enviada com sucesso!\n\nObrigado pelo contato, ' + name + '.');

  // Limpar formulário
  contactForm.reset();
});

/* 
    ========================================
   EFEITO TYPING (MÁQUINA DE ESCREVER)
    ========================================
    
    Cria efeito de digitação no subtítulo.
*/

// Texto para digitar
const textToType = "Desenvolvedor Front-end Jr.";
const subtitleElement = document.querySelector('.hero-description');

let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  // Texto atual
  const currentText = subtitleElement.textContent;

  if (isDeleting) {
    // Remover caractere
    subtitleElement.textContent = currentText.slice(0, -1);
    charIndex--;
  } else {
    // Adicionar caractere
    subtitleElement.textContent = textToType.slice(0, charIndex + 1);
    charIndex++;
  }

  // Velocidade de digitação
  let typeSpeed = isDeleting ? 50 : 100;

  // Se completou a digitação
  if (!isDeleting && charIndex === textToType.length) {
    // Pausar antes de começar a apagar
    typeSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    // Pausar antes de começar a digitar novamente
    typeSpeed = 500;
    isDeleting = false;
  }

  // Agendar próximo caractere
  setTimeout(typeEffect, typeSpeed);
}

// Iniciar efeito quando a página carregar
document.addEventListener('DOMContentLoaded', typeEffect);

/* 
    ========================================
    MUDAR ANO AUTOMÁTICO NO FOOTER
    ========================================
    
    Atualiza o ano do copyright automaticamente.
*/

// Pegar elemento do ano
const yearElement = document.querySelector('.footer-text');

// Obter ano atual
const currentYear = new Date().getFullYear();

// Atualizar texto (se o elemento existir)
if (yearElement) {
  yearElement.textContent = `© ${currentYear} Henrique Viana Reis. Todos os direitos reservados.`;
}

/* 
    ========================================
    DEBOUNCE DE SCROLL (OTIMIZAÇÃO)
    ========================================
    
    Limita a frequência de execução de funções
    durante o scroll para melhorar performance.
*/

// Função debounce
function debounce(func, wait = 20) {
  // Variável para guardar o timeout
  let timeout;

  // Retorna nova função
  return function (...args) {
    // Limpar timeout anterior
    clearTimeout(timeout);

    // Criar novo timeout
    timeout = setTimeout(() => {
      func.apply(this, args);
    }, wait);
  };
}

// Exemplo de uso (atualmente não aplicado para otimizar a página)
// window.addEventListener('scroll', debounce(handleScroll));

/* 
    ========================================
    PREVENIR SCROLL QUANDO MENU ABERTO
    ========================================
    
    Impede scroll quando o menu mobile está aberto.
*/

function preventScroll(e) {
  if (navMenu.classList.contains('active')) {
    e.preventDefault();
  }
}

// Adicionar evento com opção passive: false para poder usar preventDefault
document.addEventListener('touchmove', preventScroll, { passive: false });

/* 
    ========================================
    ACESSIBILIDADE - KEYBOARD NAVIGATION
    ========================================
    
    Permite fechar o menu com a tecla Escape.
*/

document.addEventListener('keydown', function (e) {
  // Verificar se é a tecla Escape
  if (e.key === 'Escape') {
    // Se o menu está aberto
    if (navMenu.classList.contains('active')) {
      // Fechar menu
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');

      // Retornar foco para o botão
      hamburger.focus();
    }
  }

  // Tab navigation no menu mobile
  if (e.key === 'Tab' && navMenu.classList.contains('active')) {
    // Permite navegação com Tab dentro do menu
  }
});

/* 
    ========================================
    MENSAGEM DE BOAS-VINDAS (CONSOLE)
    ========================================
    
    Mensagem no console do navegador
    (útil para debugging e demonstração).
*/

console.log('%c🚀 Portfólio carregado com sucesso!', 'color: #2563eb; font-size: 16px; font-weight: bold;');
console.log('%cFeito com ❤️ e JavaScript', 'color: #10b981; font-size: 14px;');

/* 
    ========================================
    FIM DO JAVASCRIPT
    ========================================
    
    DICAS PARA INICIANTES:
    
    1. Use console.log() para debugar
    2. Explore o DOM com developer tools
    3. Pratique com pequenos projetos
    4. Leia a documentação (MDN)
    5. Estude vanilla JS antes de frameworks
    
    RECURSOS:
    - MDN Web Docs: https://developer.mozilla.org/
    - JavaScript.info: https://javascript.info/
    - W3Schools: https://www.w3schools.com/js/
*/
