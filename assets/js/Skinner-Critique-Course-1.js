
/* ============ data ============ */
const HUE={'روش‌شناسی':215,'زیستی':150,'شناختی':265,'اجتماعی':22,'انگیزشی':42,'عصب‌شناختی':190,'اخلاقی':340};
const ICO={'روش‌شناسی':'🧪','زیستی':'🧬','شناختی':'🧠','اجتماعی':'👥','انگیزشی':'🎯','عصب‌شناختی':'⚡','اخلاقی':'⚖️'};
const C=[
{a:'روش‌شناسی',y:1950,n:'دوری‌بودن قانون اثر',tn:'اصل پریماک',ev:2,evt:'استدلال منطقی',ef:'اصلاح‌کننده',
 s:'Meehl, P. E. (1950). On the circularity of the law of effect. Psychological Bulletin, 47, 52–75.',
 rf:['Premack, D. (1959). Toward empirical behavior laws: I. Positive reinforcement. Psychological Review, 66, 219–233.','Timberlake, W., & Allison, J. (1974). Response deprivation: An empirical approach to instrumental performance. Psychological Review, 81, 146–164.'],
 p:'اگر تقویت‌کننده را «چیزی که رفتار را افزایش می‌دهد» تعریف کنیم و بعد بگوییم «تقویت رفتار را افزایش می‌دهد»، چیزی را پیش‌بینی نکرده‌ایم. این همان نقد تعریف دوری است که برای ثورندایک هم مطرح بود.',
 d:'اسکینر آن را تعریف کارکردی می‌دانست و تقویت‌کننده را باید در موقعیتی مستقل آزمود. خود Meehl استدلال کرد که اگر یک تقویت‌کننده در موقعیت‌های مختلف کار کند (انتقال‌پذیری بین‌موقعیتی)، دوری‌بودن برطرف می‌شود.',
 i:'نقدِ منطقی درست بود، اما راه‌حل داخل خود نظریه وجود داشت؛ شرط آن، آزمودن واقعی تقویت‌کننده در موقعیت دیگر است.',
 th:'اصل پریماک (۱۹۵۹): رفتار محتمل‌تر می‌تواند رفتار کم‌احتمال را تقویت کند؛ پس تقویت‌کننده یک «رفتار» است و نسبی. نظریهٔ محرومیت از پاسخ (۱۹۷۴) آن را دقیق‌تر کرد.',
 rm:'پیش از آنکه چیزی را «تقویت‌کننده» بنامید، اثرش را در موقعیتی دیگر بیازمایید. در رفتار درمانی از «سنجش ترجیح» استفاده می‌کنند تا مشخص شود چه چیزی برای همین فرد تقویت‌کننده است.',
 q:'چرا قانون اثر «دوری» خوانده شد؟',o:['چون تقویت‌کننده را با اثرش تعریف می‌کند و بعد با همان اثر توضیح می‌دهد','چون فقط روی حیوانات آزمایش شده','چون تنبیه را نادیده می‌گیرد'],qa:0,qw:'تعریف و توضیح روی هم می‌افتند؛ راه‌حل آزمودن تقویت‌کننده در موقعیتی مستقل است.'},
{a:'روش‌شناسی',y:1932,n:'بازنگری ثورندایک در قانون اثر',tn:'تعلق‌پذیری',ev:2,evt:'بازنگری خود نظریه‌پرداز',ef:'اصلاح‌کننده',
 s:'Thorndike, E. L. (1932). The fundamentals of learning. Teachers College, Columbia University.',
 rf:['Thorndike, E. L. (1911). Animal intelligence: Experimental studies. Macmillan.'],
 p:'ثورندایک خودش پس از آزمایش‌های بیشتر دو بخش نظریهٔ نخستش را کنار گذاشت: «قانون تمرین» (تکرار به‌تنهایی پیوند را قوی نمی‌کند) و نیمهٔ منفی قانون اثر (پیامد ناخوشایند الزاماً پیوند را ضعیف نمی‌کند).',
 d:'اسکینر از همین نسخهٔ اصلاح‌شده، یعنی نقش پیامد خوشایند، شروع کرد و تنبیه را هم روشی ناپایدار و پرهزینه می‌دانست.',
 i:'نقد فقط از بیرون نمی‌آید؛ نظریه‌پرداز هم نظریه‌اش را اصلاح می‌کند. «تعلق‌پذیری» ثورندایک بعدها در آمادگی زیستی دوباره ظاهر شد.',
 th:'قانون اثر اصلاح‌شده و «تعلق‌پذیری» (۱۹۳۲): پیوندها وقتی عناصر به هم «تعلق» دارند آسان‌تر شکل می‌گیرند.',
 rm:'برای آموزش، به‌جای تکرار صرف، پیامد مثبت و معنادار بدهید و تنبیه را به‌تنهایی روش اصلاح رفتار نگیرید.',
 q:'ثورندایک بعدها کدام بخش‌های نظریهٔ خود را کنار گذاشت؟',o:['قانون تمرین و نیمهٔ منفی قانون اثر','قانون آمادگی و شرطی‌سازی کلاسیک','هر دو بخش قانون اثر'],qa:0,qw:'تکرار به‌تنهایی کافی نیست و پیامد ناخوشایند الزاماً پیوند را سست نمی‌کند.'},
{a:'زیستی',y:1966,n:'محدودیت زیستی (Garcia)',tn:'آمادگی زیستی',ev:3,evt:'آزمایش کنترل‌شده',ef:'محدودکننده',
 s:'Garcia, J., & Koelling, R. A. (1966). Relation of cue to consequence in avoidance learning. Psychonomic Science, 4, 123–124.',
 rf:['Seligman, M. E. P. (1970). On the generality of the laws of learning. Psychological Review, 77, 406–418.','Bernstein, I. L. (1978). Learned taste aversions in children receiving chemotherapy. Science, 200, 1302–1303.'],
 p:'در آزمایش Garcia موش‌ها طعم را به بیماری (تهوع) گره زدند، ولی نور و صدا را به شوک. پس «هر محرک با هر پیامد» به یک اندازه پیوند نمی‌خورد و زیست‌شناسی گونه محدودیت می‌گذارد.',
 d:'اسکینر محدودیت‌های گونه‌ای را می‌پذیرفت و می‌گفت قوانین عام تقویت جای خود را دارند؛ تکامل هم نوعی «انتخاب با پیامد» است.',
 i:'نقد درستی است و عمومیت ادعای ساده را محدود کرد؛ قوانین مبنایی را باطل نکرد.',
 th:'آمادگی زیستی (سلیگمن، ۱۹۷۰) و «تعلق‌پذیری» ثورندایک: هر موجود برای برخی پیوندها از پیش آماده است.',
 rm:'محرک و پاسخ را متناسب با گونه و موقعیت انتخاب کنید. پژوهش برنشتاین (۱۹۷۸) نشان داد می‌توان با دادن یک طعم تازه پیش از شیمی‌درمانی، تنفر کودک را به همان طعم منتقل کرد و غذای مورد علاقه‌اش را حفظ کرد.',
 q:'در آزمایش Garcia موش‌ها طعم را با کدام پیامد پیوند دادند؟',o:['شوک الکتریکی','بیماری و تهوع','نور و صدا'],qa:1,qw:'طعم به بیماری گره می‌خورد و نور و صدا به شوک؛ پیوندها به یک اندازه آسان نیستند.'},
{a:'زیستی',y:1961,n:'سرگردانی غریزی',tn:'نظام‌های رفتاری',ev:2,evt:'مشاهدهٔ کاربردی',ef:'محدودکننده',
 s:'Breland, K., & Breland, M. (1961). The misbehavior of organisms. American Psychologist, 16, 681–684.',
 rf:['Timberlake, W. (1994). Behavior systems, associationism, and Pavlovian conditioning. Psychonomic Bulletin & Review, 1, 405–420.'],
 p:'برلندها، که خودشان پیش اسکینر آموزش دیده بودند، حیوانات را با شکل‌دهی آموزش دادند؛ اما رفتار آموخته‌شده کم‌کم به الگوی غریزی بازگشت (مثل رکون‌ها که به‌جای انداختن سکه در قلک آن‌ها را به هم می‌مالیدند)، هرچند این کار پاداش را عقب می‌انداخت.',
 d:'می‌توان گفت غریزه نیز تاریخچهٔ تقویتی در سطح گونه دارد و تقویت‌کننده‌های رقیب هم کار می‌کنند؛ اما این پاسخ آزمون‌پذیری کمتری دارد.',
 i:'شاهدی علیه «همه‌چیز با تقویت» است؛ ضربه‌ای از درون خود سنت.',
 th:'رویکرد زیستی-تکاملی و «نظام‌های رفتاری» (Timberlake): رفتار از ترکیب غریزه و تقویت پدید می‌آید.',
 rm:'رفتار هدف را نزدیک به رفتار طبیعی گونه انتخاب کنید و شکل‌دهی را با غریزه هماهنگ کنید، نه علیه آن.',
 q:'رکون‌های برلندها به‌جای انداختن سکه در قلک چه کردند؟',o:['سکه‌ها را به هم مالیدند','قلک را شکستند','از آزمایش فرار کردند'],qa:0,qw:'رفتار غریزی بر رفتار شکل‌داده‌شده غلبه کرد، با اینکه پاداش را به تأخیر می‌انداخت.'},
{a:'شناختی',y:1930,n:'یادگیری پنهان (Tolman)',tn:'نظریهٔ شناختی هدف‌گرا',ev:3,evt:'آزمایش کنترل‌شده',ef:'گسترش‌دهنده',
 s:'Tolman, E. C., & Honzik, C. H. (1930). Introduction and removal of reward, and maze performance in rats. University of California Publications in Psychology, 4, 257–275.',
 rf:['Tolman, E. C. (1948). Cognitive maps in rats and men. Psychological Review, 55, 189–208.'],
 p:'موش‌هایی که ده روز بی‌پاداش در هزارتو می‌گشتند، با ظاهر شدن غذا ناگهان تقریباً به سطح گروه همیشه‌پاداش رسیدند. پس یادگیری رخ داده بود اما در عملکرد دیده نمی‌شد؛ همان تفاوت «یادگیری و عملکرد» جلسهٔ اول.',
 d:'می‌توان ادعا کرد رفتارهای کاوشی خودشان تقویت‌شده‌اند؛ اما این توضیح بعد از وقوع است و آزمون‌پذیریِ نظریه را کم می‌کند.',
 i:'نقد قوی؛ زمینه‌ساز شناخت‌گرایی و بخشی از جلسهٔ اول جزوه.',
 th:'نظریهٔ شناختیِ هدف‌گرای تولمن: انتظار، نقشهٔ شناختی و هدف؛ تقویت فقط بر «عملکرد» اثر می‌گذارد.',
 rm:'در آموزش فرصت کاوش آزاد بدهید و یادگیری را جدا از عملکرد بسنجید (مثلاً با آزمون پنهان و انگیزه‌دهی بعدی).',
 q:'چرا گروه بی‌پاداش با ظاهر شدن غذا ناگهان بهتر شد؟',o:['یادگیری از قبل رخ داده بود اما دیده نمی‌شد','غذا شرطی‌سازی قبلی را پاک کرد','نتیجه تصادفی بود'],qa:0,qw:'یادگیری پنهان: یادگیری و عملکرد یکی نیستند.'},
{a:'اجتماعی',y:1961,n:'یادگیری مشاهده‌ای (Bandura)',tn:'یادگیری اجتماعی-شناختی',ev:3,evt:'آزمایش کنترل‌شده',ef:'گسترش‌دهنده',
 s:'Bandura, A., Ross, D., & Ross, S. A. (1961). Transmission of aggression through imitation of aggressive models. Journal of Abnormal and Social Psychology, 63, 575–582.',
 rf:['Bandura, A. (1977). Social learning theory. Prentice Hall.'],
 p:'کودکان پیش‌دبستانی پس از دیدن بزرگسالی که به عروسک بوبو حمله می‌کرد، همان رفتار را تکرار کردند، بی‌آنکه خودشان پاداشی گرفته باشند. اسکینر هر یادگیری را نتیجهٔ تقویتِ مستقیم پاسخ می‌دانست.',
 d:'اسکینر تقلید را رفتار شرطی‌شده‌ای می‌دانست که در گذشته تقویت شده و رفتار دیگران را «موقعیت تمیزی» تلقی می‌کرد.',
 i:'بندورا نظریه را گسترش داد (تقویت جانشینی)؛ پاسخ اسکینر قابل‌شنیدن است ولی توضیح بعد از وقوع است.',
 th:'نظریهٔ یادگیری اجتماعی-شناختی (بندورا، ۱۹۷۷): توجه، یادسپاری، بازتولید و انگیزش؛ تقویت جانشینی و خودکارآمدی.',
 rm:'الگوسازی: رفتار مطلوب را نشان دهید و پیامد مثبت آن را برای الگو نمایان کنید؛ الگو را مرتبط و قابل‌اعتماد انتخاب کنید.',
 q:'کودکان در آزمایش بوبو چگونه رفتار پرخاشگرانه را یاد گرفتند؟',o:['با پاداش مستقیم خودشان','با مشاهدهٔ الگو، بدون پاداش مستقیم','با تنبیه'],qa:1,qw:'یادگیری از راه مشاهده بدون تقویت مستقیم رخ داد.'},
{a:'شناختی',y:1959,n:'نقد چامسکی بر زبان',tn:'دستور زایشی',ev:1,evt:'استدلال نظری',ef:'گسترش‌دهنده',
 s:'Chomsky, N. (1959). A review of B. F. Skinner’s Verbal Behavior. Language, 35, 26–58.',
 rf:['MacCorquodale, K. (1970). On Chomsky’s review of Skinner’s Verbal Behavior. Journal of the Experimental Analysis of Behavior, 13, 83–99.','Skinner, B. F. (1957). Verbal Behavior. Appleton-Century-Crofts.'],
 p:'کودک جمله‌هایی می‌سازد که هرگز نشنیده و تقویت نشده، و قواعد دستور را سریع‌تر از آنچه تقویت اجازه می‌دهد کسب می‌کند. چامسکی می‌گفت مفهوم «تقویت» وقتی به همهٔ رفتارهای کلامی بسط یابد، چیزی نمی‌گوید.',
 d:'اسکینر هیچ‌گاه پاسخ مفصلی ننوشت. MacCorquodale (۱۹۷۰) از طرف رفتارگراها پاسخ داد: چامسکی مفاهیم رفتارگرایی را درست نخوانده و به‌جای شاهد تجربی، استدلال آورده است.',
 i:'از اثرگذارترین نقدهای تاریخ روان‌شناسی است و به «انقلاب شناختی» کمک کرد؛ هرچند دربارهٔ سهم دقیق آن بحث هست.',
 th:'نظریهٔ دستور زایشی و توانش زبانی ذاتی چامسکی؛ بعدها دیدگاه‌های تعامل‌گرا که زبان را حاصل ذهن و محیط می‌دانند.',
 rm:'برای آموزش زبان، مواجههٔ غنی و تعامل را اصل بگیرید و تقویت را برای مهارت‌های کاربردی (مثل ارتباط در کودکان با نیازهای ویژه) به‌کار ببرید.',
 q:'استدلال اصلی چامسکی علیه توضیح زبان با تقویت چه بود؟',o:['کودک جمله‌هایی می‌سازد که هرگز نشنیده و تقویت نشده','کودکان اصلاً حرف نمی‌زنند','زبان فقط از راه تنبیه یاد گرفته می‌شود'],qa:0,qw:'خلاقیت و سرعت یادگیری دستور با تقویت منفرد توضیح‌پذیر نیست.'},
{a:'انگیزشی',y:1973,n:'پاداش و انگیزهٔ درونی',tn:'خودتعیین‌گری',ev:2,evt:'تجربی؛ فراتحلیل‌ها ناهمسو',ef:'محدودکننده',
 s:'Lepper, M. R., Greene, D., & Nisbett, R. E. (1973). Undermining children’s intrinsic interest with extrinsic reward. Journal of Personality and Social Psychology, 28, 129–137.',
 rf:['Cameron, J., & Pierce, W. D. (1994). Reinforcement, reward, and intrinsic motivation: A meta-analysis. Review of Educational Research, 64, 363–423.|v','Deci, E. L., Koestner, R., & Ryan, R. M. (1999). A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation. Psychological Bulletin, 125, 627–668.|v','Deci, E. L., & Ryan, R. M. (2000). The “what” and “why” of goal pursuits: Human needs and the self-determination of behavior. Psychological Inquiry, 11, 227–268.'],
 p:'کودکان پیش‌دبستانی که برای نقاشی (فعالیتی که خودشان دوست داشتند) پاداشِ موعود گرفتند، بعداً در بازی آزاد کمتر به آن می‌پرداختند. پس تقویت بیرونی همیشه رفتار را زیاد نمی‌کند و می‌تواند عکس نتیجه بدهد.',
 d:'طرفداران می‌گویند اثر به نوع و شرایط پاداش بستگی دارد؛ Cameron و Pierce (۱۹۹۴) با فراتحلیل گفتند پاداش در مجموع انگیزهٔ درونی را کم نمی‌کند، و در بالینی و آموزش ویژه شواهد قوی از تقویت بیرونی هست.',
 i:'بحث هنوز زنده است: Deci، Koestner و Ryan (۱۹۹۹) با فراتحلیل ۱۲۸ پژوهش گفتند پاداش‌های وابسته به درگیری، تکمیل و عملکرد، انگیزهٔ درونی را کاهش می‌دهند.',
 th:'نظریهٔ خودتعیین‌گری (Deci و Ryan): نیازهای خودمختاری، شایستگی و ارتباط؛ پاداش وقتی «کنترلی» ادراک شود انگیزه را می‌کاهد.',
 rm:'پاداش را اطلاعاتی کنید (بازخورد دربارهٔ کیفیت)، انتخاب بدهید، از پاداش مادی برای کار جذاب پرهیز کنید و در صورت نیاز تقویت را به‌تدریج کم کنید.',
 q:'پاداش موعود برای فعالیتی که کودکان خودشان دوست داشتند چه اثری داشت؟',o:['علاقهٔ بعدی را کم کرد','علاقه را بیشتر کرد','اثری نداشت'],qa:0,qw:'اثر توجیه بیش از حد: انگیزه از درونی به بیرونی منتقل می‌شود.'},
{a:'عصب‌شناختی',y:1997,n:'خطای پیش‌بینی',tn:'یادگیری تقویتی محاسباتی',ev:3,evt:'تجربی و عصب‌شناختی',ef:'اصلاح‌کننده',
 s:'Schultz, W., Dayan, P., & Montague, P. R. (1997). A neural substrate of prediction and reward. Science, 275, 1593–1599.',
 rf:['Kamin, L. J. (1969). Predictability, surprise, attention, and conditioning. In B. A. Campbell & R. M. Church (Eds.), Punishment and aversive behavior (pp. 279–296). Appleton-Century-Crofts.','Rescorla, R. A., & Wagner, A. R. (1972). A theory of Pavlovian conditioning: Variations in the effectiveness of reinforcement and nonreinforcement. In A. H. Black & W. F. Prokasy (Eds.), Classical conditioning II (pp. 64–99). Appleton-Century-Crofts.'],
 p:'اگر محرکی از قبل پیامد را کاملاً پیش‌بینی کند، محرک دوم یاد گرفته نمی‌شود (مسدودسازی، Kamin). سلول‌های دوپامینی میان‌مغز هم به «تفاوت پاداش با انتظار» پاسخ می‌دهند، نه به خود پاداش. پس یادگیری فقط جفت‌شدن رفتار و پیامد نیست.',
 d:'رفتارگراها می‌گویند این یافته‌ها قوانین تقویت را دقیق‌تر می‌کنند، نه نقضشان؛ و یادگیری تقویتی در هوش مصنوعی و علوم اعصاب از همین سنت می‌آید.',
 i:'هم نقد است هم تأیید: ایدهٔ پیامد را نگه می‌دارد، اما سازوکار درونی (انتظار، پیش‌بینی) را به بازی برمی‌گرداند که اسکینر نمی‌پذیرفت.',
 th:'مدل Rescorla–Wagner و یادگیری تقویتی محاسباتی (تفاضل زمانی): یادگیری به اندازهٔ خطای پیش‌بینی است.',
 rm:'تقویت را با انتظار هماهنگ کنید: دشواری را تدریجی بالا ببرید، پاداش را متنوع و گاه غیرمنتظره بدهید و بازخورد را اطلاعاتی کنید.',
 q:'سلول‌های دوپامینی به چه چیزی پاسخ می‌دهند؟',o:['خود پاداش، همیشه با یک شدت','تفاوت پاداش با انتظار','شدت محرک'],qa:1,qw:'سیگنال دوپامین شبیه «خطای پیش‌بینی» است.'},
{a:'اخلاقی',y:1971,n:'کنترل و اخلاق',tn:'حمایت رفتاری مثبت',ev:1,evt:'ارزشی و فلسفی',ef:'اصلاح‌کننده',
 s:'Skinner, B. F. (1971). Beyond Freedom and Dignity. Knopf. / Chomsky, N. (1971). The case against B. F. Skinner. The New York Review of Books.',
 rf:['National Commission for the Protection of Human Subjects (1979). The Belmont Report. U.S. Department of Health, Education, and Welfare.'],
 p:'اگر رفتار را محیط تعیین کند و «آزادی» تنها توهم باشد، کنترل‌کنندگان (دولت، مدرسه، شرکت) قدرت مطلق می‌یابند. منتقدان می‌پرسند: چه کسی تعیین می‌کند چه رفتاری تقویت شود؟',
 d:'اسکینر می‌گفت محیط به هر حال ما را کنترل می‌کند؛ پرسش فقط این است که این کنترل طراحی‌شده باشد یا تصادفی. او کنترل با تقویت مثبت را بر تنبیه ترجیح می‌داد.',
 i:'نقدی ارزشی است و با آزمایش حل نمی‌شود؛ ولی برای بحث دربارهٔ اخلاق در پژوهش و آموزش ضروری است.',
 th:'اخلاق پژوهش و کاربرد (گزارش بلمونت، ۱۹۷۹) و «حمایت رفتاری مثبت» که تقویت و مشارکت فرد را بر تنبیه مقدم می‌دارد.',
 rm:'هدف رفتار را شفاف و با رضایت آگاهانه تعیین کنید، فرد را در انتخاب هدف و تقویت‌کننده شریک کنید و تقویت مثبت را بر تنبیه مقدم بدارید.',
 q:'پاسخ اسکینر به نگرانی دربارهٔ «کنترل» چه بود؟',o:['محیط به هر حال کنترل می‌کند؛ پرسش طراحی‌بودن آن است','کنترل اصلاً وجود ندارد','تنبیه بهتر از تقویت است'],qa:0,qw:'او کنترل طراحی‌شده با تقویت مثبت را بر کنترل تصادفی یا تنبیهی ترجیح می‌داد.'}
];
const BASE=[
['قانون اثر','ثورندایک','رفتاری که پیامد خوشایند دارد تکرار می‌شود و رفتاری که پیامد ناخوشایند دارد کم می‌شود.','پایهٔ همهٔ بحث؛ نقد «دوری‌بودن» هم از همین‌جا شروع شد.'],
['شرطی‌سازی کنشگر','اسکینر','رفتار با پیامدهایش شکل می‌گیرد: تقویت رفتار را افزایش و تنبیه آن را کاهش می‌دهد.','اسکینر با «جعبهٔ اسکینر» و بیشتر با آزمایش روی کبوتر (نوک‌زدن به کلید برای غذا)، و با شکل‌دهی (تقریب‌های متوالی) این را نشان داد.'],
['برنامه‌های تقویت','اسکینر','پیوسته؛ نسبتی (ثابت FR، متغیر VR) و فاصله‌ای (ثابت FI، متغیر VI). VR بیشترین نرخ و مقاومت در برابر خاموشی را دارد.','نقدها بیشتر به ادعای «همهٔ یادگیری با همین قوانین توضیح‌پذیر است» می‌خورد.']
];
const ST=[{k:'intro',t:'خوش‌آمدید',g:'شروع'},{k:'base',t:'یادآوری نظریه',g:'شروع'},{k:'time',t:'خط زمان نقدها',g:'شروع'},...C.map((c,i)=>({k:'crit',i,t:c.n,g:'نقدها'})),{k:'match',t:'نقد و نظریه را وصل کنید',g:'جمع‌بندی'},{k:'verdict',t:'حکم نهایی',g:'جمع‌بندی'},{k:'hw',t:'ساخت تکلیف',g:'جمع‌بندی'},{k:'refs',t:'منابع',g:'جمع‌بندی'},{k:'end',t:'کارنامه',g:'جمع‌بندی'}];
/* ============ state ============ */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const fresh=()=>({i:0,ph:0,vote:{},qz:{},mt:{},hw:{c:0,t:['','','','']},done:{}});
let S=fresh();
try{const x=JSON.parse(localStorage.getItem('skc2')||'null');if(x)S=Object.assign(fresh(),x)}catch(e){}
const save=()=>{try{localStorage.setItem('skc2',JSON.stringify(S))}catch(e){}};
const PH=['شاکی','دفاع','نظریه و راهکار','تمرین و رأی'];
const doneCount=()=>ST.filter((s,i)=>S.done[i]&&s.k!=='end').length;
const TOT=ST.length-1;
function canNext(){const s=ST[S.i];
 if(s.k==='crit'&&S.ph===3)return S.qz[s.i]!==undefined&&S.vote[s.i]!==undefined;
 if(s.k==='match')return Object.keys(S.mt).length===C.length;
 if(s.k==='hw')return S.hw.t.every(x=>x.trim().length>=8);
 return true}
