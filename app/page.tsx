const services = [
  {
    icon: "🛁",
    title: "基礎洗澡",
    body: "清潔、潤毛、吹整、耳道清潔、腳底毛與肛門腺基礎整理。",
    note: "適合日常保養"
  },
  {
    icon: "✂️",
    title: "美容修剪",
    body: "依品種、季節與生活習慣設計造型，兼顧好整理與可愛比例。",
    note: "造型前充分溝通"
  },
  {
    icon: "🌿",
    title: "皮毛護理",
    body: "針對乾燥、油脂、換毛與敏感膚況，搭配溫和洗劑與護毛方案。",
    note: "可加購精緻護理"
  },
  {
    icon: "🚗",
    title: "接送預約",
    body: "忙碌家庭可安排定點接送，抵達、洗護完成與返家皆會通知。",
    note: "需提前確認時段"
  }
];

const steps = [
  {
    title: "入店評估",
    body: "確認身體狀態、毛結程度與近期健康紀錄，必要時先調整服務內容。"
  },
  {
    title: "溫和清潔",
    body: "使用適膚洗劑分區清洗，避開眼鼻耳，降低緊張與刺激感。"
  },
  {
    title: "吹整修護",
    body: "依毛量與耐受度控制風量，邊梳理邊檢查皮膚與毛根狀況。"
  },
  {
    title: "回報紀錄",
    body: "完成後提供照片與照護提醒，讓下次洗護更快進入穩定節奏。"
  }
];

const plans = [
  {
    badge: "日常",
    title: "基礎洗澡",
    price: "NT$700",
    featured: false,
    items: ["犬貓專用洗劑", "耳朵清潔與指甲修剪", "腳底毛、腹毛基礎整理", "完成照與照護提醒"],
    cta: "選擇方案"
  },
  {
    badge: "熱門",
    title: "美容全套",
    price: "NT$1,300",
    featured: true,
    items: ["基礎洗澡全項目", "全身造型修剪", "毛結梳理與輪廓整理", "造型前後照片紀錄"],
    cta: "預約熱門方案"
  },
  {
    badge: "護理",
    title: "皮毛調理",
    price: "NT$1,000",
    featured: false,
    items: ["敏感肌溫和清潔", "深層潤毛與保濕", "換毛期梳廢毛", "居家保養建議"],
    cta: "選擇方案"
  }
];

const reviews = [
  {
    quote: "我家柴犬很怕吹風，美容師會分段休息，回家後也沒有焦躁抓癢，真的安心很多。",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
    alt: "顧客 Mina",
    name: "Mina / 柴犬 Momo"
  },
  {
    quote: "貓咪洗澡前會先讓牠熟悉環境，整個流程不硬來，照片回報也很仔細。",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
    alt: "顧客 Allen",
    name: "Allen / 米克斯 Nori"
  },
  {
    quote: "剪完造型很好整理，腳底毛和耳朵也處理得很乾淨，接送時間準時。",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=160&q=80",
    alt: "顧客 Joy",
    name: "Joy / 貴賓 Pudding"
  },
  {
    quote: "第一次帶年紀大的狗狗去洗護，店員會先確認關節和皮膚狀況，整個過程很細心。",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80",
    alt: "顧客 Vivian",
    name: "Vivian / 臘腸 Bao"
  },
  {
    quote: "我最喜歡每次結束都有照片和小提醒，回家知道耳朵、指甲和皮膚要注意什麼。",
    image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=160&q=80",
    alt: "顧客 Kai",
    name: "Kai / 博美 Latte"
  },
  {
    quote: "以前洗完常常毛打結，這次潤毛後維持很久，香味也自然不刺鼻。",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
    alt: "顧客 Sophie",
    name: "Sophie / 布偶貓 Snow"
  }
];

