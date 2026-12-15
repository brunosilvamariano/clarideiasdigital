import { ArrowRight, Plus } from 'lucide-react';
import { whatsapp } from '@/lib/site';
import styles from './Faq.module.css';

const questions = [
  ['Qual solução faz mais sentido para minha empresa?', 'Começamos entendendo seu momento e seus objetivos. Um site pode fortalecer sua credibilidade; uma landing page pode apoiar uma campanha; um sistema pode resolver um processo interno. Na conversa inicial, identificamos juntos a melhor direção.'],
  ['Como funciona o orçamento?', 'A proposta considera o escopo, as funcionalidades, o conteúdo e a complexidade do projeto. Você recebe uma definição das entregas e condições antes do início do trabalho.'],
  ['Já tenho um site. Vocês podem melhorar?', 'Sim. Podemos avaliar a estrutura atual, a navegação, o desempenho e a apresentação para propor melhorias ou uma nova experiência, conforme a necessidade do seu negócio.'],
  ['O site vai funcionar no celular?', 'Sim. A interface é planejada para se adaptar a celulares, tablets e computadores, com atenção à leitura, navegação e facilidade de contato.'],
  ['Vocês também cuidam dos anúncios?', 'Sim. A Clarideias oferece gestão de Google Ads e Meta Ads. A estratégia e o investimento em mídia são definidos conforme seus objetivos. O orçamento dos anúncios é separado do serviço de gestão.'],
  ['O SEO garante aparecer em primeiro no Google?', 'Não existe garantia de posição. Trabalhamos a estrutura técnica, a organização do conteúdo e a experiência do site para criar uma base consistente. Os resultados dependem também da concorrência, do conteúdo e da continuidade da estratégia.'],
];

export function Faq() {
  return (
    <section id="duvidas" className={`section ${styles.section}`} aria-labelledby="faq-title">
      <div className="container">
        <div className={styles.heading}>
          <div><h2 id="faq-title">Ideias claras.<br /><span>Dúvidas</span> também.</h2><p>Algumas respostas para começar nossa conversa com tranquilidade.</p></div>
          <a className="text-link" href={whatsapp()} target="_blank" rel="noopener noreferrer"><span>Vamos conversar</span><ArrowRight size={20} /></a>
        </div>
        <div className={styles.list}>
          {questions.map(([question, answer], index) => (
            <details key={question} className={styles.item}>
              <summary><span className={styles.number} aria-hidden="true">0{index + 1}</span><h3>{question}</h3><Plus className={styles.plus} size={26} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
