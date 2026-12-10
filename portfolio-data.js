/* Lista de projetos do portfólio da G2 Tech (copiada do site original).
   Os dois modelos leem este arquivo; para incluir um projeto, edite só aqui. */
/* ===== COMO ADICIONAR UM PROJETO =====
   Copie um bloco de PORTFOLIO e edite. Campos:
   type: 'web' (HTML/3D), 'app' (iOS/Android) ou 'bot' (chatbot n8n)
   title, desc, tags (lista), platforms (ex.: ['iOS','Android'])
   demo: {src:'projetos/meu-projeto.html'} (arquivo na hospedagem, ou URL de um chat/webchat)
         ou {html:'<!doctype html>...'} (HTML pequeno embutido aqui)
   links: [{label:'App Store', url:'https://...'}]
   Apague a linha  ex:true  quando o projeto for real. */
window.PORTFOLIO=[
{type:'dados',img:'portfolio/bi-capa.jpg',title:'BI de gestão para redes com várias unidades',desc:'Receita, funil comercial, retenção e financeiro de 8 unidades em uma tela só, com filtros por unidade e período. Demonstração interativa aplicada a uma rede de academias, com dados fictícios.',tags:['BI','Dashboard','Dados'],platforms:['BI','Dashboard'],demo:{src:'portfolio/bi-rede-academias/'},links:[{label:'Quero um BI assim',url:'#contato'}]},
{type:'web',title:'Silvani Cortinas e Persianas',desc:'Landing page para cliente do segmento de cortinas e persianas, com simulador 3D interativo de tecidos e incidência solar e automação integrada à Alexa. Clique no print para navegar no site publicado.',tags:['Landing page','Simulador 3D','Alexa'],platforms:['Landing page','Cliente'],img:'portfolio/silvani-capa.jpg',url:'https://silvanipersianas.netlify.app/',links:[{label:'Visitar o site',url:'https://silvanipersianas.netlify.app/'}]},
{type:'bot',title:'Atendimento automático com fluxos inteligentes',desc:'Simulação interativa: WhatsApp, Instagram e site respondidos por um agente de IA com fluxo personalizado no n8n, qualificando o cliente, centralizando os dados recebidos e acionando a equipe com resumo pronto.',tags:['n8n','Chatbot','Automação'],platforms:['n8n','Chatbot'],img:'portfolio/chat-automatico-capa.jpg',demo:{src:'portfolio/chat-automatico-n8n/'},links:[{label:'Quero um fluxo assim',url:'#contato'}]},
{type:'web',img:'portfolio/configurador-capa.jpg',title:'Configurador de produto 3D',desc:'O cliente gira o produto em 3D, troca cor, acabamento e tampa e vê o próprio nome gravado em tempo real. O mesmo formato serve para qualquer produto de uma loja virtual.',tags:['WebGL','3D'],platforms:['Web','3D'],demo:{src:'portfolio/configurador-3d/'},links:[{label:'Quero um configurador assim',url:'#contato'}]},
{type:'web',img:'portfolio/particulas-capa.jpg',title:'Logo em partículas',desc:'Milhares de pontos formam a marca, fogem do mouse e se transformam em globo, gráfico e nome. Uma abertura de site que faz o visitante parar para brincar.',tags:['Canvas','Interativo'],platforms:['Web','Interativo'],demo:{src:'portfolio/logo-particulas/'},links:[{label:'Quero na minha marca',url:'#contato'}]},
{type:'app',ex:true,title:'Aplicativo mobile',desc:'Espaço para um app publicado para iPhone e Android, com links das lojas.',tags:['Mobile'],platforms:['iOS','Android'],links:[]},
];

window.PF_LBL={dados:'Dados e BI',web:'Web e 3D',app:'Apps mobile',bot:'Chatbots n8n'};
window.PF_COV={dados:'BI',web:'3D',app:'APP',bot:'n8n'};
