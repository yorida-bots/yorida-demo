# -*- coding: utf-8 -*-
# Generates assets/lang.js, patches builder.js for LTR, injects lang.js into all pages.
import json, re, glob, io

D = {
# ===== shared chrome / nav =====
"يوريدا":"Yorida","بوتات واتساب لمنشأتك":"WhatsApp bots for your business",
"الرئيسية":"Home","الفلوهات":"Flows","المحادثات":"Conversations","الوارد":"Inbox","صندوق الوارد":"Inbox",
"جهات الاتصال":"Contacts","الرسائل الجماعية":"Broadcasts","قوالب البوت":"Bot Templates","قوالب واتساب":"WhatsApp Templates",
"مركز الذكاء":"AI Center","التحليلات":"Analytics","المسارات":"Pipelines","الحقول المخصصة":"Custom Fields",
"الوسوم":"Tags","مواضيع البريد":"Email Topics","سجل الأخطاء":"Error Log","الأدوات":"Tools","الإعدادات":"Settings",
"المحفزات والإجراءات":"Triggers & Actions","فرق الوارد":"Inbox Teams","ساعات العمل":"Working Hours","الأدمنز":"Admins",
"الوضع الداكن":"Dark Mode","تبديل الوضع الداكن":"Toggle dark mode","تبديل المظهر":"Toggle theme",
"القنوات":"Channels","التكاملات":"Integrations","الترجمات":"Translations","التخصيصات":"Assignments","الاشتراك":"Subscription",
"الحملات التدريجية":"Drip Campaigns","التجارة الإلكترونية":"E-commerce","الاستبيانات":"Surveys","الاستطلاعات":"Polls",
# ===== titles =====
"يوريدا — باني الفلو":"Yorida — Flow Builder","يوريدا — الفلوهات":"Yorida — Flows","يوريدا — المحادثات":"Yorida — Conversations",
"يوريدا — جهات الاتصال":"Yorida — Contacts","يوريدا — الرسائل الجماعية":"Yorida — Broadcasts","يوريدا — قوالب البوت":"Yorida — Bot Templates",
"يوريدا — مركز الذكاء":"Yorida — AI Center","يوريدا — التحليلات":"Yorida — Analytics","يوريدا — المسارات":"Yorida — Pipelines",
"يوريدا — الحقول المخصصة":"Yorida — Custom Fields","يوريدا — الوسوم":"Yorida — Tags","يوريدا — مواضيع البريد":"Yorida — Email Topics",
"يوريدا — سجل الأخطاء":"Yorida — Error Log","يوريدا — الأدوات":"Yorida — Tools","يوريدا — الإعدادات":"Yorida — Settings",
"يوريدا — المحفزات والإجراءات":"Yorida — Triggers & Actions","يوريدا — فرق الوارد":"Yorida — Inbox Teams",
"يوريدا — ساعات العمل":"Yorida — Working Hours","يوريدا — الأدمنز":"Yorida — Admins","يوريدا — تسجيل الدخول":"Yorida — Login",
"يوريدا — قناة واتساب":"Yorida — WhatsApp Channel","يوريدا — عرض تجريبي":"Yorida — Demo",
# ===== buttons / common =====
"حفظ":"Save","إلغاء":"Cancel","إضافة":"Add","إضافة جديد":"Add New","+ إضافة":"+ Add","+ إضافة جديد":"+ Add New",
"+ إنشاء جديد":"+ Create New","+ إرسال":"+ Send","إرسال":"Send","حذف":"Delete","نسخ":"Duplicate","تثبيت":"Install","مثبّت ✓":"Installed ✓",
"تطبيق":"Apply","رجوع":"Back","رجوع للرئيسية":"Back to home","رجوع للفلوهات":"Back to flows","بحث":"Search",
"إعادة تسمية":"Rename","تعديل الاسم":"Edit name","تحديث":"Update","تنزيل":"Download","إغلاق":"Close","نفّذ":"Run",
"نعم، احذف":"Yes, delete","لا":"No","نعم":"Yes","من":"From","إلى":"To","كل":"All","الكل":"All","فتح الباني":"Open builder",
"إكمال البناء":"Continue building","إنشاء فلو":"Create Flow","+ إنشاء فلو":"+ Create Flow","فلو جديد":"New flow",
"حذف الفلو؟":"Delete flow?","حذف الفلو":"Delete flow","معاينة الفلو":"Preview flow","نشر / إيقاف":"Publish / Unpublish",
"منشور":"Published","مسودة":"Draft","بلوكات":"blocks","بلوكاً":"blocks","↩ استعادة الفلوهات التجريبية المحذوفة":"↩ Restore deleted demo flows",
"تصفية ▾":"Filter ▾","إجراءات ▾":"Actions ▾","إلغاء التحديد":"Clear selection","إضافة وسم":"Add Tag","🏷 إضافة وسم":"🏷 Add Tag",
"👤 تعيين المحادثة لأدمن":"👤 Assign conversation to admin","🧩 تعيين حقل مخصص":"🧩 Set custom field","🗑 حذف العميل":"🗑 Delete contact",
"⋯ خيارات إضافية":"⋯ More options","⬆ استيراد جهات اتصال (Excel/CSV)":"⬆ Import contacts (Excel/CSV)","⬇ تصدير البيانات (Excel/CSV)":"⬇ Export data (Excel/CSV)",
"+ شرط":"+ Condition","الشروط التالية:":"the following conditions:","جهات الاتصال التي تطابق":"Contacts matching",
"بحث بالاسم أو الجوال …":"Search by name or phone …","معيّن إلى":"Assigned to","المصدر":"Source","الاسم":"Name","الحالة":"Status",
"التاريخ":"Date","النوع":"Type","الوصف":"Description","العميل":"Customer","آخر ظهور":"Last seen","متابعة":"Continue",
"غير مقروء":"Unread","غير مردود":"Unreplied","معطّل":"Disabled","مفعّل":"Enabled","مفعّلة":"Enabled","متصل":"Connected","ربط":"Connect",
"لا وسوم":"No tags","اسم الوسم":"Tag name","اسم الحقل":"Field name","اسم المجلد":"Folder name","اسم الأدمن":"Admin name",
"＋ مجلد جديد":"＋ New folder","نص":"Text","رقم":"Number","تاريخ":"Date","قائمة":"List","بحث في الحقول …":"Search fields …",
"بحث في الوسوم …":"Search tags …","بحث في المواضيع …":"Search topics …","بحث في السجل …":"Search log …",
"اسم الموضوع":"Topic name","تحليلات البريد":"Email analytics","أُرسلت":"Sent","سُلّمت":"Delivered","شوهدت":"Seen","نُقر رابطها":"Link clicked","فشلت":"Failed",
"صفحة 1 من 1":"Page 1 of 1","المستلمون:":"Recipients:","الجمهور المقدّر ⓘ":"Estimated audience ⓘ",
"لا أخطاء — كل شيء سليم ✅":"No errors — everything is healthy ✅",
"الوارد ⓘ":"Inbox ⓘ","الحملة":"Campaign","الردود":"Replies","الرسائل":"Messages","الأصوات":"Votes","الأسئلة":"Questions",
"الإجراء":"Action","الإجراءات":"Actions","عندما يحدث":"When this happens","⚡ عندما يحدث هذا":"⚡ When this happens","🧩 الإجراءات":"🧩 Actions",
"استخدم المحفزات لأتمتة المهام عند حدوث أحداث داخل البوت.":"Use triggers to automate tasks when events happen inside your bot.",
"محفز جديد":"New trigger","+ إضافة محفز":"+ Add trigger","+ محفزات":"+ Triggers","+ إجراءات":"+ Actions","اسم المحفز":"Trigger name",
"اسم النموذج":"Form name","اسم الحملة":"Campaign name","اسم الفعالية":"Event name","اسم المنتج":"Product name","اسم الفرع":"Branch name","اسم العرض":"Offer name",
"اسم خدمة جديدة":"New service name","اسم نقطة الدخول":"Entry point name",
"مثال: ترحيب العملاء الجدد":"e.g. Welcome new customers","مثال: وردية المساء":"e.g. Evening shift","مثال: عميل VIP":"e.g. VIP customer",
"مثال: فاتورة الطلب":"e.g. Order invoice","مثال: رقم اللوحة":"e.g. Plate number","مثال: تجهيز الدمام":"e.g. Dammam prep",
"مثال: حملة ديسمبر":"e.g. December campaign","مثال: تقييم تجربة الحجز":"e.g. Rate the booking experience","مثال: ما الخدمة الأهم لك؟":"e.g. Which service matters most to you?",
"مثال: متابعة ما بعد الخدمة":"e.g. Post-service follow-up","مثال: معاينة سيارة":"e.g. Car viewing","مثال: انستغرام-البايو":"e.g. instagram-bio",
"إضافة جدول":"Add schedule","حذف الجدول":"Delete schedule","إعادة تسمية الحساب":"Rename account","تغيير شعار الحساب":"Change account logo",
"إعادة تعيين كلمة المرور":"Reset password","حذف الأدمن":"Delete admin","تعديل الصلاحيات":"Edit permissions","الصلاحيات":"Permissions",
"البريد الإلكتروني":"Email","وصول كامل لكل أقسام الحساب":"Full access to all account sections","سوبر أدمن":"Super Admin",
"سجل نشاط الأدمنز":"Admins activity log","الإشعارات":"Notifications","إدارة":"Management","إدارة الأعضاء":"Manage members",
"أعضاء الفريق":"Team members","إنشاء فريق":"Create team","حذف الفريق":"Delete team","أضف عضواً جديداً لفريق حسابك.":"Add a new member to your account team.",
"حسّن إدارة محادثات الوارد بتجميع أعضاء الفريق حسب المهارات والأقسام ومستويات الدعم.":"Improve inbox management by grouping team members by skills, departments and support levels.",
"تتبّع أداء الموظفين بناءً على ساعات عملهم.":"Track agent performance based on their working hours.",
"إجازة":"Off","أيام عمل":"working days","ترتبط المواعيد بساعات العمل في الإعدادات.":"Appointments are linked to working hours in Settings.",
"إلغاء الاشتراك":"Cancel subscription","حذف الحساب":"Delete account","ستُحذف كل البيانات المرتبطة بهذا البوت خلال 24 ساعة.":"All data linked to this bot will be deleted within 24 hours.",
"وضع التطوير":"Development mode","يعمل البوت للأدمنز فقط. فعّله أثناء بناء البوت إذا لا تريد أن يستخدمه غير الأدمنز.":"The bot works for admins only. Enable it while building if you don't want anyone else using it.",
"الفلو الاحتياطي":"Fallback flow","إذا لم تطابق رسالة العميل أي كلمة مفتاحية وفشل الذكاء الاصطناعي، يُرسل هذا الفلو.":"If the customer's message matches no keyword and AI fails, this flow is sent.",
"عندما يرسل العميل 'START' أو 'SUBSCRIBE'.":"When the customer sends 'START' or 'SUBSCRIBE'.","عندما يرسل العميل 'STOP' أو 'UNSUBSCRIBE'.":"When the customer sends 'STOP' or 'UNSUBSCRIBE'.",
"غيّر أي نص تستخدمه الفلوهات الجاهزة. احصل على ملف الترجمة.":"Change any text the ready-made flows use. Get the translation file.",
"لون الهوية":"Brand color","يُستخدم هذا اللون على الأزرار ليطابق هويتك في صفحة الهبوط والبريد ودردشة الويب.":"This color is used on buttons to match your identity on the landing page, email and web chat.",
"الدولة الافتراضية":"Default country","رفع ملف":"Upload file","عام":"General","معرّف الحساب: 1918616":"Account ID: 1918616","معرّف المستخدم: 1001804657":"User ID: 1001804657",
"المفتاح: I1WdZcn2eM0PkOwMyha2":"Key: I1WdZcn2eM0PkOwMyha2",
"تعاون بسلاسة مع فريقك، عيّن الأدوار، وبسّط إدارة الحساب لإنتاجية أعلى.":"Collaborate smoothly with your team, assign roles, and simplify account management for higher productivity.",
"الكلمات المفتاحية":"Keywords","رسالة العميل (الكلمة المفتاحية)":"Customer message (keyword)","رسالة العميل (الكلمة)":"Customer message (keyword)",
"نص الرد":"Reply text","رد البوت":"Bot reply","رسالة نصية":"Text message","الفلو المرتبط":"Linked flow","فلو":"Flow","اربط مزوّد الذكاء الاصطناعي":"Connect an AI provider",
"مفتاح API":"API key","رد فوراً على رسائل عملائك بذكاء اصطناعي مدرّب على بيانات منشأتك.":"Reply instantly to customer messages with AI trained on your business data.",
"ردود تلقائية ذكية مدعومة بالذكاء الاصطناعي":"Smart auto-replies powered by AI","لا كلمات مفتاحية بعد — أضف أول كلمة":"No keywords yet — add your first one",
"مثال: أسعار":"e.g. prices","نسخة تجريبية — لا يُرسل المفتاح لأي خادم، يُحفظ العرض فقط.":"Demo — the key is never sent to any server, only the display is saved.",
"نظرة عامة على الأداء":"Performance overview","مؤشرات العملاء والمحادثات وزمن الرد":"Customer, conversation and response-time metrics",
"آخر 7 أيام":"Last 7 days","آخر 30 يوماً":"Last 30 days","اليوم":"Today","أمس":"Yesterday","إجمالي العملاء":"Total customers","العملاء الجدد":"New customers",
"محادثات مفتوحة":"Open conversations","+9 اليوم":"+9 today","+2 عن أمس":"+2 vs yesterday","+5 عن أمس":"+5 vs yesterday",
"كل الأرقام تجريبية للمعاينة — النسخة الحية تسحب من حسابك الفعلي.":"All numbers are demo placeholders — the live version pulls from your real account.",
"فلو أنشأته من الباني":"Flow you created in the builder",
"فلوهات واتساب":"WhatsApp Flows","فلوهات واتساب (WhatsApp Flows) — نماذج تفاعلية داخل المحادثة.":"WhatsApp Flows — interactive forms inside the conversation.",
"رسائل القوالب":"Template messages","القوالب":"Templates","+ قالب جديد":"+ New template","الفئة":"Category","اللغة":"Language",
"الاسم الظاهر للعملاء في واتساب":"Display name shown to customers on WhatsApp","جودة الرقم":"Number quality","تقييم جودة الرقم من ميتا":"Number quality rating from Meta",
"عالية 🟢":"High 🟢","حد الرسائل":"Messaging limit","عدد العملاء الذين يمكن مراسلتهم كل 24 ساعة":"Customers you can message every 24 hours",
"المكالمات":"Calls","مكالمات واتساب الصوتية تُدار من هنا في النسخة الحية — لا توجد مكالمات في الديمو.":"WhatsApp voice calls are managed here in the live version — no calls in the demo.",
"روابط مفيدة":"Useful links","حساب تجريبي ثانٍ":"Second demo account",
"نسخة تجريبية للمعاينة — اكتب أي رقم جوال وأي رمز PIN وسيدخلك مباشرة. كل البيانات وهمية.":"Demo preview — enter any phone number and any PIN to sign in. All data is fake.",
"أهلاً بعودتك. أدخل بياناتك للمتابعة إلى لوحة التحكم.":"Welcome back. Enter your details to continue to the dashboard.",
"رقم الجوال":"Phone number","رمز PIN":"PIN code","دخول":"Sign in","تسجيل الدخول":"Login","أدخل رقم الجوال ورمز PIN للمتابعة":"Enter your phone number and PIN to continue",
# ===== builder chrome =====
"إضافة بلوك":"Add block","إضافة بلوك — اضغط أو اسحب للكانفس":"Add block — click or drag to the canvas",
"تراجع (Ctrl+Z)":"Undo (Ctrl+Z)","إعادة (Ctrl+Y)":"Redo (Ctrl+Y)","تكبير":"Zoom in","تصغير":"Zoom out","ملاءمة":"Fit",
"خريطة مصغرة — اضغط للانتقال":"Minimap — click to jump","⚡ المحفز":"⚡ Trigger",
"Send Message — نص، وسائط، أزرار، قوالب":"Send Message — text, media, buttons, templates",
"Condition — تفرّع حسب تطابق الشروط":"Condition — branch by matching conditions",
"Actions — API، حقول، وسوم، تحويل…":"Actions — API, fields, tags, assign…",
"Follow Up — انتظار رد العميل ثم المتابعة":"Follow Up — wait for the customer's reply, then follow up",
"Start Flow — ينقل العميل لفلو آخر":"Start Flow — moves the customer to another flow",
"Split Traffic — توزيع بنِسَب بين مسارات":"Split Traffic — split by percentage across paths",
"Send Email — بريد للعميل أو للفريق":"Send Email — email to the customer or team",
"Wait — تأخير قبل الخطوة التالية":"Wait — delay before the next step",
"Landing Page — صفحة مرتبطة بالفلو":"Landing Page — page linked to the flow",
"Add Notes — ملاحظة داخلية على اللوحة":"Add Notes — internal note on the canvas",
# ===== builder block internals =====
"إرسال رسالة":"Send Message","شرط":"Condition","إجراءات":"Actions","بداية الفلو":"Flow Start","بداية":"Start","سؤال":"Question",
"لا يطابق كل هذه الشروط":"The user doesn't match all these conditions","بدون شروط بعد":"No conditions yet",
"يحتوي":"Contains","لا يحتوي":"Doesn't contain","يساوي":"Is","لا يساوي":"Is not","يبدأ بـ":"Starts with","ينتهي بـ":"Ends with",
"أكبر من":"Greater than","أصغر من":"Less than","أكبر أو يساوي":"Greater or equal","أصغر أو يساوي":"Less or equal","له قيمة":"Has value","بلا قيمة":"Has no value",
"مطابق":"Matches","غير مطابق":"Doesn't match","كل الشروط التالية (AND)":"All of the following (AND)","أي شرط من التالية (OR)":"Any of the following (OR)",
"إضافة شرط":"Add condition","أضف شرطاً واحداً على الأقل.":"Add at least one condition.","الحقل":"Field","القيمة":"Value","القيمة…":"Value…",
"فحص الشرط مقابل عميل":"Test condition against a customer","فحص تجريبي: الشرط مطابق ✅ (ديمو)":"Demo test: condition matches ✅ (demo)",
"نجاح":"Success","فشل":"Failed","تم التسليم":"Delivered","فشل الإرسال":"Send failed","طلب API خارجي":"External API Request","إشعار المشرفين":"Notify Admins",
"اكتب رسالة…":"Write a message…","صورة":"Image","فيديو":"Video","مقطع صوتي":"Audio clip","ملف":"File","بطاقة":"Card","كاروسيل":"Carousel",
"بدون عنوان":"Untitled","-- بانتظار رد العميل --":"-- Waiting for customer's reply --","اطلب البيانات…":"Ask for data…","تم حفظ البيانات":"Data saved",
"قائمة واتساب — ":"WhatsApp list — ","خيارات":"options","محتوى القالب…":"Template content…","⏳ مؤشر كتابة":"⏳ Typing indicator","▶ تشغيل تجريبي":"▶ Test run","متصل الآن":"Online now","مسندة إلى:":"Assigned to:","محادثة عبر واتساب":"Conversation via WhatsApp","عميل متكرر":"Repeat customer","ملاحظة داخلية":"Internal note","ثوانٍ":"seconds",
"اكتب نصك …":"Type your text …","أدخل العنوان الرئيسي …":"Enter the headline …","أو أدخل رابطاً https://…":"Or paste a URL https://…",
"رابط الصورة https://… (أو ارفعها)":"Image URL https://… (or upload)","الرفع غير مفعّل في الديمو — الصق رابط الصورة":"Upload is disabled in the demo — paste the image URL",
"اسم الملف أو رابطه":"File name or URL","عنوان البطاقة":"Card title","العنوان الرئيسي":"Headline","العنوان (مطلوب)":"Headline (required)",
"النص الفرعي":"Subtext","النص":"Text","الجسم":"Body","الترويسات":"Headers","النص التمهيدي (Preheader)":"Preheader","تعليق (حتى 1024 حرف)":"Comment (up to 1024 chars)",
"نص الزر":"Button text","نص الزر (20 حرفاً)":"Button text (20 chars)","نص الزر (حتى 20 حرفاً)":"Button text (up to 20 chars)","نص السؤال":"Question text",
"نص الطلب (السؤال)":"Request text (question)","نص العنوان":"Title text","نص الملاحظة":"Note text","نص الإشعار":"Notification text",
"زر":"Button","أزرار الرسالة: 3 كحد أقصى (قاعدة ميتا).":"Message buttons: max 3 (Meta rule).","الحد الأقصى 3 أزرار (قاعدة ميتا)":"Max 3 buttons (Meta rule)",
"الحد الأقصى 10 بطاقات (قاعدة ميتا)":"Max 10 cards (Meta rule)","الحد الأقصى 10 خيارات (قاعدة ميتا)":"Max 10 options (Meta rule)",
"الحد الأقصى 3 أزرار لكل بطاقة (قاعدة ميتا)":"Max 3 buttons per card (Meta rule)","الكاروسيل يحتاج بطاقتين على الأقل (قاعدة ميتا)":"Carousel needs at least 2 cards (Meta rule)",
"الكاروسيل: 10 بطاقات كحد أقصى (قاعدة ميتا).":"Carousel: max 10 cards (Meta rule).","الكاروسيل: بطاقتان على الأقل (قاعدة ميتا).":"Carousel: at least 2 cards (Meta rule).",
"قائمة الخيارات: 10 كحد أقصى (قاعدة ميتا).":"Options list: max 10 (Meta rule).","جسم الرسالة يتجاوز 1024 حرف — الحد الرسمي من ميتا.":"Message body exceeds 1024 chars — Meta's official limit.",
"القوالب المعتمدة هي الوحيدة المسموح بها خارج نافذة 24 ساعة.":"Only approved templates are allowed outside the 24-hour window.",
"المتابعة بعد أكثر من 24 ساعة تتطلب قالباً معتمداً.":"Following up after more than 24 hours requires an approved template.",
"رسالة القالب: اختر قالباً معتمداً.":"Template message: choose an approved template.","رسالة قالب":"Template message",
"إضافة صف":"Add row","إضافة ملاحظة":"Add note","إزالة":"Remove","سطر فاصل":"Divider","رد":"Reply","رابط":"Link","خيار":"Option","خيار 1":"Option 1","خيار 2":"Option 2",
"قائمة خيارات":"Options list","اختيار متعدد":"Multiple choice","عدّاد أحرف":"Character counter","مؤشر كتابة…":"Typing indicator…",
"انتظار":"Wait","مدة الانتظار مطلوبة.":"Wait duration is required.","نوع التأخير":"Delay type","ثانية":"second","دقيقة":"minute","دقائق":"minutes","ساعة":"hour","ساعات":"hours","يوم":"day","أيام":"days",
"تشغيل فلو":"Run flow","تشغيل فلو آخر":"Start another flow","الفلو المستهدف":"Target flow","حدد الفلو المستهدف.":"Select the target flow.","— اختر الفلو —":"— Choose a flow —",
"تعيين حقل مخصص":"Set custom field","تعيين حقل: حدد الحقل.":"Set field: choose a field.","مسح حقل مخصص":"Clear custom field","مسح الحقل":"Clear field",
"إضافة وسم":"Add tag","إزالة وسم":"Remove tag","تعيين إلى":"Assign to","إلغاء التعيين":"Unassign","تحويل المحادثة لموظف بشري":"Hand conversation to a human",
"تحويل المحادثة للبوت":"Hand conversation to the bot","تحويل المحادثة إلى مقروءة":"Mark conversation as read","تحويل المحادثة لموظف محدد":"Assign conversation to a specific agent",
"حظر العميل":"Block customer","إلغاء الحظر":"Unblock","حذف العميل":"Delete customer","أرشفة":"Archive","إلغاء الأرشفة":"Unarchive",
"وضع علامة متابعة":"Add follow-up flag","إزالة علامة المتابعة":"Remove follow-up flag","إلغاء انتظار إدخال العميل":"Cancel waiting for customer input",
"اشتراك بالرسائل الجماعية":"Subscribe to broadcasts","إلغاء الاشتراك بالجماعية":"Unsubscribe from broadcasts","اشتراك البريد (Opt-In)":"Email opt-in","إلغاء اشتراك البريد (Opt-Out)":"Email opt-out",
"تعيين البريد كموثّق":"Mark email as verified","تعيين الجوال كموثّق":"Mark phone as verified",
"تنفيذ كود JavaScript":"Run JavaScript code","// كود JavaScript":"// JavaScript code","توليد رقم/نص عشوائي":"Generate random number/text",
"زيادة بمقدار":"Increase by","إنقاص بمقدار":"Decrease by","إلحاق في البداية":"Prepend","إلحاق في النهاية":"Append","صيغة حسابية":"Formula",
"تنسيق تاريخ":"Format date","التاريخ الحالي":"Current date","الوقت الحالي":"Current time","يوم الأسبوع الحالي":"Current weekday","يوم الشهر الحالي":"Current day of month","الشهر الحالي":"Current month",
"ضمن ساعات العمل":"Within working hours","ضمن فترة":"Within period","خارج فترة":"Outside period","تفاعل خلال آخر 24 ساعة":"Interacted in last 24h",
"جلب بيانات من JSON":"Fetch data from JSON","قراءة صف":"Read row","JSONPath مثل $.code":"JSONPath like $.code","ربط الاستجابة":"Bind response",
"تشغيل Zapier":"Run Zapier","تشغيل Make":"Run Make","تشغيل Pabbly":"Run Pabbly","تسجيل حدث مخصص":"Log custom event","مثال: completed_booking":"e.g. completed_booking",
"جدولة موعد":"Schedule appointment","طلب بيانات المستخدم":"Request user data","طلب بيانات المستخدم: حدد الحقل الذي يُحفظ فيه الرد.":"Request user data: choose the field the reply is saved to.",
"طلب إذن الاتصال":"Request contact permission","طلب الإشعارات":"Request notifications","طلب الاتصال بالمستخدم":"Request user call",
"بدء تسجيل المكالمة":"Start call recording","إنهاء المكالمة":"End call","تحويل المكالمة":"Transfer call","تحديث إعدادات المكالمة":"Update call settings",
"عرض الكتالوج":"Show catalog","إرسال منتجات":"Send products","إرسال بريد":"Send email","البحث عن مواقع قريبة":"Find nearby locations",
"صفحة هبوط":"Landing page","فيديو فيسبوك":"Facebook video","بدء خطوة خارجية":"Start external step",
"اسم الخطوة:":"Step name:","إعادة تسمية":"Rename","تكرار":"Duplicate","حذف":"Delete","تعيين كنقطة بداية":"Set as start point","هذه هي نقطة البداية":"This is the start point",
"تم تعيينها نقطة بداية الفلو":"Set as the flow start point","نسخ رابط الخطوة":"Copy step link","تم نسخ رابط الخطوة":"Step link copied",
"نسخ معرف الخطوة (ID)":"Copy step ID","تم نسخ معرف الخطوة:":"Step ID copied: ","معاينة من هذه الخطوة":"Preview from this step",
"تم الحفظ ✓":"Saved ✓","تم الحفظ ✓ — يظهر في صفحة الفلوهات":"Saved ✓ — appears in the Flows page","تم الربط ✓ — اضغط حفظ":"Connected ✓ — press Save",
"حُذف الربط — اضغط حفظ":"Disconnected — press Save","تم تكرار الخطوة":"Step duplicated","الفلو مسودة — اضغط حفظ":"Flow is a draft — press Save",
"الفلو منشور الآن — اضغط حفظ":"Flow is published now — press Save","فلو بدون اسم":"Untitled flow",
"بلوك الإجراءات فارغ — أضف إجراءً.":"Actions block is empty — add an action.","بلوك الرسالة بلا محتوى — أضف محتوى من لوحة التحرير.":"Message block has no content — add content from the edit panel.",
"طلب API: الرابط مطلوب.":"API request: URL is required.","إشعار المشرفين: النص مطلوب.":"Notify admins: text is required.","حدد المستلم.":"Choose the recipient.",
"المعاينة الحية تتاح عند ربط رقم واتساب — هذا ديمو للتصميم":"Live preview is available once a WhatsApp number is connected — this demo is for design",
"اسم الفلو…":"Flow name…","نوع الرسالة":"Message type","قالب":"Template","نص":"Text","محتوى":"Content","أدوات":"Tools","التنقل":"Navigation","التشغيل الآلي":"Automation",
"التجارة":"Commerce","التكامل":"Integration","النظام":"System","المحادثة":"Conversation","الوسوم والحقول":"Tags & fields","حقول النظام":"System fields",
"القناة الحالية":"Current channel","البريد والجوال":"Email & phone","الاسم الكامل":"Full name","الجنس":"Gender","الدولة":"Country","القارة":"Continent","المنطقة الزمنية":"Timezone",
"آخر رسالة مُرسلة":"Last sent message","آخر إدخال من العميل":"Last customer input","نوع آخر إدخال":"Last input type","آخر تفاعل":"Last interaction","آخر تسليم":"Last delivery",
"تاريخ إنشاء العميل":"Customer creation date","عدد الطلبات":"Order count","إجمالي الإنفاق":"Total spend","السلة فارغة":"Cart is empty","السلة تحتوي عناصر":"Cart has items",
"عميل جديد":"New customer","عميل موجود":"Existing customer","مشترك بالرسائل الجماعية":"Subscribed to broadcasts","محظور":"Blocked","مؤرشف":"Archived",
"كلمات مفتاحية مستلمة":"Received keywords","كود":"Code","رقمي (طول أدنى/أقصى)":"Numeric (min/max length)","أي إدخال":"Any input","بريد إلكتروني":"Email","رقم جوال":"Phone number",
"موقع":"Location","مسافة":"Distance","تاريخ ووقت":"Date & time","رفع فيديو":"Video upload","عنوان رئيسي":"Headline","المسار الرئيسي":"Main path","المسارات — إضافة بطاقة":"Paths — add card",
"توزيع عشوائي":"Random split","توزيع بالتناوب":"Round-robin split","الموضوع":"Subject","الرسائل الجماعية (واتساب)":"Broadcasts (WhatsApp)",
"إلغاء الأرشفة":"Unarchive","إلغاء (Esc)":"Cancel (Esc)","اختبار الآن":"Test now","تُبنى صفحات الهبوط من محرر الصفحات (ديمو)":"Landing pages are built in the page editor (demo)",
"الحالة: 200 ✅ (محاكاة ديمو) — جسم الاستجابة: {":"Status: 200 ✅ (demo simulation) — response body: {",
"🏁 نهاية الفلو":"🏁 End of flow","— اختر الفلو —":"— Choose a flow —","حددها من بلوك البداية":"Set it from the Start block",
"المحفز الذي يشغّل الفلو":"The trigger that runs this flow","الانتقال لخطوة أخرى":"Jump to another step",
# ===== inbox chrome =====
"أنت":"You","بوت":"Bot","بشري":"Human","متاح":"Available","غير متاح":"Unavailable","غير معيّن":"Unassigned","محلولة":"Resolved","معلّقة":"Pending","جديدة":"New",
"واتساب":"WhatsApp","ماسنجر":"Messenger","إنستغرام":"Instagram","إنستقرام":"Instagram","الفرق":"Teams","فريق":"Team","فلاتر محفوظة":"Saved filters",
"ابحث بالاسم أو رقم الجوال...":"Search by name or phone…","اختر محادثة من القائمة":"Pick a conversation from the list","رسايل عملائك تظهر هنا":"Your customers' messages appear here",
"لا توجد نتائج مطابقة":"No matching results","اكتب ردك هنا... ( / للردود الجاهزة )":"Type your reply… ( / for canned responses )",
"ردود جاهزة":"Canned responses","أضف ملاحظة داخلية...":"Add an internal note…","ملاحظة داخلية لا يراها العميل...":"Internal note the customer can't see…",
"حفظ الملاحظة":"Save note","ملاحظات الفريق":"Team notes","🔒 ملاحظة داخلية":"🔒 Internal note","بطاقة العميل":"Customer card","سجل العميل":"Customer log",
"بيانات الطلب":"Order data","الصور المرفقة":"Attached images","إسناد":"Assign","تفعيل الإشعارات":"Enable notifications","الإشعارات مفعّلة ✓":"Notifications enabled ✓",
"اختر محادثة أولاً":"Pick a conversation first","✓ تم الحل":"✓ Resolved","↩ رد للعميل":"↩ Reply to customer","↪️ خطوة":"↪️ Step","🔁 إرسال فلو":"🔁 Send flow","📋 رسالة قالب واتساب":"📋 WhatsApp template message",
"📎 إرسال مستند":"📎 Send document","إرسال مستند":"Send document","قوالب وفلوهات":"Templates & flows","خطوة":"Step",
"أُرسل فلو":"Flow sent","أُرسل قالب":"Template sent","أُرسل المستند":"Document sent","أُرسلت الخطوة":"Step sent","تم إغلاق المحادثة وحلّها.":"Conversation closed and resolved.",
"📎 مستند مرفق:":"📎 Attached document:","إرسال رابط الدفع":"Send payment link",
"بداية الفلو":"Flow start","نهاية الفلو":"End of flow","بوت الفلو":"Flow bot","بوت يوريدا":"Yorida bot","خدمة العملاء":"Customer service","فريق المندوبين":"Field team",
# ===== engine / simulator chrome =====
"محاكاة":"Simulation","(محاكاة — بلا ربط فعلي)":"(simulation — no real connection)","محاكاة — لا يوجد خادم بريد في الديمو":"Simulation — no email server in the demo",
"اكتب رد العميل أو كلمة مفتاحية…":"Type the customer's reply or a keyword…","اكتب رد العميل …":"Type the customer's reply …",
"أضف بلوك «بداية الفلو» أولاً":"Add a «Flow Start» block first","الفلو فارغ — أضف بلوكات أولاً":"Flow is empty — add blocks first",
"أُوقف التنفيذ: تجاوز 250 خطوة (حلقة محتملة في الفلو).":"Execution stopped: over 250 steps (possible loop in the flow).","حلقة محتملة":"Possible loop",
"المدخل غير صحيح، حاول مرة أخرى":"Invalid input, try again","تحقق ✓":"Verified ✓","لم يتحقق ✗":"Not verified ✗",
"ردّ العميل في الوقت المناسب — لن تُرسل رسالة المتابعة.":"The customer replied in time — the follow-up won't be sent.","ردّ العميل قبل انتهاء المدة — أُلغيت المتابعة":"Customer replied before the deadline — follow-up cancelled",
"عادت المحادثة إلى البوت.":"Conversation returned to the bot.","حُوّلت المحادثة لموظف":"Conversation handed to an agent","أُرشفت المحادثة.":"Conversation archived.","أُلغيت أرشفة المحادثة.":"Conversation unarchived.",
"حُذف العميل التجريبي (محاكاة).":"Demo customer deleted (simulation).","عُيّن كموثّق ✓":"Marked as verified ✓","نُفّذ الكود (محاكاة آمنة)":"Code executed (safe simulation)",
"📞 أُنهيت المكالمة.":"📞 Call ended.","بدء التسجيل ⏺":"Start recording ⏺","إيقاف حماية":"Stop protection","إنهاء":"End",
"— أُزيلت من الوارد":"— removed from inbox","— تظهر في الوارد":"— appears in inbox","تصفير عداد الوارد":"Reset inbox counter",
"أُضيف صف في Google Sheets (محاكاة — بلا ربط فعلي).":"A row was added in Google Sheets (simulation — no real connection).",
"أدمن":"Admin","الموظف المناوب":"On-duty agent","فريق الدعم":"Support team","عميل تجريبي":"Demo customer","فلو تجريبي":"Demo flow","خطوة منفّذة":"Executed step","فلو منفّذ":"Executed flow",
"خطوة خارجية":"External step","مواقع قريبة":"Nearby places","رابط معاينة تجريبي":"Demo preview link","بدون رابط — تخطّى":"No URL — skipped",
"توزيع تناوبي → مندوب #1":"Round-robin → agent #1","حسب مسار الحواف":"By edges path","رقم عشوائي":"Random number","حفظ إدخال":"Save input",
"تعيين حقل":"Set field","مسح حقل":"Clear field","تعيين المحادثة":"Assign conversation","تحويل":"Handoff","تحويل لموظف":"To agent","تحويل للبوت":"To bot",
"تحديث الإعدادات":"Update settings","تشغيل":"Run","جلب JSON":"Fetch JSON","تنفيذ JavaScript":"Run JavaScript","حجز موعد":"Book appointment",
"نوع غير قابل للتنفيذ بعد":"Type not executable yet","نوع غير معروف":"Unknown type","لا توجد ملاحظات":"No notes","ملاحظة":"Note","إزالة علامة المتابعة":"Remove follow-up flag",
"علامة متابعة":"Follow-up flag","مقروءة":"Read","مشترك بالبريد":"Subscribed to email","مشترك بالجماعية":"Subscribed to broadcasts",
"كلمة مفتاحية":"Keyword","استبيان":"Survey","إلغاء انتظار الإدخال":"Cancel input wait","إزالة وسم":"Remove tag","أُزالت":"Removed","أُضيفت":"Added",
"{…بيانات JSON تجريبية…}":"{…demo JSON data…}",
# ===== tools page chrome =====
"ويب هوك واردة":"Incoming Webhooks","ويب هوك صادرة":"Outgoing Webhooks","الروابط السحرية":"Magic Links","الرابط السحري":"Magic Link","مولد رموز QR":"QR Code Generator",
"روابط نقاط الدخول":"Entry Point Links","أتمتة إعلانات فيسبوك":"Facebook Ads Automation","حجز المواعيد":"Appointment Booking","الاستبيان":"Survey","الاستطلاع":"Poll",
"معرض السيارات":"Car Showroom","إدارة الأخبار":"News Manager","أخبار السيارات RSS":"Car News RSS","إدارة الفعاليات":"Events Manager","إدارة الاستطلاعات":"Polls Manager",
"محاكي البوت":"Bot Simulator","كود التضمين":"Embed code","اعرض البوت يعمل داخل أي موقع — انسخ الكود والصقه في صفحتك، أو جرّب المحاكي من الشات بلدر مباشرة.":"Show your bot working inside any website — copy the code into your page, or try the simulator right from the builder.",
"اعرض البوت يعمل على أي موقع دون إضافة أي كود.":"Show your bot working on any website without adding any code.",
"أرسل بيانات من أي نظام خارجي إلى هذا الرابط لإنشاء جهة اتصال أو تحديثها أو بدء فلو.":"Send data from any external system to this URL to create or update a contact, or start a flow.",
"استقبل بيانات من أي نظام آخر لإنشاء جهات الاتصال وتحديثها وتشغيل الفلوهات تلقائياً.":"Receive data from any other system to create contacts, update them and run flows automatically.",
"أشعر الأنظمة الأخرى تلقائياً عند وقوع الأحداث في حسابك.":"Notify other systems automatically when events happen in your account.",
"رابط الاستقبال الخاص بك":"Your receiving URL","رابط الويب هوك":"Webhook URL","الأحداث":"Events","الأحداث المُرسَلة":"Sent events","كل الأحداث":"All events",
"أرسل سلسلة رسائل لجهات اتصالك مع الوقت لبناء التفاعل وقيادتهم خلال رحلة الشراء.":"Send a timed series of messages to your contacts to build engagement and lead them through the purchase journey.",
"عدد الرسائل في السلسلة":"Messages in the series","الرسالة الجاهزة":"Ready message","المدة":"Duration",
"رابط سحري يفتح محادثة واتساب مع البوت برسالة جاهزة — مثالي لرموز QR.":"A magic link that opens a WhatsApp conversation with the bot with a prefilled message — perfect for QR codes.",
"الرابط الجاهز للمشاركة":"Ready-to-share link","كل ضغطة على الرابط تبدأ محادثة جديدة وتُسجَّل مصدرها في التحليلات.":"Every click on the link starts a new conversation and its source is logged in Analytics.",
"شارك بوتك على المواقع ومنصات التواصل كنقطة دخول لبدء محادثة مع البوت.":"Share your bot on websites and social platforms as an entry point to start a conversation.",
"أنشئ رموز QR لمساعدة عملائك على بدء محادثة مع نشاطك بسرعة في المواقع الفعلية.":"Create QR codes to help customers start a conversation with your business quickly at physical locations.",
"أنشئ روابط لرموز QR.":"Create links for QR codes.","الرابط أو النص داخل الرمز":"URL or text inside the code","تعذر توليد الرمز":"Could not generate the code","⬇ تنزيل PNG":"⬇ Download PNG",
"اربط نماذج Lead Ads بفلو، فيدخل كل عميل محتمل الفلو على واتساب تلقائياً.":"Connect Lead Ads forms to a flow, so every lead enters the flow on WhatsApp automatically.",
"بِع أكثر واحصل على عملاء أفضل بتأهيل عملاء فيسبوك وإنستغرام المحتملين تلقائياً على واتساب.":"Sell more and get better customers by qualifying your Facebook and Instagram leads automatically on WhatsApp.",
"دَع جهات اتصالك تحجز موعداً معك بسهولة.":"Let your contacts book an appointment with you easily.","مدة الموعد":"Appointment duration","ساعتان":"2 hours",
"دَع جهات اتصالك يجدون الفعاليات كالمباريات والحفلات والمهرجانات.":"Let your contacts find events like matches, concerts and festivals.","فعالية جديدة":"New event",
"دَع عملاءك يجدون فروع نشاطك القريبة منهم بسهولة.":"Let your customers find your nearby branches easily.","فرع جديد":"New branch","الفرع":"Branch","أماكن بالقرب مني":"Places near me",
"دَع عملاءك يشترون منتجاتك داخل البوت.":"Let your customers buy your products inside the bot.","منتج جديد":"New product","المنتج":"Product","السعر":"Price","السعر (ر.س)":"Price (SAR)","المخزون":"Stock",
"أجرِ استطلاعات واختبارات سريعة مع نتائج فورية.":"Run quick polls and quizzes with instant results.","أنشئ نظام تصويت واستطلاعات لجمع آراء العملاء.":"Create voting and polling systems to collect customer feedback.",
"سؤال الاستطلاع":"Poll question","الخيارات (افصل بفاصلة)":"Options (comma-separated)","استبيان جديد":"New survey",
"مصدر أخبار جديد لزيادة زيارات موقعك وإيراداتك.":"A new news source to increase your site visits and revenue.","رابط مصدر الأخبار (RSS)":"News source URL (RSS)","المقالات":"Articles",
"انسخ الفلوهات والمحتوى بسرعة بين الحسابات.":"Copy flows and content quickly between accounts.","انسخ فلو أو محتوى من حسابك إلى حساب آخر في يوريدا.":"Copy a flow or content from your account to another Yorida account.",
"إلى حساب":"To account","نسخ الرمز":"Copy code","المحتوى المراد نسخه":"Content to copy",
"الحجوزات فقط":"Bookings only","الرسائل فقط":"Messages only","رسالة، حجز":"Message, booking","إشعار فريق العمل":"Notify the team","إرسال رسالة ترحيب":"Send welcome message",
"رسالة جديدة من عميل":"New message from a customer","إسناد المحادثة لبوت يوريدا":"Assign the conversation to the Yorida bot","إضافة وسم «عميل جديد»":"Add tag «New customer»",
"إنشاء/تحديث جهة اتصال فقط":"Create/update contact only","بدء فلو: البوت الرئيسي":"Start flow: Main bot","بدء فلو: حجز سطحة الرياض":"Start flow: Riyadh tow booking",
"اكتمال الحجز":"Booking completed","تقييم المندوب":"Rate the agent","رضا العملاء عن السطحة":"Customer satisfaction with the tow",
"عند الاستلام":"On delivery","معلومات الدفع":"Payment info","طرق الدفع":"Payment methods","الخدمة":"Service","الحي":"District","الموقع":"Location","الفلو":"Flow","الرابط":"Link",
"العملاء":"Customers","العملاء الجدد":"New customers","متجر النرجس (فرع)":"Al-Narjis store (branch)","متوقفة":"Paused",
"فحص دوري":"Periodic check","تقييم المندوب":"Agent rating","نقل ونش داخل الرياض":"Tow truck within Riyadh",
"قالب واتساب: booking_confirm":"WhatsApp template: booking_confirm",
# ===== pipelines =====
"📑 نسخ":"📑 Duplicate","🗑 حذف":"🗑 Delete","✏️ إعادة تسمية":"✏️ Rename",
# ===== misc =====
"QR كود":"QR Code","الأدوات":"Tools","/ الأدمنز":"/ Admins","/ ساعات العمل":"/ Working Hours","/ فرق الوارد":"/ Inbox Teams","— من الأدوات":"— from Tools",
"إشعار فريق العمل":"Notify work team","ضمن ساعات العمل":"Within working hours",
}

