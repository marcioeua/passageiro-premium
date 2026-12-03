# Passageiro Premium — instruções do projeto

Blog de viagens em Astro, monetizado com Google AdSense. Domínio: https://www.passageiropremium.com (Vercel). Nicho: viagens premium pagando menos (milhas, pontos, salas VIP, classe executiva, hotéis, destinos). Todo conteúdo em português do Brasil.

## Títulos: Técnica das 4 Camadas (obrigatória em todo post novo)

As 4 camadas são quatro partes do ASSUNTO do título, em sequência, e cada camada afunila a anterior:

- Camada 1: o assunto amplo (ex.: passagens)
- Camada 2: um tipo ou característica desse assunto (ex.: em classe executiva)
- Camada 3: para quem ou para quê (ex.: com milhas)
- Camada 4: um recorte ainda menor desse público ou situação (ex.: para a Europa)

Exemplos corretos:

- 1> COMIDA 2> VEGANA 3> PARA CACHORRO 4> IDOSO → Receitas de Comida Vegana para Cachorro Idoso
- 1> VESTIDOS DE FESTA 2> PARA CASAMENTO 3> NO INVERNO 4> PARA MADRINHAS → Vestidos de Festa para Casamento no Inverno para Madrinhas
- 1> ADESTRAMENTO 2> DE OBEDIÊNCIA 3> PARA CACHORRO 4> FILHOTE → Como Fazer Adestramento de Obediência para Cachorro Filhote
- 1> PONTOS 2> DO ALL ACCOR 3> COM BÔNUS DA LIVELO 4> PARA HOSPEDAGEM GRÁTIS → Como Juntar Pontos do ALL Accor com Bônus da Livelo para Hospedagem Grátis

Regras obrigatórias:

1. O verbo ou expressão de abertura (Como Fazer, Como Escolher, Melhores, Guia de, Receitas de) NÃO é camada. As 4 camadas são só o assunto que vem depois.
2. Cada camada afunila a anterior, formando uma única cadeia: assunto amplo → tipo → para quem → recorte menor. Deve ficar claro que é um assunto só, cada vez mais específico.
3. Não juntar ideias soltas que não afunilam umas às outras. Errado: "Destinos de Inverno para Ver Neve e Aproveitar Gastronomia em Família" (três assuntos paralelos).
4. Não repetir a mesma ideia com outras palavras. Errado: "Como Pescar um Salmão Rosa: Dicas de Pesca que Vão te Ajudar a Capturar um Salmão Rosa".
5. Nunca usar dois pontos (:) nos títulos.
6. O título precisa soar natural, como uma busca real no Google.

Ao propor um título, mostrar a decomposição (1> … 2> … 3> … 4> …) antes do título final.

Processo de criação em três etapas, uma de cada vez, sem pular nenhuma. Etapas: *ainda não enviadas pelo autor — pedir antes de usar o processo completo.*

## Padrão dos posts (quando o prompt do autor não disser outra coisa)

- **Mínimo de 1.500 palavras** por artigo novo.
- Arquivos em `src/content/blog/` (`.md`, ou `.mdx` quando usar componentes como `AccorCalculator`).
- Frontmatter: `title` (4 camadas), `description` (até ~155 caracteres), `pubDate`, `heroImage`, `category` (milhas | destinos | cartoes | salas-vip | dicas), `tags`.
- Pesquisar dados atuais na web; quando um dado não for confirmado em fonte oficial, usar linguagem cautelosa e incluir aviso no fim do post. Listar as fontes para o autor na resposta.
- **Não incluir seção de conclusão** (nada de "## Conclusão" ou parágrafo de fechamento resumindo o artigo). O post termina nas perguntas frequentes, seguidas do aviso em itálico sobre a data das informações.
- Rodar `npx astro build` antes de publicar; publicar com push para `main` (a Vercel faz o deploy automático).

## Fotos

