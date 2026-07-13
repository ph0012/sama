(function () {
  "use strict";

  const STORAGE_KEY = "sama-osvaldo-cruz-v1";
  const DATA_API = "/api/dados";
  const CATEGORIES = ["Assistência técnica", "Estradas rurais", "Máquinas e implementos", "Meio ambiente", "Documentação", "Programa municipal", "Outros"];
  const STATUS = ["Aberta", "Em andamento", "Concluída"];
  const PRIORITIES = ["Baixa", "Média", "Alta"];
  const DATA_VERSION = 3;
  const IMPORTED_PRODUCERS = [
    { id: "prod-001", name: "EMERSON ROBERTO BOLIS", phone: "18997182992", document: "", property: "SITIO N S APARECIDA", locality: "", plusCode: "847J+FR", area: "1", activities: "Pecuaria de Leite, Urucum, Café" },
    { id: "prod-002", name: "OLIVIO REINA DE OLIVEIRA", phone: "1835284467", document: "", property: "CHACARA TODOS OS SANTOS", locality: "", plusCode: "648H+8H", area: "1", activities: "Café" },
    { id: "prod-003", name: "ARMANDO FONTEBASSO", phone: "18991648288", document: "", property: "CHACARA CALIFORNIA", locality: "", plusCode: "637X+H9", area: "1", activities: "Outras" },
    { id: "prod-004", name: "CARLOS WATANABE", phone: "18996306372", document: "", property: "SITIO WATANABE", locality: "", plusCode: "645R+9X", area: "1", activities: "Fruticultura" },
    { id: "prod-005", name: "Sinvaldo Neves da Silva", phone: "18998092489", document: "", property: "CHACARA N S APARECIDA", locality: "", plusCode: "5488+7J", area: "1", activities: "Milho" },
    { id: "prod-006", name: "LUIZ ALVES BERNARDO", phone: "18998092489", document: "", property: "CHACARA FERNANDES", locality: "", plusCode: "5488+7J", area: "1", activities: "Pecuaria de Corte" },
    { id: "prod-007", name: "ODORICO FERNANDES", phone: "18991644053", document: "", property: "CHACARA FERNANDES", locality: "", plusCode: "55R3+CF", area: "1", activities: "Urucum, Café, Outras" },
    { id: "prod-008", name: "Edson Vilela", phone: "18997000739", document: "26136046890", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-009", name: "Gabriel Bassoli", phone: "18998090175", document: "48988937830", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-010", name: "Jose Fidalgo", phone: "18996315047", document: "36348732800", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-011", name: "Adriano Bassoli", phone: "189963277511", document: "33367852864", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-012", name: "Arthur Bassoli", phone: "18997573687", document: "40339697806", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-013", name: "Alessando Teixeira", phone: "18997979818", document: "25739257816", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-014", name: "Antonio G", phone: "18991053808", document: "", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-015", name: "Urbano", phone: "18996329650", document: "", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-016", name: "Luiz Paulo", phone: "18997989840", document: "", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-017", name: "Izabel Emilia Favarini", phone: "18996388151", document: "133224725", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-018", name: "Maria J", phone: "18996551363", document: "17520394832", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-019", name: "Joel Cordao", phone: "18997078564", document: "09740628800", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-020", name: "Lucas Koga", phone: "18997157453", document: "41937940737", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-021", name: "Edson H", phone: "18996315047", document: "05874040862", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-022", name: "Diva Alvares", phone: "18997780895", document: "12117615848", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-023", name: "Matheus Rebeschini", phone: "18991494980", document: "30807706841", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-024", name: "Lugio dos Santos", phone: "18996746842", document: "07323521858", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-025", name: "Raquel Correia", phone: "18996078950", document: "28849186800", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-026", name: "Vanilton Rossi", phone: "18997968383", document: "271141542", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-027", name: "Silvestre Borri", phone: "11991638805", document: "02165156882", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-028", name: "Sancho Ruivo", phone: "14997120516", document: "20445412895", property: "", locality: "", plusCode: "", area: "", activities: "Outras" },
    { id: "prod-029", name: "Matheus Barboza", phone: "18997978757", document: "", property: "Chacara São Matheus", locality: "", plusCode: "", area: "4,84", activities: "Hortaliças, Fruticultura, Pecuaria de Leite" },
    { id: "prod-030", name: "Ademir Benedito", phone: "997242015", document: "", property: "Sitio Nossa Senhora Aparecida", locality: "Coqueiro", plusCode: "", area: "7,26", activities: "Urucum, Café" },
    { id: "prod-031", name: "Valdete Alvez da Silva Godoy", phone: "16982301180", document: "", property: "Sitio Alvorada", locality: "", plusCode: "6483+X7C", area: "9,68", activities: "Pecuaria de Corte, Outras" },
    { id: "prod-032", name: "Airton Peres", phone: "18997078621", document: "", property: "Sitio Nossa Senhora Aparecida", locality: "", plusCode: "", area: "9,68", activities: "Pecuaria de Corte" },
    { id: "prod-033", name: "Eguinaldo Cesar Baggio", phone: "18997471080", document: "", property: "Chacara São Joaquim", locality: "", plusCode: "", area: "5,2", activities: "Pecuaria de Corte, Café" },
    { id: "prod-034", name: "Carlos Alberto Lombardi", phone: "18997858384", document: "", property: "Sitio Sta Terezinha", locality: "", plusCode: "", area: "45,37", activities: "Pecuaria de Corte, Mandioca, Batata Doce" },
    { id: "prod-035", name: "Silvio Luiz Agostini Garcia", phone: "997074211", document: "", property: "Chacara Sao Joao", locality: "", plusCode: "", area: "12,1", activities: "Hortaliças, Mandioca, Outras" },
    { id: "prod-036", name: "Francisnaldo Pereira de Freitas", phone: "18996950137", document: "", property: "Sitio Talisma", locality: "", plusCode: "64H4+8V5", area: "9,68", activities: "Hortaliças, Milho" },
    { id: "prod-037", name: "Marcilio Ferrari", phone: "997070751", document: "", property: "Chacara Andorinha", locality: "", plusCode: "7426+M8X", area: "8,1", activities: "Fruticultura" },
    { id: "prod-038", name: "Maria Aparecida Favreto", phone: "18997315454", document: "", property: "Chacara Santa Ana", locality: "", plusCode: "733C+R78", area: "6,05", activities: "Hortaliças, Fruticultura, Urucum, Café, Milho" },
    { id: "prod-039", name: "Mauro Vagner Bassoli", phone: "997820445", document: "", property: "Chacara Floresta", locality: "", plusCode: "633M+872", area: "35,09", activities: "Fruticultura, Pecuaria de Corte, Milho, Batata Doce" },
    { id: "prod-040", name: "Adalberto Poli", phone: "997745556", document: "", property: "", locality: "", plusCode: "637V+XX9", area: "38,72", activities: "Fruticultura, Milho" },
    { id: "prod-041", name: "Celio Evangelista dos Santos", phone: "18996518979", document: "", property: "Sitio Nossa Senhora Aparecida", locality: "3 Pontes", plusCode: "", area: "6,05", activities: "Pecuaria de Corte" },
    { id: "prod-042", name: "Paulo Cezar Contieri", phone: "997737390", document: "", property: "Fazenda Alvorada", locality: "Venda Branca", plusCode: "", area: "250", activities: "Pecuaria de Corte" },
    { id: "prod-043", name: "Mauro Roberto dos Santos", phone: "18996558262", document: "", property: "Chacara São José", locality: "", plusCode: "548R+M96", area: "6,05", activities: "Pecuaria de Corte" },
    { id: "prod-044", name: "Mauro Pereira de Andrade", phone: "996910308", document: "", property: "Estancia Mariana", locality: "", plusCode: "649Q+236", area: "7,26", activities: "Pecuaria de Leite, Derivados de leite, Avicultura (postura)" },
    { id: "prod-045", name: "Cleber José Imeri", phone: "18998203211", document: "32489672851", property: "Estancia Minas Dagua", locality: "", plusCode: "64PR+5J", area: "7,26", activities: "Hortaliças, Pecuaria de Leite, Derivados de leite" },
    { id: "prod-046", name: "Helio Higarashi", phone: "18997978976", document: "", property: "Sitio Nossa Senhora de Fatima", locality: "", plusCode: "549Q+C9J", area: "2", activities: "Hortaliças, Fruticultura" },
    { id: "prod-047", name: "Luiz Baptista Junior", phone: "09740298826", document: "", property: "Fazenda São Manuel", locality: "", plusCode: "", area: "296,45", activities: "Pecuaria de Corte, Cana-de-açucar, Outras" },
    { id: "prod-048", name: "Sergio Sidnei", phone: "18996227840", document: "", property: "Sitio São Jose", locality: "", plusCode: "", area: "6,05", activities: "Pecuaria de Corte" },
    { id: "prod-049", name: "Roberto Rabeschine", phone: "18991544290", document: "", property: "Sitio Santa Ignes", locality: "", plusCode: "842J+G7H", area: "16,94", activities: "Fruticultura, Urucum, Café" },
    { id: "prod-050", name: "Richard Noboro Munakata", phone: "", document: "", property: "Sitio Sol Nascente", locality: "", plusCode: "54CQ+CW8", area: "14,52", activities: "Hortaliças, Fruticultura" },
    { id: "prod-051", name: "Genildo Clemente de Almeida", phone: "19974022468", document: "05872025807", property: "Estancia San Durvalina", locality: "", plusCode: "64QR+5V", area: "3,34", activities: "Mandioca, Milho" },
    { id: "prod-052", name: "Sidinei Fernandes", phone: "18996874119", document: "5872025807", property: "Estancia Maranata", locality: "", plusCode: "64GR+FH2", area: "3,34", activities: "Hortaliças, Pecuaria de Leite" },
    { id: "prod-053", name: "Manuel Ornelas", phone: "18997676382", document: "01775574865", property: "Chacara São Joao", locality: "", plusCode: "64FQ+JXV", area: "9,07", activities: "Hortaliças, Cana-de-açucar" }
  ];
  const pageTitles = { dashboard: "Painel de trabalho", demandas: "Controle de demandas", produtores: "Produtores e propriedades", urucum: "Programa Municipal de Mudas de Urucum", agenda: "Agenda técnica", documentos: "Documentos" };
  const state = { view: "dashboard", demandFilter: "todas", categoryFilter: "", producerSearch: "", globalSearch: "", calendarDate: startOfMonth(new Date()), selectedDate: isoDate(new Date()), modal: null };

  let data = loadData();
  let folderStorageEnabled = false;

  function addDays(date, amount) { const result = new Date(date); result.setDate(result.getDate() + amount); return result; }
  function startOfMonth(date) { return new Date(date.getFullYear(), date.getMonth(), 1); }
  function isoDate(date) { return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }
  function parseDate(value) { if (!value) return null; const [y, m, d] = value.split("-").map(Number); return new Date(y, m - 1, d); }
  function formatDate(value, options) { const date = typeof value === "string" ? parseDate(value) : value; return date ? new Intl.DateTimeFormat("pt-BR", options || { day: "2-digit", month: "2-digit", year: "numeric" }).format(date) : "—"; }
  function normalize(value) { return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
  function escapeHtml(value) { return String(value ?? "").replace(/[&<>"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[char])); }
  function uid(prefix) { return prefix + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function isLate(demand) { return demand.status !== "Concluída" && demand.dueDate < isoDate(new Date()); }  function mapsUrlForPlusCode(value) {
    const code = String(value || "").trim();
    if (!code) return "";
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(code)}`;
  }
  function seedData() {
    return { version: DATA_VERSION, producers: IMPORTED_PRODUCERS.map(item => ({ ...item })), demands: [], visits: [], urucum: { participants: [], inputs: [], production: [] } };
  }

  function protocol(sequence) { return `${String(sequence).padStart(4, "0")}/${new Date().getFullYear()}`; }
  function producerImportKey(item) {
    return `${normalize(item.name)}|${String(item.phone || "").replace(/\D/g, "")}`;
  }
  function migrateData(saved) {
    if (!saved || !Array.isArray(saved.producers)) return seedData();
    if (saved.version >= DATA_VERSION) {
      return {
        ...saved,
        urucum: {
          participants: Array.isArray(saved.urucum?.participants) ? saved.urucum.participants : [],
          inputs: Array.isArray(saved.urucum?.inputs) ? saved.urucum.inputs : [],
          production: Array.isArray(saved.urucum?.production) ? saved.urucum.production : []
        }
      };
    }

    const demoNames = new Set(["Carlos Henrique Alves", "Maria Aparecida Souza", "João Batista Pereira", "Ana Paula Ribeiro"].map(normalize));
    const demoIds = new Set(saved.producers.filter(item => /^p[1-4]$/.test(item.id) && demoNames.has(normalize(item.name))).map(item => item.id));
    const producers = saved.producers.filter(item => !demoIds.has(item.id));
    const existingKeys = new Set(producers.map(producerImportKey));
    IMPORTED_PRODUCERS.forEach(item => {
      const key = producerImportKey(item);
      if (!existingKeys.has(key)) {
        producers.push({ ...item });
        existingKeys.add(key);
      }
    });

    return {
      ...saved,
      version: DATA_VERSION,
      producers,
      demands: Array.isArray(saved.demands) ? saved.demands.filter(item => !demoIds.has(item.producerId)) : [],
      visits: Array.isArray(saved.visits) ? saved.visits.filter(item => !demoIds.has(item.producerId)) : [],
      urucum: {
        participants: Array.isArray(saved.urucum?.participants) ? saved.urucum.participants : [],
        inputs: Array.isArray(saved.urucum?.inputs) ? saved.urucum.inputs : [],
        production: Array.isArray(saved.urucum?.production) ? saved.urucum.production : []
      }
    };
  }
  function loadData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const loaded = saved ? migrateData(JSON.parse(saved)) : seedData();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(loaded));
      return loaded;
    } catch (_) {
      return seedData();
    }
  }
  function cacheData() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (_) {}
  }
  async function persistDataFile() {
    const response = await fetch(DATA_API, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error("Não foi possível gravar o arquivo de dados.");
  }
  async function connectFolderStorage() {
    const status = document.getElementById("storageStatus");
    if (location.protocol === "file:") {
      status.textContent = "Cópia local do navegador";
      return;
    }

    try {
      const response = await fetch(DATA_API, { cache: "no-store" });
      folderStorageEnabled = true;
      if (response.ok) {
        const storedData = await response.json();
        data = migrateData(storedData);
        cacheData();
        if (storedData.version !== data.version) await persistDataFile();
      } else if (response.status === 404) {
        await persistDataFile();
      } else {
        throw new Error("Armazenamento indisponível.");
      }
      status.textContent = "Dados salvos na pasta do programa";
    } catch (_) {
      folderStorageEnabled = false;
      status.textContent = "Modo local do navegador";
    }
  }
  function saveData(message) {
    cacheData();
    renderAll();
    if (message) toast(message);
    if (folderStorageEnabled) {
      persistDataFile().catch(() => toast("Não foi possível atualizar o arquivo de dados."));
    }
  }
  function producerById(id) { return data.producers.find(item => item.id === id) || { name: "Não informado", property: "", locality: "" }; }

  function renderAll() {
    renderMetrics();
    renderDashboard();
    renderDemands();
    renderProducers();
    renderUrucum();
    renderCalendar();
    populateCategories();
  }

  function renderMetrics() {
    const open = data.demands.filter(item => item.status === "Aberta").length;
    const progress = data.demands.filter(item => item.status === "Em andamento").length;
    const late = data.demands.filter(isLate).length;
    const visitsMonth = data.visits.filter(item => item.date.slice(0, 7) === isoDate(new Date()).slice(0, 7)).length;
    document.getElementById("metrics").innerHTML = [
      ["Demandas abertas", open, "Aguardando encaminhamento", "warn"],
      ["Em andamento", progress, "Serviços em execução", "blue"],
      ["Prazos vencidos", late, "Requerem atenção", "red"],
      ["Visitas no mês", visitsMonth, `${data.producers.length} produtores cadastrados`, ""]
    ].map(([label, value, note, kind]) => `<article class="metric ${kind}"><span>${label}</span><strong>${value}</strong><small>${note}</small></article>`).join("");
  }

  function demandBadge(item) {
    if (isLate(item)) return '<span class="badge late">Atrasada</span>';
    const kind = item.status === "Concluída" ? "done" : item.status === "Em andamento" ? "progress" : "open";
    return `<span class="badge ${kind}">${escapeHtml(item.status)}</span>`;
  }
  function priorityBadge(value) { const kind = value === "Alta" ? "high" : value === "Média" ? "medium" : "low"; return `<span class="badge ${kind}">${escapeHtml(value)}</span>`; }

  function renderDashboard() {
    const priorities = [...data.demands].filter(item => item.status !== "Concluída").sort((a, b) => (isLate(b) - isLate(a)) || a.dueDate.localeCompare(b.dueDate)).slice(0, 5);
    document.getElementById("priorityDemandRows").innerHTML = priorities.length ? priorities.map(item => {
      const producer = producerById(item.producerId);
      return `<tr><td><span class="cell-main">${escapeHtml(item.title)}</span><span class="cell-sub">${escapeHtml(item.protocol)}</span></td><td>${escapeHtml(producer.name)}</td><td>${formatDate(item.dueDate)}</td><td>${priorityBadge(item.priority)}</td><td>${demandBadge(item)}</td></tr>`;
    }).join("") : '<tr><td colspan="5">Não há demandas pendentes.</td></tr>';

    const upcoming = [...data.visits].filter(item => item.date >= isoDate(new Date())).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 4);
    document.getElementById("nextVisits").innerHTML = visitCards(upcoming, "Nenhuma visita futura agendada.");

    const counts = CATEGORIES.map(category => [category, data.demands.filter(item => item.category === category).length]).filter(([, count]) => count).sort((a, b) => b[1] - a[1]);
    const max = Math.max(1, ...counts.map(item => item[1]));
    document.getElementById("categoryChart").innerHTML = counts.length ? counts.map(([label, count]) => `<div class="bar-row"><span>${escapeHtml(label)}</span><div class="bar-track"><div class="bar-fill" style="width:${count / max * 100}%"></div></div><strong>${count}</strong></div>`).join("") : "Sem dados no período.";
  }

  function visitCards(visits, emptyMessage) {
    if (!visits.length) return `<div class="empty-state"><span>${escapeHtml(emptyMessage)}</span></div>`;
    return visits.map(item => { const producer = producerById(item.producerId); const date = parseDate(item.date); return `<article class="visit-item" data-visit-id="${item.id}"><div class="visit-date"><strong>${date.getDate()}</strong><span>${formatDate(date, { month: "short" }).replace(".", "")}</span></div><div class="visit-info"><strong>${escapeHtml(item.purpose)}</strong><span>${escapeHtml(producer.name)} · ${escapeHtml(item.locality)}</span></div><span class="badge progress">${escapeHtml(item.time)}</span></article>`; }).join("");
  }

  function filteredDemands() {
    const query = normalize(state.globalSearch);
    return data.demands.filter(item => {
      const producer = producerById(item.producerId);
      const matchesStatus = state.demandFilter === "todas" || (state.demandFilter === "atrasadas" ? isLate(item) : item.status === state.demandFilter);
      const matchesCategory = !state.categoryFilter || item.category === state.categoryFilter;
      const haystack = normalize([item.title, item.protocol, item.locality, producer.name, producer.property].join(" "));
      return matchesStatus && matchesCategory && (!query || haystack.includes(query));
    }).sort((a, b) => b.openedAt.localeCompare(a.openedAt));
  }

  function renderDemands() {
    const items = filteredDemands();
    document.getElementById("demandRows").innerHTML = items.map(item => { const producer = producerById(item.producerId); return `<tr><td><span class="cell-main">${escapeHtml(item.protocol)}</span></td><td><span class="cell-main">${escapeHtml(item.title)}</span><span class="cell-sub">${escapeHtml(item.category)}</span></td><td>${escapeHtml(producer.name)}</td><td>${escapeHtml(item.locality)}</td><td>${formatDate(item.openedAt)}</td><td>${formatDate(item.dueDate)}</td><td>${demandBadge(item)}</td><td><button class="row-action" data-edit-demand="${item.id}" title="Editar demanda">Editar</button></td></tr>`; }).join("");
    document.getElementById("demandEmpty").classList.toggle("hidden", items.length > 0);
  }

  function renderProducers() {
    const query = normalize(state.producerSearch || state.globalSearch);
    const items = data.producers.filter(item => !query || normalize([item.name, item.document, item.phone, item.property, item.locality, item.plusCode, item.activities].join(" ")).includes(query)).sort((a, b) => a.name.localeCompare(b.name));
    document.getElementById("producerRows").innerHTML = items.map(item => {
      const mapsLink = item.plusCode ? `<a class="maps-link" href="${mapsUrlForPlusCode(item.plusCode)}" target="_blank" rel="noopener">Abrir no Maps</a>` : "";
      return `<tr><td><span class="cell-main">${escapeHtml(item.name)}</span><span class="cell-sub">${escapeHtml(item.document)}</span></td><td>${escapeHtml(item.phone)}</td><td><span class="cell-main">${escapeHtml(item.property)}</span><span class="cell-sub">${escapeHtml(item.locality)}${item.plusCode ? ` · ${escapeHtml(item.plusCode)}` : ""}</span>${mapsLink}</td><td>${escapeHtml(item.locality)}</td><td>${item.area ? `${escapeHtml(item.area)} ha` : "—"}</td><td>${escapeHtml(item.activities)}</td><td><button class="row-action" data-edit-producer="${item.id}" title="Editar produtor">Editar</button></td></tr>`;
    }).join("");
    document.getElementById("producerEmpty").classList.toggle("hidden", items.length > 0);
  }

  function numericValue(value) {
    const parsed = Number(String(value || "0").replace(",", "."));
    return Number.isFinite(parsed) ? parsed : 0;
  }
  function formatQuantity(value) {
    return new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 }).format(numericValue(value));
  }
  function renderUrucum() {
    const program = data.urucum || { participants: [], inputs: [], production: [] };
    const activeParticipants = program.participants.filter(item => item.status === "Ativo").length;
    const produced = program.production.reduce((total, item) => total + numericValue(item.produced), 0);
    const delivered = program.production.reduce((total, item) => total + numericValue(item.delivered), 0);
    const available = Math.max(0, produced - delivered);
    document.getElementById("urucumMetrics").innerHTML = [
      ["Participantes ativos", activeParticipants, `${program.participants.length} registros no programa`, ""],
      ["Insumos fornecidos", program.inputs.length, "Registros de movimentação", "warn"],
      ["Mudas produzidas", formatQuantity(produced), `${formatQuantity(delivered)} mudas entregues`, "blue"],
      ["Mudas disponíveis", formatQuantity(available), "Saldo registrado dos lotes", ""]
    ].map(([label, value, note, kind]) => `<article class="metric ${kind}"><span>${label}</span><strong>${value}</strong><small>${note}</small></article>`).join("");

    document.getElementById("urucumParticipantRows").innerHTML = program.participants.length ? [...program.participants].sort((a, b) => a.status.localeCompare(b.status) || producerById(a.producerId).name.localeCompare(producerById(b.producerId).name)).map(item => {
      const producer = producerById(item.producerId);
      const statusKind = item.status === "Ativo" ? "done" : "low";
      return `<tr><td><span class="cell-main">${escapeHtml(producer.name)}</span><span class="cell-sub">${escapeHtml(producer.phone)}</span></td><td>${escapeHtml(producer.property) || "—"}</td><td>${formatDate(item.joinedAt)}</td><td>${item.urucumArea ? `${escapeHtml(item.urucumArea)} ha` : "—"}</td><td>${item.seedlingsDonated ? formatQuantity(item.seedlingsDonated) : "—"}</td><td><span class="badge ${statusKind}">${escapeHtml(item.status)}</span></td><td>${escapeHtml(item.notes) || "—"}</td><td><button class="row-action" data-edit-urucum-participant="${item.id}">Editar</button></td></tr>`;
    }).join("") : '<tr><td colspan="8">Nenhum participante cadastrado no programa.</td></tr>';

    document.getElementById("urucumInputRows").innerHTML = program.inputs.length ? [...program.inputs].sort((a, b) => b.date.localeCompare(a.date)).map(item => `<tr><td>${formatDate(item.date)}</td><td><span class="cell-main">${escapeHtml(item.item)}</span></td><td>${escapeHtml(item.quantity)} ${escapeHtml(item.unit)}</td><td>${escapeHtml(item.destination)}</td><td>${escapeHtml(item.notes) || "—"}</td><td><button class="row-action" data-edit-urucum-input="${item.id}">Editar</button></td></tr>`).join("") : '<tr><td colspan="6">Nenhum insumo registrado.</td></tr>';

    document.getElementById("urucumProductionRows").innerHTML = program.production.length ? [...program.production].sort((a, b) => b.date.localeCompare(a.date)).map(item => {
      const balance = Math.max(0, numericValue(item.produced) - numericValue(item.delivered));
      return `<tr><td>${formatDate(item.date)}</td><td><span class="cell-main">${escapeHtml(item.batch)}</span></td><td>${formatQuantity(item.produced)}</td><td>${formatQuantity(item.delivered)}</td><td><span class="badge done">${formatQuantity(balance)}</span></td><td>${escapeHtml(item.responsible) || "—"}</td><td><button class="row-action" data-edit-urucum-production="${item.id}">Editar</button></td></tr>`;
    }).join("") : '<tr><td colspan="7">Nenhum lote de produção registrado.</td></tr>';
  }

  function populateCategories() {
    const select = document.getElementById("categoryFilter");
    if (select.options.length === 1) CATEGORIES.forEach(category => select.add(new Option(category, category)));
    select.value = state.categoryFilter;
  }

  function renderCalendar() {
    const year = state.calendarDate.getFullYear(); const month = state.calendarDate.getMonth();
    document.getElementById("monthLabel").textContent = formatDate(state.calendarDate, { month: "long", year: "numeric" });
    const first = new Date(year, month, 1); const gridStart = addDays(first, -first.getDay());
    const heads = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map(day => `<div class="calendar-head">${day}</div>`).join("");
    let days = "";
    for (let i = 0; i < 42; i++) {
      const date = addDays(gridStart, i); const iso = isoDate(date); const visitCount = data.visits.filter(item => item.date === iso).length;
      const classes = ["calendar-day", date.getMonth() !== month ? "outside" : "", iso === isoDate(new Date()) ? "today" : "", iso === state.selectedDate ? "selected" : ""].filter(Boolean).join(" ");
      days += `<button class="${classes}" data-calendar-date="${iso}"><span>${date.getDate()}</span><div>${Array.from({ length: Math.min(visitCount, 4) }, () => '<i class="dot"></i>').join("")}</div></button>`;
    }
    document.getElementById("calendar").innerHTML = heads + days;
    const selected = parseDate(state.selectedDate);
    document.getElementById("selectedDateTitle").textContent = formatDate(selected, { weekday: "long", day: "numeric", month: "long" });
    const selectedVisits = data.visits.filter(item => item.date === state.selectedDate).sort((a, b) => a.time.localeCompare(b.time));
    document.getElementById("selectedDateSubtitle").textContent = `${selectedVisits.length} compromisso${selectedVisits.length === 1 ? "" : "s"}`;
    document.getElementById("dayVisits").innerHTML = visitCards(selectedVisits, "Nenhuma visita nesta data.");
  }

  function populateDocumentOptions() {
    const template = document.getElementById("documentTemplate");
    if (!template) return;
    const producerSelect = document.getElementById("documentProducer");
    const demandSelect = document.getElementById("documentDemand");
    const selectedProducer = producerSelect.value;
    const selectedDemand = demandSelect.value;
    const participantIds = new Set((data.urucum?.participants || []).map(item => item.producerId));
    const availableProducers = template.value === "seedlingReceipt" ? data.producers.filter(item => participantIds.has(item.id)) : data.producers;
    producerSelect.innerHTML = '<option value="">Selecione</option>' + [...availableProducers].sort((a, b) => a.name.localeCompare(b.name)).map(item => `<option value="${escapeHtml(item.id)}">${escapeHtml(item.name)}${item.property ? ` · ${escapeHtml(item.property)}` : ""}</option>`).join("");
    demandSelect.innerHTML = '<option value="">Selecione</option>' + [...data.demands].sort((a, b) => b.openedAt.localeCompare(a.openedAt)).map(item => `<option value="${escapeHtml(item.id)}">${escapeHtml(item.protocol)} · ${escapeHtml(item.title)}</option>`).join("");
    if ([...producerSelect.options].some(option => option.value === selectedProducer)) producerSelect.value = selectedProducer;
    if ([...demandSelect.options].some(option => option.value === selectedDemand)) demandSelect.value = selectedDemand;
    updateDocumentFields();
  }

  function updateDocumentFields() {
    const template = document.getElementById("documentTemplate").value;
    document.getElementById("documentProducerField").classList.toggle("hidden", !["producerProfile", "seedlingReceipt"].includes(template));
    document.getElementById("documentDemandField").classList.toggle("hidden", template !== "demandReport");
  }

  function xmlEscape(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[char]));
  }

  function wordParagraph(text, options = {}) {
    const align = options.align ? `<w:jc w:val="${options.align}"/>` : "";
    const spacing = `<w:spacing w:before="${options.before || 0}" w:after="${options.after ?? 120}" w:line="${options.line || 300}" w:lineRule="auto"/>`;
    const runStyle = `${options.bold ? "<w:b/>" : ""}${options.size ? `<w:sz w:val="${options.size}"/><w:szCs w:val="${options.size}"/>` : ""}`;
    return `<w:p><w:pPr>${align}${spacing}</w:pPr><w:r><w:rPr>${runStyle}</w:rPr><w:t xml:space="preserve">${xmlEscape(text)}</w:t></w:r></w:p>`;
  }

  function wordTable(rows, options = {}) {
    const borders = '<w:tblBorders><w:top w:val="single" w:sz="4" w:color="B7C3BC"/><w:left w:val="single" w:sz="4" w:color="B7C3BC"/><w:bottom w:val="single" w:sz="4" w:color="B7C3BC"/><w:right w:val="single" w:sz="4" w:color="B7C3BC"/><w:insideH w:val="single" w:sz="4" w:color="DDE4E0"/><w:insideV w:val="single" w:sz="4" w:color="DDE4E0"/></w:tblBorders>';
    const body = rows.map((row, rowIndex) => `<w:tr>${row.map((cell, cellIndex) => {
      const header = options.header && rowIndex === 0;
      const bold = header || (options.firstColumnBold && cellIndex === 0);
      const shading = header ? '<w:shd w:val="clear" w:fill="E8F1EC"/>' : "";
      return `<w:tc><w:tcPr><w:tcW w:w="0" w:type="auto"/>${shading}<w:tcMar><w:top w:w="80" w:type="dxa"/><w:left w:w="100" w:type="dxa"/><w:bottom w:w="80" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tcMar></w:tcPr>${wordParagraph(cell || "—", { bold, size: 20, after: 0, line: 240 })}</w:tc>`;
    }).join("")}</w:tr>`).join("");
    return `<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/>${borders}</w:tblPr>${body}</w:tbl>${wordParagraph("", { after: 80 })}`;
  }

  function concatBytes(parts) {
    const length = parts.reduce((total, part) => total + part.length, 0);
    const result = new Uint8Array(length);
    let offset = 0;
    parts.forEach(part => { result.set(part, offset); offset += part.length; });
    return result;
  }

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      crc ^= bytes[i];
      for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function createZip(files) {
    const encoder = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let localOffset = 0;
    const now = new Date();
    const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | Math.floor(now.getSeconds() / 2);
    const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();

    files.forEach(file => {
      const name = encoder.encode(file.name);
      const content = typeof file.content === "string" ? encoder.encode(file.content) : file.content;
      const checksum = crc32(content);
      const localHeader = new Uint8Array(30);
      const localView = new DataView(localHeader.buffer);
      localView.setUint32(0, 0x04034b50, true);
      localView.setUint16(4, 20, true);
      localView.setUint16(6, 0x0800, true);
      localView.setUint16(8, 0, true);
      localView.setUint16(10, dosTime, true);
      localView.setUint16(12, dosDate, true);
      localView.setUint32(14, checksum, true);
      localView.setUint32(18, content.length, true);
      localView.setUint32(22, content.length, true);
      localView.setUint16(26, name.length, true);
      localParts.push(localHeader, name, content);

      const centralHeader = new Uint8Array(46);
      const centralView = new DataView(centralHeader.buffer);
      centralView.setUint32(0, 0x02014b50, true);
      centralView.setUint16(4, 20, true);
      centralView.setUint16(6, 20, true);
      centralView.setUint16(8, 0x0800, true);
      centralView.setUint16(10, 0, true);
      centralView.setUint16(12, dosTime, true);
      centralView.setUint16(14, dosDate, true);
      centralView.setUint32(16, checksum, true);
      centralView.setUint32(20, content.length, true);
      centralView.setUint32(24, content.length, true);
      centralView.setUint16(28, name.length, true);
      centralView.setUint32(42, localOffset, true);
      centralParts.push(centralHeader, name);
      localOffset += localHeader.length + name.length + content.length;
    });

    const centralDirectory = concatBytes(centralParts);
    const end = new Uint8Array(22);
    const endView = new DataView(end.buffer);
    endView.setUint32(0, 0x06054b50, true);
    endView.setUint16(8, files.length, true);
    endView.setUint16(10, files.length, true);
    endView.setUint32(12, centralDirectory.length, true);
    endView.setUint32(16, localOffset, true);
    return new Blob([...localParts, centralDirectory, end], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
  }

  function createDocx(title, body, landscape = false) {
    const pageSize = landscape ? '<w:pgSz w:w="15840" w:h="12240" w:orient="landscape"/>' : '<w:pgSz w:w="12240" w:h="15840"/>';
    const header = wordParagraph("PREFEITURA DE OSVALDO CRUZ", { bold: true, size: 28, align: "center", after: 40 }) + wordParagraph("SECRETARIA MUNICIPAL DE AGRICULTURA", { bold: true, size: 24, align: "center", after: 260 }) + wordParagraph(title.toUpperCase(), { bold: true, size: 32, align: "center", after: 320 });
    const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${header}${body}<w:sectPr>${pageSize}<w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="720" w:footer="720" w:gutter="0"/></w:sectPr></w:body></w:document>`;
    const contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>';
    const relationships = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
    return createZip([
      { name: "[Content_Types].xml", content: contentTypes },
      { name: "_rels/.rels", content: relationships },
      { name: "word/document.xml", content: documentXml }
    ]);
  }

  function downloadBlob(filename, blob) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function safeFilename(value) {
    return normalize(value).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "documento";
  }

  function documentFooter(date, responsible, notes) {
    let content = "";
    if (notes) content += wordParagraph("INFORMAÇÕES ADICIONAIS", { bold: true, size: 22, before: 220, after: 100 }) + wordParagraph(notes, { size: 22, after: 220 });
    content += wordParagraph(`Osvaldo Cruz, ${formatDate(date, { day: "2-digit", month: "long", year: "numeric" })}.`, { align: "right", size: 22, before: 260, after: 500 });
    content += wordParagraph("____________________________________________", { align: "center", size: 22, after: 40 });
    content += wordParagraph(responsible || "Responsável", { bold: true, align: "center", size: 22, after: 0 });
    content += wordParagraph("Secretaria Municipal de Agricultura", { align: "center", size: 20, after: 0 });
    return content;
  }

  function generateWordDocument() {
    const template = document.getElementById("documentTemplate").value;
    const date = document.getElementById("documentDate").value || isoDate(new Date());
    const responsible = document.getElementById("documentResponsible").value.trim();
    const notes = document.getElementById("documentNotes").value.trim();
    let title = "Documento";
    let filename = "documento";
    let content = "";
    let landscape = false;

    if (template === "producerProfile") {
      const producer = producerById(document.getElementById("documentProducer").value);
      if (producer.name === "Não informado") { toast("Selecione um produtor."); return; }
      title = "Ficha Cadastral do Produtor Rural";
      filename = `ficha-${safeFilename(producer.name)}`;
      content = wordTable([
        ["Nome", producer.name], ["CPF/CNPJ", producer.document], ["Telefone", producer.phone], ["Propriedade", producer.property], ["Localidade", producer.locality], ["Plus Code", producer.plusCode], ["Área total", producer.area ? `${producer.area} ha` : ""], ["Atividades produtivas", producer.activities]
      ], { firstColumnBold: true }) + documentFooter(date, responsible, notes);
    } else if (template === "demandReport") {
      const demand = data.demands.find(item => item.id === document.getElementById("documentDemand").value);
      if (!demand) { toast("Selecione uma demanda."); return; }
      const producer = producerById(demand.producerId);
      title = "Relatório de Demanda";
      filename = `demanda-${safeFilename(demand.protocol)}`;
      content = wordTable([
        ["Protocolo", demand.protocol], ["Solicitante", producer.name], ["Propriedade", producer.property], ["Serviço solicitado", demand.title], ["Categoria", demand.category], ["Localidade", demand.locality], ["Data de entrada", formatDate(demand.openedAt)], ["Prazo", formatDate(demand.dueDate)], ["Prioridade", demand.priority], ["Situação", demand.status], ["Observações", demand.notes]
      ], { firstColumnBold: true }) + documentFooter(date, responsible, notes);
    } else if (template === "seedlingReceipt") {
      const producer = producerById(document.getElementById("documentProducer").value);
      const participant = data.urucum.participants.find(item => item.producerId === producer.id);
      if (producer.name === "Não informado" || !participant) { toast("Selecione um participante do Programa Urucum."); return; }
      title = "Termo de Recebimento de Mudas de Urucum";
      filename = `termo-mudas-${safeFilename(producer.name)}`;
      const quantity = participant.seedlingsDonated ? formatQuantity(participant.seedlingsDonated) : "quantidade não informada";
      content = wordParagraph(`Declaro, para fins de registro, que o produtor rural ${producer.name}, CPF/CNPJ ${producer.document || "não informado"}, responsável pela propriedade ${producer.property || "não informada"}, recebeu da Prefeitura de Osvaldo Cruz ${quantity} mudas de urucum, no âmbito do Programa Municipal de Produção de Mudas de Urucum.`, { size: 24, line: 360, after: 260 });
      content += wordTable([["Produtor", producer.name], ["Propriedade", producer.property], ["Localidade", producer.locality], ["Área destinada ao urucum", participant.urucumArea ? `${participant.urucumArea} ha` : ""], ["Quantidade de mudas", participant.seedlingsDonated || ""], ["Situação no programa", participant.status]], { firstColumnBold: true });
      content += documentFooter(date, responsible, notes);
      content += wordParagraph("____________________________________________", { align: "center", size: 22, before: 420, after: 40 }) + wordParagraph(producer.name, { bold: true, align: "center", size: 22, after: 0 }) + wordParagraph("Produtor recebedor", { align: "center", size: 20, after: 0 });
    } else {
      const program = data.urucum;
      const produced = program.production.reduce((total, item) => total + numericValue(item.produced), 0);
      const delivered = program.production.reduce((total, item) => total + numericValue(item.delivered), 0);
      title = "Relatório do Programa Municipal de Mudas de Urucum";
      filename = `relatorio-programa-urucum-${date}`;
      landscape = true;
      content = wordTable([["Participantes", String(program.participants.length)], ["Insumos registrados", String(program.inputs.length)], ["Mudas produzidas", formatQuantity(produced)], ["Mudas entregues", formatQuantity(delivered)], ["Mudas disponíveis", formatQuantity(Math.max(0, produced - delivered))]], { firstColumnBold: true });
      content += wordParagraph("PRODUTORES PARTICIPANTES", { bold: true, size: 24, before: 180, after: 100 });
      content += wordTable([["Produtor", "Propriedade", "Entrada", "Área", "Mudas doadas", "Situação"], ...program.participants.map(item => { const producer = producerById(item.producerId); return [producer.name, producer.property, formatDate(item.joinedAt), item.urucumArea ? `${item.urucumArea} ha` : "", item.seedlingsDonated || "", item.status]; })], { header: true });
      content += wordParagraph("INSUMOS FORNECIDOS", { bold: true, size: 24, before: 180, after: 100 });
      content += wordTable([["Data", "Insumo", "Quantidade", "Destino", "Observações"], ...program.inputs.map(item => [formatDate(item.date), item.item, `${item.quantity} ${item.unit}`, item.destination, item.notes])], { header: true });
      content += documentFooter(date, responsible, notes);
    }

    downloadBlob(`${filename}.docx`, createDocx(title, content, landscape));
    toast("Documento do Word gerado com sucesso.");
  }

  async function generateDfdDocument() {
    const payload = {
      objective: document.getElementById("dfdObjective").value.trim(),
      sector: document.getElementById("dfdSector").value.trim(),
      responsible: document.getElementById("documentResponsible").value.trim(),
      role: document.getElementById("dfdRole").value.trim(),
      resource: document.getElementById("dfdResource").value,
      date: document.getElementById("documentDate").value,
      justification: document.getElementById("dfdJustification").value.trim()
    };
    if (!payload.objective || !payload.sector || !payload.responsible || !payload.role || !payload.date || !payload.justification) {
      toast("Preencha todos os campos do DFD.");
      return;
    }
    if (!folderStorageEnabled) {
      toast("Abra o SAMA pelo atalho para gerar o DFD.");
      return;
    }

    const button = document.getElementById("generateWord");
    button.disabled = true;
    button.textContent = "Gerando documento...";
    try {
      const response = await fetch("/api/documentos/dfd", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error("Não foi possível gerar o DFD.");
      const filename = `dfd-${safeFilename(payload.objective)}-${payload.date}.docx`;
      downloadBlob(filename, await response.blob());
      toast("DFD gerado com o cabeçalho original.");
    } catch (_) {
      toast("Não foi possível gerar o DFD. Reabra o SAMA pelo atalho.");
    } finally {
      button.disabled = false;
      button.textContent = "Gerar DFD no Word";
    }
  }

  function navigate(view) {
    state.view = view;
    document.querySelectorAll(".view").forEach(item => item.classList.remove("active"));
    document.querySelectorAll(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.view === view));
    document.getElementById(view + "View").classList.add("active");
    document.getElementById("pageTitle").textContent = pageTitles[view];
    if (location.hash !== `#${view}`) history.replaceState(null, "", `#${view}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const field = (name, label, type = "text", options = {}) => ({ name, label, type, ...options });
  const modalSchemas = {
    demand: {
      eyebrow: "Atendimento municipal", title: "Registrar demanda", save: "Salvar demanda",
      fields: [field("title", "Serviço solicitado", "text", { required: true, full: true }), field("producerName", "Produtor", "producerLookup", { required: true }), field("category", "Categoria", "select", { required: true, choices: CATEGORIES }), field("locality", "Localidade", "text", { required: true }), field("openedAt", "Data de entrada", "date", { required: true }), field("dueDate", "Prazo", "date", { required: true }), field("priority", "Prioridade", "select", { required: true, choices: PRIORITIES }), field("status", "Situação", "select", { required: true, choices: STATUS }), field("notes", "Observações", "textarea", { full: true })]
    },
    producer: {
      eyebrow: "Cadastro rural", title: "Cadastrar produtor", save: "Salvar produtor",
      fields: [field("name", "Nome completo", "text", { required: true, full: true }), field("document", "CPF ou CNPJ"), field("phone", "Telefone", "tel"), field("property", "Nome da propriedade"), field("locality", "Bairro ou localidade"), field("plusCode", "Plus Code da propriedade", "text"), field("area", "Área (hectares)", "text"), field("activities", "Atividades produtivas", "text", { full: true })]
    },
    urucumParticipant: {
      eyebrow: "Programa Urucum", title: "Adicionar participante", save: "Salvar participante",
      fields: [field("producerName", "Produtor", "producerLookup", { required: true, full: true }), field("joinedAt", "Data de entrada", "date", { required: true }), field("urucumArea", "Área destinada ao urucum (ha)", "text"), field("seedlingsDonated", "Quantidade de mudas doadas", "number", { min: 0, step: 1 }), field("status", "Situação", "select", { required: true, choices: ["Ativo", "Inativo"] }), field("notes", "Observações", "textarea", { full: true })]
    },
    urucumInput: {
      eyebrow: "Programa Urucum", title: "Registrar insumo", save: "Salvar insumo",
      fields: [field("date", "Data do fornecimento", "date", { required: true }), field("item", "Insumo fornecido", "text", { required: true }), field("quantity", "Quantidade", "number", { required: true, min: 0, step: "any" }), field("unit", "Unidade", "select", { required: true, choices: ["unidade", "kg", "g", "litro", "saco", "bandeja", "caixa", "outro"] }), field("destination", "Destino", "text", { required: true, full: true }), field("notes", "Observações", "textarea", { full: true })]
    },
    urucumProduction: {
      eyebrow: "Programa Urucum", title: "Registrar produção", save: "Salvar produção",
      fields: [field("date", "Data do registro", "date", { required: true }), field("batch", "Lote ou etapa", "text", { required: true }), field("produced", "Mudas produzidas", "number", { required: true, min: 0, step: 1 }), field("delivered", "Mudas entregues", "number", { required: true, min: 0, step: 1 }), field("responsible", "Responsável ou equipe", "text", { full: true }), field("notes", "Observações", "textarea", { full: true })]
    },
    visit: {
      eyebrow: "Agenda técnica", title: "Agendar visita", save: "Salvar visita",
      fields: [field("producerId", "Produtor", "select", { required: true, source: "producers" }), field("purpose", "Finalidade da visita", "text", { required: true }), field("date", "Data", "date", { required: true }), field("time", "Horário", "time", { required: true }), field("locality", "Localidade", "text", { required: true, full: true }), field("notes", "Observações", "textarea", { full: true })]
    }
  };

  function openModal(type, item) {
    const schema = modalSchemas[type]; const values = item ? { ...item } : defaultsFor(type);
    if ((type === "demand" || type === "urucumParticipant") && item) values.producerName = producerById(item.producerId).name;
    state.modal = { type, id: item?.id || null };
    document.getElementById("modalEyebrow").textContent = schema.eyebrow;
    document.getElementById("modalTitle").textContent = item ? schema.title.replace(/Registrar|Cadastrar|Agendar|Adicionar/, "Editar") : schema.title;
    document.getElementById("saveModal").textContent = schema.save;
    document.getElementById("modalFields").innerHTML = schema.fields.map(def => renderField(def, values[def.name] || "")).join("");
    if (type === "producer" && values.plusCode) {
      document.getElementById("modalFields").insertAdjacentHTML("beforeend", `<a class="maps-link maps-link-modal" href="${mapsUrlForPlusCode(values.plusCode)}" target="_blank" rel="noopener">Abrir localização no Google Maps</a>`);
    }
    document.getElementById("modalBackdrop").classList.remove("hidden");
    setTimeout(() => document.querySelector("#modalFields input, #modalFields select")?.focus(), 30);
  }
  function defaultsFor(type) {
    if (type === "demand") return { openedAt: isoDate(new Date()), dueDate: isoDate(addDays(new Date(), 7)), priority: "Média", status: "Aberta" };
    if (type === "visit") return { date: state.selectedDate || isoDate(new Date()), time: "08:00" };
    if (type === "urucumParticipant") return { joinedAt: isoDate(new Date()), status: "Ativo" };
    if (type === "urucumInput") return { date: isoDate(new Date()), destination: "Unidade Prisional", unit: "unidade" };
    if (type === "urucumProduction") return { date: isoDate(new Date()), produced: "0", delivered: "0" };
    return {};
  }
  function renderField(def, value) {
    const attrs = `${def.required ? "required" : ""} ${def.min !== undefined ? `min="${def.min}"` : ""} ${def.step !== undefined ? `step="${def.step}"` : ""} name="${def.name}" id="field-${def.name}"`;
    let control;
    if (def.type === "select") {
      const options = def.source === "producers" ? data.producers.map(item => [item.id, item.name]) : def.choices.map(item => [item, item]);
      control = `<select ${attrs}><option value="">Selecione</option>${options.map(([key, label]) => `<option value="${escapeHtml(key)}" ${key === value ? "selected" : ""}>${escapeHtml(label)}</option>`).join("")}</select>`;
    } else if (def.type === "producerLookup") {
      const options = [...data.producers].sort((a, b) => a.name.localeCompare(b.name)).map(item => `<option value="${escapeHtml(item.name)}" label="${escapeHtml(item.property || item.locality || "Produtor cadastrado")}"></option>`).join("");
      control = `<input type="text" value="${escapeHtml(value)}" list="producer-options" placeholder="Digite ou selecione um produtor" autocomplete="off" ${attrs}><datalist id="producer-options">${options}</datalist>`;
    } else if (def.type === "textarea") control = `<textarea ${attrs}>${escapeHtml(value)}</textarea>`;
    else control = `<input type="${def.type}" value="${escapeHtml(value)}" ${attrs}>`;
    return `<label class="form-field ${def.full ? "full" : ""}" for="field-${def.name}">${def.label}${control}</label>`;
  }
  function closeModal() { state.modal = null; document.getElementById("modalBackdrop").classList.add("hidden"); document.getElementById("modalForm").reset(); }
  function saveModal(event) {
    event.preventDefault(); const formData = Object.fromEntries(new FormData(event.currentTarget)); const { type, id } = state.modal;
    const records = type === "demand" ? data.demands : type === "producer" ? data.producers : type === "visit" ? data.visits : type === "urucumParticipant" ? data.urucum.participants : type === "urucumInput" ? data.urucum.inputs : data.urucum.production;
    let producerCreated = false;
    if (type === "demand" || type === "urucumParticipant") {
      const typedName = formData.producerName.trim();
      if (!typedName) {
        toast("Informe o nome do produtor.");
        return;
      }
      let producer = data.producers.find(item => normalize(item.name) === normalize(typedName));
      if (!producer) {
        producer = {
          id: uid("p"),
          name: typedName,
          document: "",
          phone: "",
          property: "",
          locality: type === "demand" ? formData.locality : "",
          plusCode: "",
          area: "",
          activities: ""
        };
        data.producers.push(producer);
        producerCreated = true;
      }
      formData.producerId = producer.id;
      delete formData.producerName;
      if (type === "urucumParticipant" && !id && data.urucum.participants.some(item => item.producerId === producer.id)) {
        toast("Esse produtor já participa do programa.");
        return;
      }
    }
    if (type === "urucumProduction" && numericValue(formData.delivered) > numericValue(formData.produced)) {
      toast("A quantidade entregue não pode superar a quantidade produzida.");
      return;
    }
    if (id) { const index = records.findIndex(item => item.id === id); records[index] = { ...records[index], ...formData }; }
    else {
      const newItem = { id: uid(type[0]), ...formData };
      if (type === "demand") newItem.protocol = protocol(data.demands.length + 1);
      records.push(newItem);
    }
    const createdMessage = type === "demand" ? "Demanda salva e novo produtor cadastrado." : "Participante e novo produtor cadastrados.";
    closeModal(); saveData(producerCreated ? createdMessage : id ? "Registro atualizado com sucesso." : "Registro salvo com sucesso.");
  }

  function toast(message) { const element = document.getElementById("toast"); element.textContent = message; element.classList.add("show"); clearTimeout(toast.timer); toast.timer = setTimeout(() => element.classList.remove("show"), 2600); }
  function download(filename, content, type) { const blob = new Blob([content], { type }); const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = filename; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
  function exportCsv() {
    const quote = value => `"${String(value ?? "").replace(/"/g, '""')}"`;
    const rows = [["Protocolo", "Data", "Prazo", "Produtor", "Propriedade", "Localidade", "Serviço", "Categoria", "Prioridade", "Situação"]];
    data.demands.forEach(item => { const producer = producerById(item.producerId); rows.push([item.protocol, formatDate(item.openedAt), formatDate(item.dueDate), producer.name, producer.property, item.locality, item.title, item.category, item.priority, item.status]); });
    download(`sama-atendimentos-${isoDate(new Date())}.csv`, "\uFEFF" + rows.map(row => row.map(quote).join(";")).join("\r\n"), "text/csv;charset=utf-8");
  }

  function bindEvents() {
    document.querySelectorAll(".nav-item").forEach(button => button.addEventListener("click", () => navigate(button.dataset.view)));
    document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => navigate(button.dataset.go)));
    document.getElementById("newDemandBtn").addEventListener("click", () => openModal("demand"));
    document.getElementById("newProducerBtn").addEventListener("click", () => openModal("producer"));
    document.getElementById("newUrucumParticipant").addEventListener("click", () => openModal("urucumParticipant"));
    document.getElementById("newUrucumInput").addEventListener("click", () => openModal("urucumInput"));
    document.getElementById("newUrucumProduction").addEventListener("click", () => openModal("urucumProduction"));
    document.getElementById("newVisitBtn").addEventListener("click", () => openModal("visit"));
    document.getElementById("agendaNewVisit").addEventListener("click", () => openModal("visit"));
    document.querySelector("[data-action='producer']").addEventListener("click", () => openModal("producer"));
    document.querySelector("[data-action='visit']").addEventListener("click", () => openModal("visit"));
    document.querySelector("[data-action='report']").addEventListener("click", () => navigate("documentos"));
    document.getElementById("closeModal").addEventListener("click", closeModal);
    document.getElementById("cancelModal").addEventListener("click", closeModal);
    document.getElementById("modalBackdrop").addEventListener("click", event => { if (event.target.id === "modalBackdrop") closeModal(); });
    document.getElementById("modalForm").addEventListener("submit", saveModal);
    document.addEventListener("keydown", event => { if (event.key === "Escape" && state.modal) closeModal(); });
    document.getElementById("demandFilters").addEventListener("click", event => { const button = event.target.closest("[data-filter]"); if (!button) return; state.demandFilter = button.dataset.filter; document.querySelectorAll("#demandFilters .filter").forEach(item => item.classList.toggle("active", item === button)); renderDemands(); });
    document.getElementById("categoryFilter").addEventListener("change", event => { state.categoryFilter = event.target.value; renderDemands(); });
    document.getElementById("producerSearch").addEventListener("input", event => { state.producerSearch = event.target.value; renderProducers(); });
    document.getElementById("globalSearch").addEventListener("input", event => { state.globalSearch = event.target.value; if (state.view === "demandas") renderDemands(); if (state.view === "produtores") renderProducers(); });
    document.getElementById("globalSearch").addEventListener("keydown", event => { if (event.key === "Enter") { navigate("demandas"); renderDemands(); } });
    document.addEventListener("click", event => {
      const demandButton = event.target.closest("[data-edit-demand]"); if (demandButton) openModal("demand", data.demands.find(item => item.id === demandButton.dataset.editDemand));
      const producerButton = event.target.closest("[data-edit-producer]"); if (producerButton) openModal("producer", data.producers.find(item => item.id === producerButton.dataset.editProducer));
      const participantButton = event.target.closest("[data-edit-urucum-participant]"); if (participantButton) openModal("urucumParticipant", data.urucum.participants.find(item => item.id === participantButton.dataset.editUrucumParticipant));
      const inputButton = event.target.closest("[data-edit-urucum-input]"); if (inputButton) openModal("urucumInput", data.urucum.inputs.find(item => item.id === inputButton.dataset.editUrucumInput));
      const productionButton = event.target.closest("[data-edit-urucum-production]"); if (productionButton) openModal("urucumProduction", data.urucum.production.find(item => item.id === productionButton.dataset.editUrucumProduction));
      const visitCard = event.target.closest("[data-visit-id]"); if (visitCard) openModal("visit", data.visits.find(item => item.id === visitCard.dataset.visitId));
      const calendarDay = event.target.closest("[data-calendar-date]"); if (calendarDay) { state.selectedDate = calendarDay.dataset.calendarDate; const selected = parseDate(state.selectedDate); state.calendarDate = startOfMonth(selected); renderCalendar(); }
    });
    document.getElementById("prevMonth").addEventListener("click", () => { state.calendarDate = new Date(state.calendarDate.getFullYear(), state.calendarDate.getMonth() - 1, 1); renderCalendar(); });
    document.getElementById("nextMonth").addEventListener("click", () => { state.calendarDate = new Date(state.calendarDate.getFullYear(), state.calendarDate.getMonth() + 1, 1); renderCalendar(); });
    document.getElementById("generateWord").addEventListener("click", generateDfdDocument);
    document.getElementById("exportJson").addEventListener("click", () => download(`sama-backup-${isoDate(new Date())}.json`, JSON.stringify(data, null, 2), "application/json"));
    document.getElementById("exportCsv").addEventListener("click", exportCsv);
    document.getElementById("importJson").addEventListener("change", event => { const file = event.target.files[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => { try { const imported = JSON.parse(reader.result); if (!Array.isArray(imported.producers) || !Array.isArray(imported.demands) || !Array.isArray(imported.visits)) throw new Error(); data = migrateData(imported); saveData("Cópia de segurança importada."); } catch (_) { toast("Arquivo inválido. Nenhum dado foi alterado."); } event.target.value = ""; }; reader.readAsText(file); });
  }

  async function init() {
    const now = new Date();
    document.getElementById("todayLabel").textContent = formatDate(now, { weekday: "long", day: "2-digit", month: "long", year: "numeric" });
    document.getElementById("documentDate").value = isoDate(now);
    await connectFolderStorage();
    bindEvents();
    renderAll();
    const requestedView = location.hash.slice(1) === "relatorios" ? "documentos" : location.hash.slice(1);
    if (pageTitles[requestedView]) navigate(requestedView);
  }

  init();
})();