# Regex patterns (applied to trimmed text)
PATTERNS = [
 [r"^إرسال رسالة\s*#\s*(\d+)$", r"Send Message #$1"],
 [r"^شرط\s*#\s*(\d+)$", r"Condition #$1"],
 [r"^إجراءات\s*#\s*(\d+)$", r"Actions #$1"],
 [r"^سؤال\s*#\s*(\d+)$", r"Question #$1"],
 [r"^بداية\s*#\s*(\d+)$", r"Start #$1"],
 [r"^صفحة\s*(\d+)\s*من\s*(\d+)$", r"Page $1 of $2"],
 [r"^(\d+)\s*خيارات$", r"$1 options"],
 [r"^قائمة واتساب — (\d+) خيارات$", r"WhatsApp list — $1 options"],
]
# Prefix replacements (rest of string kept as-is)
PREFIXES = [
 ["⚡ المحفز:","⚡ Trigger:"],
 ["آخر تعديل:","Last edited:"],
 ["يوريدا — ","Yorida — "],
 ["اليوم ","Today "],
 ["🔁 فلو: ","🔁 Flow: "],
 ["🔁 الكلمة المفتاحية «","🔁 Keyword «"],
 ["↩️ رد تلقائي عبر الكلمة المفتاحية «","↩️ Auto-reply via keyword «"],
 ["تم حفظ البيانات في","Data saved in"],
 ["تم حفظ البيانات","Data saved"],
 ["قائمة واتساب — ","WhatsApp list — "],
]

