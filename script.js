/**
 * ECOSSISTEMA JS — AGRINHO 2026
 * Código performático focado na renderização limpa do Chart.js e acessibilidade universal.
 */

// 1. SISTEMA 3D ROTATIVO (FLIP CARDS)
function flip(card) {
    card.classList.toggle("ativo");
  }
  
  // Vinculação para acessibilidade por teclado (Teclas: Enter / Espaço)
  document.querySelectorAll('.flip-card').forEach(card => {
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        flip(card);
      }
    });
  });
  
  // 2. CONFIGURAÇÃO DE GRÁFICO CORPORATIVO (CHART.JS)
  const ctx = document.getElementById("chart");
  
  if (ctx) {
    new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: ["Agronegócio", "Indústria", "Serviços"],
        datasets: [{
          data: [25, 20, 55], // Atualizado para proporções macroeconômicas arredondadas padrão
          backgroundColor: [
            "#22c55e", // Verde Esmeralda (Foco no Agro)
            "#3b82f6", // Azul Corporativo (Indústria)
            "#475569"  // Slate Muted (Serviços)
          ],
          borderWidth: 4,
          borderColor: "#131926", // Mesma cor do fundo do container para simular efeito vazado (Glow)
          hoverOffset: 12
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              color: "#94a3b8", // Texto mutado integrado
              padding: 25,
              font: {
                family: "'Inter', sans-serif",
                size: 13,
                weight: 500
              }
            }
          },
          tooltip: {
            backgroundColor: "#0b0f19",
            titleColor: "#ffffff",
            bodyColor: "#f1f5f9",
            borderColor: "#1e293b",
            borderWidth: 1,
            padding: 12,
            boxPadding: 6,
            bodyFont: {
              family: "'Inter', sans-serif",
              size: 13
            },
            callbacks: {
              label: function(context) {
                return ` ${context.label}: ${context.raw}% da economia`;
              }
            }
          }
        },
        cutout: "75%" // Formato em arco refinado de alta tecnologia
      }
    });
  }