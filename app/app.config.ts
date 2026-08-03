export default defineAppConfig({
  global: {
    picture: {
      dark: '/img/me.jpeg',
      light: '/img/me.jpeg',
      alt: 'Syamsul Amin profile picture',
      fallback: 'SA'
    },
    meetingLink: 'https://api.whatsapp.com/send/?phone=6281219863459&text=Hi%2C+Mas+Syamsul+&type=phone_number&app_absent=0',
    email: 'cybanjar@gmail.com',
    available: true
  },
  ui: {
    colors: {
      primary: 'green',
      neutral: 'neutral'
    },
    pageHero: {
      slots: {
        container: 'py-18 sm:py-24 lg:py-32',
        title: 'mx-auto max-w-xl text-pretty text-3xl sm:text-4xl lg:text-5xl',
        description: 'mt-2 text-md mx-auto max-w-2xl text-pretty sm:text-md text-muted'
      }
    }
  },
  footer: {
    credits: `Built with Nuxt UI • © ${new Date().getFullYear()}`,
    colorMode: false,
    links: [{
      'icon': 'i-simple-icons-linkedin',
      'to': 'https://www.linkedin.com/in/syamsul-amin',
      'target': '_blank',
      'aria-label': 'Syamsul Amin on LinkedIn'
    }, {
      'icon': 'i-simple-icons-github',
      'to': 'https://github.com/cybanjar',
      'target': '_blank',
      'aria-label': 'Syamsul Amin on GitHub'
    }]
  }
})
