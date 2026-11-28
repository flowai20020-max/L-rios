# LÍRIOS PARA O MEU DELÍRIO

Experiência romântica, mobile-first e pronta para ser publicada por QR Code. O fluxo é intencionalmente simples: a pessoa abre a página, toca no lírio, assiste ao vídeo e acompanha o poema.

## O que está pronto

- **Abertura com lírio clicável:** tela inteira, fotografia floral de fundo e flor PNG transparente criada para esta composição.
- **Vídeo incorporado:** o vídeo não listado do YouTube já está ligado ao player oficial. Ele só é carregado depois do toque no lírio. A reprodução começa quando a pessoa aperta Play no próprio player.
- **Poema completo:** o texto original salvo em `assets/data/poema.txt` foi mantido integralmente, sem cortes ou reescrita.
- **Leitura acompanhando o vídeo:** em telas maiores, vídeo e poema ficam lado a lado. No celular, o player permanece preso no alto enquanto a pessoa percorre o poema.
- **Lembrança Fire Bots:** o helicóptero PNG transparente enviado nesta conversa aparece com uma flutuação suave em CSS.
- **Galeria opcional:** a seção só aparece quando forem adicionadas fotos reais. Não há imagens genéricas simulando lembranças.
- **Visual leve:** sem Three.js, bibliotecas externas de interface, fontes remotas, painel administrativo ou servidor de banco de dados. O único conteúdo externo é o player oficial do YouTube.
- **Acessibilidade básica:** texto alternativo nas imagens, foco visível, layout responsivo e respeito à preferência de movimento reduzido do aparelho.

## Abrir no Termux (Samsung / Android)

Com o arquivo `lirios.zip` dentro de Downloads, execute este bloco:

```bash
clear
cd ~/storage/shared/Download
unzip -o lirios.zip -d lirios
cd lirios/lirios
chmod +x iniciar_termux.sh parar_termux.sh
bash iniciar_termux.sh
```

O script inicia o servidor local e tenta abrir o Chrome automaticamente. Caso isso não aconteça, abra o navegador e acesse:

**http://127.0.0.1:8765**

Para encerrar o servidor:

```bash
cd ~/storage/shared/Download/lirios/lirios
bash parar_termux.sh
```

O endereço `127.0.0.1` funciona apenas no próprio aparelho. Para abrir por QR Code em outro celular, primeiro será necessário hospedar a pasta em um serviço web e usar o endereço público gerado.

## Adicionar fotografias reais à galeria

1. Coloque as imagens escolhidas em `assets/images/galeria/`.
2. Abra `assets/js/gallery.js`.
3. Adicione cada foto à lista `window.LIRIOS_GALLERY`, seguindo este formato:

```js
window.LIRIOS_GALLERY = [
  { src: "assets/images/galeria/foto-01.webp", alt: "Uma lembrança nossa", caption: "" },
  { src: "assets/images/galeria/foto-02.jpg", alt: "Outro momento especial", caption: "" }
];
```

4. Salve e hospede novamente a pasta atualizada.

A galeria aceita até 12 imagens. Enquanto a lista estiver vazia, a seção fica escondida para não mostrar espaços vazios.

## Observações importantes

- O vídeo está hospedado no YouTube como **Não listado**. O player precisa de internet para carregar e reproduzir o vídeo.
- O site e as imagens locais podem abrir sem internet depois de extraídos, mas o vídeo não.
- A opção `playsinline=1` pede reprodução dentro da página em navegadores móveis compatíveis. O comportamento final também depende do navegador e do próprio YouTube.
- Não há reprodução automática com som: a pessoa escolhe apertar Play no player.
- A animação do lírio e do helicóptero usa apenas transformações CSS discretas. A fluidez real ainda depende do navegador, do aparelho e da carga de outras aplicações.
- Não existe painel ADM, coleta de dados, envio automático de fotos ou armazenamento remoto de galeria.

## Estrutura

```text
lirios/
├── index.html
├── README.md
├── iniciar_termux.sh
├── parar_termux.sh
└── assets/
    ├── css/style.css
    ├── data/poema.txt
    ├── images/
    │   ├── favicon.svg
    │   ├── helicoptero-firebots.png
    │   ├── lirio-principal.png
    │   ├── lirios-fundo.webp
    │   └── galeria/
    └── js/
        ├── app.js
        └── gallery.js
```
