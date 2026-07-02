import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ParceriasPage.css';

/* Web3Forms access key */
const WEB3FORMS_KEY = '447c6ffa-8e90-4446-8cc9-fb95ee93ccaf';

const TIPO_OPTIONS = [
  'Cafeteria / Bistrô',
  'Restaurante / Hotel',
  'Mercado / Empório',
  'Escritório / Empresa',
  'Revendedor / Distribuidor',
  'Outro',
];

function ParceriasPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nome: '',
    empresa: '',
    telefone: '',
    email: '',
    cidade: '',
    tipo: '',
    tiposChecked: [],
    mensagem: '',
  });

  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (option) => {
    setForm((prev) => {
      const already = prev.tiposChecked.includes(option);
      return {
        ...prev,
        tiposChecked: already
          ? prev.tiposChecked.filter((t) => t !== option)
          : [...prev.tiposChecked, option],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const tipos = form.tiposChecked.length
      ? form.tiposChecked.join(', ')
      : form.tipo || 'Não informado';

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: '🌿 Novo Lead — Parceria Vespasiano Cafés Especiais',
          from_name: 'Site Vespasiano',
          name: form.nome,
          email: form.email,
          phone: form.telefone,
          empresa: form.empresa || 'Não informado',
          cidade: form.cidade || 'Não informada',
          tipo_de_negocio: tipos,
          mensagem: form.mensagem || '—',
          botcheck: '',  // honeypot anti-spam
        }),
      });

      const data = await res.json();

      if (data.success) {
        setSent(true);
      } else {
        alert('Erro ao enviar. Por favor, tente novamente ou entre em contato pelo WhatsApp.');
      }
    } catch {
      alert('Falha de conexão. Verifique sua internet e tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const isValid = form.nome.trim() && form.telefone.trim() && form.email.trim();

  return (
    <div className="parceria-page">
      <div className="parceria-page__grain" />
      <div className="parceria-page__deco" />
      <div className="parceria-page__deco2" />

      {/* Back button */}
      <button
        className="parceria-back"
        onClick={() => navigate('/')}
        type="button"
      >
        <span className="parceria-back-arrow">←</span>
        Voltar ao site
      </button>

      <div className="parceria-inner">

        {/* ── Left: pitch ── */}
        <div className="parceria-pitch">
          <span className="parceria-eyebrow">
            <span className="parceria-eyebrow-line" />
            Programa de Parcerias
          </span>

          <h1 className="parceria-title">
            LEVE O MELHOR<br />CAFÉ DO <span className="parceria-title-accent">SUL DE MINAS</span><br />PARA SEU NEGÓCIO
          </h1>

          <div className="parceria-divider" />

          <p className="parceria-body">
            A Vespasiano Cafés Especiais oferece condições exclusivas para estabelecimentos
            que valorizam qualidade, origem e experiência. Seja uma cafeteria, restaurante,
            hotel ou empresa — temos a solução certa para o seu contexto.
          </p>

          <ul className="parceria-benefits">
            {[
              'Preços especiais para revendedores e distribuidores',
              'Suporte técnico e consultoria de preparo',
              'Amostras grátis para avaliação do produto',
              'Atendimento direto com a família Vespasiano',
              'Entrega em todo o Brasil',
            ].map((b) => (
              <li key={b} className="parceria-benefit">
                <span className="parceria-benefit-dot" />
                {b}
              </li>
            ))}
          </ul>

          <div className="parceria-brand-mark">
            <span className="parceria-brand-name">VESPASIANO</span>
          </div>
        </div>

        {/* ── Right: form ── */}
        <div className="parceria-form-wrap">
          {sent ? (
            <div className="parceria-success">
              <span className="parceria-success-icon">✅</span>
              <p className="parceria-success-title">MENSAGEM ENVIADA!</p>
              <p className="parceria-success-body">
                Seus dados foram enviados com sucesso!
                Em breve entraremos em contato para conversar sobre a parceria.
              </p>
              <button
                className="parceria-btn"
                style={{ marginTop: '0.5rem', maxWidth: '280px' }}
                onClick={() => { setSent(false); setForm({ nome: '', empresa: '', telefone: '', email: '', cidade: '', tipo: '', tiposChecked: [], mensagem: '' }); }}
              >
                Enviar outra mensagem
              </button>
            </div>
          ) : (
            <>
              <div className="parceria-form-header">
                <h2 className="parceria-form-title">QUERO SER PARCEIRO</h2>
                <p className="parceria-form-subtitle">
                  Preencha o formulário — responderemos em até 24 horas.
                </p>
              </div>

              <form className="parceria-form" onSubmit={handleSubmit} noValidate>

                {/* Nome + Empresa */}
                <div className="parceria-field-row">
                  <div className="parceria-field">
                    <label className="parceria-label" htmlFor="nome">
                      Nome completo <span>*</span>
                    </label>
                    <input
                      id="nome"
                      name="nome"
                      className="parceria-input"
                      type="text"
                      placeholder="Seu nome"
                      value={form.nome}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="parceria-field">
                    <label className="parceria-label" htmlFor="empresa">
                      Empresa / Negócio
                    </label>
                    <input
                      id="empresa"
                      name="empresa"
                      className="parceria-input"
                      type="text"
                      placeholder="Nome do negócio"
                      value={form.empresa}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Telefone + Email */}
                <div className="parceria-field-row">
                  <div className="parceria-field">
                    <label className="parceria-label" htmlFor="telefone">
                      WhatsApp / Telefone <span>*</span>
                    </label>
                    <input
                      id="telefone"
                      name="telefone"
                      className="parceria-input"
                      type="tel"
                      placeholder="(00) 00000-0000"
                      value={form.telefone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="parceria-field">
                    <label className="parceria-label" htmlFor="email">
                      E-mail <span>*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      className="parceria-input"
                      type="email"
                      placeholder="seu@email.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* Cidade */}
                <div className="parceria-field">
                  <label className="parceria-label" htmlFor="cidade">
                    Cidade / Estado
                  </label>
                  <input
                    id="cidade"
                    name="cidade"
                    className="parceria-input"
                    type="text"
                    placeholder="Ex: Campinas, SP"
                    value={form.cidade}
                    onChange={handleChange}
                  />
                </div>

                {/* Tipo de negócio — checkboxes */}
                <div className="parceria-field">
                  <label className="parceria-label">Tipo de negócio</label>
                  <div className="parceria-checkboxes">
                    {TIPO_OPTIONS.map((opt) => (
                      <label key={opt} className="parceria-checkbox-item">
                        <input
                          type="checkbox"
                          checked={form.tiposChecked.includes(opt)}
                          onChange={() => handleCheckbox(opt)}
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Mensagem */}
                <div className="parceria-field">
                  <label className="parceria-label" htmlFor="mensagem">
                    Conte-nos um pouco sobre seu negócio
                  </label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    className="parceria-textarea"
                    placeholder="Ex: Tenho uma cafeteria e gostaria de oferecer cafés especiais de origem para meus clientes..."
                    value={form.mensagem}
                    onChange={handleChange}
                    rows={4}
                  />
                </div>

                {/* Submit */}
                <div className="parceria-submit">
                  <button
                    className="parceria-btn"
                    type="submit"
                    disabled={!isValid || loading}
                  >
                    {loading ? (
                      'Enviando...'
                    ) : (
                      <>
                        <span className="parceria-btn-icon">✉️</span>
                        Enviar mensagem
                      </>
                    )}
                  </button>
                  <p className="parceria-privacy">
                    Seus dados serão usados apenas para entrarmos em contato sobre a parceria.
                    Não compartilhamos suas informações com terceiros.
                  </p>
                </div>

              </form>
            </>
          )}
        </div>

      </div>
    </div>
  );
}

export default ParceriasPage;
