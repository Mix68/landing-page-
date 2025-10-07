import { useState, useEffect } from 'react';
import { ShoppingCart, Shield, Truck, Award, ChevronDown } from 'lucide-react';

function App() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const endDate = new Date('2025-12-31T23:59:59');
      const now = new Date();
      const difference = endDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const products = [
    {
      name: 'Cadeira de Praia Confortável',
      description: 'Desfrute do máximo conforto e praticidade com a nossa cadeira de praia ultra leve e dobrável. Ideal para você relaxar por horas enquanto aproveita o sol!',
      benefits: [
        'Leve e fácil de transportar',
        'Estrutura resistente e durável',
        'Design ergonômico para mais conforto'
      ],
      price: 'R$ 199,90',
      oldPrice: 'R$ 249,90'
    },
    {
      name: 'Guarda-Sol Resistente',
      description: 'Proteja-se do sol com estilo! Nosso guarda-sol de alta qualidade oferece ampla cobertura e resistência ao vento, perfeito para sua experiência na praia.',
      benefits: [
        'Tecido com proteção UV',
        'Estrutura resistente ao vento',
        'Fácil de montar e desmontar'
      ],
      price: 'R$ 159,90',
      oldPrice: 'R$ 199,90'
    },
    {
      name: 'Bolsa Térmica',
      description: 'Mantenha suas bebidas e alimentos gelados por horas com a nossa bolsa térmica de alta capacidade. Ideal para longos dias na praia!',
      benefits: [
        'Isolamento térmico de longa duração',
        'Design espaçoso e funcional',
        'Ideal para transportar alimentos e bebidas de forma segura'
      ],
      price: 'R$ 89,90',
      oldPrice: 'R$ 112,90'
    }
  ];

  const testimonials = [
    {
      text: 'Esses produtos me ajudaram a aproveitar a praia de maneira muito mais confortável! A cadeira é incrível, e o guarda-sol realmente aguenta o vento.',
      author: 'João',
      location: 'Rio de Janeiro'
    },
    {
      text: 'O conjunto é perfeito! A bolsa térmica mantém minhas bebidas geladas por horas, e o preço foi uma surpresa boa.',
      author: 'Maria',
      location: 'São Paulo'
    },
    {
      text: 'Melhor compra que fiz! Todos os produtos são de ótima qualidade e o conjunto sai muito mais em conta.',
      author: 'Carlos',
      location: 'Salvador'
    }
  ];

  const faqs = [
    {
      question: 'Qual é o prazo de entrega?',
      answer: 'O prazo de entrega varia de 5 a 15 dias úteis, dependendo da sua região. Para regiões metropolitanas, a entrega é mais rápida.'
    },
    {
      question: 'Posso trocar o produto?',
      answer: 'Sim! Você tem até 30 dias para solicitar a troca ou devolução do produto, sem qualquer custo adicional.'
    },
    {
      question: 'O que está incluído na promoção?',
      answer: '20% de desconto em todos os produtos + frete grátis para todo o Brasil. A promoção é válida até 31 de dezembro.'
    },
    {
      question: 'Como funciona o pagamento e a segurança da compra?',
      answer: 'Aceitamos cartão de crédito, boleto e PIX. Todos os pagamentos são processados com segurança máxima e criptografia de dados.'
    }
  ];

  const scrollToCTA = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-blue-50">
      {/* Fixed CTA Button */}
      <a
        href="https://digitalstore23.pay.yampi.com.br/r/G1VU9G9QUD"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full shadow-2xl font-bold text-lg z-50 flex items-center gap-2 transition-transform hover:scale-105 animate-pulse"
      >
        <ShoppingCart className="w-6 h-6" />
        Comprar Agora
      </a>

      {/* Header */}
      <header className="bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-600 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-lg">
            Promoção Imperdível de Fim de Ano: Conjunto Completo de Praia com Desconto Exclusivo!
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold mb-8 bg-orange-500 inline-block px-8 py-4 rounded-lg shadow-xl">
            Compre os 3 Produtos Essenciais para a Praia por Apenas R$157,00! (Antes R$250,00)
          </h2>

          {/* Countdown Timer */}
          <div className="flex justify-center gap-4 md:gap-8 mt-8">
            <div className="bg-white text-blue-600 rounded-lg p-4 shadow-lg">
              <div className="text-3xl md:text-4xl font-bold">{timeLeft.days}</div>
              <div className="text-sm md:text-base">Dias</div>
            </div>
            <div className="bg-white text-blue-600 rounded-lg p-4 shadow-lg">
              <div className="text-3xl md:text-4xl font-bold">{timeLeft.hours}</div>
              <div className="text-sm md:text-base">Horas</div>
            </div>
            <div className="bg-white text-blue-600 rounded-lg p-4 shadow-lg">
              <div className="text-3xl md:text-4xl font-bold">{timeLeft.minutes}</div>
              <div className="text-sm md:text-base">Minutos</div>
            </div>
            <div className="bg-white text-blue-600 rounded-lg p-4 shadow-lg">
              <div className="text-3xl md:text-4xl font-bold">{timeLeft.seconds}</div>
              <div className="text-sm md:text-base">Segundos</div>
            </div>
          </div>

          <a
            href="https://digitalstore23.pay.yampi.com.br/r/G1VU9G9QUD"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 bg-orange-500 hover:bg-orange-600 text-white px-12 py-5 rounded-full text-xl font-bold shadow-2xl transition-transform hover:scale-105 flex items-center gap-3 mx-auto"
          >
            <ShoppingCart className="w-7 h-7" />
            Garanta o Seu Conjunto de Praia Agora por Apenas R$157,00!
          </a>
        </div>
      </header>

      {/* Bundle Offer Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="p-8 md:p-12">
              <div className="inline-block bg-red-500 text-white px-4 py-2 rounded-full font-bold text-sm mb-4">
                OFERTA ESPECIAL DE FIM DE ANO
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                Conjunto Completo de Praia
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Aproveite a promoção de fim de ano e garanta o conjunto completo de praia com os 3 itens essenciais: cadeira de praia, guarda-sol e bolsa térmica. Um combo perfeito para aproveitar os dias de sol com conforto, praticidade e estilo!
              </p>

              <div className="mb-8">
                <div className="flex items-baseline gap-4 mb-2">
                  <span className="text-gray-400 line-through text-2xl">R$ 250,00</span>
                  <span className="bg-green-500 text-white px-3 py-1 rounded-lg font-bold text-sm">37% OFF</span>
                </div>
                <div className="text-6xl font-bold text-orange-500 mb-2">R$ 157,00</div>
                <p className="text-gray-600 text-lg">no conjunto completo com 3 produtos</p>
              </div>

              <div className="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-4 mb-6">
                <p className="text-yellow-800 font-semibold text-center">
                  ⚡ Essa oferta incrível só é válida até 31 de dezembro, ou enquanto durarem os estoques!
                </p>
              </div>

              <a
                href="https://digitalstore23.pay.yampi.com.br/r/G1VU9G9QUD"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-5 rounded-xl text-xl font-bold shadow-xl transition-transform hover:scale-105 flex items-center justify-center gap-3"
              >
                <ShoppingCart className="w-7 h-7" />
                Comprar Conjunto Agora
              </a>
            </div>

            <div className="relative h-full min-h-[400px]">
              <img
                src="/imagem do produto.jpg"
                alt="Conjunto completo de praia"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products Details Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-4">
          O Que Está Incluído no Conjunto?
        </h2>
        <p className="text-xl text-center text-gray-600 mb-12">3 produtos essenciais para sua praia perfeita</p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
            <div className="h-48 bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
              <div className="text-white text-6xl">🪑</div>
            </div>
            <div className="p-6">
              <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold inline-block mb-3">
                Produto 1
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Cadeira de Praia Confortável</h3>
              <p className="text-gray-600 leading-relaxed">
                A cadeira de praia perfeita para você relaxar. Leve, confortável e fácil de carregar, ideal para qualquer dia na praia.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
            <div className="h-48 bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
              <div className="text-white text-6xl">⛱️</div>
            </div>
            <div className="p-6">
              <div className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-semibold inline-block mb-3">
                Produto 2
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Guarda-Sol Resistente</h3>
              <p className="text-gray-600 leading-relaxed">
                Proteja-se do sol com o nosso guarda-sol de alta resistência. Perfeito para garantir sombra e frescor em dias quentes.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
            <div className="h-48 bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
              <div className="text-white text-6xl">🧊</div>
            </div>
            <div className="p-6">
              <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold inline-block mb-3">
                Produto 3
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Bolsa Térmica</h3>
              <p className="text-gray-600 leading-relaxed">
                Mantenha suas bebidas e lanches frescos o dia inteiro com nossa bolsa térmica espaçosa e prática.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Economize R$ 93,00 no Conjunto Completo!
          </h2>
          <p className="text-xl md:text-2xl mb-8">
            Só até 31 de Dezembro! Aproveite enquanto o estoque durar e garanta os 3 produtos essenciais para sua próxima viagem à praia por um preço incrível!
          </p>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="bg-white bg-opacity-20 backdrop-blur rounded-xl p-6">
              <Truck className="w-12 h-12 mx-auto mb-3" />
              <span className="text-xl font-bold">FRETE GRÁTIS</span>
            </div>
            <div className="bg-white bg-opacity-20 backdrop-blur rounded-xl p-6">
              <div className="text-4xl mb-3">💰</div>
              <span className="text-xl font-bold">37% DE DESCONTO</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-12">
          Veja o que nossos clientes estão dizendo!
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="text-4xl text-cyan-500 mb-4">"</div>
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">{testimonial.text}</p>
              <div className="border-t pt-4">
                <p className="font-bold text-gray-800">{testimonial.author}</p>
                <p className="text-gray-500">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Security Section */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-12">
            Compra 100% Segura e Garantia de Satisfação!
          </h2>

          <p className="text-xl text-center text-gray-700 mb-12 max-w-4xl mx-auto leading-relaxed">
            Sua compra é protegida com as melhores tecnologias de segurança online. Pagamento seguro, com diversas opções (cartão de crédito, boleto, PIX). E, se por algum motivo não ficar satisfeito, garantimos a devolução do seu dinheiro em até 30 dias!
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="font-bold text-xl text-gray-800 mb-2">Pagamento Seguro</h3>
              <p className="text-gray-600">Criptografia de dados e proteção total</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="font-bold text-xl text-gray-800 mb-2">Compra Protegida</h3>
              <p className="text-gray-600">Entrega garantida ou seu dinheiro de volta</p>
            </div>

            <div className="text-center">
              <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-10 h-10 text-orange-600" />
              </div>
              <h3 className="font-bold text-xl text-gray-800 mb-2">Garantia de Satisfação</h3>
              <p className="text-gray-600">30 dias para troca ou devolução</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-12">
          Dúvidas? Aqui estão as respostas!
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
              >
                <span className="font-bold text-lg text-gray-800">{faq.question}</span>
                <ChevronDown
                  className={`w-6 h-6 text-gray-600 transition-transform ${
                    openFaq === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === index && (
                <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-600 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Estoque Limitado! Aproveite enquanto a oferta estiver disponível!
          </h2>
          <div className="bg-white text-gray-800 rounded-2xl p-8 mb-8 inline-block">
            <div className="text-5xl font-bold text-orange-500 mb-2">R$ 157,00</div>
            <div className="text-gray-600 text-lg mb-2">3 produtos essenciais</div>
            <div className="text-gray-400 line-through text-xl">De R$ 250,00</div>
          </div>
          <a
            href="https://digitalstore23.pay.yampi.com.br/r/G1VU9G9QUD"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-orange-500 hover:bg-orange-600 text-white px-12 py-5 rounded-full text-xl font-bold shadow-2xl transition-transform hover:scale-105 flex items-center gap-3 mx-auto"
          >
            <ShoppingCart className="w-7 h-7" />
            Garanta o Seu Conjunto de Praia Agora por Apenas R$157,00!
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-xl mb-4">Informações</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white">Política de Privacidade</a></li>
                <li><a href="#" className="hover:text-white">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-white">Política de Troca</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-xl mb-4">Contato</h3>
              <ul className="space-y-2 text-gray-300">
                <li>Email: contato@praiaperfeita.com.br</li>
                <li>WhatsApp: (11) 99999-9999</li>
                <li>Horário: Seg-Sex 9h-18h</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-xl mb-4">Redes Sociais</h3>
              <div className="flex gap-4">
                <a href="#" className="bg-gray-700 hover:bg-gray-600 w-12 h-12 rounded-full flex items-center justify-center transition-colors">
                  f
                </a>
                <a href="#" className="bg-gray-700 hover:bg-gray-600 w-12 h-12 rounded-full flex items-center justify-center transition-colors">
                  @
                </a>
                <a href="#" className="bg-gray-700 hover:bg-gray-600 w-12 h-12 rounded-full flex items-center justify-center transition-colors">
                  in
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Praia Perfeita. Todos os direitos reservados.</p>
            <div className="flex justify-center gap-4 mt-4">
              <Shield className="w-6 h-6" />
              <span>Certificado de Compra Segura</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
