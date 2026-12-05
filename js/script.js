const botaoMenu = document.getElementById("botaoMenu")
const menuPrincipal = document.getElementById("menuPrincipal")
const formContato = document.getElementById("formContato")
const retornoFormulario = document.getElementById("retornoFormulario")

if (botaoMenu && menuPrincipal) {
  botaoMenu.addEventListener("click", () => {
    const menuAberto = menuPrincipal.classList.toggle("menu-aberto")
    botaoMenu.setAttribute("aria-expanded", String(menuAberto))
    botaoMenu.textContent = menuAberto ? "Fechar" : "Menu"
  })

  menuPrincipal.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      if (menuPrincipal.classList.contains("menu-aberto")) {
        menuPrincipal.classList.remove("menu-aberto")
        botaoMenu.setAttribute("aria-expanded", "false")
        botaoMenu.textContent = "Menu"
      }
    })
  })
}

function configurarAbas({ botaoSelector, painelSelector, botaoAttr, painelAttr }) {
  const botoes = document.querySelectorAll(botaoSelector)
  const paineis = document.querySelectorAll(painelSelector)

  if (!botoes.length || !paineis.length) {
    return null
  }

  const ativar = (nome, rolar = false) => {
    botoes.forEach((botao) => {
      const ativo = botao.dataset[botaoAttr] === nome
      botao.classList.toggle("ativa", ativo)
      botao.setAttribute("aria-selected", String(ativo))
    })

    paineis.forEach((painel) => {
      const ativo = painel.dataset[painelAttr] === nome
      painel.classList.toggle("ativo", ativo)
      painel.hidden = !ativo
    })

    if (rolar) {
      const destino = document.getElementById(nome)
      if (destino) {
        destino.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }
  }

  botoes.forEach((botao) => {
    botao.addEventListener("click", () => ativar(botao.dataset[botaoAttr]))
  })

  return { ativar }
}

const abasNucleos = configurarAbas({
  botaoSelector: "[data-subaba]",
  painelSelector: "[data-painel]",
  botaoAttr: "subaba",
  painelAttr: "painel",
})

configurarAbas({
  botaoSelector: "[data-icaba]",
  painelSelector: "[data-icpainel]",
  botaoAttr: "icaba",
  painelAttr: "icpainel",
})

if (window.location.hash === "#eventos" || window.location.hash === "#eventos-sadem") {
  window.addEventListener("load", () => {
    if (abasNucleos) {
      abasNucleos.ativar("eventos")
      const destino = document.getElementById("eventos")
      if (destino) {
        setTimeout(() => destino.scrollIntoView({ behavior: "smooth", block: "start" }), 80)
      }
    }
  })
}

const resumos = document.querySelectorAll(".resumo-nucleo")
const botoesExpandir = document.querySelectorAll("[data-expandir]")
const secaoDetalhes = document.getElementById("secaoDetalhesNucleos")
const detalhes = document.querySelectorAll(".detalhe-nucleo")
const botoesProximo = document.querySelectorAll("[data-proximo]")

function ativarResumo(idNucleo) {
  resumos.forEach((resumo) => {
    const ativo = resumo.dataset.resumo === idNucleo
    resumo.classList.toggle("ativo", ativo)
  })
}

function atualizarEstadoExpandido(idNucleo) {
  botoesExpandir.forEach((botao) => {
    const ativo = botao.dataset.expandir === idNucleo && secaoDetalhes && !secaoDetalhes.hidden
    botao.setAttribute("aria-expanded", String(ativo))
  })

  botoesProximo.forEach((botao) => {
    const ativo = botao.dataset.proximo === idNucleo && secaoDetalhes && !secaoDetalhes.hidden
    botao.setAttribute("aria-expanded", String(ativo))
  })
}

function ativarDetalhe(idNucleo, rolarAteDetalhe = false) {
  if (!secaoDetalhes) {
    return
  }

  secaoDetalhes.hidden = false

  detalhes.forEach((detalhe) => {
    const ativo = detalhe.dataset.detalhe === idNucleo
    detalhe.classList.toggle("ativo", ativo)
    detalhe.hidden = !ativo
  })

  ativarResumo(idNucleo)
  atualizarEstadoExpandido(idNucleo)

  if (rolarAteDetalhe) {
    secaoDetalhes.scrollIntoView({ behavior: "smooth", block: "start" })
  }
}

resumos.forEach((resumo) => {
  resumo.addEventListener("click", (evento) => {
    if (evento.target.closest("button")) {
      return
    }

    ativarResumo(resumo.dataset.resumo)
  })
})

botoesExpandir.forEach((botao) => {
  botao.addEventListener("click", () => {
    ativarDetalhe(botao.dataset.expandir, true)
  })
})

botoesProximo.forEach((botao) => {
  botao.addEventListener("click", () => {
    ativarDetalhe(botao.dataset.proximo, true)
  })
})

if (formContato && retornoFormulario) {
  formContato.addEventListener("submit", (evento) => {
    evento.preventDefault()
    retornoFormulario.textContent = "Formulário simulado. Para receber mensagens reais, conecte esta página a um serviço de formulário ou backend."
  })
}

const destaqueContatos = document.getElementById("destaqueContatos")
let timerDestaqueContatos = null

function animarDestaqueContatos() {
  if (!destaqueContatos) {
    return
  }

  clearTimeout(timerDestaqueContatos)
  destaqueContatos.removeAttribute("data-preview")
  void destaqueContatos.offsetWidth

  setTimeout(() => {
    destaqueContatos.setAttribute("data-preview", "")
    timerDestaqueContatos = setTimeout(() => {
      destaqueContatos.removeAttribute("data-preview")
    }, 1800)
  }, 320)
}

document.querySelectorAll('a[href="#contatos"]').forEach((link) => {
  link.addEventListener("click", animarDestaqueContatos)
})
const linksSecoesUsp = document.querySelectorAll('.manual-indice a[href^="#"]')
const secoesUsp = Array.from(linksSecoesUsp)
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean)

