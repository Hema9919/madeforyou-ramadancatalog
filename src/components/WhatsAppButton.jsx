import { motion } from 'framer-motion'
import { generalMessage, whatsappLink } from '../utils/whatsapp'
import { WhatsAppIcon } from './Icons'

export default function WhatsAppButton() {
  return (
    <motion.a href={whatsappLink(generalMessage())} target="_blank" rel="noopener noreferrer"
      aria-label="تواصل معنا على واتساب" whileHover={{ scale: 1.1, rotate: -6 }} whileTap={{ scale: 0.95 }}
      className="fixed bottom-4 left-4 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-navy/30">
      <WhatsAppIcon className="size-8" />
    </motion.a>
  )
}
