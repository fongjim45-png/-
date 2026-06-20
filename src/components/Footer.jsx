import { FiMail, FiSend } from 'react-icons/fi'
import { SiTiktok } from 'react-icons/si'
import footerBg from '/footer-vhs-1988.png'

export default function Footer() {
  return (
    <section className="section footer-section" id="contact">
      <img className="footer-bg-image" src={footerBg} alt="" />
      <div className="footer-shade" />

      <div className="footer-content">
        <p className="footer-kicker">Collaboration / AIGC Visual / Short Video</p>
        <h2>
          Want to collaborate?
          <span>一起创作更多可能</span>
        </h2>
        <p>
          欢迎品牌合作、项目咨询与 AI 视觉创作交流。Leave a request, and let's turn ideas into visible works.
        </p>

        <div className="footer-actions">
          <a className="btn-primary" href="https://www.douyin.com/user/37127876972" target="_blank" rel="noreferrer">
            <SiTiktok size={18} />
            Douyin / 访问抖音
          </a>
          <a className="btn-secondary" href="mailto:hello@suisuinian-aigc.com">
            <FiMail size={18} />
            Email / 发送邮件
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
