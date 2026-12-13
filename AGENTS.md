# Documentação Amethys

Site Mintlify público das APIs da Amethys. Conteúdo em PT-BR, títulos em sentence case e ações da interface em negrito.

- Confirme os contratos no código da API antes de documentar recursos, parâmetros, respostas, taxas e limites. Não publique recursos internos do Admin.
- Use `amk_` para a API da loja e `wlk_` para a Carteira. Os webhooks têm formatos de assinatura diferentes.
- Preserve os anchors antigos de `index.mdx` e `wallet.mdx`; os endereços anteriores encaminham leitores para eles.
- Use o logo oficial, roxo Amethys e componentes nativos do Mintlify.
- Não inclua segredos ou dados pessoais reais.
- Antes de editar, execute `mint instructions` e leia apenas os tópicos necessários. Se a CLI não estiver instalada, use `npx mint@latest instructions`.
- Valide com `mint validate`, `mint broken-links` e `node --test tests/*.test.mjs`. Confirme mudanças no site após publicar.

## Direção visual

A documentação abre em modo escuro e usa o fundo Amethys, Inter, roxo nos destaques e separações discretas. A abertura está em `index.mdx` e os estilos em `style.css`, carregado automaticamente pelo Mintlify. Preserve o modo claro e os anchors antigos. No tema v2 atual, personalize com os atributos `data-layout-item` e `data-component-item` confirmados na prévia; os IDs do tema anterior não estão presentes. Evite títulos MDX dentro de links de cards: eles geram links de âncora aninhados.
