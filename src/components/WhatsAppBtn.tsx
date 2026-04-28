import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppBtn() {
  const whatsappNumber = '+923276509882';
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace('+', '')}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 hover:bg-[#22c35e] transition-all"
    >
      <MessageCircle size={32} />
    </motion.a>
  );
}
