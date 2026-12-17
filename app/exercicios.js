/* Biblioteca de exercícios — Pilates na Parede 28
   cat: aquecer | core | gluteo | postura | alongar
   foco: barriga | gluteos | coxas | bracos | costas
   evita: limitações que pedem a versão mais fácil (joelho | lombar | ombro)
   img: coloque a imagem/vídeo em app/img/<id>.webp (ou .mp4) — prompts em docs/prompts_imagens_exercicios.md */
window.EXS = [
 {id:"respiracao", nome:"Respiração na parede", cat:"aquecer", foco:["barriga","costas"], evita:[],
  passos:["Fique em pé de costas pra parede, pés a um palmo dela, joelhos levemente dobrados.","Encoste cabeça, costas e quadril na parede.","Puxe o ar pelo nariz enchendo as costelas para os lados.","Solte o ar pela boca devagar, puxando o umbigo em direção à parede."],
  erro:"Prender a respiração ou subir os ombros.", facil:"Faça sentada numa cadeira com as costas na parede."},
 {id:"rolamento", nome:"Rolamento de coluna", cat:"aquecer", foco:["costas"], evita:["lombar"],
  passos:["Costas na parede, pés afastados da parede, joelhos soltos.","Leve o queixo ao peito e vá descolando a coluna da parede, vértebra por vértebra.","Desça até onde for confortável, braços soltos.","Suba devagar, encostando a coluna de baixo pra cima."],
  erro:"Descer rápido ou travar os joelhos.", facil:"Desça só até a altura do peito."},
 {id:"rotacao", nome:"Rotação de tronco sentada", cat:"aquecer", foco:["costas","barriga"], evita:[],
  passos:["Sente no chão (ou numa almofada) com as costas na parede.","Cruze os braços no peito.","Gire o tronco para um lado soltando o ar, volte ao centro.","Alterne os lados, sempre com a coluna alta."],
  erro:"Desencostar a lombar da parede ao girar.", facil:"Faça sentada numa cadeira encostada na parede."},
 {id:"anjo", nome:"Anjo na parede", cat:"postura", foco:["costas","bracos"], evita:["ombro"],
  passos:["Costas, cabeça e quadril na parede.","Braços em W, cotovelos e costas das mãos encostando na parede.","Deslize os braços para cima até onde conseguir sem desencostar.","Desça de volta ao W apertando as escápulas."],
  erro:"Arquear a lombar para os braços subirem mais.", facil:"Faça só metade do movimento, sem forçar o ombro."},
 {id:"agachamento", nome:"Agachamento deslizando na parede", cat:"gluteo", foco:["gluteos","coxas"], evita:["joelho"],
  passos:["Costas na parede, pés na largura do quadril, um passo à frente.","Deslize as costas para baixo dobrando os joelhos.","Desça até onde for confortável (no máximo coxas paralelas ao chão).","Empurre o chão com os calcanhares e suba."],
  erro:"Joelhos passando muito da ponta dos pés ou caindo para dentro.", facil:"Desça só um palmo."},
 {id:"cadeira", nome:"Cadeirinha isométrica", cat:"gluteo", foco:["coxas","gluteos"], evita:["joelho"],
  passos:["Costas na parede, desça como se fosse sentar numa cadeira.","Joelhos alinhados com os tornozelos.","Fique parada respirando, barriga firme.","Suba devagar quando o tempo acabar."],
  erro:"Prender a respiração.", facil:"Fique mais alta, com os joelhos pouco dobrados."},
 {id:"ponte", nome:"Ponte com pés na parede", cat:"gluteo", foco:["gluteos","barriga"], evita:["lombar"],
  passos:["Deite de barriga pra cima, pés apoiados na parede, joelhos a 90°.","Solte o ar e eleve o quadril empurrando os pés contra a parede.","Aperte o glúteo lá em cima por 2 segundos.","Desça a coluna devagar até o chão."],
  erro:"Subir arqueando a lombar em vez de usar o glúteo.", facil:"Suba só alguns centímetros."},
 {id:"marcha_ponte", nome:"Ponte com marcha", cat:"gluteo", foco:["gluteos","barriga"], evita:["lombar"],
  passos:["Suba na ponte com os pés na parede.","Mantendo o quadril alto, tire um pé da parede por 2 segundos.","Volte e troque o pé.","O quadril não pode cair para o lado."],
  erro:"Deixar o quadril balançar.", facil:"Faça a ponte simples."},
 {id:"prancha", nome:"Prancha em pé na parede", cat:"core", foco:["barriga","bracos"], evita:["ombro"],
  passos:["De frente para a parede, antebraços apoiados na altura dos ombros.","Dê passos para trás até o corpo ficar inclinado e reto.","Puxe o umbigo para dentro e aperte o glúteo.","Segure respirando."],
  erro:"Quadril para trás ou barriga caindo.", facil:"Fique mais perto da parede, com as mãos em vez dos antebraços."},
 {id:"prancha_toque", nome:"Prancha com toque no ombro", cat:"core", foco:["barriga","bracos"], evita:["ombro"],
  passos:["Mãos na parede na altura do peito, corpo inclinado e reto.","Tire uma mão e toque o ombro oposto.","Volte e troque.","O quadril não gira."],
  erro:"Girar o tronco a cada toque.", facil:"Fique mais perto da parede."},
 {id:"flexao", nome:"Flexão na parede", cat:"postura", foco:["bracos","costas"], evita:["ombro"],
  passos:["Mãos na parede um pouco mais abertas que os ombros.","Corpo reto, pés afastados da parede.","Dobre os cotovelos levando o peito até a parede.","Empurre e volte."],
  erro:"Cotovelos muito abertos para os lados.", facil:"Fique mais perto da parede."},
 {id:"deadbug", nome:"Dead bug com pés na parede", cat:"core", foco:["barriga"], evita:[],
  passos:["Deitada, quadril perto da parede, pés na parede com joelhos a 90°.","Braços esticados para o teto.","Solte o ar e leve um braço para trás da cabeça, sem tirar a lombar do chão.","Volte e troque o braço."],
  erro:"Lombar descolando do chão.", facil:"Mova o braço só até a metade."},
 {id:"toe_tap", nome:"Toque de pé alternado", cat:"core", foco:["barriga"], evita:["lombar"],
  passos:["Deitada, pés na parede, joelhos a 90°.","Tire um pé da parede e leve a ponta até o chão, devagar.","Volte o pé para a parede.","Alterne, sempre com a barriga firme."],
  erro:"Arquear as costas quando o pé desce.", facil:"Desça o pé só um pouco."},
 {id:"concha", nome:"Concha de lado", cat:"gluteo", foco:["gluteos"], evita:[],
  passos:["Deite de lado com as costas encostadas na parede, joelhos dobrados.","Pés juntos, abra o joelho de cima como uma concha.","A pélvis não rola para trás.","Feche devagar. Faça metade do tempo de cada lado."],
  erro:"Girar o quadril para abrir mais.", facil:"Abra menos."},
 {id:"chute_tras", nome:"Chute para trás com apoio", cat:"gluteo", foco:["gluteos"], evita:["lombar"],
  passos:["De frente para a parede, mãos apoiadas.","Leve uma perna esticada para trás, apertando o glúteo.","Volte sem encostar o pé no chão.","Metade do tempo de cada lado."],
  erro:"Arquear a lombar para subir mais.", facil:"Movimento menor, joelho levemente dobrado."},
 {id:"abducao", nome:"Abertura lateral em pé", cat:"gluteo", foco:["gluteos","coxas"], evita:[],
  passos:["De lado para a parede, uma mão apoiada.","Leve a perna de fora para o lado, esticada.","Tronco reto, não incline.","Metade do tempo de cada lado."],
  erro:"Inclinar o tronco para o lado oposto.", facil:"Abra só um pouco."},
 {id:"panturrilha", nome:"Elevação de calcanhar", cat:"gluteo", foco:["coxas"], evita:[],
  passos:["De frente para a parede, mãos apoiadas.","Suba na ponta dos pés devagar.","Segure 1 segundo lá em cima.","Desça controlando."],
  erro:"Deixar o tornozelo cair para fora.", facil:"Suba menos."},
 {id:"avanco", nome:"Avanço com apoio", cat:"gluteo", foco:["coxas","gluteos"], evita:["joelho"],
  passos:["De lado para a parede, mão apoiada, um pé à frente e outro atrás.","Desça o joelho de trás em direção ao chão.","Tronco reto, joelho da frente alinhado com o pé.","Suba. Metade do tempo de cada lado."],
  erro:"Joelho da frente caindo para dentro.", facil:"Desça só um palmo."},
 {id:"perdigueiro", nome:"Perdigueiro (4 apoios)", cat:"core", foco:["barriga","costas"], evita:["joelho"],
  passos:["Em quatro apoios, mãos sob os ombros, joelhos sob o quadril.","Estique um braço à frente e a perna oposta para trás.","Segure 2 segundos com a barriga firme.","Volte e troque."],
  erro:"Girar o quadril ou arquear as costas.", facil:"Estique só o braço ou só a perna."},
 {id:"gato", nome:"Gato e vaca", cat:"alongar", foco:["costas"], evita:["joelho"],
  passos:["Em quatro apoios.","Solte o ar arredondando as costas (gato).","Puxe o ar afundando levemente a coluna e olhando à frente (vaca).","Movimento lento, junto com a respiração."],
  erro:"Fazer rápido.", facil:"Faça em pé, mãos apoiadas na parede."},
 {id:"lateral", nome:"Alongamento lateral na parede", cat:"alongar", foco:["costas","barriga"], evita:[],
  passos:["De lado para a parede, mão de dentro apoiada.","Leve o braço de fora por cima da cabeça.","Incline o tronco em direção à parede.","Respire fundo. Metade do tempo de cada lado."],
  erro:"Girar o tronco para a frente.", facil:"Braço de fora na cintura."},
 {id:"peito", nome:"Alongamento de peito", cat:"alongar", foco:["costas","bracos"], evita:["ombro"],
  passos:["De lado para a parede, palma e antebraço na parede na altura do ombro.","Gire o corpo devagar para o lado oposto.","Sinta abrir a frente do ombro.","Metade do tempo de cada lado."],
  erro:"Forçar até doer.", facil:"Braço mais baixo."},
 {id:"pernas_parede", nome:"Pernas na parede", cat:"alongar", foco:["coxas","costas"], evita:[],
  passos:["Deite com o quadril perto da parede e suba as pernas apoiadas nela.","Braços soltos ao lado do corpo.","Respire devagar.","Para alongar mais, abra as pernas em V."],
  erro:"Forçar o quadril colado na parede se puxa demais.", facil:"Afaste o quadril um palmo da parede."},
 {id:"crianca", nome:"Postura da criança", cat:"alongar", foco:["costas"], evita:["joelho"],
  passos:["Ajoelhada, sente nos calcanhares.","Leve o tronco à frente com os braços esticados.","Testa no chão ou numa almofada.","Respire nas costas."],
  erro:"Prender a respiração.", facil:"Almofada entre o quadril e os calcanhares."},
 {id:"posterior", nome:"Alongamento de posterior", cat:"alongar", foco:["coxas"], evita:[],
  passos:["Deitada, uma perna apoiada na parede, a outra no chão.","Aproxime o quadril da parede até sentir alongar atrás da coxa.","Joelho levemente solto.","Metade do tempo de cada lado."],
  erro:"Travar o joelho e puxar demais.", facil:"Afaste mais o quadril da parede."}
];
/* Substituições quando a pessoa marca limitação */
window.SUBST = { joelho:["ponte","concha","abducao","prancha","deadbug"], lombar:["deadbug","concha","abducao","prancha","respiracao"], ombro:["agachamento","ponte","concha","deadbug","abducao"] };

