import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, ShieldCheck, PlusCircle, CheckCircle2 } from 'lucide-react';

export type InfoTopic = 'preparacion' | 'consentimiento' | 'cuidados' | 'video' | null;

interface ClientInfoModalProps {
  topic: InfoTopic;
  onClose: () => void;
}

export const ClientInfoModal: React.FC<ClientInfoModalProps> = ({ topic, onClose }) => {
  if (!topic) return null;

  const contentMap = {
    preparacion: {
      icon: <Calendar className="w-6 h-6 text-white" />,
      title: 'Protocolo de Preparación para la Cita y Recepción',
      subtitle: 'Recomendaciones esenciales antes de llegar al atelier',
      points: [
        {
          title: 'Hidratación y descanso',
          desc: 'Duerme bien la noche anterior y bebe abundante agua. La piel bien hidratada recibe la tinta con mayor suavidad y menor inflamación.',
        },
        {
          title: 'Alimentación previa',
          desc: 'Come una comida balanceada 1-2 horas antes de la sesión para mantener niveles estables de glucosa y evitar mareos.',
        },
        {
          title: 'Sin alcohol ni anticoagulantes',
          desc: 'Evita el consumo de alcohol, exceso de cafeína y aspirinas durante las 24 horas previas para prevenir el sangrado excesivo.',
        },
        {
          title: 'Vestimenta cómoda y adecuada',
          desc: 'Usa ropa holgada que permita descubrir fácilmente la zona a tatuar y que no te importe si se mancha accidentalmente.',
        },
      ],
    },
    consentimiento: {
      icon: <ShieldCheck className="w-6 h-6 text-white" />,
      title: 'Declaración de Voluntad y Consentimiento Informado',
      subtitle: 'Normativa sanitaria y compromiso legal',
      points: [
        {
          title: 'Esterilización y Bioseguridad',
          desc: 'Utilizamos exclusivamente material 100% desechable de un solo uso, agujas esterilizadas por óxido de etileno y barreras clínicas de protección.',
        },
        {
          title: 'Tintas Homologadas Veganas',
          desc: 'Todos nuestros pigmentos cumplen con la normativa europea REACH y sanitaria vigente, libres de metales pesados y no testadas en animales.',
        },
        {
          title: 'Mayoría de edad e identificación',
          desc: 'Es indispensable presentar DNI, NIE o pasaporte en vigor al momento de la cita (mínimo 18 años cumplidos).',
        },
        {
          title: 'Condiciones de salud',
          desc: 'Debes informar si padeces afecciones dermatológicas activas, alergias a látex o pigmentos, o tratamientos médicos específicos.',
        },
      ],
    },
    cuidados: {
      icon: <PlusCircle className="w-6 h-6 text-white" />,
      title: 'Cuidados Posteriores a la Realización de un Nuevo Tatuaje',
      subtitle: 'Guía de curación para garantizar máxima nitidez y brillo',
      points: [
        {
          title: 'Primeras 24 horas (Film protector)',
          desc: 'Mantén el film protector o segunda piel durante el tiempo indicado por el artista (generalmente de 24 a 48h). Retíralo con agua tibia limpia.',
        },
        {
          title: 'Lavado higiénico suave',
          desc: 'Lava el tatuaje 2-3 veces al día con agua tibia y jabón neutro antibacteriano, secando suavemente a toques con papel de cocina desechable.',
        },
        {
          title: 'Pomada cicatrizante en capa fina',
          desc: 'Aplica una capa muy fina y transparente de pomada recomendada (ej. Balm Tattoo / Bepanthol) para mantener la elasticidad sin saturar los poros.',
        },
        {
          title: 'Prohibido durante 15-20 días',
          desc: 'No rascar, no arrancar costras, evitar piscinas, saunas, baños de inmersión y exposición solar directa hasta la completa cicatrización.',
        },
      ],
    },
    video: {
      icon: <CheckCircle2 className="w-6 h-6 text-white" />,
      title: 'Sesión en Vivo en el Atelier',
      subtitle: 'tattohouseink — Madrid',
      points: [
        {
          title: 'Técnica de Aguja 1RL y Greywash',
          desc: 'Proceso de microdetalles y sombreado suave con gradientes de tinta carbón para lograr texturas realistas sin trauma en la piel.',
        },
        {
          title: 'Ambiente privado y controlado',
          desc: 'Espacio climatizado, música relajante e iluminación focalizada para sesiones prolongadas de máxima concentración y confort.',
        },
      ],
    },
  }[topic];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/90 backdrop-blur-md"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-full max-w-2xl bg-[#111215] border border-white/20 rounded-[24px] sm:rounded-[32px] p-5 sm:p-7 shadow-[0_25px_60px_rgba(0,0,0,0.95)] z-10 my-auto text-[#D7E2EA] max-h-[90dvh] overflow-y-auto"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white hover:text-black text-white transition-colors cursor-pointer z-20"
            aria-label="Cerrar modal"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <div className="flex items-center gap-3 mb-4 pb-3 border-b border-white/10 pr-10">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
              {contentMap.icon}
            </div>
            <div>
              <h3 className="text-sm sm:text-lg font-black uppercase tracking-tight text-white">
                {contentMap.title}
              </h3>
              <p className="text-[11px] text-white/60 font-light">
                {contentMap.subtitle}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {contentMap.points.map((pt, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-white/[0.03] border border-white/10"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-4 h-4 rounded-full bg-white text-black flex items-center justify-center text-[10px] font-bold shrink-0">
                    {idx + 1}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wide">
                    {pt.title}
                  </h4>
                </div>
                <p className="text-[11px] sm:text-xs text-white/75 font-light leading-relaxed pl-6">
                  {pt.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-3 border-t border-white/10 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-white bg-white text-black hover:bg-[#D7E2EA] px-6 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Entendido
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ClientInfoModal;