ENGINE_JS = r"""
(function(){
"use strict";
const LS='yorida_lang';
let lang='en';
try{lang=localStorage.getItem(LS)||'en';}catch(e){}
try{localStorage.setItem(LS,lang);}catch(e){}
const root=document.documentElement;
if(lang==='en'){root.lang='en';root.dir='ltr';}
window.__YLANG=lang;
const D=__DICT__;
const PATTERNS=__PATTERNS__.map(p=>[new RegExp(p[0]),p[1]]);
const PREFIXES=__PREFIXES__;
const AR=/[\u0600-\u06FF]/;
const ARD='٠١٢٣٤٥٦٧٨٩';
function digits(s){return s.replace(/[٠-٩]/g,ch=>String(ARD.indexOf(ch)));}
function tz(s){
 if(!s||!AR.test(s))return s;
 const t=s.trim();
 if(D[t]!==undefined)return s.replace(t,digits(D[t]));
 for(const [re,rep] of PATTERNS){if(re.test(t))return s.replace(t,digits(t.replace(re,rep)));}
 for(const [p,rep] of PREFIXES){if(t.startsWith(p))return s.replace(t,digits(rep+t.slice(p.length)));}
 return s;
}
function node(n){
 if(n.nodeType===3){const v=tz(n.textContent);if(v!==n.textContent)n.textContent=v;return;}
 if(n.nodeType!==1)return;
 const tag=n.tagName;
 if(tag==='SCRIPT'||tag==='STYLE'||tag==='SVG'||tag==='CODE')return;
 for(const a of['placeholder','title','aria-label']){const v=n.getAttribute&&n.getAttribute(a);if(v){const t2=tz(v);if(t2!==v)n.setAttribute(a,t2);}}
 if(tag==='INPUT'&&['button','submit'].includes(n.type)&&n.value){const t2=tz(n.value);if(t2!==n.value)n.value=t2;}
 for(const c of n.childNodes)node(c);
}
function translateAll(){
 if(document.title)document.title=tz(document.title);
 node(document.body);
}
function injectToggle(){
 if(document.getElementById('ylangbtn'))return;
 const b=document.createElement('button');
 b.id='ylangbtn';
 b.textContent=lang==='en'?'العربية':'English';
 b.title=lang==='en'?'التبديل إلى العربية':'Switch to English';
 b.style.cssText='position:fixed;bottom:14px;inset-inline-start:14px;z-index:9999;font-family:inherit;font-size:12px;font-weight:800;padding:8px 14px;border-radius:999px;border:1px solid var(--border,#ddd);background:var(--panel,#fff);color:var(--text,#222);cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.12);direction:ltr;';
 b.onclick=()=>{try{localStorage.setItem(LS,lang==='en'?'ar':'en');}catch(e){}location.reload();};
 document.body.appendChild(b);
}
function injectLTR(){
 if(lang!=='en')return;
 const st=document.createElement('style');
 st.id='yltr';
 st.textContent=`
html[dir=ltr] .sidebar{border-left:none;border-right:1px solid var(--border);}
html[dir=ltr] .pubtoggle{margin-right:0;margin-left:auto;}
html[dir=ltr] .node .opt{margin:3px -14px 0 0;padding:3px 7px 3px 0;flex-direction:row-reverse;}
html[dir=ltr] .node .opt .odot{margin-left:0;margin-right:-7px;}
html[dir=ltr] .node .opt.kcondrow,html[dir=ltr] .node .opt.kcondno{direction:ltr;padding:24px 0 24px 24px;margin:0;flex-direction:row;}
html[dir=ltr] .kout{text-align:left;}
html[dir=ltr] .kdescr{text-align:right;margin-left:0;margin-right:16px;}
html[dir=ltr] .port.out{left:auto;right:-7px;}
html[dir=ltr] .port.in{right:auto;left:-12px;}
html[dir=ltr] .node.t-start .port.out{left:auto;right:-7px;}
html[dir=ltr] .switch:after{right:auto;left:2px;}
html[dir=ltr] .switch.on:after{transform:translateX(18px);}
html[dir=ltr] .brand .bname,html[dir=ltr] .btop .fname{letter-spacing:0;}
html[dir=ltr] input,html[dir=ltr] textarea{letter-spacing:0;}
`;
 document.head.appendChild(st);
}
function boot(){
 injectLTR();
 if(lang==='en')translateAll();
 injectToggle();
 let lock=false;
 const mo=new MutationObserver(muts=>{
  if(lang!=='en'||lock)return;
  lock=true;
  try{for(const m of muts){
   if(m.type==='characterData')node(m.target);
   else for(const a of m.addedNodes)node(a);
  }}finally{lock=false;}
 });
 mo.observe(document.body,{subtree:true,childList:true,characterData:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
"""

def esc_js(s):
    return json.dumps(s, ensure_ascii=False)

js = "// Yorida i18n layer — English (default, Karzoun-matching) / Arabic toggle\n"
js += ENGINE_JS.replace("__DICT__", "{\n" + ",\n".join(esc_js(k)+":"+esc_js(v) for k,v in D.items()) + "\n}")
js = js.replace("__PATTERNS__", json.dumps(PATTERNS, ensure_ascii=False))
js = js.replace("__PREFIXES__", json.dumps(PREFIXES, ensure_ascii=False))
open("assets/lang.js","w",encoding="utf8").write(js)
print("lang.js written:", len(D), "entries,", len(js), "bytes")
PYEOF_MARKER = None
