/* The single list of courses. Add a course or a session here and the home page,
   the dock and the session list on every page pick it up.
   read = notes, learn = animated lesson, quiz = quiz anchor, more = other pages */
window.COURSES=[
 {id:'cog',t:'روان‌شناسی شناختی پیشرفته',s:'شناختی',icon:'brain',
  read:'Cognitive-Psychology-Sessions-1-6-Explorer.html',learn:'Cognitive-Psychology-Animated-Lesson.html',quiz:'Cognitive-Psychology-Animated-Lesson.html#quiz',
  more:[['خطاهای شناختی: ۳۶ الگو','Cognitive-Errors-Animated-Lesson.html'],['فیلم خطاهای شناختی','Cognitive-Errors-Film.html'],['خلاصهٔ کتاب (۱۲ فصل)','Book-Summary-Cognitive.html']],
  /* sessions follow the dated notes; the lesson has 4 and 5 the other way round */
  learnMap:{4:5,5:4},
  sessions:['هوش، یادگیری و رشد مغز','زبان، شبیه‌سازی و شناخت','کاربردهای علوم شناختی و استرس','روش‌های اندازه‌گیری و تصویربرداری مغز','سلول‌ها و امواج مغز','ادراک و خطاهای ادراکی','پایان ادراک و مقدمهٔ بازی']},
 {id:'lrn',t:'روان‌شناسی یادگیری',s:'یادگیری',icon:'bulb',
  read:'Learning-Psychology-Sessions-1-6-Illustrated.html',learn:'Learning-Psychology-Animated-Lesson.html',quiz:'Learning-Psychology-Animated-Lesson.html#quiz',
  more:[['خلاصهٔ کتاب (۱۲ فصل)','Learning-Psychology-Book-Summary.html'],['دورهٔ نقد اسکینر','Skinner-Critique-Course.html'],['کلیپ نقد اسکینر','Skinner-Critique-Clip.html'],['میزگرد نقد اسکینر','Skinner-Critique-Tribunal.html'],['جهان نظریه‌های یادگیری','Learning-Theories-World.html']],
  sessions:['جایگاه یادگیری و تعریف آن','پیاژه، نظریه‌ها و روش پژوهش','تاریخچه، انتقال و حافظه','مکاتب نخست و ثورندایک','تجدیدنظر ثورندایک و ورود به اسکینر','شرطی‌سازی کنشگر اسکینر','برنامه‌های تقویت در نظریهٔ اسکینر','تولمن و رفتارگرایی هدفمند']},
 {id:'ld',t:'اختلالات یادگیری',s:'اختلالات',icon:'puzzle',
  read:'Learning-Disorders-Sessions-1-8-Explorer.html',learn:'Learning-Disorders-Animated-Lesson.html',quiz:'Learning-Disorders-Animated-Lesson.html#quiz',
  more:[['نقشهٔ ذهنی تعاملی','Learning-Disorders-MindMaps.html'],['فلش‌کارت‌ها','Learning-Disorders-Animated-Lesson.html#icards']],
  sessions:['فرایند ارزیابی و تشخیص','خواندن، نوشتن و ریاضیات','ارزیابی حرکتی و تشخیص افتراقی','مهارت‌های شناختی و خواندن','یکپارچگی حسی و ملاک‌های تشخیصی','وکسلر و توانایی‌های شناختی','توجه، حافظه، ادراک و تفکر','ادراک لمسی و نشانه‌های زودهنگام','نشانه‌های رشدی تا ۶ سال و پروندهٔ دنیا','ارزیابی رشد و مداخلهٔ زودهنگام از دیدگاه لرنر','آمادگی پیش از دبستان و فرایند تشخیص','تحول حرکتی، بازی‌های بازداری و حافظهٔ دیداری']},
 {id:'mod',t:'الگوهای آموزشی',sessions:[]},
 {id:'rel',t:'روان‌شناسی تحولی دینی',s:'تحول دینی',icon:'sun',
  read:'Religious-Development-Notes.html',learn:'Religious-Development-Animated-Lesson.html',quiz:'Religious-Development-Animated-Lesson.html#quiz',
  more:[['فلش‌کارت‌ها','Religious-Development-Animated-Lesson.html#cards']],
  sessions:['گلدمن و آموزش دینی کودکان','هارمز و تصور کودک از خدا','الکایند و نکته‌های روش تحقیق','آموزش دینی متناسب با مرحلهٔ رشد','ایمان و کانون‌های ارزش','مراحل ایمان فولر و نقدهای آن']}
];
