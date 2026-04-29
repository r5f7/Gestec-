const state = {
  projects: [
    { name: 'Residencial Horizonte', budget: 3200000, spent: 1720000, deadline: '18/09/2026', progress: 58, status: 'Em andamento' },
    { name: 'Edifício Atlântico', budget: 5400000, spent: 4890000, deadline: '22/05/2026', progress: 92, status: 'Risco de atraso' },
    { name: 'Condomínio Bela Vista', budget: 2100000, spent: 1020000, deadline: '10/01/2027', progress: 41, status: 'Em andamento' }
  ],
  employees: [
    { name: 'Marina Lopes', role: 'Engenheira Civil', project: 'Edifício Atlântico', status: 'Alocada' },
    { name: 'Carlos Ribeiro', role: 'Mestre de Obras', project: 'Residencial Horizonte', status: 'Alocado' },
    { name: 'Paula Azevedo', role: 'Compras', project: 'Matriz', status: 'Disponível' }
  ],
  materials: [
    { item: 'Cimento CP-II', stock: 190, min: 120, purchase: 'Fornecedor Alpha', status: 'OK' },
    { item: 'Vergalhão 10mm', stock: 65, min: 100, purchase: 'Fornecedor Beta', status: 'Repor' },
    { item: 'Areia Média (m³)', stock: 24, min: 30, purchase: 'Pedreira Norte', status: 'Repor' }
  ],
  finance: [
    { type: 'Receita', desc: 'Medição contrato Atlântico', value: 860000, date: '12/04/2026' },
    { type: 'Despesa', desc: 'Compra de aço', value: 172000, date: '18/04/2026' },
    { type: 'Despesa', desc: 'Folha equipe obra A', value: 233000, date: '25/04/2026' }
  ]
};

const pages = {
  dashboard: { title: 'Dashboard', subtitle: 'Visão geral das obras e indicadores da construtora.' },
  projects: { title: 'Obras e Projetos', subtitle: 'Cadastro, RDO, orçamento e cronograma por obra.' },
  employees: { title: 'Funcionários', subtitle: 'Gestão de equipe, função e alocação em obras.' },
  materials: { title: 'Materiais', subtitle: 'Controle de estoque mínimo e compras.' },
  financial: { title: 'Financeiro', subtitle: 'Receitas e despesas consolidadas.' }
};

const navItems = [
  ['dashboard', 'Dashboard'],
  ['projects', 'Obras/Projetos'],
  ['employees', 'Funcionários'],
  ['materials', 'Materiais'],
  ['financial', 'Financeiro']
];