- **Todo post tem 2 fotos boas dentro do texto**, exceto o post de Boston (`pontos-turisticos-boston-familia-verao-2027`), que tem espaços `PhotoSlot` para as fotos do próprio autor.
- As fotos vêm do **Wikimedia Commons**, só com licença livre (CC BY, CC BY-SA, CC0 ou domínio público), e entram com o componente `Figure` (`src`, `alt`, `credit`, `license`, `source`), que mostra o crédito do autor e a licença, como as licenças exigem.
- Fluxo com os scripts de `scripts/fotos/` (rodar a partir de uma pasta de trabalho no scratchpad):
  1. `python3 scripts/fotos/batch.py <nome> "<busca A>" "<busca B>"`: gera uma prancha `img/<nome>/all.jpg` com as candidatas numeradas. Ver a prancha antes de escolher; descartar fotos com dados pessoais (nomes em cartões, documentos) ou que não mostrem o que o texto diz.
  2. `python3 scripts/fotos/pick.py img/<nome>/q0 <índice> <slug> <arquivo> "<legenda>" >> f.txt`: baixa, redimensiona, remove metadados e imprime o `<Figure>`.
  3. `python3 scripts/fotos/apply.py <slug> f.txt "<título da seção 1>" "<título da seção 2>"`: coloca as 2 fotos depois do primeiro parágrafo de cada seção.
- O ambiente da nuvem precisa liberar commons.wikimedia.org, upload.wikimedia.org e thumb.wikimedia.org. O Commons limita buscas em paralelo: rode uma de cada vez.
- `PhotoSlot` (só no post de Boston): sem `src`, o espaço fica oculto e aparece com `?fotos` no endereço. Quando o autor mandar uma foto, prepare-a com `python3 scripts/preparar-foto.py <original> public/fotos/<slug>/<nome>.jpg` e preencha `src`, `alt` e, se quiser, `caption`.

## Tarefas pendentes

Lote de 40 artigos novos (8 por categoria), pausado a pedido do autor em dezembro de 2026. Feitos: os 8 de **Milhas**. Faltam 32, todos com 4 camadas, mínimo de 1.500 palavras, 2 fotos do Commons, perguntas frequentes, aviso final e sem conclusão:

- **Destinos:** Roteiro de 7 Dias em Nova York para Quem Vai pela Primeira Vez; Melhores Passeios em Miami com Crianças nas Férias de Julho; Roteiro de 5 Dias em Paris para Casais em Lua de Mel; Melhores Estações de Esqui perto de Santiago para Brasileiros Iniciantes; Roteiro de 4 Dias em Buenos Aires para Casais; Melhores Passeios em Gramado no Natal Luz com Crianças; Como Planejar uma Viagem para Fernando de Noronha com Milhas na Baixa Temporada; Melhores Resorts All Inclusive em Cancún para Famílias com Crianças. (Fotos já pesquisadas em parte; o Commons limita buscas seguidas.)
- **Cartões:** Melhores Cartões de Crédito sem Anuidade para Acumular Pontos na Livelo; Melhores Cartões de Crédito com Acesso Ilimitado a Salas VIP para Viajantes Frequentes; Benefícios do Cartão Visa Infinite para Quem Viaja para o Exterior; Como Funciona o Seguro Viagem do Cartão de Crédito para Viagens Internacionais em Família; Como Pedir Aumento de Limite no Cartão de Crédito antes de uma Viagem Internacional; Como Escolher entre Cashback e Pontos no Cartão de Crédito para Quem Viaja Pouco; Melhores Contas Globais com Cartão de Débito para Usar na Europa; Como Acumular Pontos no Cartão de Crédito com Contas do Dia a Dia.
- **Salas VIP:** Como Usar o Priority Pass em Aeroportos dos Estados Unidos com Acompanhantes; Melhores Salas VIP do Aeroporto de Lisboa para Conexões na Europa; Melhores Salas VIP do Aeroporto de Miami para Quem Volta ao Brasil; Salas VIP no Aeroporto de Orlando para Famílias com Crianças; Salas VIP do Aeroporto de Viracopos para Quem Voa de Azul para o Exterior; Salas VIP do Aeroporto de Santiago do Chile para Quem Vai às Estações de Esqui; Como Entrar em Salas VIP Voando na Classe Econômica em Voos Internacionais; Como Comprar Acesso Avulso a Salas VIP em Aeroportos do Brasil.
- **Dicas:** Como Montar a Mala de Mão para Voo Internacional Longo com Crianças Pequenas; Como Evitar o Jet Lag em Viagens para a Europa com Crianças; Como Usar Internet no Celular nos Estados Unidos com eSIM; Como Alugar Carro em Orlando para Viagem em Família com Crianças; Quanto Levar de Dinheiro em Espécie para Viagem aos Estados Unidos; Como Despachar Bagagem em Voos Internacionais com Conexão nos Estados Unidos; Como Passar pela Imigração Americana com Crianças sem Estresse; Como Encontrar Passagens Aéreas Baratas para a Europa na Alta Temporada.