if (linksSecoesUsp.length && secoesUsp.length) {
  const ativarLinkSecao = (id) => {
    linksSecoesUsp.forEach((link) => {
      const ativo = link.getAttribute("href") === "#" + id
      link.classList.toggle("ativo", ativo)
      if (ativo) {
        link.setAttribute("aria-current", "true")
      } else {
        link.removeAttribute("aria-current")
      }
    })
  }

  const observadorSecoes = new IntersectionObserver(
    (entradas) => {
      const visiveis = entradas
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visiveis.length) {
        ativarLinkSecao(visiveis[0].target.id)
      }
    },
    { rootMargin: "-150px 0px -55% 0px", threshold: 0 }
  )

  secoesUsp.forEach((secao) => observadorSecoes.observe(secao))
  ativarLinkSecao(secoesUsp[0].id)
}

/* ==========================================================================
   Easter Eggs do Super Pato & SAdEM
   ========================================================================== */

let audioCtxSadem = null
const audioQuackBase = new Audio("audio/quack.mp3")
audioQuackBase.preload = "auto"

function obterAudioCtx() {
  const Ctx = window.AudioContext || window.webkitAudioContext
  if (!Ctx) return null
  if (!audioCtxSadem) {
    audioCtxSadem = new Ctx()
  }
  if (audioCtxSadem.state === "suspended") {
    audioCtxSadem.resume()
  }
  return audioCtxSadem
}

function tocarSomDePato() {
  const som = audioQuackBase.cloneNode()
  som.volume = 0.85
  som.play().catch(() => {})
}

function tocarSomDesbloqueio() {
  const ctx = obterAudioCtx()
  if (!ctx) return

  const notas = [523.25, 659.25, 783.99, 1046.5]
  const agora = ctx.currentTime

  notas.forEach((freq, i) => {
    const osc = ctx.createOscillator()
    const ganho = ctx.createGain()
    osc.type = "square"
    osc.frequency.setValueAtTime(freq, agora + i * 0.08)

    ganho.gain.setValueAtTime(0.001, agora + i * 0.08)
    ganho.gain.linearRampToValueAtTime(0.12, agora + i * 0.08 + 0.01)
    ganho.gain.exponentialRampToValueAtTime(0.001, agora + i * 0.08 + 0.12)

    osc.connect(ganho)
    ganho.connect(ctx.destination)

    osc.start(agora + i * 0.08)
    osc.stop(agora + i * 0.08 + 0.13)
  })
}

