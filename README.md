# Clarideias Digital

Site institucional em Next.js, React e TypeScript. Não há páginas `.html` para editar: o conteúdo é organizado em componentes React, com renderização no servidor para mecanismos de busca.

## Executar

```sh
npm install
npm run dev
```

Abra http://localhost:3000. Produção: `npm run build` e `npm start`.

## Organização

- `src/sections/`: cada seção da página em seu arquivo.
- `src/components/`: cabeçalho, marca e rodapé.
- `src/lib/site.ts`: contatos, domínio e construção do link de WhatsApp.
- `src/app/globals.css`: variáveis visuais, estilos comentados por área e breakpoints.
- `src/app/layout.tsx`: metadados, Open Graph e a fonte Bricolage Grotesque instalada localmente via npm.
- `src/app/robots.ts`, `sitemap.ts` e `icon.svg`: indexação e favicon.
- `public/brand/`: arquivos de identidade e fotografia fornecidos.

A página segue a ordem hero → projetos → FAQ → sobre → soluções → contato → rodapé. O layout usa a composição do Marmalade como referência, com textos e imagens da Clarideias. Cada seção tem seu componente e os estilos em arquivos `.module.css`; os tokens, o cabeçalho e o rodapé ficam em `globals.css`. A seção de soluções mantém os seis serviços e usa miniaturas vetoriais locais feitas em CSS e Lucide.

O portfólio em `src/sections/Portfolio.tsx` apresenta Higienização Fritz, Vértice Motors, BizPeek e Agenbarber em mosaico, com capturas fornecidas pelo responsável e links para os projetos. O Agenbarber está identificado como em desenvolvimento. Os dados de cada projeto ficam em `src/lib/projects.ts` e as imagens em `public/projects/`; o campo opcional `status` exibe o selo. As descrições aparecem ao passar o cursor ou focar um projeto e também identificam os links para leitores de tela. Os botões de contato abrem o WhatsApp; não há formulário nem armazenamento de dados. Não há analytics, pixels ou cookies de rastreamento configurados.

## Publicação

O projeto está preparado para um host compatível com Next.js. Após publicar, conectar `www.clarideias.com.br`, ativar HTTPS e redirecionar o domínio sem `www` para a versão canônica. O DNS depende do provedor de hospedagem escolhido. A configuração atual de SEO usa `https://www.clarideias.com.br`.

Antes de divulgar: verificar domínio e HTTPS, validar o número do WhatsApp e cadastrar o domínio no Google Search Console. Posicionamento nos resultados depende também de conteúdo, concorrência e ações contínuas.