function hintText(){const s=ST[S.i];
 if(s.k==='crit'&&S.ph===3&&!canNext())return S.qz[s.i]===undefined?'ابتدا به پرسش پاسخ دهید':'رأی خود را ثبت کنید';
 if(s.k==='match'&&!canNext())return 'همهٔ '+fa(C.length)+' مورد را وصل کنید';
 if(s.k==='hw'&&!canNext())return 'هر چهار جمله را بنویسید';
 if(s.k==='crit')return 'نقد '+fa(s.i+1)+' از '+fa(C.length)+' — '+PH[S.ph];
 return 'مرحلهٔ '+fa(S.i+1)+' از '+fa(ST.length)}
const meter=n=>`<span class="meter" aria-label="${fa(n)} از ۳">${[1,2,3].map(k=>`<i class="${k<=n?'on':''}"></i>`).join('')}</span>`;
function radar(vals){const names=Object.keys(HUE);const N=names.length,cx=150,cy=150,R=95;
 const pt=(k,r)=>{const t=-Math.PI/2-2*Math.PI*k/N;return[cx+Math.cos(t)*r,cy+Math.sin(t)*r]};
 const ring=f=>names.map((_,k)=>pt(k,R*f).map(v=>v.toFixed(1)).join(',')).join(' ');
 const poly=names.map((a,k)=>pt(k,R*Math.max(.04,vals[a]===undefined?0:vals[a])).map(v=>v.toFixed(1)).join(',')).join(' ');
 return `<svg class="radar" viewBox="0 0 300 300" role="img" aria-label="نمودار رادار قوت نقدها به تفکیک زاویه">${[.33,.66,1].map(f=>`<polygon points="${ring(f)}" fill="none" stroke="var(--line)" stroke-width="1"/>`).join('')}${names.map((a,k)=>{const[x,y]=pt(k,R);return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--line)"/>`}).join('')}<polygon points="${poly}" fill="var(--a)" fill-opacity=".25" stroke="var(--a)" stroke-width="2"/>${names.map((a,k)=>{const[x,y]=pt(k,R+22);const[dx,dy]=pt(k,R*Math.max(.04,vals[a]===undefined?0:vals[a]));return `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="4" fill="hsl(${HUE[a]} 62% 50%)"/><text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle">${a}</text>`}).join('')}</svg>`}
const SCALES=`<svg viewBox="0 0 340 190" role="img" aria-label="ترازو: نقد در برابر دفاع" aria-hidden="false"><g stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"><path d="M170 40v118M130 164h80"/></g><g class="tilt"><path d="M60 70h220" stroke="#fff" stroke-width="5" stroke-linecap="round"/><g stroke="#fff" stroke-width="2" opacity=".8"><path d="M60 70l-30 54M60 70l30 54M280 70l-30 54M280 70l30 54"/></g><path d="M22 124h76a38 24 0 0 1-76 0z" fill="rgba(255,255,255,.22)" stroke="#fff" stroke-width="2"/><path d="M242 124h76a38 24 0 0 1-76 0z" fill="rgba(255,255,255,.22)" stroke="#fff" stroke-width="2"/><text x="60" y="144" fill="#fff" font-size="14" text-anchor="middle" font-family="inherit">نقد</text><text x="280" y="144" fill="#fff" font-size="14" text-anchor="middle" font-family="inherit">دفاع</text></g><circle cx="170" cy="40" r="9" fill="#fff"/></svg>`;
/* ============ views ============ */
const V={
intro(){const cont=doneCount()>0;return `<section class="hero"><span class="kick">روان‌شناسی یادگیری · جلسهٔ هفتم</span><h1 style="margin-top:8px">نقد نظریهٔ اسکینر</h1><p class="lead">نه مرور سطحی؛ هر نقد را مثل یک پرونده بررسی می‌کنید: ادعا، شاهد، دفاعیه، نظریهٔ تازه و راهکار عملی. در پایان هم تکلیف جلسهٔ هفتم را آماده می‌کنید.</p>${SCALES}<div class="go"><button class="btn w" id="start">${cont?'ادامه از جایی که بودید':'شروع مسیر'}</button><button class="btn h" id="tour">دیدن خط زمان</button></div></section>
<div class="card"><h2>در این مسیر چه می‌کنید</h2><div class="stats"><div class="stat"><b>${fa(C.length)}</b>نقد از ${fa(Object.keys(HUE).length)} زاویه</div><div class="stat"><b>${fa(C.length)}</b>پرسش تمرینی</div><div class="stat"><b>${fa(ST.length)}</b>مرحله</div></div>
<div class="flow"><div><b>۱</b>شاکی</div><div><b>۲</b>دفاع</div><div><b>۳</b>نظریه و راهکار</div><div><b>۴</b>تمرین و رأی</div></div></div>
<div class="box b-m"><b>یادداشت دقت</b>جزوهٔ جلسهٔ هفتم خودش نقدی از اسکینر ندارد؛ فقط از هر دانشجو خواسته یک نقد مستند از منبع معتبر بیاورد (و یکی هم دربارهٔ ثورندایک). این نقدها از دانش عمومی گردآوری شده‌اند و در صفحهٔ «منابع» وضعیت تطبیق هر ارجاع مشخص است؛ <b>پیش از تحویل، هر ارجاع را در منبع اصلی چک کنید</b>.</div>`},
base(){return `<span class="chip n">یادآوری</span><h2 style="margin-top:6px">نظریه‌ای که نقد می‌شود</h2><p class="lead">هر کارت را بزنید تا برگردد.</p><div class="flipg">${BASE.map((b,i)=>`<div class="fl" tabindex="0" role="button" aria-label="${b[0]}"><div><div class="f"><span class="n">${fa(i+1)}</span><b>${b[0]}</b><small style="color:var(--muted)">${b[1]} · برای دیدن توضیح بزنید</small></div><div class="b">${b[2]}<small style="color:var(--muted);margin-top:6px">${b[3]}</small></div></div></div>`).join('')}</div>`},
time(){const o=C.map((c,i)=>[c,i]).sort((a,b)=>a[0].y-b[0].y||a[1]-b[1]);
 return `<span class="chip n">نقشهٔ راه</span><h2 style="margin-top:6px">نقدها در گذر زمان</h2><p class="lead">از ۱۹۳۰ تا ۱۹۹۷؛ روی هر نقد بزنید تا مستقیم به همان مرحله بروید.</p><div class="tl">${o.map(([c,i])=>`<div class="ti" style="--h:${HUE[c.a]}"><button data-j="${3+i}"><span class="y">${fa(c.y)}</span><span><b>${c.n}</b><small>${ICO[c.a]} ${c.a} · ${c.evt}</small></span></button></div>`).join('')}</div>`},
crit(i){const c=C[i],p=S.ph;
 const body=[
 `<div class="box b-no"><b>🔎 شاکی: ادعا و شاهد</b>${c.p}</div>`,
 `<div class="box b-no" style="opacity:.78"><b>🔎 شاکی</b>${c.p}</div><div class="box b-ok"><b>🛡️ دفاعیهٔ اسکینر و رفتارگراها</b>${c.d}</div><div class="box b-a"><b>📌 ارزیابی</b>${c.i}</div>`,
 `<div class="box b-a"><b>💡 نظریهٔ برآمده</b>${c.th}</div><div class="box b-m"><b>🛠️ راهکار عملی</b>${c.rm}</div>`,
 `<h3>${c.q}</h3><div class="opts">${c.o.map((o,k)=>{const a=S.qz[i];const cl=a===undefined?'':(k===c.qa?'ok':(k===a?'no':''));return `<button class="op ${cl}" data-q="${k}" ${a!==undefined?'disabled':''}>${o}</button>`}).join('')}</div>${S.qz[i]!==undefined?`<div class="box ${S.qz[i]===c.qa?'b-ok':'b-no'}"><b>${S.qz[i]===c.qa?'✅ درست':'❌ نادرست'}</b>${c.qw}</div>`:''}
 <h3 style="margin-top:16px">رأی شما: این نقد…</h3><div class="vote"><button class="vb v2" data-v="2" aria-pressed="${S.vote[i]===2}">قانع‌کننده است</button><button class="vb v1" data-v="1" aria-pressed="${S.vote[i]===1}">تا حدی</button><button class="vb v0" data-v="0" aria-pressed="${S.vote[i]===0}">دفاع کافی است</button></div>`][p];
 const m=c.s.match(/^(.*?\(\d{4}[^)]*\))(.*)$/);
 return `<div class="crit" style="--h:${HUE[c.a]}"><div class="chead"><div class="badge" aria-hidden="true">${ICO[c.a]}</div><div><div class="no">نقد ${fa(i+1)} از ${fa(C.length)} — ${c.a} — سال ${fa(c.y)}</div><h2>${c.n}</h2></div></div>
 <div class="chips"><span class="chip n">قوت شواهد ${meter(c.ev)} ${c.evt}</span><span class="chip n">اثر بر نظریه: ${c.ef}</span></div>
 <div class="src">${m?'<b>'+m[1]+'</b>'+m[2]:c.s}</div>
 <div class="tabs" role="tablist">${PH.map((x,k)=>`<button role="tab" class="${k===p?'cur':''} ${k<=p?'vis':''}" data-t="${k}" ${k>p?'disabled':''}><b>${fa(k+1)}</b>${x}</button>`).join('')}</div>
 <div class="card case" data-ph="${p}">${body}</div></div>`},
