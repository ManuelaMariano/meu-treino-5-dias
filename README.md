# Meu Treino 5 Dias

App web para acompanhar uma ficha de musculação de cinco dias pelo celular. Pode ser instalado e continua funcionando sem internet.

Feito com auxílio do ChatGPT, para uso pessoal.

[Abrir o app](https://manuelamariano.github.io/meu-treino-5-dias/)

![Tela do treino antes e depois de marcar duas séries](docs/telas.png)

## Funcionalidades

- Cinco treinos, de segunda a sexta, com séries, repetições e descanso.
- Cronômetro de descanso que inicia ao marcar uma série.
- Barra de progresso do treino.
- Registro de carga e anotações por exercício.
- Modo curto, com os três primeiros exercícios e até duas séries de cada.
- Uso offline depois do primeiro acesso.

Os registros ficam salvos apenas no navegador do aparelho.

## Tecnologias

HTML, CSS e JavaScript puro, com `localStorage`, Service Worker e Web App Manifest.

## Como executar

```bash
git clone https://github.com/ManuelaMariano/meu-treino-5-dias.git
cd meu-treino-5-dias
python -m http.server 8000
```

Abra <http://localhost:8000>. O modo offline só é ativado em HTTPS, como na versão publicada.

## Estrutura

```text
index.html           interface, estilos e lógica
service-worker.js    cache para uso offline
manifest.json        dados de instalação
icon.svg             ícone
LEIA-ME.txt          guia de uso
```

## Próximos passos

- [ ] Separar estilos e lógica em arquivos próprios.
- [ ] Permitir editar a ficha pela interface.
- [ ] Exportar e importar os registros.

A ficha é pessoal e não substitui a orientação de um profissional.