let toastEl = null
let toastTimer = null

function mostrarToastEasterEgg(mensagem, duracao = 3000) {
  if (!toastEl) {
    toastEl = document.createElement("div")
    toastEl.className = "easter-toast"
    toastEl.setAttribute("role", "status")
    toastEl.setAttribute("aria-live", "polite")
    document.body.appendChild(toastEl)
  }

  toastEl.textContent = mensagem
  toastEl.classList.add("visivel")

  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("visivel")
  }, duracao)
}

function chuvaDeSuperPatos() {
  tocarSomDePato()
  const total = 18

  for (let i = 0; i < total; i++) {
    const img = document.createElement("img")
    img.src = "img/logo-sadem-preta.svg"
    img.alt = ""
    img.setAttribute("aria-hidden", "true")
    img.className = "pato-chuva-item"

    const tamanho = 36 + Math.random() * 34
    const esquerda = Math.random() * 94
    const duracao = 2.1 + Math.random() * 1.6
    const atraso = Math.random() * 0.9
    const rotacao = (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 360)

    img.style.width = `${tamanho}px`
    img.style.left = `${esquerda}vw`
    img.style.setProperty("--duracao", `${duracao}s`)
    img.style.setProperty("--rotacao", `${rotacao}deg`)
    img.style.animationDelay = `${atraso}s`

    document.body.appendChild(img)
    setTimeout(() => img.remove(), (duracao + atraso) * 1000 + 200)
  }

  mostrarToastEasterEgg("Chuva de Super Patos ativada!", 2400)
}

/* Som do Super Pato + contador secreto de 10 cliques */
let cliquesSuperPato = 0

document.querySelectorAll(".abertura-logo").forEach((logo) => {
  logo.addEventListener("click", () => {
    tocarSomDePato()
    cliquesSuperPato += 1

    if (cliquesSuperPato >= 10) {
      cliquesSuperPato = 0
      logo.classList.remove("quack-ativo", "super-pato-giro")
      void logo.offsetWidth
      logo.classList.add("super-pato-giro")
      mostrarToastEasterEgg("Você irritou o Super Pato da Mecatrônica!", 3200)
      return
    }

    logo.classList.remove("quack-ativo", "super-pato-giro")
    void logo.offsetWidth
    logo.classList.add("quack-ativo")
  })
})

/* Teclado: Konami Code + "quack" */
const sequenciaKonami = [
  "arrowup",
  "arrowup",
  "arrowdown",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "arrowleft",
  "arrowright",
  "b",
  "a",
]
let indiceKonami = 0
let bufferTexto = ""

document.addEventListener("keydown", (evento) => {
  const tag = evento.target && evento.target.tagName
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
    return
  }

  const tecla = evento.key.toLowerCase()

  if (tecla === sequenciaKonami[indiceKonami]) {
    indiceKonami += 1
    if (indiceKonami === sequenciaKonami.length) {
      indiceKonami = 0
      tocarSomDesbloqueio()
      setTimeout(() => {
        window.location.href = "pokecrime.html"
      }, 360)
    }
  } else {
    indiceKonami = tecla === sequenciaKonami[0] ? 1 : 0
  }

  if (tecla.length === 1 && /^[a-z]$/.test(tecla)) {
    bufferTexto = (bufferTexto + tecla).slice(-12)
    if (bufferTexto.endsWith("quack")) {
      bufferTexto = ""
      chuvaDeSuperPatos()
    }
  }
})

/* Efeito no título da aba ao sair do site */
const tituloOriginal = document.title
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    document.title = "O Super Pato te espera! | SAdEM"
  } else {
    document.title = tituloOriginal
  }
})

/* Mensagem secreta no Console do Navegador (F12) */
console.log(
  "%cSUPER PATO · SAdEM EESC-USP%c\n%cUm Super Pato pula duas vezes, se abaixa duas vezes, olha para a esquerda e para a direita duas vezes... tente entender, Bom Amigo!\n(E cuidado se chamar pelo som dele no teclado.)",
  "background:#043901;color:#ffffff;font-size:15px;font-weight:bold;padding:6px 10px;border-radius:6px;",
  "",
  "color:#ffffff;font-size:12px;font-weight:600;line-height:1.6;"
)
