import { motion } from 'framer-motion'
import './MeaningSection.css'

const letters = [
  { l: 'ه', text: 'هدية ربنا ليا انتي، وأحلى حاجة حصلتلي في الدنيا كلها' },
  { l: 'د', text: 'دايمًا في بالي، مش لحظة بتعدي من غير ما أفتكرك فيها' },
  { l: 'ي', text: 'يا حبيبتي، وكل حاجة في حياتي.. مش مجرد قريبة مني وبس' },
  { l: 'ة', text: 'ختام الكلام إنك أغلى حد عندي، وكل سنة وانتي طيبة يا حبيبتي' },
]

export default function MeaningSection() {
  return (
    <section className="meaning-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="section-tag">اسمك يا حلوة</span>
        <h2 className="section-title">كل حرف في اسمك ليه حكاية في يومك ده</h2>
        <p className="section-subtitle">
          حبيت أقولهالك وانتي بتحتفلي بيوم مولدك.. من قلب لقلب ♥
        </p>
      </motion.div>

      <div className="meaning-grid">
        {letters.map((item, i) => (
          <motion.div
            key={i}
            className="meaning-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
          >
            <span className="meaning-letter">{item.l}</span>
            <span className="meaning-text">{item.text}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