match(){return `<span class="chip n">بازی وصل‌کردن</span><h2 style="margin-top:6px">هر نظریه از کدام نقد برآمد؟</h2><p class="lead">برای هر نظریه، نقد مربوط را انتخاب کنید.</p><div class="card">${C.map((c,i)=>{const v=S.mt[i];return `<div class="mrow"><div><b>${c.tn}</b></div><select aria-label="نقد مربوط به ${c.tn}" data-m="${i}" class="${v===undefined?'':(+v===i?'ok':'no')}"><option value="">— انتخاب کنید —</option>${C.map((x,k)=>`<option value="${k}" ${v!==undefined&&+v===k?'selected':''}>${x.n}</option>`).join('')}</select></div>`}).join('')}<div class="vote" style="margin-top:10px"><button class="btn g" id="mfix">برداشتن پاسخ‌های غلط</button></div><p id="msc" class="lead"></p></div>`},
verdict(){const g={};C.forEach((c,i)=>{if(S.vote[i]!==undefined)(g[c.a]=g[c.a]||[]).push(S.vote[i])});
 const vals={};Object.keys(g).forEach(a=>vals[a]=g[a].reduce((x,y)=>x+y,0)/(g[a].length*2));
 const n=Object.keys(S.vote).length;const avg=n?Object.values(S.vote).reduce((a,b)=>a+b,0)/(n*2):0;
 const rank=C.map((c,i)=>[c,S.vote[i]]).filter(x=>x[1]!==undefined).sort((a,b)=>b[1]-a[1]);
 return `<span class="chip n">جمع‌بندی</span><h2 style="margin-top:6px">حکم نهایی شما</h2><div class="card">${radar(vals)}
 <p style="text-align:center"><b>${avg>.66?'از نگاه شما نظریه با ضربه‌های جدی روبه‌رو شده است.':avg>.33?'از نگاه شما نظریه آسیب دیده اما فروریخته نیست؛ بیشتر محدود شده تا رد.':'از نگاه شما رفتارگراها از بیشتر نقدها دفاع موفق کرده‌اند.'}</b></p>
 ${rank.length?`<p style="text-align:center">قوی‌ترین نقد در نگاه شما: <b>${rank[0][0].n}</b></p>`:''}</div>
 <div class="box b-a"><b>نتیجهٔ علمی</b>اسکینر کاملاً رد نشد؛ دامنهٔ ادعایش محدود شد. زیست‌شناسی، شناخت و اجتماع به تقویت اضافه شدند و تقویت در بالین و آموزش همچنان کاربرد دارد.</div>`},
