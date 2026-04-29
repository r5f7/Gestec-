# Gestec

Aplicativo web para gerenciamento de construtoras com foco em:

- Dashboard com indicadores de obras, orçamento e prazos.
- Obras/Projetos com seleção de período para RDO, importação de planilha orçamentária e visão de cronograma.
- Gestão de Funcionários por função e obra.
- Controle de Materiais (estoque mínimo e compras).
- Módulo Financeiro com receitas e despesas.

## Como executar

Por ser um front-end estático, basta abrir o `index.html` no navegador.

Opcionalmente, rode um servidor local:

```bash
python3 -m http.server 8080
```

E acesse `http://localhost:8080`.

## Design

- Layout com sidebar de navegação.
- Páginas separadas por módulo.
- Componentes reutilizáveis (cards de métricas, tabelas e badges).
- Paleta profissional com tons de azul-marinho e branco.
