export const business = {
  name: 'Barbearia Prime',
  city: 'Curitiba, Paraná',
  address: 'Rua Exemplo, 150 — Centro',
  phone: '(41) 99999-9999',
  phoneDigits: '5541999999999',
  instagram: '@barbeariaprime',
  instagramUrl: 'https://www.instagram.com/barbeariaprime',
  seoDescription: 'Barbearia em Curitiba com corte masculino, barba e acabamento em um ambiente moderno e acolhedor.',
  whatsappMessage: 'Olá! Gostaria de agendar um horário na Barbearia Prime.',
  hours: [
    { days: 'Terça a sexta', time: '09h às 20h' },
    { days: 'Sábado', time: '09h às 18h' },
    { days: 'Domingo e segunda', time: 'Fechado' },
  ],
  // Valores ilustrativos: substituir pelos preços reais antes de publicar.
  services: [
    { name: 'Corte masculino', price: 'R$ 55', description: 'Corte personalizado, acabamento e finalização.' },
    { name: 'Barba', price: 'R$ 45', description: 'Modelagem, toalha quente e cuidado com a pele.' },
    { name: 'Corte e barba', price: 'R$ 90', description: 'O cuidado completo em uma única experiência.', featured: true },
    { name: 'Acabamento', price: 'R$ 25', description: 'Contornos precisos para manter o visual em dia.' },
    { name: 'Pacote mensal', price: 'R$ 180', description: 'Condições especiais para uma rotina de cuidado.' },
  ],
}

export const whatsappUrl = `https://wa.me/${business.phoneDigits}?text=${encodeURIComponent(
  business.whatsappMessage,
)}`
