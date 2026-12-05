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