hw(){return `<span class="chip n">تکلیف جلسهٔ هفتم</span><h2 style="margin-top:6px">یک نقد مستند بنویسید</h2><p class="lead">در چهار جمله یکی از نقدها را بنویسید؛ در آخر متن آماده را کپی کنید.</p>
<div class="card"><label for="hc" style="margin-top:0">نقد انتخابی</label><select id="hc">${C.map((c,i)=>`<option value="${i}" ${S.hw.c===i?'selected':''}>${c.n}</option>`).join('')}</select><div class="src" id="hsrc">${C[S.hw.c].s}</div>
${['۱) ادعا: نقد چه می‌گوید؟','۲) شاهد پژوهشی: چه پژوهشی آن را نشان داد؟','۳) پاسخ دفاعی: رفتارگراها چه گفتند؟','۴) سهم نقد: چه نظریه یا راهکاری از آن برآمد؟'].map((l,k)=>`<label for="h${k}">${l}</label><textarea id="h${k}" data-h="${k}">${S.hw.t[k]}</textarea>`).join('')}
<div class="vote" style="margin-top:12px"><button class="btn" id="hcp">کپی متن تکلیف</button><button class="btn g" id="hfill">پر کردن از متن درس (راهنما)</button></div><p id="hmsg" class="lead"></p></div>`},
refs(){const all=[];C.forEach(c=>{all.push([c.s,c.ev>=0&&/Cameron|Deci/.test(c.s)]);c.rf.forEach(r=>{const[t,f]=r.split('|');all.push([t,f==='v'])})});
 const seen=new Set();const list=all.filter(x=>!seen.has(x[0])&&seen.add(x[0]));
 return `<span class="chip n">منابع</span><h2 style="margin-top:6px">فهرست ارجاع‌ها</h2><p class="lead">برچسب سبز یعنی عنوان و مشخصات با جستجوی وب مطابقت داده شد؛ برچسب زرد یعنی از دانش عمومی نوشته شده و باید با منبع اصلی تطبیق شود.</p><div class="card">${list.map(([t,f])=>`<div class="ref">${t}<em class="${f?'v':'u'}">${f?'تطبیق‌شده':'نیازمند تطبیق'}</em></div>`).join('')}<div class="vote" style="margin-top:12px"><button class="btn" id="rcp">کپی فهرست</button></div><p id="rmsg" class="lead"></p></div>`},
