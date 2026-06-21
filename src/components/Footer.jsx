import { FiMail, FiSend } from 'react-icons/fi'
import { SiTiktok } from 'react-icons/si'
import ShinyText from './ShinyText'
import footerBg from '/footer-vhs-1988.webp'

export default function Footer() {
  return (
    <section className="section footer-section" id="contact">
      <img className="footer-bg-image" src={footerBg} alt="" />
      <div className="footer-shade" />

      <div className="footer-content">
        <p className="footer-kicker">
          <ShinyText
            text="Collaboration / AIGC Visual / Short Video"
            color="#ff2a1f"
            shineColor="#ffffff"
            speed={2.8}
            spread={120}
          />
        </p>
        <h2>
          <ShinyText text="Want to collaborate?" color="#ffffff" shineColor="#ffd7d3" speed={2.7} spread={112} yoyo />
          <span>
            <ShinyText text="一起创作更多可能" color="rgba(255, 255, 255, 0.82)" shineColor="#ffffff" speed={3} spread={118} />
          </span>
        </h2>
        <p>
          欢迎品牌合作、项目咨询与 AI 视觉创作交流。Leave a request, and let&apos;s turn ideas into visible works.
        </p>

        <div className="footer-actions">
          <a className="btn-primary" href="https://www.douyin.com/user/37127876972" target="_blank" rel="noreferrer">
            <SiTiktok size={18} />
            <ShinyText text="Douyin / 访问抖音" color="#ffffff" shineColor="#ffe9e6" speed={2.3} spread={120} />
          </a>
          <a className="btn-secondary" href="mailto:hello@suisuinian-aigc.com">
            <FiMail size={18} />
            <ShinyText text="Email / 发送邮件" color="#ffffff" shineColor="#ffb7b1" speed={2.4} spread={120} />
          </a>
        </div>

        <div className="footer-info">
          <span>
            <FiSend size={16} />
            Douyin ID / 抖音号：37127876972
          </span>
          <span>
            <FiMail size={16} />
            hello@suisuinian-aigc.com
          </span>
        </div>
      </div>
    </section>
  )
}
