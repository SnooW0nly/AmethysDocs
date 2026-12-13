# Documentação Amethys

Documentação pública em português das APIs de lojas e da Carteira Amethys, publicada com Mintlify.

Site: https://amethys-4140bd4a.mintlify.site/

## Desenvolvimento

Use Node.js LTS compatível com a CLI Mintlify.

```sh
npx mint@latest dev --no-open
```

Antes de publicar:

```sh
node --test tests/*.test.mjs
npx mint@latest validate
npx mint@latest broken-links
```

A branch de publicação é `main`. A conexão GitHub configurada no Mintlify publica as alterações. Confirme o conteúdo no endereço público após o push.

## Manutenção

- `docs.json`: navegação e identidade visual.
- `openapi/loja.json`: 18 operações da loja, chave `amk_`.
- `openapi/carteira.json`: 5 operações da Carteira, chave `wlk_`.
- `wallet.mdx`: fluxo de cobrança, eventos e assinatura da Carteira.
- `loja/webhooks.mdx`: assinatura e eventos da loja.

Confirme contratos nos controllers e serviços correspondentes antes de alterar parâmetros, respostas, taxas ou limites. Os dois tipos de webhook usam assinaturas diferentes. Nunca registre credenciais reais ou dados pessoais nos exemplos.
