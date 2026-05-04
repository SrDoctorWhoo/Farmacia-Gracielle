"use client";

export default function Home() {
  const whatsappHref = "https://wa.me/5562982311100";

  return (
    <main className="construction-page">
      <div className="construction-glow" />
      
      <div className="construction-content">
        <div className="construction-card">
          <div className="construction-badge">
            <i className="fa-solid fa-hammer" style={{ fontSize: '12px' }}></i>
            <span>Em Breve</span>
          </div>
          
          <h1 className="construction-title">
            Página em <br />
            <span className="gold-text">Construção.</span>
          </h1>
          
          <p className="construction-subtitle">
            A <strong>CIELLEFARMA</strong> está preparando uma experiência completa <br />
            em manipulação para você. Enquanto isso, fale conosco:
          </p>
          
          <div className="construction-contacts">
            <div className="contact-item">
              <div className="contact-icon-box">
                <i className="fa-solid fa-phone gold-text" style={{ fontSize: '20px' }}></i>
              </div>
              <div className="contact-info">
                <p className="contact-label">Telefone Fixo</p>
                <span className="contact-value">(62) 3241-7677</span>
              </div>
            </div>

            <a href={whatsappHref} target="_blank" rel="noreferrer" className="contact-item highlight">
              <div className="contact-icon-box gold">
                <i className="fa-brands fa-whatsapp dark" style={{ fontSize: '24px' }}></i>
              </div>
              <div className="contact-info">
                <p className="contact-label">WhatsApp</p>
                <span className="contact-value">(62) 98231-1100</span>
              </div>
            </a>
          </div>
          
          <div className="construction-footer">
            <i className="fa-solid fa-flask" style={{ fontSize: '14px' }}></i>
            <span>CIELLEFARMA</span>
          </div>
        </div>
      </div>
    </main>
  );
}