end(){const q=Object.keys(S.qz).filter(i=>S.qz[i]===C[i].qa).length;const m=Object.keys(S.mt).filter(i=>+S.mt[i]===+i).length;
 return `<section class="hero"><span class="kick">پایان مسیر</span><h1 style="margin-top:8px">کارنامهٔ شما</h1><div class="stats" style="margin-top:12px"><div class="stat" style="background:rgba(255,255,255,.16);color:#fff"><b style="color:#fff">${fa(doneCount())}/${fa(TOT)}</b>مرحله</div><div class="stat" style="background:rgba(255,255,255,.16);color:#fff"><b style="color:#fff">${fa(q)}/${fa(C.length)}</b>پرسش درست</div><div class="stat" style="background:rgba(255,255,255,.16);color:#fff"><b style="color:#fff">${fa(m)}/${fa(C.length)}</b>وصل درست</div></div><p class="lead" style="margin-top:12px">${q+m>=C.length*1.6?'عالی؛ آمادهٔ بحث در کلاس هستید.':'خوب است؛ برای تسلط بیشتر مرحله‌های نقد را دوباره مرور کنید.'}</p><div class="go"><button class="btn w" id="prt">چاپ یا ذخیرهٔ PDF</button><button class="btn h" id="again">شروع دوباره</button></div></section>`}
};
/* ============ render ============ */
function render(){const s=ST[S.i];$('#stage').innerHTML=`<div class="step">${V[s.k](s.k==='crit'?s.i:0)}</div>`;
 $('#sub').textContent=s.t;$('#pgi').style.width=Math.round(doneCount()/TOT*100)+'%';
 $('#prev').disabled=S.i===0&&S.ph===0;
 const last=S.i===ST.length-1;$('#next').style.visibility=last?'hidden':'visible';
 $('#next').textContent=(s.k==='crit'&&S.ph<3)?'ادامه ←':'بعدی ←';
 $('#next').disabled=!canNext();$('#hint').textContent=hintText();
 bind();drawer();save()}
