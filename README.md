# ECO

## Galeria interativa

A página `pages/galeria.html` usa um único `<dialog>` nativo, com estilos em
`css/galeria.css` e comportamento em `js/galeria.js`, sem dependências.

Cada item é um botão `.galeria-card` com `data-gallery-item`, dentro de
`#galeria-grid`. Duplique um card existente para adicionar um item. Os dados
do modal vêm desse card, sem manter uma segunda lista em JavaScript:

- `.galeria-card-title`: título visível, também utilizado no modal. O atributo
  opcional `data-title` pode substituir o título no modal.
- `data-description`: descrição; na ausência, mostra “Descrição não informada.”.
- `data-full-src`: caminho opcional da imagem em alta resolução.
- `data-category`: Estudos, Calendário, Comunicação ou Avaliações. Alimenta
  o filtro e o texto da categoria no card e no modal.
- `data-author`, `data-date`: metadados opcionais, omitidos quando vazios.
- `alt`: descrição alternativa da imagem para leitores de tela.

Os caminhos de imagem são relativos à página HTML. O conteúdo textual é inserido
com `textContent`. Mantenha a estrutura interna do card e a classe `galeria-img`.
As fotografias são de stock do Pexels, identificadas como ilustrativas
na página. As cenas ilustram situações da rotina escolar.

O grid usa três colunas acima de 1024px, duas até 1024px e uma até 600px.
Os filtros não recarregam a página. As setas do modal percorrem circularmente
os itens do filtro ativo e são desabilitadas quando há apenas um item.
O menu móvel é controlado localmente em `js/galeria.js`.

### Verificação manual

Abra a galeria em um navegador moderno com suporte a `<dialog>` e confira:

1. Clique em cada imagem e verifique o título e a imagem ampliada sem cortes.
2. Abra também com Tab seguido de Enter ou Espaço.
3. Feche pelo X, pelo fundo e por ESC; o foco deve voltar ao acionador.
4. Use Tab e Shift+Tab com o modal aberto; o conteúdo de fundo deve ficar inerte.
5. Abra após rolar a página e feche; a posição de rolagem deve ser preservada.
6. Confira larguras de celular, tablet e desktop, além de conteúdo longo.
7. Ative a preferência de movimento reduzido e confira a ausência de transições.
8. Teste todos os filtros: Todos (6), Estudos (3) e as demais categorias (1 cada).
9. Navegue com as setas laterais e do teclado; confira a passagem do último para
   o primeiro item e o retorno ao card original após fechar.
10. Confira a abertura e o fechamento do menu móvel, inclusive por ESC.

Os títulos e descrições apresentam temas da organização escolar. Ao trocar uma foto, atualize também
o texto alternativo, os créditos, a categoria e a fonte.

## Fotografias e créditos

Fotos utilizadas sob a [licença Pexels](https://www.pexels.com/license/), que
permite uso gratuito em sites e não exige atribuição. Os créditos foram mantidos
no modal por meio de `data-author`; `data-source` registra a página original.
As pessoas retratadas não são apresentadas como integrantes ou apoiadoras do ECO.

| Tema | Fotógrafo | Fonte |
| --- | --- | --- |
| Organização dos estudos | Alena Darmel | [Pexels 7742816](https://www.pexels.com/photo/students-busy-using-laptops-in-the-classroom-7742816/) |
| Calendário acadêmico | Erika Andrade | [Pexels 28451254](https://www.pexels.com/photo/planning-and-productivity-with-a-calendar-and-pen-28451254/) |
| Comunicação escolar | RDNE Stock project | [Pexels 8419197](https://www.pexels.com/photo/a-teacher-talking-to-the-two-students-8419197/) |
| Gestão de notas | Andy Barbour | [Pexels 6684373](https://www.pexels.com/photo/a-person-marking-a-test-paper-6684373/) |
| Atividades e trabalhos em grupo | mickael ange konan | [Pexels 34526416](https://www.pexels.com/photo/engaged-students-in-a-classroom-setting-34526416/) |
| Leitura na biblioteca | Thirdman | [Pexels 8926840](https://www.pexels.com/photo/students-reading-books-in-a-library-8926840/) |

As fotos ficam em `assets/images/galeria`, com versões de 800 px para os
cards e 1600 px para o modal. A galeria carrega as fotos localmente; os links
do Pexels servem como referência de origem. Os cards usam `loading="lazy"`.
