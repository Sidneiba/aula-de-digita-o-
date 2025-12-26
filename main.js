// ===== CONFIGURAÇÃO =====

const alfabeto = 'abcdefghijklmnopqrstuvwxyzç'.split('');
let letraAtual = null;
let modo = null;

// Domínio de dedos (ABNT simplificado)
const dedos = {
  mindinhoE: ['q','a','z'],
  anelarE: ['w','s','x'],
  medioE: ['e','d','c'],
  indicadorE: ['r','t','f','g','v','b'],
  indicadorD: ['y','u','h','j','n','m'],
  medioD: ['i','k',','],
  anelarD: ['o','l','.'],
  mindinhoD: ['p','ç',';']
};

// ===== FUNÇÕES =====

function sortearLetra() {
  letraAtual = alfabeto[Math.floor(Math.random() * alfabeto.length)];
  document.getElementById('letra').textContent = letraAtual.toUpperCase();
}

function dedoDaTecla(tecla) {
  for (const dedo in dedos) {
    if (dedos[dedo].includes(tecla)) {
      return dedo;
    }
  }
  return null;
}

function setModo(novoModo) {
  modo = novoModo;
  sortearLetra();

  document.getElementById('status').textContent =
    modo === 1
      ? 'Exercício 1: use o dedo correto'
      : 'Exercício 2: pressione a tecla exata';
}

// ===== EVENTO DE TECLADO =====

document.addEventListener('keydown', (e) => {
  if (!modo || !letraAtual) return;

  const tecla = e.key.toLowerCase();

  // --- EXERCÍCIO 1 ---
  if (modo === 1) {
    const dedoLetra = dedoDaTecla(letraAtual);
    const dedoTecla = dedoDaTecla(tecla);

    if (dedoLetra && dedoLetra === dedoTecla) {
      sortearLetra();
    }
  }

  // --- EXERCÍCIO 2 ---
  if (modo === 2) {
    if (tecla === letraAtual) {
      sortearLetra();
    }
  }
});
