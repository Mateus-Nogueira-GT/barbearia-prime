import './App.css'
import { Header } from './components/Header'
import { business, whatsappUrl } from './data/business'

const differentials = [
  { number: '01', title: 'Atendimento com hora marcada', text: 'Mais organização para você aproveitar o seu momento sem pressa.' },
  { number: '02', title: 'Cuidado em cada detalhe', text: 'Técnica, atenção e finalização pensadas para o seu estilo.' },
  { number: '03', title: 'Ambiente confortável', text: 'Um espaço sóbrio e acolhedor no centro de Curitiba.' },
]

const faqs = [
  { question: 'Preciso agendar com antecedência?', answer: 'Recomendamos o agendamento para garantir o melhor horário. Fale com a equipe pelo WhatsApp e consulte a disponibilidade.' },
  { question: 'Quais formas de pagamento são aceitas?', answer: 'Confirme as formas de pagamento disponíveis diretamente com a barbearia antes do atendimento.' },
  { question: 'A barbearia atende crianças?', answer: 'Consulte a equipe pelo WhatsApp para confirmar a disponibilidade e as condições do atendimento infantil.' },
  { question: 'Posso escolher o profissional?', answer: 'Sim, informe sua preferência no momento do agendamento. A confirmação depende da agenda do profissional.' },
]

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function WhatsAppButton({ children, variant = 'primary' }) {
  return (
    <a className={`button button-${variant}`} href={whatsappUrl} target="_blank" rel="noreferrer">
      {children}<span aria-hidden="true">↗</span>
    </a>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />

      <main id="conteudo">
        <section className="hero-section" id="inicio">
          <div className="container hero-grid">
            <div className="hero-content">
              <p className="eyebrow"><span /> Tradição, técnica e presença</p>
              <h1>Seu estilo.<br /><em>Nossa assinatura.</em></h1>
              <p className="hero-description">Cortes precisos, barba bem cuidada e uma experiência feita para quem valoriza os detalhes.</p>
              <div className="hero-actions">
                <WhatsAppButton>Agendar pelo WhatsApp</WhatsAppButton>
                <a className="text-link" href="#servicos">Conhecer serviços <span aria-hidden="true">↓</span></a>
              </div>
              <div className="location-line">
                <span className="location-pin" aria-hidden="true">●</span>
                <span><strong>{business.city}</strong><small>{business.address}</small></span>
              </div>
            </div>

            <div className="hero-visual" role="img" aria-label={`Identidade visual da ${business.name}`}>
              <div className="visual-topline"><span>Estilo</span><span>Curitiba · PR</span></div>
              <div className="visual-monogram" aria-hidden="true"><span className="monogram-line" /><span className="monogram-letter">P</span><span className="monogram-line" /></div>
              <div className="visual-word" aria-hidden="true">PRIME</div>
              <div className="visual-footer"><span>Presença sem excessos</span><span className="visual-seal">BP</span></div>
            </div>
          </div>
          <div className="hero-strip" aria-hidden="true"><span>CORTE</span><i>◆</i><span>BARBA</span><i>◆</i><span>ACABAMENTO</span><i>◆</i><span>CUIDADO</span></div>
        </section>

        <section className="section services-section" id="servicos">
          <div className="container">
            <SectionHeading eyebrow="Serviços" title="O essencial, feito com excelência." description="Escolha o cuidado que combina com a sua rotina. Os valores abaixo são ilustrativos e devem ser confirmados com a barbearia." />
            <div className="services-grid">
              {business.services.map((service, index) => (
                <article className={`service-card ${service.featured ? 'featured' : ''}`} key={service.name}>
                  <div className="service-card-top">
                    <span className="service-number">{String(index + 1).padStart(2, '0')}</span>
                    {service.featured && <span className="service-tag">Mais pedido</span>}
                  </div>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <div className="service-footer">
                    <strong>{service.price}</strong>
                    <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label={`Agendar ${service.name}`}>Agendar <span aria-hidden="true">↗</span></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section about-section" id="sobre">
          <div className="container about-grid">
            <div className="about-visual" aria-hidden="true">
              <div className="about-frame"><span className="about-initial">P</span><p>Precisão<br />em cada<br />detalhe.</p></div>
              <span className="about-caption">Barbearia · Curitiba</span>
            </div>
            <div className="about-content">
              <SectionHeading eyebrow="A Barbearia" title="Mais que um corte. Um momento seu." />
              <p>A {business.name} nasce para unir técnica, cuidado e um atendimento sem pressa. Aqui, cada escolha começa com uma boa conversa e termina com um resultado que respeita o seu estilo.</p>
              <p>Em um ambiente sóbrio e confortável no centro de Curitiba, você encontra os serviços essenciais para manter a imagem em dia — com consistência, atenção e acabamento preciso.</p>
              <WhatsAppButton variant="outline">Falar com a equipe</WhatsAppButton>
            </div>
          </div>
        </section>

        <section className="section differentials-section" id="diferenciais">
          <div className="container">
            <SectionHeading eyebrow="Por que nos escolher" title="Cuidado que você percebe." />
            <div className="differentials-grid">
              {differentials.map((item) => (
                <article className="differential-card" key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="section reviews-section" aria-labelledby="reviews-title">
          <div className="container">
            <div className="reviews-header">
              <SectionHeading eyebrow="Avaliações" title="A experiência de quem passa por aqui." />
              <p id="reviews-title">Área preparada para avaliações verificadas de clientes.</p>
            </div>
            <div className="reviews-grid">
              {[1, 2, 3].map((item) => (
                <article className="review-placeholder" key={item}>
                  <span className="placeholder-icon" aria-hidden="true">“</span>
                  <p>Insira aqui uma avaliação real e autorizada de um cliente.</p>
                  <small>Nome do cliente · Fonte da avaliação</small>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq-section" id="duvidas">
          <div className="container faq-grid">
            <div>
              <SectionHeading eyebrow="Perguntas frequentes" title="Antes de sentar na cadeira." />
              <p className="faq-intro">Não encontrou sua dúvida? Fale com a equipe e receba uma resposta direta.</p>
              <WhatsAppButton variant="outline">Tirar uma dúvida</WhatsAppButton>
            </div>
            <div className="faq-list">
              {faqs.map((faq) => (
                <details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section className="section location-section" id="localizacao">
          <div className="container">
            <SectionHeading eyebrow="Localização e horários" title="No centro de Curitiba, perto de você." />
            <div className="location-grid">
              <div className="contact-card">
                <div><span className="contact-label">Endereço</span><address>{business.address}<br />{business.city}</address></div>
                <div>
                  <span className="contact-label">Horários</span>
                  <ul className="hours-list">{business.hours.map((item) => <li key={item.days}><span>{item.days}</span><strong>{item.time}</strong></li>)}</ul>
                </div>
                <WhatsAppButton>Confirmar horário</WhatsAppButton>
              </div>
              <div className="map-placeholder" role="img" aria-label="Espaço reservado para o mapa do Google Maps">
                <div className="map-grid-lines" aria-hidden="true" /><div className="map-marker" aria-hidden="true"><span>P</span></div>
                <div className="map-copy"><span>Google Maps</span><strong>Mapa a ser incorporado</strong><small>Substitua este espaço pelo embed oficial da localização.</small></div>
              </div>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="container final-cta-inner">
            <div><p className="eyebrow">Seu próximo corte começa aqui</p><h2>Reserve seu horário.<br /><em>Cuide da sua presença.</em></h2></div>
            <WhatsAppButton>Agendar agora</WhatsAppButton>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand"><span className="brand-mark" aria-hidden="true">P</span><div><strong>{business.name}</strong><small>Estilo, técnica e cuidado.</small></div></div>
          <div><span className="footer-label">Contato</span><a href={`tel:+${business.phoneDigits}`}>{business.phone}</a><a href={business.instagramUrl} target="_blank" rel="noreferrer">{business.instagram}</a></div>
          <div><span className="footer-label">Endereço</span><address>{business.address}<br />{business.city}</address></div>
          <a className="footer-top" href="#inicio">Voltar ao topo <span aria-hidden="true">↑</span></a>
        </div>
        <div className="container footer-bottom"><small>© {new Date().getFullYear()} {business.name}. Todos os direitos reservados.</small><small>Atendimento mediante disponibilidade.</small></div>
      </footer>
    </>
  )
}

export default App
