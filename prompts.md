# prompts.md — Registro de Consultas às IAs

## Prompt Utilizado

### Prompt Inicial

```
Crie uma aplicação web com HTML, CSS e JavaScript puro (sem frameworks ou bibliotecas externas) que simule um sistema de cadastro de filmes assistidos.

A aplicação deve ter:

1. **Tela de login** visível inicialmente, com a lista oculta:
   - Campos de usuário e senha
   - Credenciais corretas: usuário "aluno", senha "fiap2025"
   - Mensagem de erro visível na tela (não no console) se errado
   - Validação: campos não podem ser enviados vazios

2. **Lista com CRUD completo**, exibida após login bem-sucedido:
   - Array de strings (sem objetos) com pelo menos 3 filmes iniciais
   - Adicionar item ao final da lista
   - Adicionar item ao início da lista
   - Exibir todos os itens dinamicamente
   - Editar qualquer item individualmente
   - Remover qualquer item individualmente **por índice** (não por valor), para evitar que itens com mesmo texto sejam removidos juntos
   - Nenhum item vazio pode ser salvo — mensagem de erro visível na tela
   - Ao editar, se o usuário cancelar ou deixar vazio, o item original permanece inalterado
   - A tela deve ser atualizada automaticamente a cada alteração

3. **Requisitos técnicos**:
   - Todo o código deve usar funções nomeadas
   - Sem código solto fora de funções (exceto declaração de variáveis e chamada inicial de renderização)
   - Dados armazenados em array de strings

Organize em três arquivos: index.html, script.js e style.css.
```

### Refinamento aplicado após primeiras respostas

O prompt foi mantido, porém complementado verbalmente durante as consultas com:

> "Certifique-se de que a remoção usa splice com o índice e não filter por valor. Ao editar, o prompt() deve checar se o retorno é null ou string vazia antes de alterar o array."

---

## IAs Consultadas

### 1. ChatGPT (GPT-4o) — OpenAI

**Problemas encontrados:**
- A remoção foi implementada com `filter()` por valor (`filmes.filter(f => f !== nome)`), o que quebraria o requisito de remover por posição — dois filmes com o mesmo nome seriam removidos ao mesmo tempo.
- O `style.css` gerado usava variáveis CSS mas sem consistência; havia valores hard-coded misturados.
- A função de edição não validava o caso em que o usuário clica "Cancelar" no `prompt()` (retorna `null`), aceitando `null` como novo valor.
- Usou `addEventListener('DOMContentLoaded', ...)` para chamar a renderização inicial dentro de um bloco anônimo — código solto, contra o requisito de funções nomeadas.

---

### 2. Gemini 1.5 Pro — Google

**Problemas encontrados:**
- Estrutura geral correta, porém a validação de campos vazios no login usava `alert()` em vez de exibir mensagens na tela, descumprindo o requisito explícito.
- Tentou usar `localStorage` para persistir a lista, o que não era pedido e adiciona complexidade desnecessária.
- O CSS era genérico (fonte Arial, cores padrão de browser), sem preocupação estética.
- A lógica de edição estava correta (verificava `null` e string vazia), ponto positivo.

---

### 3. Claude (Anthropic) — ✅ Escolhida como base

**Problemas encontrados / observações:**
- Gerou a estrutura mais próxima dos requisitos logo na primeira tentativa.
- A remoção foi feita com `splice(indice, 1)` — correto.
- Validação de `prompt()` retornando `null` ou string vazia tratada corretamente.
- Mensagens de erro visíveis no DOM (não alert, não console).
- Único ponto ajustado manualmente: o CSS inicial foi refinado com a paleta cinematográfica "noir" e a tipografia com Google Fonts, além de adicionar animações de entrada nos itens da lista.

---

## Justificativa da Escolha

**Claude** foi escolhida como base por três razões principais:

1. **Aderência técnica imediata**: atendeu todos os requisitos críticos (remoção por índice, validação de edição com `null`, mensagens no DOM) sem necessitar de correção de lógica.
2. **Organização do código**: separou corretamente as responsabilidades em funções nomeadas e não deixou código solto fora de funções.
3. **Facilidade de modificação**: a estrutura gerada foi limpa o suficiente para que as melhorias de estilo e UX fossem aplicadas diretamente, sem necessidade de refatoração da lógica.

As outras IAs apresentaram falhas em requisitos funcionais centrais (remoção por valor, uso de `alert`, campos vazios aceitos), o que exigiria mais retrabalho do que adaptar a solução da Claude.
