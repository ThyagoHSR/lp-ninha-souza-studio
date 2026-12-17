# Ninha Souza Studio — Landing page

Página única da cabeleireira **Ninha Souza** (Dois Unidos, Recife-PE), especialista em lisos e loiros.
Feita em **Astro 7 + Tailwind CSS 4**, 100% estática, pronta para a **Vercel**.

## Rodar no computador

Requer Node 22.23+ (recomendado: Node 26, veja `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # gera o site final em dist/
npm run preview    # serve o dist/ localmente
```

## Onde editar

| O quê | Arquivo |
|---|---|
| Nome, WhatsApp, endereço, horários, bairros, link do Google Maps | `src/data/site.ts` |
| Serviços, textos dos botões, galeria e perguntas frequentes | `src/data/conteudo.ts` |
| Fotos | `src/assets/fotos/` (troque mantendo o mesmo nome do arquivo) |
| Cores e tipografia | `src/styles/global.css` (bloco `@theme`) e `astro.config.mjs` (fontes) |
| Título e descrição para o Google | `src/pages/index.astro` |

Tudo que aparece no site **e** nos dados estruturados para o Google (JSON-LD) sai de `src/data/site.ts`.
Endereço, horário e coordenadas só aparecem no JSON-LD depois de preenchidos, para não publicar dado errado.

## Pendências com a Ninha (antes de divulgar)

- [x] Endereço completo: Rua da Mata, 330 - Dois Unidos, Recife - PE, 52160-060
- [ ] Coordenadas do studio e link do Perfil da Empresa no Google (`googleMapsUrl`)
- [x] Horário: **só com hora marcada** (`horarios` fica vazio, regra do Google; no Perfil da Empresa também não informe horário)
- [ ] Fotos originais em alta resolução (as atuais são quadros de 720 px tirados dos reels públicos do Instagram)
- [ ] Posts mais antigos do Instagram: só aparecem logado (o site público mostra os 12 últimos)
- [ ] Autorização das clientes que aparecem nas fotos (LGPD/direito de imagem)
- [ ] Confirmar os textos: Escova Bandida (qual produto), formol, duração da progressiva e "Sobre" (por enquanto ficam genéricos)
- [ ] Depoimentos reais (prints do Google ou WhatsApp, com autorização)

## Publicar na Vercel

1. Suba o projeto para um repositório no GitHub.
2. Na Vercel: **Add New → Project → Import** o repositório. O framework "Astro" é detectado sozinho, sem adapter.
   Ainda na tela de Import, abra **Environment Variables** e cadastre `SITE_URL=https://<nome-do-projeto>.vercel.app`
   (ou o domínio definitivo, se já tiver). Sem ela o build de produção falha de propósito.
3. Deploy. Depois, confira em **Settings → Domains** qual domínio `.vercel.app` a Vercel deu ao projeto
   (se o nome já existia, ela acrescenta um sufixo). Se for diferente do que você cadastrou, corrija `SITE_URL` e faça **Redeploy**.
4. Em **Analytics** e **Speed Insights**, clique em *Enable* (estatística sem cookies, já integrada ao código).

> **Atenção:** os Termos da Vercel dizem que o plano Hobby (grátis) é para uso **pessoal e não comercial**.
> Um site de salão é uso comercial: o correto é o plano **Pro**. Como o site é estático,
> ele também funciona sem mudanças em outros hosts com plano grátis comercial (confira os termos de cada um).

### Variáveis de ambiente (Vercel → Settings → Environment Variables)

| Variável | Para quê |
|---|---|
| `SITE_URL` | URL oficial, ex.: `https://www.ninhasouzastudio.com.br`. Gera canonical, sitemap, Open Graph e JSON-LD. **Obrigatória em produção** (o build falha sem ela). Use o domínio que não redireciona; antes de ter domínio, `https://<projeto>.vercel.app`. |
| `GOOGLE_SITE_VERIFICATION` | Código da meta tag do Google Search Console (fase vercel.app) |
| `BING_SITE_VERIFICATION` | Código da meta tag do Bing Webmaster Tools |

Depois de mudar uma variável, faça **Redeploy**.

## Domínio .com.br

Domínio: **www.ninhasouza.com.br** (principal). `ninhasouza.com.br` redireciona (308) para o `www`, e o `ninha-souza-studio.vercel.app` também (redirect no `vercel.json`).

- Registro na HostGator (renova todo ano). O DNS fica na HostGator: Portal do Cliente → Domínios → Configurar domínio → "Sem hospedagem (apenas Zona de DNS)" → Editar Zona Avançada de DNS.
- Registros que ligam o site à Vercel (os valores certos aparecem em Vercel → Settings → Domains):
  - **A** `ninhasouza.com.br` → `216.198.79.1`
  - **CNAME** `www` → `4329e72609d91afa.vercel-dns-017.com` (único deste projeto)
  - **TXT** `ninhasouza.com.br` → `google-site-verification=…`: verificação do Google Search Console. **Não apague**, senão a propriedade perde a verificação.
- `SITE_URL=https://www.ninhasouza.com.br` (Production e Preview). Se trocar, faça redeploy.
- Para mudar de hospedagem (ex.: Netlify), basta trocar esses dois registros na Zona de DNS da HostGator, sem mexer nos nameservers.

## Google (o que mais pesa no SEO local)

1. **Perfil da Empresa no Google** (business.google.com): nome exatamente "Ninha Souza Studio" (sem palavra-chave no nome, dá suspensão), categoria principal de cabeleireiro, serviços, fotos, WhatsApp, link do site e Instagram. Peça avaliação a toda cliente.
2. **Search Console**: com o domínio próprio, crie uma propriedade de *Domínio* (verificação por TXT no DNS) e envie `https://www.dominio.com.br/sitemap-index.xml`.
3. **Bing Webmaster Tools**: importe direto do Search Console.
4. Mantenha nome, endereço e telefone **idênticos** no site, no Perfil do Google e no Instagram.

## Estrutura

```
src/
  assets/fotos, assets/marca   # imagens otimizadas no build (AVIF/WebP)
  components/                  # seções da página
  data/site.ts, data/conteudo.ts
  layouts/Layout.astro         # <head>, SEO, Open Graph, JSON-LD, fontes
  pages/index.astro            # a landing page
  pages/privacidade.astro      # aviso de privacidade (LGPD)
  pages/robots.txt.ts          # robots.txt com o sitemap do domínio atual
  styles/global.css            # tokens de cor e componentes
public/                        # favicon, ícones, manifest
vercel.json                    # cache e cabeçalhos de segurança
```