/* Pilates facial (order bump 1) */
window.FACIAL = [
 {nome:"Aquecimento com respiração", seg:40, txt:"Sentada, ombros relaxados. Respire fundo 5 vezes soltando o ar pela boca e relaxando a mandíbula."},
 {nome:"Testa lisa", seg:40, txt:"Apoie as pontas dos dedos acima das sobrancelhas. Tente levantar as sobrancelhas enquanto os dedos seguram a pele. 2 segundos e solte."},
 {nome:"Olhar firme", seg:40, txt:"Indicadores no canto externo dos olhos, sem puxar. Aperte os olhos devagar e solte. Ajuda a relaxar a região."},
 {nome:"Bochecha de balão", seg:40, txt:"Encha as bochechas de ar e passe o ar de um lado para o outro, devagar."},
 {nome:"Sorriso com resistência", seg:40, txt:"Sorria com a boca fechada, puxando os cantos para cima. Segure 3 segundos e relaxe."},
 {nome:"Pescoço e queixo", seg:40, txt:"Olhe para o teto e faça um biquinho como se fosse beijar o teto. 3 segundos e volte."},
 {nome:"Massagem de fechamento", seg:60, txt:"Com as pontas dos dedos, faça movimentos circulares leves do queixo até as têmporas, de baixo para cima."}
];
/* Sono leve (order bump 2) */
window.SONO = [
 {nome:"Respiração 4-6", seg:60, txt:"Deitada, puxe o ar contando 4 e solte contando 6. Repita até o tempo acabar."},
 {nome:"Pernas na parede", seg:90, txt:"Quadril perto da parede, pernas apoiadas nela. Braços soltos e olhos fechados."},
 {nome:"Joelhos ao peito", seg:45, txt:"Abrace os joelhos e balance devagar de um lado para o outro."},
 {nome:"Torção deitada", seg:60, txt:"Joelhos dobrados, deixe as pernas caírem para um lado e olhe para o outro. Metade do tempo de cada lado."},
 {nome:"Borboleta deitada", seg:45, txt:"Solas dos pés juntas e joelhos abertos. Mãos na barriga, respirando devagar."},
 {nome:"Relaxamento final", seg:60, txt:"Corpo solto. Vá relaxando dos pés à cabeça, uma parte por vez."}
];
/* Barriga e Cintura 7 min (order bump) */
window.BARRIGA = [
 {id:"respiracao", seg:40},
 {id:"prancha", seg:40},
 {livre:{nome:"Abdominal curto com pés na parede", txt:"Deitada, joelhos dobrados e pés apoiados na parede. Mãos atrás da cabeça, sem puxar o pescoço. Solte o ar e tire só os ombros do chão, devagar. Volte e repita. Mais fácil: mãos no peito e subida bem curta."}, seg:40},
 {id:"deadbug", seg:45},
 {id:"toe_tap", seg:40},
 {livre:{nome:"Torção de cintura em pé", txt:"Em pé, de lado para a parede, a um braço de distância. Gire o tronco e encoste as duas mãos na parede, com o quadril parado e a barriga firme. Volte devagar. Metade do tempo para cada lado."}, seg:40},
 {id:"prancha_toque", seg:40},
 {id:"ponte", seg:40},
 {id:"lateral", seg:40}
];
/* Costas e Pescoço Leves 7 min (order bump) */
window.COSTAS = [
 {id:"respiracao", seg:40},
 {id:"rolamento", seg:45},
 {id:"gato", seg:45},
 {id:"anjo", seg:45},
 {livre:{nome:"Queixo para trás na parede", txt:"Costas e cabeça encostadas na parede. Leve o queixo um pouco para trás, como se fizesse um queixo duplo, sem tirar a cabeça da parede. Segure 3 segundos e solte. Sem forçar."}, seg:40},
 {livre:{nome:"Círculos de ombro", txt:"Em pé ou sentada, braços soltos. Faça círculos grandes e lentos com os ombros, para trás. Na metade do tempo, inverta para a frente."}, seg:40},
 {id:"peito", seg:40},
 {id:"crianca", seg:60}
];
