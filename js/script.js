const experiences = [
  {
    label: "A DAY TO RESET",
    title: "岩盤浴で、ととのう休日",
    description: "三つの岩盤房をめぐって、身体の芯からじんわり温まる定番プラン。",
    price: "2,400",
    image: "https://images.pexels.com/photos/36420270/pexels-photo-36420270.jpeg?auto=compress&cs=tinysrgb&w=1200&h=1200&fit=crop",
    imageAlt: "木の壁と石のサウナストーブ"
  },
  {
    label: "SLOW AFTERNOON",
    title: "温泉と読書の、午後時間",
    description: "露天風呂とラウンジで、時間を気にせずゆったり過ごす午後。",
    price: "1,800",
    image: "https://images.pexels.com/photos/5111069/pexels-photo-5111069.jpeg?auto=compress&cs=tinysrgb&w=1200&h=1200&fit=crop",
    imageAlt: "湯けむりが立ちのぼる、静かな温泉の湯面"
  },
  {
    label: "A LITTLE LUXURY",
    title: "自分をいたわる、ご褒美ケア",
    description: "岩盤浴にアロマトリートメントを添えた、心まで満たされるひととき。",
    price: "5,200",
    image: "https://images.pexels.com/photos/9146381/pexels-photo-9146381.jpeg?auto=compress&cs=tinysrgb&w=1200&h=1200&fit=crop",
    imageAlt: "静かなスパで受けるフットマッサージ"
  }
];

const testimonials = [
  {
    quote: "岩盤浴は種類があって、休憩をはさみながら自分のペースで楽しめました。帰るころには身体がぽかぽか。",
    name: "30代・女性",
    visit: "WEEKEND VISITOR"
  },
  {
    quote: "森を眺めながら入る露天風呂が最高でした。館内も静かで、久しぶりに何もしない時間を過ごせました。",
    name: "40代・男性",
    visit: "ONSEN LOVER"
  },
  {
    quote: "友人と一緒に来ました。ラウンジが居心地よくて、気づいたら夕方に。また季節を変えて訪れたいです。",
    name: "20代・女性",
    visit: "FIRST-TIME GUEST"
  }
];

const faqs = [
  {
    question: "岩盤浴を利用するときに必要な持ち物はありますか？",
    answer: "岩盤浴着と専用タオルは入館料に含まれています。お着替えや基礎化粧品など、必要に応じてお持ちください。"
  },
  {
    question: "予約をしなくても利用できますか？",
    answer: "通常のご入館は予約不要です。アロマトリートメントをご希望の場合は、事前のご予約をおすすめしています。"
  },
  {
    question: "子どもと一緒に利用できますか？",
    answer: "温泉はご利用いただけます。岩盤浴エリアは安全上、中学生以上のお客様にご利用いただいております。"
  },
  {
    question: "館内で食事をすることはできますか？",
    answer: "館内のお食事処で、地元の食材を使った軽食や季節のメニューをご用意しています。営業時間は館内案内をご確認ください。"
  }
];

const experienceList = document.querySelector("#experience-list");
const voiceList = document.querySelector("#voice-list");
const faqList = document.querySelector("#faq-list");

experiences.forEach((experience) => {
  const article = document.createElement("article");
  article.className = "experience-card";

  const image = document.createElement("img");
  image.src = experience.image;
  image.alt = experience.imageAlt;
  image.loading = "lazy";

  const imageWrap = document.createElement("div");
  imageWrap.className = "experience-image";
  imageWrap.append(image);

  const label = document.createElement("span");
  label.className = "experience-label";
  label.textContent = experience.label;
  imageWrap.append(label);

  const body = document.createElement("div");
  body.className = "experience-body";

  const title = document.createElement("h3");
  title.textContent = experience.title;
  const description = document.createElement("p");
  description.textContent = experience.description;

  const price = document.createElement("div");
  price.className = "experience-price";
  price.innerHTML = `<span>¥${experience.price}</span><small> / お一人様</small>`;

  body.append(title, description, price);
  article.append(imageWrap, body);
  experienceList.append(article);
});

testimonials.forEach((testimonial) => {
  const article = document.createElement("article");
  article.className = "voice-card";

  const rating = document.createElement("div");
  rating.className = "voice-rating";
  rating.setAttribute("aria-label", "5つ星");
  rating.textContent = "★★★★★";

  const quote = document.createElement("blockquote");
  quote.textContent = testimonial.quote;

  const person = document.createElement("div");
  person.className = "voice-person";

  const avatar = document.createElement("img");
  avatar.src = "https://placehold.jp/150x150.png?text=User";
  avatar.alt = "";
  avatar.loading = "lazy";

  const details = document.createElement("span");
  details.append(document.createTextNode(testimonial.name));
  const visit = document.createElement("small");
  visit.textContent = testimonial.visit;
  details.append(visit);

  person.append(avatar, details);
  article.append(rating, quote, person);
  voiceList.append(article);
});