const copy=(txt,el)=>{const ok=()=>el.textContent='کپی شد';(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(ok,()=>{const a=document.createElement('textarea');a.value=txt;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){el.textContent='کپی نشد؛ متن را دستی انتخاب کنید'}a.remove()})};
function bind(){const st=$('#stage');
 $$('.fl',st).forEach(f=>{const t=()=>f.classList.toggle('t');f.onclick=t;f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}}});
 $$('[data-q]',st).forEach(b=>b.onclick=()=>{S.qz[ST[S.i].i]=+b.dataset.q;render()});
 $$('[data-v]',st).forEach(b=>b.onclick=()=>{S.vote[ST[S.i].i]=+b.dataset.v;render()});
 $$('[data-t]',st).forEach(b=>b.onclick=()=>{S.ph=+b.dataset.t;render()});
 $$('[data-j]',st).forEach(b=>b.onclick=()=>go(+b.dataset.j));
 $$('[data-m]',st).forEach(x=>x.onchange=()=>{if(x.value==='')delete S.mt[x.dataset.m];else S.mt[x.dataset.m]=x.value;render()});
 const mf=$('#mfix',st);if(mf){const ok=Object.keys(S.mt).filter(i=>+S.mt[i]===+i).length;$('#msc',st).textContent=Object.keys(S.mt).length?fa(ok)+' مورد از '+fa(C.length)+' درست است':'';mf.onclick=()=>{Object.keys(S.mt).forEach(i=>{if(+S.mt[i]!==+i)delete S.mt[i]});render()}}
 const hc=$('#hc',st);if(hc){hc.onchange=()=>{S.hw.c=+hc.value;$('#hsrc').textContent=C[S.hw.c].s;save()};
  $$('[data-h]',st).forEach(t=>t.oninput=()=>{S.hw.t[+t.dataset.h]=t.value;$('#next').disabled=!canNext();$('#hint').textContent=hintText();save()});
  $('#hfill').onclick=()=>{const c=C[S.hw.c];S.hw.t=[c.p,c.i,c.d,c.th];save();render()};
  $('#hcp').onclick=function(){const c=C[S.hw.c];copy('نقد مستند به نظریهٔ اسکینر: '+c.n+'\nمنبع: '+c.s+'\n\n'+S.hw.t.map((t,k)=>(k+1)+') '+t).join('\n'),$('#hmsg'))}}
 const rc=$('#rcp',st);if(rc)rc.onclick=()=>copy($$('.ref',st).map(r=>r.firstChild.textContent).join('\n\n'),$('#rmsg'));
 const sb=$('#start',st);if(sb)sb.onclick=()=>{const n=ST.findIndex((s,i)=>!S.done[i]&&s.k!=='intro');go(n<0?ST.length-1:n,0)};
 const tr=$('#tour',st);if(tr)tr.onclick=()=>go(2);
 const pr=$('#prt',st);if(pr)pr.onclick=()=>print();
 const ag=$('#again',st);if(ag)ag.onclick=()=>{if(confirm('همهٔ پیشرفت پاک شود؟')){S=fresh();render()}}}
