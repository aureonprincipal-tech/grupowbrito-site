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

Vídeos e fotos da página do grupo (`index.html`):

| Arquivo | Onde aparece |
| --- | --- |
| `film/home.mp4` e `film/home-celular.mp4` | Capa em movimento (19 segundos em loop): Quinta, Guarujá e Iron House, Jardim Imperial e Quinta de novo. O nome no canto troca junto (`data-cenas` no `index.html`, segundo em que cada projeto entra). |
| `img/grupo/capa-home.jpg`, `capa-home-1600.jpg` e `capa-home-cel.jpg` | Foto da capa, que aparece na hora antes do vídeo. |
| `film/venda.mp4` e `img/grupo/venda.jpg` | Quadro do Quinta em "À venda agora". |
| `film/p-iron.mp4` e `p-jardim.mp4` | Cartões dos projetos, um por empreendimento. A capa parada de cada um é `img/grupo/p-*.jpg` (primeiro quadro do vídeo). |
| `img/grupo/p-vgp.jpg` | Cartão do Les Terrasses de la Rivière (Vargem Grande Paulista). Por enquanto é uma foto parada, tirada do vídeo que o cliente mandou. Quando chegar o take refeito, salvar como `film/p-vgp.mp4`, trocar a foto pelo primeiro quadro dele e trocar o `<img>` do cartão por `<video>` (o comentário `PROVISORIO` no `index.html` mostra como). |

Os takes dos outros projetos saíram das melhores fotos e perspectivas que o grupo tem, com movimento de câmera suave. Quando houver vídeo de verdade (drone ou perspectiva nova), é só trocar o arquivo com o mesmo nome, e a capa parada junto.

Fotos do Quinta: `capa` (computador), `capa-celular` (celular), `clube-1` a `clube-5` (os capítulos do clube), `aerea`, `filme-capa` (capa do vídeo de 30 segundos), `monte-siao`, `obra-1` e `obra-2`.

Vídeos do Quinta, todos em `film/`:

| Arquivo | Onde aparece |
| --- | --- |
| `capa.mp4` e `capa-celular.mp4` | Capa em movimento (15 segundos em loop). O vertical vai para o celular em pé. |
| `clube-1.mp4` a `clube-5.mp4` | Passeio pelo clube: cada capítulo toca o seu vídeo de 5 segundos quando aparece. |
| `quinta.mp4` | Vídeo de 30 segundos que abre no botão "Assistir ao vídeo". |

Para trocar um capítulo do clube, troque juntos o vídeo (`film/clube-N.mp4`) e a foto (`img/quinta/clube-N.jpg`, que é o primeiro quadro do vídeo). Quem pediu menos movimento no aparelho ou economia de dados vê só as fotos.

Toda imagem ilustrativa do Quinta precisa do aviso do rodapé: "Imagens meramente ilustrativas. Perspectiva artística do projeto: pessoas, móveis e paisagismo são sugestão e podem mudar."

## Logo do Quinta

A logo oficial em vetor fica em `img/quinta/`. Nas páginas, os pontos onde ela entra estão marcados com o comentário `LOGO-QUINTA`.

## Prévia para aprovação

Enquanto o domínio não vira, o site fica em `https://aureonprincipal-tech.github.io/grupowbrito-site/`, pelo GitHub Pages deste repositório. Cada mudança enviada para a branch `main` atualiza a prévia em um ou dois minutos.

As duas páginas estão marcadas com `noindex` (o Google não lista a prévia), e a imagem de compartilhamento aponta para o endereço da prévia. Os pontos estão marcados com o comentário `PREVIA`.

Todos os caminhos do site são relativos, então ele funciona na prévia, no domínio oficial ou em outra hospedagem, sem mudar nada.

## Ligar o domínio

A hospedagem definitiva (Vercel ou Cloudflare Pages) é escolhida no dia da virada. As duas leem este mesmo repositório, sem comando de montagem e com a raiz como pasta de saída.

1. Nas duas páginas, nos pontos `PREVIA`: apague a linha do `noindex` e volte `og:url` e `og:image` para `https://grupowbrito.com.br/`.
2. Ligue este repositório à hospedagem escolhida e cadastre `grupowbrito.com.br` e `www.grupowbrito.com.br` nela.
3. Aponte o domínio como a hospedagem pedir. Na Vercel, troca só o registro do endereço principal e o do `www`. Na Cloudflare, o DNS inteiro vai para lá.
4. Em qualquer caso, os registros do e-mail (MX, TXT do SPF, `mail` e `webmail`) precisam continuar iguais. Sem eles os e-mails param de chegar.
5. Espere o cadeado (HTTPS) ativar e teste as duas páginas e um botão de contato.

## Antes de cada publicação

- Abrir as duas páginas no computador e no celular.
- Testar um botão de contato.
- Conferir se as informações de cada empreendimento continuam valendo.