function getTomorrowDateValue() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().slice(0, 10);
}

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=82",
    alt: "兩隻乾淨蓬鬆的狗狗"
  },
  {
    src: "https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=900&q=82",
    alt: "寵物美容修剪工具"
  },
  {
    src: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=900&q=82",
    alt: "小狗洗護後放鬆休息"
  },
  {
    src: "https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8?auto=format&fit=crop&w=900&q=82",
    alt: "主人抱著狗狗"
  }
];

export default function Home() {
  const tomorrowDate = getTomorrowDateValue();

  return (
    <>
      <header className="site-header">
        <nav className="nav" aria-label="主要導覽">
          <a className="brand" href="#top" aria-label="Paw Spa 首頁">
            <span className="brand-mark">🐾</span>
            <span>Paw Spa 寵物洗護</span>
          </a>
          <div className="nav-links" aria-label="頁面區段">
            <a href="#services">服務</a>
            <a href="#process">流程</a>
            <a href="#pricing">價目</a>
            <a href="#booking">預約</a>
          </div>
          <a className="nav-cta" href="#booking">
            立即預約
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-label="Paw Spa 寵物洗護主視覺">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">犬貓洗澡・造型修剪・皮毛護理</p>
              <h1>Paw Spa 寵物洗護</h1>
              <p>
                用溫柔手法、透明流程與分齡照護，讓毛孩從洗澡到吹整都自在安心。提供預約制美容、基礎健檢與市區接送。
              </p>
              <div className="hero-actions">
                <a className="btn-primary" href="#booking">
                  預約洗護
                </a>
                <a className="btn-secondary" href="#pricing">
                  查看價目
                </a>
              </div>
            </div>
            <div className="hero-stats" aria-label="服務亮點">
              <div className="stat">
                <strong>1 對 1</strong>
                <span>美容師專責照護</span>
              </div>
              <div className="stat">
                <strong>低壓吹整</strong>
                <span>敏感毛孩友善</span>
              </div>
              <div className="stat">
                <strong>接送服務</strong>
                <span>台北市區可安排</span>
              </div>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="section-inner">
            <div className="section-head">
              <h2>乾淨、蓬鬆，也照顧牠的情緒</h2>
              <p>每次洗護前先確認皮膚、耳朵、指甲與毛結狀況，再依犬貓個性調整節奏。</p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <div>
                    <div className="icon" aria-hidden="true">
                      {service.icon}
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.body}</p>
                  </div>
                  <span>{service.note}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="feature-band" id="process">
          <div className="section-inner feature-layout">
            <div className="feature-photo">
              <img
                src="https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?auto=format&fit=crop&w=1000&q=82"
                alt="美容師溫柔照護洗澡後的狗狗"
              />
            </div>
            <div>
              <div className="section-head">
                <h2>四個步驟，讓毛孩知道自己很安全</h2>
              </div>
              <div className="steps">
                {steps.map((step, index) => (
                  <article className="step" key={step.title}>
                    <div className="step-number">{index + 1}</div>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="pricing" id="pricing">
          <div className="section-inner">
            <div className="section-head">
              <h2>清楚價目，依體型與毛況微調</h2>
              <p>以下為基礎參考，實際費用會依體重、毛結、攻擊性、特殊照護需求現場確認。</p>
            </div>
            <div className="price-grid">
              {plans.map((plan) => (
                <article className={`price-card${plan.featured ? " featured" : ""}`} key={plan.title}>
                  <span className="badge">{plan.badge}</span>
                  <h3>{plan.title}</h3>
                  <div className="price">
                    {plan.price} <small>起</small>
                  </div>
                  <ul>
                    {plan.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <a className={plan.featured ? "btn-primary" : "btn-secondary"} href="#booking">
                    {plan.cta}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="section-inner">
            <div className="section-head">
              <h2>洗完不只香，也要看得出精神</h2>
              <p>舒適空間、分區等待、乾淨工具與即時紀錄，是 Paw Spa 每天的基本功。</p>
            </div>
            <div className="gallery-grid" aria-label="店內與洗護照片">
              {galleryImages.map((image) => (
                <img src={image.src} alt={image.alt} key={image.src} />
              ))}
            </div>
          </div>
        </section>

        <section className="reviews">
          <div className="section-inner">
            <div className="section-head">
              <h2>熟客最常說：牠願意再來</h2>
              <p>我們重視毛孩的身體清潔，也重視牠們每一次進門時的心情。</p>
            </div>
            <div className="review-carousel" aria-label="客戶評價輪播">
              <div className="review-track">
                {[...reviews, ...reviews].map((review, index) => (
                  <article className="review-card" key={`${review.name}-${index}`} aria-hidden={index >= reviews.length}>
                    <p>「{review.quote}」</p>
                    <div className="reviewer">
                      <img className="avatar" src={review.image} alt={index >= reviews.length ? "" : review.alt} />
                      <span>{review.name}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="booking" id="booking">
          <div className="section-inner booking-layout">
            <div className="store-stack">
              <aside className="contact-panel">
                <h2>預約 Paw Spa</h2>
                <p>填寫毛孩資料後，我們會在營業時間內回覆可預約時段。若有皮膚病史、年長犬貓或特殊行為，請先備註。</p>
                <div className="contact-list">
                  <div className="contact-item">☎ 02-2345-8899</div>
                  <div className="contact-item">✉ hello@pawspa.example</div>
                  <div className="contact-item">📍 台北市大安區復興南路二段 160 巷 12 號 1 樓</div>
                  <div className="contact-item">⏰ 週二至週日 10:00-19:00</div>
                </div>
              </aside>

              <div className="store-map" aria-label="Paw Spa store map">
                <iframe
                  title="Paw Spa store map"
                  src="https://www.google.com/maps?q=%E5%8F%B0%E5%8C%97%E5%B8%82%E5%A4%A7%E5%AE%89%E5%8D%80%E5%BE%A9%E8%88%88%E5%8D%97%E8%B7%AF%E4%BA%8C%E6%AE%B5160%E5%B7%B712%E8%99%9F&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            <form action="#" method="post">
              <div className="form-grid">
                <label>
                  飼主姓名
                  <input type="text" name="name" placeholder="王小明" required />
                </label>
                <label>
                  聯絡電話
                  <input type="tel" name="phone" placeholder="0912-345-678" required />
                </label>
                <label>
                  毛孩名字
                  <input type="text" name="pet" placeholder="Lucky" required />
                </label>
                <label>
                  毛孩類型
                  <select name="type" required defaultValue="">
                    <option value="">請選擇</option>
                    <option>小型犬</option>
                    <option>中大型犬</option>
                    <option>貓咪</option>
                    <option>其他</option>
                  </select>
                </label>
                <label>
                  服務方案
                  <select name="service" required defaultValue="">
                    <option value="">請選擇</option>
                    <option>基礎洗澡</option>
                    <option>美容全套</option>
                    <option>皮毛調理</option>
                    <option>接送服務諮詢</option>
                  </select>
                </label>
                <label>
                  偏好日期
                  <input type="date" name="date" defaultValue={tomorrowDate} required />
                </label>
                <label>
                  期望到店時間
                  <input type="time" name="arrivalTime" min="09:30" max="19:00" step="1800" defaultValue="09:30" required />
                </label>
                <label className="full">
                  備註
                  <textarea name="message" placeholder="例如：容易緊張、皮膚敏感、需接送、希望保留毛長等" />
                </label>
              </div>
              <button className="btn-primary" type="submit">
                送出預約需求
              </button>
              <p className="form-note">送出後將由專人於營業時間內回覆確認時段；此展示頁可依需求串接 Email、Google 表單或後端 API。</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span>© 2026 Paw Spa 寵物洗護</span>
          <span>犬貓友善洗護・預約制服務・透明報價</span>
        </div>
      </footer>
    </>
  );
}
