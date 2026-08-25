document.addEventListener('DOMContentLoaded', function() {
    // تمرکز روی سرچ بار مرورگر
    window.focus();
    
    // ارسال کلید Tab به مرورگر برای انتقال تمرکز به سرچ بار
    const tabEvent = new KeyboardEvent('keydown', {
        key: 'Tab',
        code: 'Tab',
        keyCode: 9,
        which: 9,
        bubbles: true,
        cancelable: true
    });
    document.dispatchEvent(tabEvent);
    
    // نمایش تاریخ و زمان
    updateDateTime();
    setInterval(updateDateTime, 1000);
    
    // بروزرسانی محیط بر اساس زمان روز
    updateEnvironment();
    setInterval(updateEnvironment, 60000); // Update every minute

    // نمایش نقل قول تصادفی
    displayRandomQuote();
});

// تابع به‌روزرسانی تاریخ و زمان
function updateDateTime() {
    const now = new Date();
    
    // نمایش زمان
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    document.getElementById('time').textContent = `${hours}:${minutes}:${seconds}`;
    
    // نمایش تاریخ
    const options = {
        month: 'long', 
        day: 'numeric',
        weekday: 'long'
    };
    
    const persianDate = now.toLocaleDateString('fa-IR', options);
    document.getElementById('date').textContent = persianDate;
}

// تابع بروزرسانی محیط و آسمان
function updateEnvironment() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const totalMinutes = hours * 60 + minutes;

    const sky = document.getElementById('sky');
    const sun = document.getElementById('sun');
    const stars = document.querySelector('.stars');
    const twinkling = document.querySelector('.twinkling');
    const sea = document.querySelector('.sea');
    const sand = document.querySelector('.sand');
    const dunes = document.querySelectorAll('.dune');

    let sunPositionX = -10; // Out of screen left
    let sunPositionY = 120; // Out of screen bottom
    let skyGradient, seaGradient, sandGradient, duneColor1, duneColor2, duneColor3;

    if (hours >= 5 && hours < 7) {
        // طلوع آفتاب (Sunrise)
        const progress = (totalMinutes - (5 * 60)) / 120; // 0 to 1
        sunPositionX = 10 + (progress * 15);
        sunPositionY = 80 - (progress * 60);

        skyGradient = `linear-gradient(to bottom, #87CEEB 0%, #FFB6C1 ${50 + progress * 50}%, #FF7F50 100%)`;
        seaGradient = 'linear-gradient(to bottom, #2a5298 0%, #ff7e5f 100%)';
        sandGradient = 'linear-gradient(to bottom, #e3c598 0%, #d4b886 100%)';
        duneColor1 = '#c2a370'; duneColor2 = '#b59868'; duneColor3 = '#a88d60';

        stars.style.opacity = 1 - progress;
        twinkling.style.opacity = 1 - progress;
        sun.style.backgroundColor = '#FF4500';
        sun.style.boxShadow = '0 0 40px #FF4500';
    }
    else if (hours >= 7 && hours < 17) {
        // روز (Day)
        const progress = (totalMinutes - (7 * 60)) / (10 * 60); // 0 to 1
        sunPositionX = 25 + (progress * 50); // Moves from 25% to 75%

        // Arc path for the sun
        const arcCenter = 0.5;
        const distanceFromCenter = Math.abs(progress - arcCenter) * 2; // 0 at center, 1 at edges
        sunPositionY = 10 + (Math.pow(distanceFromCenter, 2) * 50); // Peak at 10%, lower at edges

        skyGradient = 'linear-gradient(to bottom, #4facfe 0%, #00f2fe 100%)';
        seaGradient = 'linear-gradient(to bottom, #1e3c72 0%, #2a5298 100%)';
        sandGradient = 'linear-gradient(to bottom, #f2d8a7 0%, #e0c9a3 100%)';
        duneColor1 = '#d4b886'; duneColor2 = '#c2a370'; duneColor3 = '#b59868';

        stars.style.opacity = 0;
        twinkling.style.opacity = 0;
        sun.style.backgroundColor = '#FFD700';
        sun.style.boxShadow = '0 0 60px #FFD700';
    }
    else if (hours >= 17 && hours < 19) {
        // غروب آفتاب (Sunset)
        const progress = (totalMinutes - (17 * 60)) / 120; // 0 to 1
        sunPositionX = 75 + (progress * 15);
        sunPositionY = 20 + (progress * 60);

        skyGradient = `linear-gradient(to bottom, #2b4162 0%, #fa9c7a ${100 - progress * 50}%, #ff4500 100%)`;
        seaGradient = 'linear-gradient(to bottom, #1e3c72 0%, #ff4500 100%)';
        sandGradient = 'linear-gradient(to bottom, #d4b886 0%, #b59868 100%)';
        duneColor1 = '#a88d60'; duneColor2 = '#9e8459'; duneColor3 = '#917951';

        stars.style.opacity = progress;
        twinkling.style.opacity = progress;
        sun.style.backgroundColor = '#FF8C00';
        sun.style.boxShadow = '0 0 50px #FF8C00';
    }
    else {
        // شب (Night)
        skyGradient = 'linear-gradient(to bottom, #020111 85%, #20124d 100%)';
        seaGradient = 'linear-gradient(to bottom, #010a15 0%, #0a192f 100%)';
        sandGradient = 'linear-gradient(to bottom, #4a4031 0%, #3a3226 100%)';
        duneColor1 = '#3a3226'; duneColor2 = '#2a241b'; duneColor3 = '#1a1610';

        stars.style.opacity = 1;
        twinkling.style.opacity = 1;
        sunPositionX = 50; // Hidden, can just put it center bottom
        sunPositionY = 150;
    }

    // اعمال استایل‌ها
    sky.style.background = skyGradient;
    sea.style.background = seaGradient;
    sand.style.background = sandGradient;
    dunes[0].style.backgroundColor = duneColor1;
    dunes[1].style.backgroundColor = duneColor2;
    dunes[2].style.backgroundColor = duneColor3;

    sun.style.left = `${sunPositionX}%`;
    sun.style.top = `${sunPositionY}%`;
}

