# Bem Cuidado

Landing page responsiva para um serviço de cuidadores de idosos em domicílio, com supervisão de enfermagem. Desenvolvida com HTML, CSS e JavaScript puros, sem frameworks e sem etapa de build.


## Funcionalidades

- Layout responsivo para computador, tablet e celular
- Menu mobile
- Seções de diferenciais, etapas do atendimento, planos, depoimentos e dúvidas frequentes
- Seleção automática do turno ao clicar em um plano
- Formulário com validação e máscara de telefone
- Envio da solicitação como mensagem preenchida no WhatsApp
- Botão flutuante de WhatsApp
- Animações de entrada na rolagem e botão de voltar ao topo
- Recursos de acessibilidade: link para pular ao conteúdo, textos alternativos, foco visível e respeito à preferência de movimento reduzido

## Tecnologias

- HTML5
- CSS3 (Grid, Flexbox e variáveis CSS)
- JavaScript (ES6+)
- Google Fonts: Fraunces e Nunito Sans

## Estrutura do projeto

```
bem-cuidado/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── img/
│   ├── album-senhor.jpg
│   ├── album-senhora.jpg
│   └── caminhada-parque.jpg
└── README.md
```

## Como executar

1. Baixe ou clone o projeto.
2. Abra o arquivo `index.html` no navegador.

Se preferir usar um servidor local:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Configuração

### WhatsApp

Em `js/script.js`, informe o número que receberá as solicitações (código do país, DDD e número, somente dígitos):

```js
const WHATSAPP = '5500000000000';
```

### Cores

As cores principais ficam nas variáveis do início de `css/style.css`:

```css
:root {
  --verde: #1f4e4a;
  --verde-esc: #143633;
  --coral: #c4552f;
  --creme: #fbf7f1;
  --areia: #f2eadf;
}
```

## Publicação

Por ser um site estático, pode ser publicado no GitHub Pages, Netlify, Vercel ou em qualquer hospedagem comum. Envie o conteúdo da pasta mantendo a mesma estrutura.

## Antes de colocar no ar

- [ ] Configurar o número real de WhatsApp
- [ ] Revisar telefone, e-mail e CNPJ, hoje com dados de exemplo
- [ ] Substituir os depoimentos ilustrativos por relatos reais e autorizados
- [ ] Confirmar os valores dos planos