const formatBRL = (value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

function renderNav(active) {
  document.getElementById('sidebar-nav').innerHTML = navItems.map(([id, label]) =>
    `<button class="nav-link ${active === id ? 'active' : ''}" data-page="${id}">${label}</button>`
  ).join('');
}

function metricCard(title, value, note) {
  const tpl = document.getElementById('metric-card-template').content.cloneNode(true);
  tpl.querySelector('.metric-title').textContent = title;
  tpl.querySelector('.metric-value').textContent = value;
  tpl.querySelector('.metric-note').textContent = note;
  return tpl;
}

function renderDashboard(view) {
  const container = document.createElement('div');
  container.className = 'grid cols-4';

  const totalBudget = state.projects.reduce((acc, p) => acc + p.budget, 0);
  const totalSpent = state.projects.reduce((acc, p) => acc + p.spent, 0);

  container.append(metricCard('Obras ativas', `${state.projects.length}`, '3 obras com cronograma em execução'));
  container.append(metricCard('Orçamento total', formatBRL(totalBudget), 'Consolidado de todas as obras'));
  container.append(metricCard('Executado', formatBRL(totalSpent), `${Math.round((totalSpent / totalBudget) * 100)}% do orçamento`));
  container.append(metricCard('RDOs pendentes', '5', 'Período atual não fechado'));

  const bottom = document.createElement('div');
  bottom.className = 'grid cols-2';
  bottom.innerHTML = `
    <section class="card">
      <h3>Andamento das obras</h3>
      <table class="table">
        <thead><tr><th>Obra</th><th>Prazo</th><th>Progresso</th><th>Status</th></tr></thead>
        <tbody>
          ${state.projects.map(p => `<tr><td>${p.name}</td><td>${p.deadline}</td><td>${p.progress}%</td><td><span class="badge ${p.status === 'Risco de atraso' ? 'danger':'success'}">${p.status}</span></td></tr>`).join('')}
        </tbody>
      </table>
    </section>
    <section class="card">
      <h3>Resumo financeiro mensal</h3>
      <p><strong>Receitas:</strong> ${formatBRL(860000)}</p>
      <p><strong>Despesas:</strong> ${formatBRL(405000)}</p>
      <p><strong>Margem operacional:</strong> <span class="badge success">52.9%</span></p>
      <p style="color:#6e7a94">Atualizado em 29/04/2026.</p>
    </section>`;

  view.append(container, bottom);
}

function renderProjects(view) {
  view.innerHTML = `
    <section class="card">
      <div class="filters">
        <input class="input" type="date" />
        <input class="input" type="date" />
        <button class="primary-btn">Selecionar período RDO</button>
        <button class="input">Importar planilha orçamentária</button>
      </div>
      <table class="table">
        <thead><tr><th>Obra</th><th>Orçamento</th><th>Executado</th><th>Cronograma</th><th>Status</th></tr></thead>
        <tbody>
          ${state.projects.map(p => `<tr><td>${p.name}</td><td>${formatBRL(p.budget)}</td><td>${formatBRL(p.spent)}</td><td>${p.progress}%</td><td>${p.status}</td></tr>`).join('')}
        </tbody>
      </table>
    </section>`;
}

function renderEmployees(view) {
  view.innerHTML = `
    <section class="card">
      <h3>Equipe</h3>
      <table class="table"><thead><tr><th>Nome</th><th>Função</th><th>Obra</th><th>Status</th></tr></thead>
      <tbody>${state.employees.map(e => `<tr><td>${e.name}</td><td>${e.role}</td><td>${e.project}</td><td>${e.status}</td></tr>`).join('')}</tbody></table>
    </section>`;
}

function renderMaterials(view) {
  view.innerHTML = `
    <section class="card">
      <h3>Estoque e Compras</h3>
      <table class="table"><thead><tr><th>Material</th><th>Estoque</th><th>Mínimo</th><th>Fornecedor</th><th>Ação</th></tr></thead>
      <tbody>${state.materials.map(m => `<tr><td>${m.item}</td><td>${m.stock}</td><td>${m.min}</td><td>${m.purchase}</td><td><span class="badge ${m.status === 'Repor' ? 'warning':'success'}">${m.status}</span></td></tr>`).join('')}</tbody></table>
    </section>`;
}

function renderFinancial(view) {
  view.innerHTML = `
    <section class="grid cols-3">
      <article class="metric-card"><h3 class="metric-title">Receitas no mês</h3><p class="metric-value">${formatBRL(860000)}</p><span class="metric-note">Última medição registrada</span></article>
      <article class="metric-card"><h3 class="metric-title">Despesas no mês</h3><p class="metric-value">${formatBRL(405000)}</p><span class="metric-note">Folha, materiais e serviços</span></article>
      <article class="metric-card"><h3 class="metric-title">Saldo mensal</h3><p class="metric-value">${formatBRL(455000)}</p><span class="metric-note">Previsão positiva</span></article>
    </section>
    <section class="card" style="margin-top:16px">
      <h3>Lançamentos</h3>
      <table class="table"><thead><tr><th>Tipo</th><th>Descrição</th><th>Data</th><th>Valor</th></tr></thead>
      <tbody>${state.finance.map(f => `<tr><td>${f.type}</td><td>${f.desc}</td><td>${f.date}</td><td>${formatBRL(f.value)}</td></tr>`).join('')}</tbody></table>
    </section>`;
}

function render(page = 'dashboard') {
  renderNav(page);
  document.getElementById('page-title').textContent = pages[page].title;
  document.getElementById('page-subtitle').textContent = pages[page].subtitle;

  const view = document.getElementById('app-view');
  view.innerHTML = '';

  ({ dashboard: renderDashboard, projects: renderProjects, employees: renderEmployees, materials: renderMaterials, financial: renderFinancial }[page])(view);

  document.querySelectorAll('.nav-link').forEach(btn => {
    btn.addEventListener('click', () => render(btn.dataset.page));
  });
}

render();