// نقل قول‌های انگیزشی
const quotes = [
    { text: "یک مسابقه همیشه چیزایی بیشتری از صرفا برنده شدن داره", author: "Lightning mcqueen - Cars 2006" },
    { text: "ذهن‌تون همیشه باز باشه، اما نه اون‌قدر که مغزتون بریزه بیرون", author: "Groucho marx" },
    { text: "چیز های بد یا خیلی طولانی نیستن یا خیلی بد نیستن", author: "Epicure" },
    { text: "آدم های متکبر هیچوقت شک نمیکنن", author: "Thanos - Avengers Endgame" },
    { text: "افراد بد رو داخل زندان میندازن و افراد بد داخل زندان رو به انفرادی، بدترین شکنجه برای انسان تنهاییه", author: "Wise man" },
    { text: "به خاطر داشته باش حتی زمانی که پادشاهان و خدایان تو را هدایت میکنند، روح تو تنها در اختیار خودت است", author: "Baldwin iv - Kingdom of Heaven" },
    { text: "کار سخت ممکنه همیشه به موفقیت منجر نشه، اما هیچوقت باعث پشیمونی نمیشه", author: "Brad pitt" },
    { text: "قانون اول رهبری، همچیز تقصیر توعه", author: "Hopper - a Bugs Life" },
    { text: "بزدلی بزرگترین گناه است", author: "mikhail bulgakov - The Master and Margarita" },
    { text: "اتفاقی که تو تاریکی میوفته با نور روشن میشه", author: "Trevor philips - GTA V" },
    { text: "اگر در جایی انسان های کوچک سایه های بزرگی داشتند یعنی خورشید آنجا درحال غروب است", author: "Confucius" },
    { text: "Better be safe than sorry", author: "Joe barbaro - Mafia 2" },
    { text: "Nothing is written", author: "Sherif Ali – Lawrence of Arabia" },
    { text: "فراموش نکن پرت شدت از تقوا تدریجیه ", author: "Jadi" },
    { text: "هرگاه به بهانه امنیت آزادی شمارو بگیرند، اون موقع اس که نه آزادی دارید نه امنیت", author: "Jadi" },
    { text: "هیچکس نمیتونه مثل یک سوزن از دل یک جامعه بزنه بیرون، هرچقد اطرافمون با سوادتر باشن ماهم باهاشون میایم بالا ", author: "Jadi" },
    { text: "جامعه خوب از یک رهبر قوی و بقیه پشت سرش تشکیل نمیشه بلکه از آدم های مستقل و قوی تشکیل میشه", author: "Jadi" },
    { text: "من گور کسانی رو دیده ام که برای حق خود نجنگیدند، مبادا کشته شوند", author: "Ernesto che guevara" },
    { text: "برای دیکتاتور ها مردم ۲ دسته اند اونایی که باید گول بخورند و اونایی که باید گلوله بخورند", author: "George orwell" },
    { text: "قبل از اولین مسابقه ام به عنوان مربی من یونایتد برای دعا به کلیسا رفتم، بعد ازینکه اون بازیو باختیم فهمیدم مربی حریف هم به کلیسا رفته بود، از اون پس تصمیم گرفتم روی خودم حساب باز کنم ", author: "Sir Alex Ferguson" },
    { text: "هجوم باعث پیروزی می‌شود، اما دفاع خوب قهرمانی به همراه می‌آورد", author: "Sir Alex Ferguson" },
    { text: "قانون پرواز با کایت میگه به هرکجا که نگاه بکنی فرود میای، مهم نیس باد از چه طرف میاد یا تواناییت چقدره به هرکجا که نگاه کنی میرسی", author: "Wise man" },
    { text: "تا وقتی دست و پا بزنی غرق نمیشی", author: "Wise man" },
    { text: "ی مرد قوی از خودش محافظت میکنه، ی مرد قویتر از بقیه", author: "Ben the Cow – Barnyard" },
    { text: "من استعدادی نداشتم پس صبح ها زودتر بیدار میشدم", author: "Henry rollins" },
    { text: "رستگاری یک امر جمعیه نه فردی", author: "Wise man" },
    { text: "تهدید قوی‌تر از اجرای آن است", author: "Aron Nimzowitsch - Chess Grandmaster" },
    { text: "نصف چیزی که میبینی و کل چیزی که میشنوی رو باور نکن", author: "Tony Soprano – The Sopranos" },
    { text: "Live for nothing, or die for something", author: "John Rambo" },
    { text: "رسیدن به کمال زمانی نیست که دیگر چیزی برای اضافه شدن وجود نداشته باشد، زمانی این مهم حاصل میشود که دیگر چیزی برای کم شدن وجود نداشته باشد", author: "Eric S. Raymond – The Cathedral and the Bazaar" },
    { text: "If everything seems under control, you're not going fast enough", author: "Mario Andretti - F1 Legend" },
    { text: "هیچ راه شرافتمندانه‌ای برای کشتن وجود ندارد، هیچ راه ملایمی برای نابود کردن نیست. هیچ چیز خوبی در جنگ نیست، جز پایان آن", author: "Abraham Lincoln" },
    { text: "دو ویژگی به نظر من مهم‌ترین خصوصیت هر انسانی هست: وفاداری و شجاعت", author: "Gianluigi Buffon" },
    { text: "غیرممکنه بتونید چیزی بسازید که «ضداحمق» باشه. چون احمق‌ها بسیار مبتکر و خلاقن", author: "Douglas Adams" },
    { text: "بالاترین چیز در دنیا اینه که قدرت بخشیدن رو پیدا کنیم", author: "Silco" },
    { text: "هیچ‌وقت از دشمنت متنفر نباش، روی قضاوتت تأثیر می‌ذاره", author: "Michael Corleone – The Godfather Part III" },
];

// نمایش نقل قول تصادفی
function displayRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quote = quotes[randomIndex];
    
    document.getElementById('quote').textContent = quote.text;
    document.getElementById('author').textContent = `${quote.author} —`;
}