# Site do Grupo WBrito

Site institucional do Grupo WBrito com a página do Quinta das Alamandas.
São páginas prontas (HTML, CSS e um pouco de JavaScript). Não tem banco de dados nem etapa de montagem: o que está nesta pasta é o que vai para o ar.

## O que tem aqui

| Caminho | O que é |
| --- | --- |
| `index.html` | Página do Grupo WBrito |
| `quinta-das-alamandas/index.html` | Página do Quinta das Alamandas |
| `css/site.css` | Visual das duas páginas |
| `css/quinta.css` | Cores e letras do Quinta (verde e ouro da logo) |
| `js/config.js` | WhatsApp e e-mail do site (único lugar para trocar) |
| `js/site.js` | Menu do celular, botões de contato e animações |
| `img/` e `film/` | Fotos, logos e vídeos |
| `share.jpg` | Imagem que aparece quando o link é enviado no WhatsApp |

## Ver no computador

Dê dois cliques em `index.html`. Abre direto no navegador, sem instalar nada.

## Como o site está organizado

- **Página do grupo** (`index.html`): quem é a WBrito, o produto à venda, a vitrine de projetos, o que a empresa faz e o contato.
- **Abas de produto:** cada produto à venda tem a sua pasta e o seu link no menu. Hoje só o Quinta das Alamandas está catalogado.
- **Vitrine de projetos:** os outros empreendimentos aparecem só como vídeos e perspectivas, sem ficha nem preço.

Para catalogar um produto novo: copiar a pasta `quinta-das-alamandas/` com o nome do produto, trocar textos e fotos, e pôr o link no menu do `index.html`.

## Trocar o WhatsApp

O número fica em `js/config.js`, só números, com 55 e o DDD:

```js
whatsapp: "5511999999999",
```

Todos os botões de contato abrem o WhatsApp com a mensagem já escrita, aparece o botão flutuante verde e o número aparece formatado na área de contato. Se o número ficar vazio (""), os botões passam a abrir o e-mail.

## Trocar uma foto

1. Salve a foto nova com o mesmo nome e na mesma pasta da antiga (por exemplo `img/quinta/alameda.jpg`).
2. Mantenha o formato deitado e a largura perto de 2000 px, em JPG.
3. Se a foto for real, e não perspectiva, troque também a etiqueta "Perspectiva ilustrativa" na página.

Fotos do Quinta: `alameda` (capa), `quiosque`, `quadra`, `playground`, `praca`, `trilha`, `aerea`, `lotes` (capa do vídeo), `monte-siao`, `obra-1` e `obra-2`.

## Logo do Quinta

A logo oficial em vetor fica em `img/quinta/`. Nas páginas, os pontos onde ela entra estão marcados com o comentário `LOGO-QUINTA`.

## Onde o site fica no ar

- O código fica neste repositório do GitHub.
- O site é publicado pela Cloudflare Pages, ligada a este repositório. Cada mudança enviada para a branch `main` vai para o ar sozinha em cerca de 1 minuto.
- Antes do domínio oficial, o site abre no endereço `NOME-DO-PROJETO.pages.dev` que a Cloudflare cria.
- Configuração do projeto na Cloudflare: sem framework, sem comando de montagem e com a raiz do repositório como pasta de saída.

Todos os caminhos do site são relativos, então ele funciona no endereço de teste, no domínio oficial ou em outra hospedagem, sem mudar nada.

## Ligar o domínio

Só no dia da virada:

1. Adicione `grupowbrito.com.br` na Cloudflare, no plano grátis. Ela copia os registros que já existem.
2. Confira se vieram os registros do e-mail: MX, TXT do SPF, `mail` e `webmail`. Sem eles os e-mails param de chegar.
3. No Registro.br, troque os servidores DNS pelos dois que a Cloudflare informar.
4. No projeto da Pages, em "Custom domains", cadastre `grupowbrito.com.br` e `www.grupowbrito.com.br`.
5. Espere o cadeado (HTTPS) ativar e teste as duas páginas e um botão de contato.

## Antes de cada publicação

- Abrir as duas páginas no computador e no celular.
- Testar um botão de contato.
- Conferir se as informações de cada empreendimento continuam valendo.