faqs.forEach((faq, index) => {
  const item = document.createElement("div");
  item.className = "faq-item";

  const question = document.createElement("button");
  question.className = "faq-question";
  question.type = "button";
  question.id = `faq-question-${index + 1}`;
  question.setAttribute("aria-expanded", "false");
  question.setAttribute("aria-controls", `faq-answer-${index + 1}`);

  const questionMark = document.createElement("span");
  questionMark.className = "faq-question-mark";
  questionMark.setAttribute("aria-hidden", "true");
  questionMark.textContent = "Q";

  const questionText = document.createElement("span");
  questionText.className = "faq-question-text";
  questionText.textContent = faq.question;

  const toggleIcon = document.createElement("span");
  toggleIcon.className = "faq-toggle-icon";
  toggleIcon.setAttribute("aria-hidden", "true");
  question.append(questionMark, questionText, toggleIcon);

  const answer = document.createElement("div");
  answer.className = "faq-answer";
  answer.id = `faq-answer-${index + 1}`;
  answer.setAttribute("role", "region");
  answer.setAttribute("aria-labelledby", question.id);

  const answerInner = document.createElement("div");
  answerInner.className = "faq-answer-inner";

  const answerMark = document.createElement("span");
  answerMark.className = "faq-answer-mark";
  answerMark.setAttribute("aria-hidden", "true");
  answerMark.textContent = "A";

  const answerText = document.createElement("p");
  answerText.textContent = faq.answer;

  answerInner.append(answerMark, answerText);
  answer.append(answerInner);
  item.append(question, answer);
  faqList.append(item);

  question.addEventListener("click", () => {
    const isExpanded = question.getAttribute("aria-expanded") === "true";
    question.setAttribute("aria-expanded", String(!isExpanded));
    answer.classList.toggle("is-open", !isExpanded);
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }
});

const featureTrack = document.querySelector("#feature-track");
const featureSlides = [...featureTrack.children];
const featureDots = [...document.querySelectorAll(".carousel-dot")];
const featureCurrent = document.querySelector("#feature-current");
let activeFeature = 0;

const showFeature = (index) => {
  activeFeature = (index + featureSlides.length) % featureSlides.length;
  featureTrack.style.transform = `translateX(-${activeFeature * 100}%)`;
  featureSlides.forEach((slide, slideIndex) => {
    slide.setAttribute("aria-hidden", String(slideIndex !== activeFeature));
  });
  featureDots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === activeFeature;
    dot.classList.toggle("is-active", isActive);
    dot.setAttribute("aria-current", String(isActive));
  });
  featureCurrent.textContent = String(activeFeature + 1).padStart(2, "0");
};

document.querySelector("#feature-previous").addEventListener("click", () => {
  showFeature(activeFeature - 1);
});

document.querySelector("#feature-next").addEventListener("click", () => {
  showFeature(activeFeature + 1);
});

featureDots.forEach((dot, index) => {
  dot.addEventListener("click", () => showFeature(index));
});

document.querySelector(".feature-carousel-window").addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    showFeature(activeFeature - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    showFeature(activeFeature + 1);
  }
});

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const revealElements = document.querySelectorAll(
    ".intro > .eyebrow, .intro-content, .intro-visual, .intro-divider, .section-heading, .experience-card, .quote-band > *, .voice-card, .faq-heading, .faq-item, .footer-top"
  );
  const revealIndexes = new Map();
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });

  revealElements.forEach((element) => {
    const parent = element.parentElement;
    const index = revealIndexes.get(parent) ?? 0;
    revealIndexes.set(parent, index + 1);
    element.style.setProperty("--reveal-delay", `${Math.min(index * 100, 300)}ms`);
    element.classList.add("reveal-on-scroll");
    revealObserver.observe(element);
  });
}

if (!prefersReducedMotion) {
  const parallaxImages = document.querySelectorAll("[data-parallax]");
  let parallaxFrame = 0;

  const updateParallax = () => {
    parallaxFrame = 0;
    parallaxImages.forEach((image) => {
      const bounds = image.parentElement.getBoundingClientRect();
      const progress = (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height);
      const offset = Math.max(-28, Math.min(28, (progress - 0.5) * -56));
      image.style.setProperty("--parallax-offset", `${offset.toFixed(1)}px`);
    });
  };

  const requestParallaxUpdate = () => {
    if (!parallaxFrame) {
      parallaxFrame = window.requestAnimationFrame(updateParallax);
    }
  };

  window.addEventListener("scroll", requestParallaxUpdate, { passive: true });
  window.addEventListener("resize", requestParallaxUpdate);
  updateParallax();
}