function go(i,ph=0){S.i=Math.max(0,Math.min(ST.length-1,i));S.ph=ph;render();scrollTo({top:0,behavior:'smooth'})}
function next(){if(!canNext())return;const s=ST[S.i];
 if(s.k==='crit'&&S.ph<3){S.ph++;render();scrollTo({top:0,behavior:'smooth'});return}
 S.done[S.i]=true;if(S.i<ST.length-1)go(S.i+1);else render()}
function prev(){const s=ST[S.i];if(s.k==='crit'&&S.ph>0){S.ph--;render();return}
 if(S.i>0){const p=ST[S.i-1];go(S.i-1,p.k==='crit'?3:0)}}
function drawer(){let g='';$('#list').innerHTML=ST.map((s,i)=>{const h=s.g!==g?(g=s.g,`<div class="sg">${s.g}</div>`):'';return h+`<button class="si ${i===S.i?'cur':''} ${S.done[i]?'done':''}" data-g="${i}"><span>${S.done[i]?'✓':fa(i+1)}</span>${s.t}</button>`}).join('');
 $$('[data-g]').forEach(b=>b.onclick=()=>{$('#dr').classList.remove('on');go(+b.dataset.g)})}
$('#next').onclick=next;$('#prev').onclick=prev;
$('#menu').onclick=()=>$('#dr').classList.add('on');
$('#dr').onclick=e=>{if(e.target.id==='dr')$('#dr').classList.remove('on')};
$('#rst').onclick=()=>{if(confirm('همهٔ پیشرفت پاک شود؟')){S=fresh();$('#dr').classList.remove('on');render()}};
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowLeft')next();if(e.key==='ArrowRight')prev();if(e.key==='Escape')$('#dr').classList.remove('on')});
$('#th').onclick=()=>{const d=document.documentElement;const cur=d.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');d.dataset.theme=cur==='dark'?'light':'dark';try{localStorage.setItem('skc-t',d.dataset.theme)}catch(e){}};
try{const t=localStorage.getItem('skc-t');if(t)document.documentElement.dataset.theme=t}catch(e){}
render();
