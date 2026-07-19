import React, { useState } from 'react';

export default function App() {
  const [diapositivaActual, setDiapositivaActual] = useState(0);

  const diapositivas = [
    {
      titulo: "Fase 1: Preparar el entorno",
      icono: "🖍️",
      decoracion: "📚",
      colorTema: "#8B9D83",
      bgSuave: "bg-[#F0F3EA]",
      textoTema: "text-[#8B9D83]",
      contenido: [
        "Despejar el espacio: Mueve las mesas y sillas hacia las paredes del aula para dejar el centro completamente libre, garantizando que los niños puedan caminar de forma segura.",
        "Montar las \"Estaciones Hábitat\": Coloca las tres cajas temáticas (Mar/Río, Bosque/Selva y Cielo) en un extremo del salón, separadas entre sí por un metro de distancia.",
        "Esconder el material: Distribuye las tarjetas o peluches de los animales por diferentes rincones del salón (debajo de alguna silla, sobre una mesa baja, detrás de un cojín). Asegúrate de que estén en lugares accesibles y visibles para su altura."
      ]
    },
    {
      titulo: "Fase 2: Motivación e Inmersión",
      icono: "🌈",
      decoracion: "☀️",
      colorTema: "#D9A05B",
      bgSuave: "bg-[#FDF6EA]",
      textoTema: "text-[#D9A05B]",
      contenido: [
        "Reunión en asamblea: Sienta a todos los niños en el suelo formando un círculo.",
        "Lanzar el \"Anzuelo\" (Storytelling): Capta su atención cambiando tu tono de voz a uno de misterio o sorpresa: \"¡Exploradores! Tengo una misión secreta y muy importante. Anoche sopló un viento mágico muy fuerte y muchos animalitos se perdieron dentro de nuestro salón.\"",
        "Formación de equipos: Divide a los niños en pequeños subgrupos de 3 o 4 integrantes.",
        "Establecer la regla de oro: Pídeles que se tomen de las manos dentro de sus equipos. Explícales que para ser buenos rescatistas no pueden soltarse, así se cuidarán los unos a los otros."
      ]
    },
    {
      titulo: "Fase 3: Búsqueda y Rescate",
      icono: "🚂",
      decoracion: "🧸",
      colorTema: "#C88A7D",
      bgSuave: "bg-[#FDF0EE]",
      textoTema: "text-[#C88A7D]",
      contenido: [
        "Dar la señal de salida: Da el conteo inicial: \"A la cuenta de 1, 2, 3... ¡A explorar!\".",
        "Acompañamiento activo: Camina por el aula junto a los equipos. Si ves que un grupo pasa cerca de un animal y no lo ve, guíalos sutilmente con la mirada o haz el sonido del animal.",
        "Recolección: Cada vez que un equipo encuentre un animal, deben turnarse para sostenerlo con cuidado y continuar la búsqueda juntos."
      ]
    },
    {
      titulo: "Fase 4: Clasificación Guiada",
      icono: "🌿",
      decoracion: "🦉",
      colorTema: "#8B9D83",
      bgSuave: "bg-[#F0F3EA]",
      textoTema: "text-[#8B9D83]",
      contenido: [
        "Llamado a las estaciones: Pide a todos los equipos que se reúnan frente a las tres cajas de hábitats.",
        "Presentación del animal: Invita al primer equipo a pasar al frente. El niño que tenga el animal debe mostrarlo a todo el salón.",
        "Preguntas mediadoras: Haz preguntas que activen su pensamiento lógico: \"A ver, equipo... Tienen un delfín. ¿El delfín tiene alas para volar en la caja del cielo? ¿Dónde vive el delfín para poder nadar feliz?\"",
        "Gestión del error: Si un niño se equivoca, dirígete al grupo entero y di: \"¡Oh, miren! El león intentó volar al cielo pero no tiene alas y se puede caer... ¿Quién del equipo me ayuda a mostrarle dónde puede caminar seguro?\"."
      ]
    },
    {
      titulo: "Fase 5: Cierre Emocional",
      icono: "❤️",
      decoracion: "⭐",
      colorTema: "#A08065",
      bgSuave: "bg-[#F5F1EE]",
      textoTema: "text-[#A08065]",
      contenido: [
        "Verificación colectiva: Acércate a las cajas junto con los niños, mira dentro y exclama con alegría que todos los animales están a salvo gracias a ellos.",
        "El aplauso de victoria: Realiza una dinámica de aplauso grupal (por ejemplo, el \"aplauso de la lluvia\") para celebrar el logro.",
        "Validación afectiva: Coloca una pegatina de \"Súper Explorador\" en la mano de cada niño y haz una última pregunta de cierre: \"¿Cómo se sienten sus corazones ahora que ayudamos a los animalitos a regresar a casa?\"."
      ]
    }
  ];

  const siguiente = () => {
    if (diapositivaActual < diapositivas.length - 1) {
      setDiapositivaActual(diapositivaActual + 1);
    }
  };

  const anterior = () => {
    if (diapositivaActual > 0) {
      setDiapositivaActual(diapositivaActual - 1);
    }
  };

  const currentSlide = diapositivas[diapositivaActual];

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center p-4 sm:p-8 font-sans relative overflow-hidden text-[#4A4E48]">
      
      {/* Elementos Decorativos Flotantes */}
      <div className="absolute top-10 left-10 text-5xl opacity-80 animate-bounce" style={{animationDuration: '3s'}}>☁️</div>
      <div className="absolute top-20 right-16 text-6xl opacity-90 animate-pulse">☀️</div>
      <div className="absolute bottom-10 left-20 text-5xl opacity-90">🧸</div>
      <div className="absolute bottom-16 right-10 text-5xl opacity-90">🚂</div>
      <div className="absolute top-1/2 left-4 text-4xl opacity-70">🌿</div>
      <div className="absolute top-1/3 right-8 text-4xl opacity-70">⭐</div>

      {/* Título Principal y Datos de la Autora */}
      <div className="text-center mb-8 z-10 flex flex-col items-center">
        
        {/* Nombre destacando como firma */}
        <h2 className="text-3xl sm:text-4xl font-serif italic text-[#C88A7D] mb-3 drop-shadow-sm">
          Katrina Terán
        </h2>
        
        {/* Insignia / Carrera */}
        <div className="bg-[#8B9D83] text-[#FDFBF7] px-6 py-2 rounded-full text-xs sm:text-sm font-bold tracking-widest mb-4 shadow-sm border-2 border-dashed border-[#FDFBF7]">
          ESTUDIANTE DE LICENCIATURA EN EDUCACIÓN INFANTIL
        </div>
        
        {/* Título de la Actividad */}
        <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#4A4E48] mb-3 mt-2">
          Exploradores de la <span className="text-[#8B9D83] italic">Naturaleza</span>
        </h1>
        
        <div className="flex gap-2 text-[#D9A05B] text-xl">
          ❤️ 🌿 ⭐ 🌿 ❤️
        </div>
      </div>

      {/* Tarjeta Principal Redondeada Estilo Logo */}
      <div className="bg-white rounded-[3rem] shadow-xl w-full max-w-4xl min-h-[550px] flex flex-col overflow-hidden border-[6px] border-[#8B9D83] z-10 relative">
        
        {/* Cabecera de la Tarjeta */}
        <div 
          className={`p-8 sm:p-10 ${currentSlide.bgSuave} transition-colors duration-500 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left border-b-4 border-dashed border-[#8B9D83] opacity-90`}
        >
          <div className="flex relative">
            <span className="text-7xl drop-shadow-sm">{currentSlide.icono}</span>
            <span className="text-4xl absolute -bottom-2 -right-4">{currentSlide.decoracion}</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-serif font-bold ${currentSlide.textoTema}`}>
            {currentSlide.titulo}
          </h2>
        </div>

        {/* Cuerpo de la Tarjeta */}
        <div className="flex-1 p-8 sm:p-12 overflow-y-auto bg-white bg-opacity-50">
          <div className="space-y-6 max-w-3xl mx-auto w-full">
            {currentSlide.contenido.map((item, index) => {
              const [negrita, ...resto] = item.split(":");
              return (
                <div key={index} className="flex items-start bg-[#FDFBF7] p-6 rounded-[1.5rem] border-2 border-[#E9EDDE] shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                  <div className={`absolute top-0 left-0 w-2 h-full`} style={{backgroundColor: currentSlide.colorTema}}></div>
                  <span className="flex-shrink-0 text-2xl mr-4 mt-1 opacity-70 group-hover:opacity-100 transition-opacity">
                    🌿
                  </span>
                  <p className="text-[#6B5E55] text-lg sm:text-xl leading-relaxed font-medium">
                    {resto.length > 0 ? (
                      <>
                        <strong className="text-[#4A4E48] font-bold">{negrita}:</strong> 
                        {resto.join(":")}
                      </>
                    ) : (
                      item
                    )}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pie y Controles */}
        <div className="bg-[#FDFBF7] border-t-2 border-[#E9EDDE] p-6 flex justify-between items-center px-8 sm:px-12 rounded-b-[2.5rem]">
          <button
            onClick={anterior}
            disabled={diapositivaActual === 0}
            className={`px-6 py-3 rounded-full font-bold text-lg transition-all border-2 ${
              diapositivaActual === 0
                ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                : 'bg-white text-[#8B9D83] border-[#8B9D83] hover:bg-[#F0F3EA] hover:scale-105'
            }`}
          >
            ← Atrás
          </button>
          
          {/* Indicadores estilo puntitos */}
          <div className="flex gap-3">
            {diapositivas.map((_, idx) => (
              <div 
                key={idx} 
                className={`w-4 h-4 rounded-full transition-all duration-500 border-2 ${
                  idx === diapositivaActual 
                    ? `scale-125 border-[#8B9D83]` 
                    : 'border-[#E9EDDE] bg-transparent'
                }`}
                style={{ backgroundColor: idx === diapositivaActual ? diapositivas[idx].colorTema : 'transparent' }}
              />
            ))}
          </div>

          <button
            onClick={siguiente}
            disabled={diapositivaActual === diapositivas.length - 1}
            className={`px-6 py-3 rounded-full font-bold text-lg transition-all shadow-sm ${
              diapositivaActual === diapositivas.length - 1
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-[#8B9D83] text-white hover:bg-[#72826A] hover:scale-105 hover:shadow-md'
            }`}
          >
            Avanzar →
          </button>
        </div>
      </div>
    </div>
  );
}