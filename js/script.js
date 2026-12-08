// Troque pelo número real de WhatsApp: 55 + DDD + número, só dígitos
const WHATSAPP = '5500000000000';

document.querySelector('.zap').href =
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Olá! Gostaria de saber mais sobre os cuidadores.')}`;

const menu = document.getElementById('menu');
const menuBtn = document.querySelector('.menu-btn');
function abrirMenu(abrir) {
  menu.classList.toggle('aberto', abrir);
  menuBtn.setAttribute('aria-expanded', abrir);
}
menuBtn.addEventListener('click', () => abrirMenu(!menu.classList.contains('aberto')));
menu.addEventListener('click', e => { if (e.target.closest('a')) abrirMenu(false); });

// Botões dos planos já marcam o turno no formulário
document.querySelectorAll('[data-turno]').forEach(botao => {
  botao.addEventListener('click', () => {
    document.querySelector(`input[value="${botao.dataset.turno} horas"]`).checked = true;
  });
});

const form = document.getElementById('form');
const { nome, fone, data } = form.elements;

const hoje = new Date();
hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
data.min = hoje.toISOString().slice(0, 10);

fone.addEventListener('input', () => {
  const d = fone.value.replace(/\D/g, '').slice(0, 11);
  let v = d;
  if (d.length > 2) v = `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length > 6) {
    const corte = d.length === 11 ? 7 : 6;
    v = `(${d.slice(0, 2)}) ${d.slice(2, corte)}-${d.slice(corte)}`;
  }
  fone.value = v;
});

function validar(campo, ok) {
  campo.closest('.campo').classList.toggle('erro', !ok);
  campo.setAttribute('aria-invalid', !ok);
  return ok;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const resultados = [
    validar(nome, nome.value.trim().length >= 2),
    validar(fone, fone.value.replace(/\D/g, '').length >= 10),
    validar(data, data.value !== '' && data.value >= data.min)
  ];
  if (resultados.includes(false)) {
    form.querySelector('.erro input').focus();
    return;
  }
  const f = form.elements;
  const mensagem = [
    'Olá! Gostaria de solicitar uma avaliação.',
    `Meu nome: ${nome.value.trim()}`,
    `WhatsApp: ${fone.value}`,
    f.idoso.value && `Nome do idoso: ${f.idoso.value}`,
    `Turno: ${f.turno.value}`,
    `Período: ${f.periodo.value}`,
    `Data desejada: ${data.value.split('-').reverse().join('/')}`,
    f.obs.value && `Observações: ${f.obs.value}`
  ].filter(Boolean).join('\n');
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`, '_blank', 'noopener');
});

const subir = document.querySelector('.subir');
window.addEventListener('scroll', () => subir.classList.toggle('visivel', window.scrollY > 600), { passive: true });

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const observador = new IntersectionObserver(itens => {
    itens.forEach(item => {
      if (item.isIntersecting) {
        item.target.classList.add('on');
        observador.unobserve(item.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observador.observe(el));
}
