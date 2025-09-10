// =======================
// Pré-visualização fotos da lesão (múltiplas)
// =======================
const fotosInput = document.getElementById("fotosLesao");
const previewFotos = document.getElementById("previewFotos");

let fotosEscolhidas = [];

// Quando selecionar fotos
if (fotosInput) {
  fotosInput.addEventListener("change", () => {
    Array.from(fotosInput.files).forEach(file => {
      const reader = new FileReader();
      reader.onload = e => {
        const container = document.createElement("div");
        container.className = "relative";

        const img = document.createElement("img");
        img.src = e.target.result;
        img.className = "w-24 h-24 object-cover rounded shadow cursor-pointer";
        img.onclick = () => abrirModal(fotosEscolhidas.indexOf(file));

        const btnRemover = document.createElement("button");
        btnRemover.textContent = "×";
        btnRemover.className = "absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold";
        btnRemover.onclick = () => {
          previewFotos.removeChild(container);
          fotosEscolhidas = fotosEscolhidas.filter(f => f !== file);
          atualizarImagensModal();
        };

        container.appendChild(img);
        container.appendChild(btnRemover);
        previewFotos.appendChild(container);
        fotosEscolhidas.push(file);
        atualizarImagensModal();
      };
      reader.readAsDataURL(file);
    });

    // Limpa input para permitir adicionar mais
    fotosInput.value = "";
  });
}

// =======================
// Modal fotos em tela cheia
// =======================
const modal = document.getElementById("modalFoto");
const modalImg = document.getElementById("modalImg");
const fecharModal = document.getElementById("fecharModal");
const prevBtn = document.getElementById("prevFoto");
const nextBtn = document.getElementById("nextFoto");

let indiceAtual = 0;
let imagens = [];

// Atualizar imagens para modal
function atualizarImagensModal() {
  imagens = fotosEscolhidas.map(f => URL.createObjectURL(f));
}

// Abrir modal
function abrirModal(index) {
  atualizarImagensModal();
  if (imagens.length === 0) return;
  indiceAtual = index;
  modalImg.src = imagens[indiceAtual];
  modal.style.display = "flex";
}

// Fechar modal
if (fecharModal) {
  fecharModal.addEventListener("click", () => {
    modal.style.display = "none";
  });
}

if (modal) {
  modal.addEventListener("click", e => {
    if (e.target === modal) modal.style.display = "none";
  });
}

// Navegar entre fotos
if (prevBtn) {
  prevBtn.addEventListener("click", e => {
    e.stopPropagation();
    indiceAtual = (indiceAtual - 1 + imagens.length) % imagens.length;
    modalImg.src = imagens[indiceAtual];
  });
}

if (nextBtn) {
  nextBtn.addEventListener("click", e => {
    e.stopPropagation();
    indiceAtual = (indiceAtual + 1) % imagens.length;
    modalImg.src = imagens[indiceAtual];
  });
}

// =======================
// Seleção dinâmica de exames
// =======================
function adicionarExame(selectId, listaId) {
  const select = document.getElementById(selectId);
  const lista = document.getElementById(listaId);

  if (!select) return;

  select.addEventListener("change", () => {
    const valor = select.value;
    if (!valor) return;

    // Verifica duplicado
    if ([...lista.children].some(c => c.textContent === valor)) return;

    const tag = document.createElement("span");
    tag.textContent = valor;
    tag.className = "bg-teal-300 text-teal-900 px-3 py-1 rounded-full cursor-pointer";
    tag.onclick = () => lista.removeChild(tag);

    lista.appendChild(tag);
  });
}

adicionarExame("selectExames1", "listaExames1");
adicionarExame("selectExames2", "listaExames2");

// =======================
// Pré-visualização PDFs
// =======================
function previewPDF(inputId, containerId) {
  const input = document.getElementById(inputId);
  const container = document.getElementById(containerId);

  if (!input) return;

  input.addEventListener("change", () => {
    Array.from(input.files).forEach(file => {
      const div = document.createElement("div");
      div.className = "flex items-center mt-1";

      const link = document.createElement("a");
      link.href = URL.createObjectURL(file);
      link.textContent = file.name;
      link.target = "_blank";
      link.className = "block text-blue-700 underline";

      const btnRemover = document.createElement("button");
      btnRemover.textContent = "×";
      btnRemover.className = "ml-2 bg-red-500 text-white rounded px-2";
      btnRemover.onclick = () => container.removeChild(div);

      div.appendChild(link);
      div.appendChild(btnRemover);
      container.appendChild(div);
    });

    input.value = "";
  });
}

previewPDF("pdfBateria1", "previewPdf1");
previewPDF("pdfBateria2", "previewPdf2");

// =======================
// Validação telefone
// =======================
const telefoneInput = document.getElementById("telefoneTutor");

if (telefoneInput) {
  telefoneInput.addEventListener("blur", () => {
    const telefone = telefoneInput.value.trim();
    const regex = /^\(\d{2}\)\s\d{5}-\d{4}$/;

    if (!regex.test(telefone)) {
      alert("Telefone inválido! Use o formato (99) 99999-9999");
      telefoneInput.focus();
    }
  });

  // Máscara dinâmica
  telefoneInput.addEventListener("input", () => {
    let valor = telefoneInput.value.replace(/\D/g, "");
    if (valor.length > 11) valor = valor.slice(0, 11);

    if (valor.length > 6) {
      telefoneInput.value = `(${valor.slice(0, 2)}) ${valor.slice(2, 7)}-${valor.slice(7)}`;
    } else if (valor.length > 2) {
      telefoneInput.value = `(${valor.slice(0, 2)}) ${valor.slice(2)}`;
    } else {
      telefoneInput.value = valor;
    }
  });
}

// =======================
// Salvar Cadastro no LocalStorage
// =======================
document.getElementById("cadastroForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Pegar dados do formulário
  const dados = {
    nome_animal: this.nome_animal.value,
    especie: this.especie.value,
    raca: this.raca.value,
    sexo: this.sexo.value,
    idade: this.idade.value,
    nome_tutor: this.nome_tutor.value,
    telefone_tutor: this.telefone_tutor.value,
    leishmaniose: this.leishmaniose.value,
    data_diagnostico: this.data_diagnostico.value
  };

  // Recuperar lista do LocalStorage ou criar nova
  let animais = JSON.parse(localStorage.getItem("animais")) || [];
  animais.push(dados);

  // Salvar novamente
  localStorage.setItem("animais", JSON.stringify(animais));

  alert("✅ Cadastro salvo com sucesso!");

  // Resetar formulário
  this.reset();
});



