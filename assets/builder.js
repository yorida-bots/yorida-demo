/* يوريدا — باني الفلو (نسخة مطابقة لكرزون من الداخل: البلوكات، الحقول، المتطلبات) */
const TYPES={
 start:{n:'بداية الفلو',i:'⚡',c:'#7c5cbf',d:'المحفز الذي يشغّل الفلو'},
 msg:{n:'إرسال رسالة',i:'💬',c:'#1b6b58',d:'Send Message — نص، وسائط، أزرار، قوالب'},
 startflow:{n:'تشغيل فلو',i:'🔁',c:'#7c3aed',d:'Start Flow — ينقل العميل لفلو آخر'},
 actions:{n:'إجراءات',i:'🧩',c:'#6d28d9',d:'Actions — API، حقول، وسوم، تحويل…'},
 setvar:{n:'تعيين متغير',i:'🔧',c:'#0891b2',d:'Set Variable — خزّن قيمة في متغير {{var}}'},
 booking:{n:'حجز موعد',i:'📅',c:'#0f766e',d:'Time Slot Booking — يعرض أياماً وأوقات متاحة ويحفظ اختيار العميل'},
 daypick:{n:'اختيار اليوم',i:'🗓',c:'#0e7490',d:'Day Picker — يعرض أيام العمل المتاحة ويحفظ {{booking_day}}'},
 timepick:{n:'اختيار الوقت',i:'⏰',c:'#155e75',d:'Time Picker — يعرض أوقات اليوم المختار ويحفظ {{booking_time}}'},
 condition:{n:'شرط',i:'🔀',c:'#0e7490',d:'Condition — تفرّع حسب تطابق الشروط'},
 wait:{n:'انتظار',i:'⏱',c:'#64748b',d:'Wait — تأخير قبل الخطوة التالية'},
 followup:{n:'متابعة',i:'⏳',c:'#ff494a',d:'Follow Up — انتظار رد العميل ثم المتابعة'},
 email:{n:'إرسال بريد',i:'✉️',c:'#b91c1c',d:'Send Email — بريد للعميل أو للفريق'},
 split:{n:'توزيع عشوائي',i:'🔀',c:'#13ce66',d:'Split Traffic — توزيع بنِسَب بين مسارات'},
 landing:{n:'صفحة هبوط',i:'🌐',c:'#0ea5e9',d:'Landing Page — صفحة مرتبطة بالفلو'},
 note:{n:'ملاحظات',i:'🗒',c:'#57534e',d:'Add Notes — ملاحظة داخلية على اللوحة'}
};
const ICONS={
 start:'<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none"/>',
 msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
 startflow:'<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
 actions:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
 setvar:'<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
 booking:'<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><circle cx="12" cy="15.5" r="2.8"/><polyline points="12 13.6 12 15.5 13.4 16.4"/>',
 daypick:'<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M8 15h3M13 15h3M8 18h3"/>',
 timepick:'<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>',
 condition:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
 wait:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
 followup:'<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
 email:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
 split:'<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/>',
 landing:'<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>',
 note:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
 omni:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 sms:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="11.5" x2="14" y2="11.5"/>',
 webchat:'<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
 rcs:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="12" y1="7.5" x2="12" y2="13"/><line x1="9.25" y1="10.25" x2="14.75" y2="10.25"/>',
 voice:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',
 fbcomment:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
 igcomment:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="12.5" x2="14" y2="12.5"/>',
 eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
 play:'<polygon points="6 3 20 12 6 21 6 3"/>',
 link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
 hash:'<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>',
 edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
 clone:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
 trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>'
};
const FILLED_ICONS={
 whatsapp:'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z',
 messenger:'M12 0C5.24 0 0 4.952 0 11.64c0 3.499 1.434 6.521 3.769 8.61a.96.96 0 0 1 .323.683l.065 2.135a.96.96 0 0 0 1.347.85l2.381-1.053a.96.96 0 0 1 .641-.046A13 13 0 0 0 12 23.28c6.76 0 12-4.952 12-11.64S18.76 0 12 0m6.806 7.44c.522-.03.971.567.63 1.094l-4.178 6.457a.707.707 0 0 1-.977.208l-3.87-2.504a.44.44 0 0 0-.49.007l-4.363 3.01c-.637.438-1.415-.317-.995-.966l4.179-6.457a.706.706 0 0 1 .977-.21l3.87 2.505c.15.097.344.094.491-.007l4.362-3.008a.7.7 0 0 1 .364-.13',
 instagram:'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077',
 tiktok:'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
 telegram:'M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z',
 viber:'M11.4 0C9.473.028 5.333.344 3.02 2.467 1.302 4.187.696 6.7.633 9.817.57 12.933.488 18.776 6.12 20.36h.003l-.004 2.416s-.037.977.61 1.177c.777.242 1.234-.5 1.98-1.302.407-.44.972-1.084 1.397-1.58 3.85.326 6.812-.416 7.15-.525.776-.252 5.176-.816 5.892-6.657.74-6.02-.36-9.83-2.34-11.546-.596-.55-3.006-2.3-8.375-2.323 0 0-.395-.025-1.037-.017zm.058 1.693c.545-.004.88.017.88.017 4.542.02 6.717 1.388 7.222 1.846 1.675 1.435 2.53 4.868 1.906 9.897v.002c-.604 4.878-4.174 5.184-4.832 5.395-.28.09-2.882.737-6.153.524 0 0-2.436 2.94-3.197 3.704-.12.12-.26.167-.352.144-.13-.033-.166-.188-.165-.414l.02-4.018c-4.762-1.32-4.485-6.292-4.43-8.895.054-2.604.543-4.738 1.996-6.173 1.96-1.773 5.474-2.018 7.11-2.03zm.38 2.602c-.167 0-.303.135-.304.302 0 .167.133.303.3.305 1.624.01 2.946.537 4.028 1.592 1.073 1.046 1.62 2.468 1.633 4.334.002.167.14.3.307.3.166-.002.3-.138.3-.304-.014-1.984-.618-3.596-1.816-4.764-1.19-1.16-2.692-1.753-4.447-1.765zm-3.96.695c-.19-.032-.4.005-.616.117l-.01.002c-.43.247-.816.562-1.146.932-.002.004-.006.004-.008.008-.267.323-.42.638-.46.948-.008.046-.01.093-.007.14 0 .136.022.27.065.4l.013.01c.135.48.473 1.276 1.205 2.604.42.768.903 1.5 1.446 2.186.27.344.56.673.87.984l.132.132c.31.308.64.6.984.87.686.543 1.418 1.027 2.186 1.447 1.328.733 2.126 1.07 2.604 1.206l.01.014c.13.042.265.064.402.063.046.002.092 0 .138-.008.31-.036.627-.19.948-.46.004 0 .003-.002.008-.005.37-.33.683-.72.93-1.148l.003-.01c.225-.432.15-.842-.18-1.12-.004 0-.698-.58-1.037-.83-.36-.255-.73-.492-1.113-.71-.51-.285-1.032-.106-1.248.174l-.447.564c-.23.283-.657.246-.657.246-3.12-.796-3.955-3.955-3.955-3.955s-.037-.426.248-.656l.563-.448c.277-.215.456-.737.17-1.248-.217-.383-.454-.756-.71-1.115-.25-.34-.826-1.033-.83-1.035-.137-.165-.31-.265-.502-.297zm4.49.88c-.158.002-.29.124-.3.282-.01.167.115.312.282.324 1.16.085 2.017.466 2.645 1.15.63.688.93 1.524.906 2.57-.002.168.13.306.3.31.166.003.305-.13.31-.297.025-1.175-.334-2.193-1.067-2.994-.74-.81-1.777-1.253-3.05-1.346h-.024zm.463 1.63c-.16.002-.29.127-.3.287-.008.167.12.31.288.32.523.028.875.175 1.113.422.24.245.388.62.416 1.164.01.167.15.295.318.287.167-.008.295-.15.287-.317-.03-.644-.215-1.178-.58-1.557-.367-.378-.893-.574-1.52-.607h-.018z',
 gbm:'M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zM4.911 7.089h11.456a2.197 2.197 0 0 1 2.165 2.19v5.863a2.213 2.213 0 0 1-2.177 2.178H8.04c-1.174 0-2.04-.99-2.04-2.178v-4.639L4.503 7.905c-.31-.42-.05-.816.408-.816zm3.415 2.19c-.347 0-.68.21-.68.544 0 .334.333.544.68.544h7.905c.346 0 .68-.21.68-.544 0-.334-.334-.545-.68-.545zm0 2.177c-.347 0-.68.21-.68.544 0 .334.333.544.68.544h7.905c.346 0 .68-.21.68-.544 0-.334-.334-.544-.68-.544zm-.013 2.19c-.346 0-.68.21-.68.544 0 .334.334.544.68.544h5.728c.347 0 .68-.21.68-.544 0-.334-.333-.545-.68-.545z',
};
function icon(k,s){if(FILLED_ICONS[k])return `<svg width="${s||19}" height="${s||19}" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="${FILLED_ICONS[k]}"/></svg>`;return `<svg width="${s||19}" height="${s||19}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]||ICONS.msg}</svg>`;}
const CH_ICON={'WhatsApp':'whatsapp','Messenger':'messenger','Instagram':'instagram','TikTok':'tiktok','Telegram':'telegram','Viber':'viber','Google Business Message':'gbm','Omnichannel':'omni','SMS':'sms','Webchat':'webchat','RCS':'rcs','Voice':'voice','Facebook Comment Reply':'fbcomment','Instagram Comment Reply':'igcomment'};
const CH_COLOR={'WhatsApp':'#25D366','Messenger':'#0084FF','Instagram':'#E1306C','TikTok':'#111111','Telegram':'#26A5E4','Viber':'#7360F2','Google Business Message':'#1A73E4','Omnichannel':'#7c5cbf','SMS':'#16a34a','Webchat':'#64748b','RCS':'#0ea5e9','Voice':'#475569','Facebook Comment Reply':'#1877F2','Instagram Comment Reply':'#E1306C'};
function nodeIcon(n){if(n.type==='msg'){const ch=n.d.channel||'WhatsApp';return icon(CH_ICON[ch]||'msg');}return icon(n.type);}
function nodeIconColor(n,T){if(n.type==='start')return '#fa4659';if(n.type==='msg')return '#303133';if(n.type==='actions')return '#ffcd58';if(n.type==='condition')return '#008a79';return T.c;}
function nodeTitle(n,T){if((n.d.customTitle||'').trim())return n.d.customTitle.trim();let t=T.n;if(n.type==='msg'){if(n._ord>0)t+=' #'+n._ord;}else if(!['start','note','email','landing'].includes(n.type)){t+=' #'+(n._ord+1);}return t;}
const PALETTE=['msg','startflow','actions','setvar','booking','daypick','timepick','condition','wait','followup','email','split','landing','note'];
const SETVAR_EXPRS=[['now','الآن — تاريخ ووقت'],['today','اليوم'],['tomorrow','غداً'],['yesterday','أمس'],['random_id','معرّف عشوائي فريد'],['contact_name','اسم العميل'],['contact_phone','جوال العميل'],['custom','قيمة مخصصة']];
const SPLIT_COLORS=['#ff494a','#13ce66','#50bfff','#f7ba2a','#9b59b6','#e67e22','#1abc9c','#e84393'];
function emailTopics(){try{return JSON.parse(localStorage.getItem('yorida-email-topics')||'[]');}catch(e){return[];}}
const CHANNELS=['Omnichannel','Messenger','Instagram','WhatsApp','TikTok','Google Business Message','SMS','Telegram','Webchat','RCS','Viber','Voice','Facebook Comment Reply','Instagram Comment Reply'];
const CONTENT_MENU=[['text','نص'],['image','صورة'],['card','بطاقة'],['carousel','كاروسيل'],['audio','مقطع صوتي'],['userdata','طلب بيانات المستخدم'],['video','فيديو'],['options','قائمة خيارات'],['template','رسالة قالب'],['typing','مؤشر كتابة…'],['file','ملف'],['gif','GIF'],['upload_video','رفع فيديو'],['fb_video','فيديو فيسبوع'],['notifreq','طلب الإشعارات'],['waflows','WhatsApp Flows'],['reqcall','طلب الاتصال بالمستخدم'],['reqperm','طلب إذن الاتصال'],['catalog','عرض الكتالوج'],['products','إرسال منتجات'],['location','موقع'],['headline','عنوان رئيسي'],['button','زر'],['line','سطر فاصل'],['spacing','مسافة'],['code','كود']];
const ACTIONS_MENU=[
 ['المحادثة',[['transfer_human','تحويل المحادثة لموظف بشري'],['assign_admin','تحويل المحادثة لموظف محدد'],['transfer_bot','تحويل المحادثة للبوت'],['round_robin','توزيع بالتناوب'],['unassign','إلغاء التعيين'],['mark_read','تحويل المحادثة إلى مقروءة'],['add_note','إضافة ملاحظة'],['delete_note','حذف ملاحظة من المحادثة'],['mark_followup','وضع علامة متابعة'],['unmark_followup','إزالة علامة المتابعة'],['archive','أرشفة'],['unarchive','إلغاء الأرشفة'],['block','حظر العميل'],['unblock','إلغاء الحظر']]],
 ['الوسوم والحقول',[['add_tag','إضافة وسم'],['remove_tag','إزالة وسم'],['setfield','تعيين حقل مخصص'],['clearfield','مسح حقل مخصص'],['notify','إشعار المشرفين']]],
 ['التكامل',[['api','طلب API خارجي'],['sheets','Google Sheets'],['pipelines','المسارات — إضافة بطاقة'],['log_event','تسجيل حدث مخصص'],['subscribe','اشتراك بالرسائل الجماعية'],['unsubscribe','إلغاء الاشتراك بالجماعية'],['delete_contact','حذف العميل']]],
 ['البريد والجوال',[['email_verified','تعيين البريد كموثّق'],['email_optin','اشتراك البريد (Opt-In)'],['email_optout','إلغاء اشتراك البريد (Opt-Out)'],['phone_verified','تعيين الجوال كموثّق']]],
 ['المكالمات',[['hangup','إنهاء المكالمة'],['transfer_call','تحويل المكالمة'],['call_recording','بدء تسجيل المكالمة'],['call_settings','تحديث إعدادات المكالمة']]],
 ['التشغيل الآلي',[['trigger_zapier','تشغيل Zapier'],['trigger_make','تشغيل Make'],['trigger_pabbly','تشغيل Pabbly'],['appointment','جدولة موعد'],['questionnaires','الاستبيانات'],['find_locations','البحث عن مواقع قريبة']]],
 ['التنقل',[['goto_flow','تشغيل فلو آخر'],['goto_step','الانتقال لخطوة أخرى'],['external_step','بدء خطوة خارجية'],['cancel_input','إلغاء انتظار إدخال العميل']]],
 ['أدوات',[['format_date','تنسيق تاريخ'],['random','توليد رقم/نص عشوائي'],['char_count','عدّاد أحرف'],['json_data','جلب بيانات من JSON'],['execute_js','تنفيذ كود JavaScript']]]
];
const COND_FIELDS=[
 ['النظام',['اللغة','الاسم الكامل','الدولة','القارة','الجنس','مشترك بالرسائل الجماعية','تاريخ إنشاء العميل','تفاعل خلال آخر 24 ساعة','حُوّلت المحادثة لموظف','متابعة','مؤرشف','محظور','عميل موجود','القناة الحالية','المنطقة الزمنية']],
 ['التحليلات',['آخر رسالة مُرسلة','آخر تسليم','آخر ظهور','آخر تفاعل','لم يُرد عليه','غير مقروء','الوسوم','كلمات مفتاحية مستلمة','فلو منفّذ','خطوة منفّذة']],
 ['الرسائل الجماعية (واتساب)',['أُرسلت','سُلّمت','شوهدت','نُقر رابطها','فشلت']],
 ['التاريخ والوقت',['ضمن ساعات العمل','التاريخ الحالي','الوقت الحالي','يوم الشهر الحالي','يوم الأسبوع الحالي','الشهر الحالي']],
 ['التجارة',['اشترى','عدد الطلبات','إجمالي الإنفاق','السلة فارغة','السلة تحتوي عناصر']],
 ['الحقول المخصصة',['order_no','customer_name','district','car_type','app_otp_code','booking_ref','eta_time','total_fees','rep_name']],
 ['حقول النظام',['آخر إدخال من العميل','نوع آخر إدخال']]
];
const COND_OPS=['يساوي','لا يساوي','له قيمة','بلا قيمة','أكبر من','أصغر من','أكبر أو يساوي','أصغر أو يساوي','يحتوي','لا يحتوي','يبدأ بـ','ينتهي بـ','ضمن فترة','خارج فترة'];
const REPLY_TYPES=['رقم','نص','بريد إلكتروني','رقم جوال','صورة','ملف','رابط','موقع','تاريخ','تاريخ ووقت','اختيار متعدد','أي إدخال'];
const FLOWS_LIST=['حجز سطحة الرياض','الاحياء','تست رمز الطلب','البوت الرئيسي','تأكيد الطلب','معلومات الدفع'];
const TPLS=[{name:'otp_',lang:'ar',body:'*{{1}}* هو كود التحقق الخاص بك. للحفاظ على أمانك، لا تشارك هذا الكود مع أي شخص.',buttons:[{label:'نسخ الرمز',kind:'copy'}]},{name:'booking_confirm',lang:'ar',body:'تم تأكيد حجزك رقم {{1}} يوم {{2}}. ننتظرك!',buttons:[]},{name:'appointment_reminder',lang:'ar',body:'تذكير: موعدك {{1}} الساعة {{2}}.',buttons:[{label:'تأكيد الموعد',kind:'reply'}]}];
const API_METHODS=['GET','POST','DELETE','PUT','PATCH'];
const SETFIELD_OPS=['تعيين إلى','إلحاق في النهاية','إلحاق في البداية','مسح الحقل','زيادة بمقدار','إنقاص بمقدار','صيغة حسابية'];
const UNITS_W=['ثوانٍ','دقائق','ساعات','أيام'];
const CFLDS=['order_no','customer_name','district','car_type','app_otp_code','booking_ref','eta_time','total_fees','rep_name','phone'];
const SAMPLE={
 name:'حجز سطحة الرياض',
 nodes:[
  {id:'n1',type:'start',x:3300,y:380,d:{trigger:'كلمة «سطحة» أو أول رسالة'}},
  {id:'n2',type:'msg',x:2970,y:380,d:{channel:'WhatsApp',items:[{kind:'text',body:'أهلاً بك في سطحة الرياض 🚗 كيف نقدر نخدمك اليوم؟'}],qrs:[]}},
  {id:'n3',type:'msg',x:2640,y:380,d:{channel:'WhatsApp',items:[{kind:'options',body:'اختر الخدمة:',options:['سطحة داخل الرياض','سطحة خارج الرياض','استفسار آخر']}],qrs:[]}},
  {id:'n4',type:'msg',x:2310,y:380,d:{channel:'WhatsApp',items:[{kind:'userdata',body:'في أي حي السيارة الآن؟',replytype:'نص',field:'district',retry:'اكتب اسم الحي من فضلك',skip:''}],qrs:[]}},
  {id:'nC',type:'condition',x:1980,y:380,d:{all:true,conds:[{field:'district',op:'يحتوي',value:'الرياض'}]}},
  {id:'nNo',type:'msg',x:1980,y:650,d:{channel:'WhatsApp',items:[{kind:'text',body:'نعتذر منك، تغطيتنا حالياً داخل الرياض فقط ونوسّع قريباً بإذن الله 🙏'}],qrs:[]}},
  {id:'n5',type:'msg',x:1650,y:380,d:{channel:'WhatsApp',items:[{kind:'text',body:'ما نوع السيارة؟',buttons:[{label:'خفيفة (سيدان)',action:'msg'},{label:'متوسطة (SUV)',action:'msg'},{label:'ثقيلة (بيك اب)',action:'msg'}]}],qrs:[]}},
  {id:'n6',type:'actions',x:1320,y:380,d:{items:[{kind:'api',method:'POST',url:'https://api.yorida.chat/orders',bodytype:'json',map:[{jp:'$.order_no',field:'order_no'}]},{kind:'notify',text:'بلاغ سطحة جديد — تابعه من لوحة العمليات'}]}},
  {id:'n7',type:'msg',x:990,y:380,d:{channel:'WhatsApp',items:[{kind:'text',body:'تم إنشاء بلاغك رقم {{order_no}} ✅ الفني يتواصل معك خلال دقائق.'}],qrs:[]}},
  {id:'n8',type:'actions',x:660,y:380,d:{items:[{kind:'transfer_human',to:'فريق المندوبين'}]}},
  {id:'nW',type:'wait',x:330,y:380,d:{dtype:'duration',val:'10',unit:'دقائق',interval:false}}
 ],
 edges:[
  {f:'n1',t:'n2'},{f:'n2',t:'n3'},
  {f:'n3',t:'n4',o:0},{f:'n3',t:'n4',o:1},{f:'n3',t:'n8',o:2},
  {f:'n4',t:'nC'},
  {f:'nC',t:'n5',o:0},{f:'nC',t:'nNo',o:1},
  {f:'n5',t:'n6',o:0},{f:'n5',t:'n6',o:1},{f:'n5',t:'n6',o:2},
  {f:'n6',t:'n7',o:0},{f:'n7',t:'n8'},{f:'n8',t:'nW'}
 ]
};
const LS='yorida-builder-v3';
let flow,sel=null,scale=1,panX=0,panY=0,uidc=0;
const LTR=(document.documentElement.dir==='ltr');
function demirror(f){const c=JSON.parse(JSON.stringify(f));c.nodes.forEach(n=>n.x=-n.x);return c;}
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;');
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(t._x);t._x=setTimeout(()=>t.classList.remove('show'),1800);}
function nid(){return 'n'+(++uidc)+Date.now().toString(36);}
/* ترحيل البيانات القديمة للنموذج الجديد */
function migrate(n){
 if(n.d&&n.d._v3)return n;
 const d=n.d||{};let nd=null,t=n.type;
 if(t==='msg'||t==='image'||t==='video'||t==='doc'||t==='buttons'||t==='list'||t==='question'||t==='template'){
  t='msg';const items=[];
  if(n.type==='msg')items.push({kind:'text',body:d.body||''});
  if(n.type==='image')items.push({kind:'image',src:d.src||'',caption:d.caption||''});
  if(n.type==='video')items.push({kind:'video',src:d.src||'',caption:d.caption||''});
  if(n.type==='doc')items.push({kind:'file',src:d.src||'',caption:d.caption||''});
  if(n.type==='buttons')items.push({kind:'text',body:d.body||'',buttons:(d.options||[]).map(o=>({label:typeof o==='string'?o:o.label,action:o&&o.t==='url'?'url':o&&o.t==='phone'?'phone':'msg',url:o&&o.url||'',phone:o&&o.phone||''}))});
  if(n.type==='list')items.push({kind:'options',body:d.body||'',options:(d.options||[]).map(o=>typeof o==='string'?o:o.label||'')});
  if(n.type==='question')items.push({kind:'userdata',body:d.body||'',replytype:'نص',field:d.field||'',retry:'',skip:''});
  if(n.type==='template')items.push({kind:'template',name:(d.name||'otp_').replace(/^ar - /,''),lang:'ar',params:(d.vars||'').split('\n').filter(Boolean).map((v,i)=>{const p=v.split('=');return{from:String(i+1),to:(p[1]||'').trim()};}),buttons:[]});
  nd={channel:'WhatsApp',items,qrs:[]};
 }
 if(t==='api'){t='actions';nd={items:[{kind:'api',method:d.method||'POST',url:d.url||'',bodytype:'json',map:[{jp:'$.',field:d.field||'result'}]}]};}
 if(t==='assign'){t='actions';nd={items:[{kind:'transfer_human',to:d.team||''}]};}
 if(t==='tag'){t='actions';nd={items:[{kind:(d.mode==='إزالة'?'remove_tag':'add_tag'),tag:d.tag||''}]};}
 if(t==='setfield'){t='actions';nd={items:[{kind:'setfield',field:d.field||'',op:'تعيين إلى',value:d.value||''}]};}
 if(t==='notify'){t='actions';nd={items:[{kind:'notify',text:d.note||''}]};}
 if(t==='sheets'){t='actions';nd={items:[{kind:'sheets',sheet:d.sheet||'',mode:d.mode||'إضافة صف'}]};}
 if(t==='delay'){t='wait';nd={dtype:'duration',val:d.secs||'10',unit:d.unit==='ثانية'?'ثوانٍ':d.unit||'ثوانٍ',interval:false};}
 if(t==='condition'){const cmap={'custom':null,'h24':'تفاعل خلال آخر 24 ساعة','unreplied':'لم يُرد عليه','hours':'ضمن ساعات العمل','hastag':'الوسوم','lastinput':'آخر إدخال من العميل'};const ct=d.ctype||'custom';const f=ct==='custom'?(d.field||''):(cmap[ct]||d.field||'');nd={all:true,conds:[{field:f,op:d.op||'يساوي',value:d.value||''}]};}
 if(t==='followup')nd={after:d.after||'1',unit:['ثانية','دقيقة','ساعة','يوم'].includes(d.unit)?d.unit:'ساعة'};
 if(t==='email')nd={topic:'',from:'info@yorida.chat',to:d.to||'{{email}}',subject:d.subject||'',preheader:'',headline:'',image:'',body:d.body||'',buttons:[],items:[]};
 if(t==='split')nd={variants:(d.options||[1,2]).map(()=>({pct:Math.round(100/((d.options||[1,2]).length||2))}))};
 if(t==='landing')nd={};
 if(t==='note')nd={text:d.text||''};
 if(t==='startflow')nd={flow:d.flow||''};
 if(t==='start')nd={trigger:d.trigger||''};
 if(t==='end'){t='note';nd={text:'🏁 نهاية الفلو'};}
 if(!nd)nd={};
 nd._v3=1;return{id:n.id,type:t,x:n.x,y:n.y,d:nd};
}
function updTrig(){const el=document.querySelector('.trig');if(!el)return;const st=flow.nodes.find(n=>n.type==='start');el.textContent='⚡ المحفز: '+(((st&&st.d&&st.d.trigger)||'حددها من بلوك البداية'));}
function setPub(pub){flow.published=!!pub;$('pubsw').classList.toggle('on',!!pub);$('stpub').style.opacity=pub?1:.4;$('stdraft').style.opacity=pub?.4:1;}
function load(){
 const q=new URLSearchParams(location.search);
 if(q.get('new')){flow={id:'f'+Date.now(),name:'',published:false,nodes:[{id:'n1',type:'start',x:3300,y:380,d:{trigger:'',_v3:1}}],edges:[]};$('fname').value='';$('fname').placeholder='اسم الفلو…';setPub(false);return;}
 const fid=q.get('flow');
 if(fid){try{const s=localStorage.getItem('yorida-flow-'+fid);if(s){flow=JSON.parse(s);flow.nodes=flow.nodes.map(migrate);$('fname').value=flow.name||'';setPub(!!flow.published);return;}}catch(e){}}
 try{const s=localStorage.getItem(LS);if(s){flow=JSON.parse(s);flow.nodes=flow.nodes.map(migrate);$('fname').value=flow.name||'فلو جديد';return;}}catch(e){}
 try{const o=localStorage.getItem('yorida-builder-v2');if(o){flow=JSON.parse(o);flow.nodes=flow.nodes.map(migrate);$('fname').value=flow.name||'فلو جديد';return;}}catch(e){}
 flow=JSON.parse(JSON.stringify(SAMPLE));
 if(LTR)flow.nodes.forEach(n=>n.x=-n.x);
}
function save(){
 flow.name=$('fname').value.trim()||'فلو بدون اسم';$('fname').value=flow.name;
 if(flow.id&&String(flow.id).startsWith('f')){
  try{
   localStorage.setItem('yorida-flow-'+flow.id,JSON.stringify(LTR?demirror(flow):flow));
   const ix=JSON.parse(localStorage.getItem('yorida-flows')||'[]');
   const meta={id:flow.id,name:flow.name,published:!!flow.published,blocks:flow.nodes.length,updated:Date.now()};
   const i=ix.findIndex(x=>x.id===flow.id);if(i>=0)ix[i]=meta;else ix.unshift(meta);
   localStorage.setItem('yorida-flows',JSON.stringify(ix));
  }catch(e){}
  toast('تم الحفظ ✓ — يظهر في صفحة الفلوهات');
 }else{try{localStorage.setItem(LS,JSON.stringify(LTR?demirror(flow):flow));}catch(e){}toast('تم الحفظ ✓');}
}
/* تراجع / إعادة */
let HIST=[],HI=-1,SNAPLOCK=false;
function snap(){if(SNAPLOCK)return;HIST=HIST.slice(0,HI+1);HIST.push(JSON.stringify({nodes:flow.nodes,edges:flow.edges}));if(HIST.length>120)HIST.shift();HI=HIST.length-1;updUR();}
function undo(){if(HI<=0)return;HIST[HI]=JSON.stringify({nodes:flow.nodes,edges:flow.edges});HI--;restore();}
function redo(){if(HI>=HIST.length-1)return;HI++;restore();}
function restore(){SNAPLOCK=true;try{const s=JSON.parse(HIST[HI]);flow.nodes=s.nodes;flow.edges=s.edges;if(sel&&!flow.nodes.some(n=>n.id===sel)){sel=null;$('editpane').classList.remove('open');}render();}finally{SNAPLOCK=false;}updUR();}
function updUR(){const u=$('undobtn'),r=$('redobtn');if(u)u.style.opacity=HI>0?1:.35;if(r)r.style.opacity=HI<HIST.length-1?1:.35;}
/* قواعد ميتا — فحص لحظي */
function rulesFor(n){
 const w=[],d=n.d||{};
 const err=m=>w.push({m,lvl:'err'}),info=m=>w.push({m,lvl:'info'});
 if(n.type==='msg'){
  (d.items||[]).forEach(it=>{
   if(it.kind==='text'&&(it.body||'').length>1024)err('جسم الرسالة يتجاوز 1024 حرف — الحد الرسمي من ميتا.');
   const btns=it.buttons||[];
   if(btns.length>3)err('أزرار الرسالة: 3 كحد أقصى (قاعدة ميتا).');
   btns.forEach(b=>{if((b.label||'').length>20)err(`نص الزر «${b.label}» يتجاوز 20 حرفاً.`);});
   if(it.kind==='options'){if((it.options||[]).length>10)err('قائمة الخيارات: 10 كحد أقصى (قاعدة ميتا).');(it.options||[]).forEach(o=>{if(o.length>24)err(`عنوان الخيار «${o}» يتجاوز 24 حرفاً.`);});}
   if(it.kind==='userdata'&&!(it.field||'').trim())err('طلب بيانات المستخدم: حدد الحقل الذي يُحفظ فيه الرد.');
   if(it.kind==='carousel'){const cs=it.cards||[];if(cs.length<2)err('الكاروسيل: بطاقتان على الأقل (قاعدة ميتا).');if(cs.length>10)err('الكاروسيل: 10 بطاقات كحد أقصى (قاعدة ميتا).');cs.forEach((c,j)=>{if(!(c.title||'').trim())err(`بطاقة الكاروسيل ${j+1}: العنوان مطلوب.`);if((c.buttons||[]).length>3)err(`بطاقة ${j+1}: 3 أزرار كحد أقصى (قاعدة ميتا).`);(c.buttons||[]).forEach(b=>{if((b.label||'').length>20)err(`نص الزر «${b.label}» يتجاوز 20 حرفاً.`);});});}
   if(it.kind==='template'){if(!(it.name||'').trim())err('رسالة القالب: اختر قالباً معتمداً.');info('القوالب المعتمدة هي الوحيدة المسموح بها خارج نافذة 24 ساعة.');}
  });
  if((d.items||[]).length===0)err('بلوك الرسالة بلا محتوى — أضف محتوى من لوحة التحرير.');
  if((d.items||[]).some(it=>it.kind==='options'||(it.buttons||[]).length))info('الرسائل التفاعلية تُرسل فقط داخل نافذة 24 ساعة من آخر رسالة من العميل.');
 }
 if(n.type==='condition'&&!(d.conds||[]).length)err('أضف شرطاً واحداً على الأقل.');
 if(n.type==='actions'){
  (d.items||[]).forEach(it=>{
   if(it.kind==='api'&&!(it.url||'').trim())err('طلب API: الرابط مطلوب.');
   if(it.kind==='setfield'&&!(it.field||'').trim())err('تعيين حقل: حدد الحقل.');
   if(it.kind==='notify'&&!(it.text||'').trim())err('إشعار المشرفين: النص مطلوب.');
  });
  if(!(d.items||[]).length)err('بلوك الإجراءات فارغ — أضف إجراءً.');
 }
 if(n.type==='wait'&&d.dtype==='duration'&&!(+d.val>0))err('مدة الانتظار مطلوبة.');
 if(n.type==='followup'){const a=+(d.after||1)||0;const hrs=d.unit==='ثانية'?a/3600:d.unit==='دقيقة'?a/60:d.unit==='يوم'?a*24:a;if(hrs>24)info('المتابعة بعد أكثر من 24 ساعة تتطلب قالباً معتمداً.');}
 if(n.type==='email'&&!(d.to||'').trim())err('حدد المستلم.');
 if(n.type==='startflow'&&!(d.flow||'').trim())err('حدد الفلو المستهدف.');
 if(n.type==='split'){const s=(d.variants||[]).reduce((a,v)=>a+(+v.pct||0),0);if(s!==100)err(`مجموع النسب ${s}% — يجب أن يساوي 100%.`);}
 return w;
}
/* منافذ الخروج */
function outlets(n){
 const d=n.d||{};
 if(n.type==='note')return[];
 if(n.type==='condition')return[{o:0,label:'مطابق'},{o:1,label:'غير مطابق'}];
 if(n.type==='actions'){const o=[];if((d.items||[]).some(it=>it.kind==='api')){o.push({o:0,label:'نجاح'},{o:1,label:'فشل'});}o.push({o:null,label:''});return o;}
 if(n.type==='msg'){
  const tpl=(d.items||[]).find(it=>it.kind==='template');
  if(tpl)return[{o:0,label:'تم التسليم'},{o:1,label:'فشل الإرسال'},{o:null,label:''}];
  const opt=(d.items||[]).find(it=>it.kind==='options');
  if(opt)return opt.options.map((op,i)=>({o:i,label:op}));
  const txt=(d.items||[]).find(it=>(it.buttons||[]).some(b=>!['url','phone','copy'].includes(b.action)));
  if(txt)return txt.buttons.filter(b=>!['url','phone','copy'].includes(b.action)).map((b,i)=>({o:i,label:b.label}));
  return[{o:null,label:''}];
 }
 if(n.type==='split')return(d.variants||[]).map((v,i)=>({o:i,label:(+v.pct||0)+'%'}));
 return[{o:null,label:''}];
}
function nodeEl(n){return document.querySelector(`.node[data-id="${n.id}"]`);}
function portPos(n,o){
 const el=nodeEl(n);if(!el)return{x:n.x,y:n.y+40};
 const chip=o==null?el.querySelector('.opt.cont'):el.querySelector(`.opt[data-o="${o}"]`);
 if(chip){
  const dot=chip.querySelector('.odot');
  if(dot)return{x:n.x+chip.offsetLeft+dot.offsetLeft+dot.offsetWidth/2,y:n.y+chip.offsetTop+dot.offsetTop+dot.offsetHeight/2};
  return{x:n.x+(LTR?el.offsetWidth:0),y:n.y+chip.offsetTop+chip.offsetHeight/2};}
 return{x:n.x+(LTR?el.offsetWidth:0),y:n.y+el.offsetHeight/2};
}
function inPos(n){const el=nodeEl(n);return{x:n.x+(LTR?0:(el?el.offsetWidth:260)),y:n.y+(el?el.offsetHeight/2:40)};}
/* محتوى البلوك من الداخل — مطابق لكرزون */
function itemRow(it){
 switch(it.kind){
  case 'text':{const cta=(it.buttons||[]).filter(b=>['url','phone','copy'].includes(b.action));return `<div class="bub2">${esc(it.body||'')||'<span class="dim">اكتب رسالة…</span>'}</div>${cta.map(b=>`<div class="bpill">${b.action==='url'?'🔗 ':b.action==='phone'?'📞 ':''}${esc(b.label)}</div>`).join('')}`;}
  case 'image':return `<div class="ibox">🖼 ${esc(it.src||'صورة')}</div>${it.caption?`<div class="bub2">${esc(it.caption)}</div>`:''}`;
  case 'video':return `<div class="ibox">🎬 ${esc(it.src||'فيديو')}</div>`;
  case 'audio':return `<div class="ibox">🎵 ${esc(it.src||'مقطع صوتي')}</div>`;
  case 'file':return `<div class="ibox">📎 ${esc(it.src||'ملف')}</div>`;
  case 'card':return `<div class="ibox">🃏 بطاقة: ${esc(it.title||'')}</div>`;
  case 'carousel':{const cards=(it.cards||[]);return `<div class="carp">${cards.map(c=>`<div class="carc">${c.img?`<img src="${esc(c.img)}" onerror="this.outerHTML='<div class=carph></div>'">`:'<div class="carph"></div>'}<div class="carct">${esc(c.title||'بدون عنوان')}</div>${(c.buttons||[]).map(b=>`<div class="bpill">${esc(b.label)}</div>`).join('')}</div>`).join('')}</div>`;}
  case 'userdata':return `<div class="dim" style="font-size:12px;font-weight:600">-- بانتظار رد العميل --</div><div class="bub2">${esc(it.body||'اطلب البيانات…')}</div><div class="tpllabel">تم حفظ البيانات${it.field?` في {{${esc(it.field)}}}`:''}</div>`;
  case 'options':return `<div class="bub2">${esc(it.body||'اختر:')}</div><div class="dim" style="font-size:11px">قائمة واتساب — ${(it.options||[]).length} خيارات</div>`;
  case 'template':{const t=TPLS.find(x=>x.name===it.name);return `<div class="tpllabel">${esc(it.lang||'ar')} - ${esc(it.name||'')}</div><div class="bub2">${esc(t?t.body:(it.body||'محتوى القالب…')).replace(/\{\{(\d+)\}\}/g,'{{$1}}')}</div>${(t?t.buttons:[]).map(b=>`<div class="bpill">${esc(b.label)}</div>`).join('')}`;}
  case 'typing':return `<div class="dim">⏳ مؤشر كتابة ${esc(it.secs||'3')} ثوانٍ</div>`;
  case 'waflows':return `<div class="ibox">🌀 WhatsApp Flow: ${esc(it.flowname||'')}</div>`;
  case 'location':return `<div class="ibox">📍 طلب موقع العميل</div>`;
  case 'catalog':return `<div class="ibox">🛍 عرض الكتالوج</div>`;
  case 'products':return `<div class="ibox">📦 إرسال منتجات</div>`;
  case 'reqcall':return `<div class="ibox">📞 طلب الاتصال بالمستخدم</div>`;
  case 'reqperm':return `<div class="ibox">🔔 طلب إذن الاتصال</div>`;
  default:return '';
 }
}
function actRow(it){
 switch(it.kind){
  case 'api':return `<div class="kbd"><span class="kbdup"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 16l-4-4-4 4"/><path d="M12 12v9"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg></span><span class="kbdtitle">طلب API خارجي</span><div class="opt aout" data-o="0"><span>نجاح</span><span class="odot" style="border-color:#008000;background:#008000"></span></div><div class="opt aout" data-o="1"><span>فشل</span><span class="odot" style="border-color:#ff0000;background:#ff0000"></span></div></div>`;
  case 'notify':return `<div class="kact"><div class="kdescr2"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" style="stroke:#ffcd58"/></svg><span>إشعار المشرفين</span></div><div class="ksub">${esc(it.text||'')}</div></div>`;
  case 'transfer_human':return `<div class="ibox">👤 تحويل المحادثة لموظف${it.to?` — ${esc(it.to)}`:''}</div>`;
  case 'transfer_bot':return `<div class="ibox">🤖 تحويل المحادثة للبوت</div>`;
  case 'assign_admin':return `<div class="ibox">👤 تعيين لأدمن: ${esc(it.admin||'')}</div>`;
  case 'round_robin':return `<div class="ibox">🔄 توزيع بالتناوب</div>`;
  case 'unassign':return `<div class="ibox">🚫 إلغاء التعيين</div>`;
  case 'add_note':return `<div class="ibox">🗒 ملاحظة: ${esc(it.text||'')}</div>`;
  case 'delete_note':return `<div class="ibox">🗑 حذف ملاحظة${it.text?` تحتوي «${esc(it.text)}»`:' (الأخيرة)'}</div>`;
  case 'mark_read':return `<div class="ibox">✉️ تحويل المحادثة إلى مقروءة</div>`;
  case 'json_data':return `<div class="ibox">🔗 جلب بيانات من JSON → {{${esc(it.field||'')}}}</div>`;
  case 'execute_js':return `<div class="ibox">⚙️ تنفيذ كود JavaScript</div>`;
  case 'mark_followup':return `<div class="ibox">📌 وضع علامة متابعة</div>`;
  case 'unmark_followup':return `<div class="ibox">📌 إزالة علامة المتابعة</div>`;
  case 'archive':return `<div class="ibox">🗃 أرشفة المحادثة</div>`;
  case 'unarchive':return `<div class="ibox">🗃 إلغاء الأرشفة</div>`;
  case 'block':return `<div class="ibox">⛔ حظر العميل</div>`;
  case 'unblock':return `<div class="ibox">✅ إلغاء حظر العميل</div>`;
  case 'add_tag':return `<div class="ibox">🏷 إضافة وسم «${esc(it.tag||'')}»</div>`;
  case 'remove_tag':return `<div class="ibox">🏷 إزالة وسم «${esc(it.tag||'')}»</div>`;
  case 'setfield':return `<div class="ibox">✏️ {{${esc(it.field||'؟')}}} ${esc(it.op||'تعيين إلى')} «${esc(it.value||'')}»</div>`;
  case 'clearfield':return `<div class="ibox">🧹 مسح حقل {{${esc(it.field||'؟')}}}</div>`;
  case 'sheets':return `<div class="ibox">📊 Google Sheets — ${esc(it.mode||'إضافة صف')}</div>`;
  case 'subscribe':return `<div class="ibox">📣 اشتراك بالرسائل الجماعية</div>`;
  case 'unsubscribe':return `<div class="ibox">🔕 إلغاء الاشتراك بالجماعية</div>`;
  case 'delete_contact':return `<div class="ibox">🗑 حذف العميل</div>`;
  case 'goto_flow':return `<div class="ibox">🔁 تشغيل فلو: ${esc(it.flow||'')}</div>`;
  case 'gif':return `<div class="ibox">🎞 GIF ${esc(it.src||'')}</div>`;
  case 'upload_video':return `<div class="ibox">⬆️ رفع فيديو ${esc(it.src||'')}</div>`;
  case 'fb_video':return `<div class="ibox">📺 فيديو فيسبوع ${esc(it.src||'')}</div>`;
  case 'notifreq':return `<div class="ibox">🔔 طلب الإشعارات</div>`;
  case 'headline':return `<div class="ibox" style="font-weight:800;font-size:14px">${esc(it.text||'عنوان رئيسي')}</div>`;
  case 'button':return `<div class="bpill">${esc(it.label||'زر')}</div>`;
  case 'line':return `<hr style="border:none;border-top:1px solid var(--border);margin:6px 0">`;
  case 'spacing':return `<div style="height:${esc(it.h||'16')}px"></div>`;
  case 'code':return `<div class="ibox" style="direction:ltr;text-align:left;font-family:monospace;font-size:11px">${esc(it.code||'// code')}</div>`;
  case 'goto_step':return `<div class="ibox">↪️ الانتقال لخطوة أخرى</div>`;
  case 'cancel_input':return `<div class="ibox">✋ إلغاء انتظار إدخال العميل</div>`;
  case 'format_date':return `<div class="ibox">📅 تنسيق تاريخ → {{${esc(it.out||'')}}}</div>`;
  case 'random':return `<div class="ibox">🎲 رقم/نص عشوائي → {{${esc(it.field||'')}}}</div>`;
  case 'char_count':return `<div class="ibox">🔢 عدّاد أحرف → {{${esc(it.field||'')}}}</div>`;
  case 'pipelines':return `<div class="ibox">🗂 المسارات — إضافة بطاقة «${esc(it.deal||'عميل جديد')}» في ${esc(it.board||'المسار الرئيسي')}</div>`;
  case 'log_event':return `<div class="ibox">📈 تسجيل حدث مخصص: ${esc(it.event||'')}</div>`;
  case 'email_verified':return `<div class="ibox">📧 تعيين البريد كموثّق</div>`;
  case 'email_optin':return `<div class="ibox">📧 اشتراك البريد بالتسويق (Opt-In)</div>`;
  case 'email_optout':return `<div class="ibox">📧 إلغاء اشتراك البريد (Opt-Out)</div>`;
  case 'phone_verified':return `<div class="ibox">📱 تعيين الجوال كموثّق</div>`;
  case 'hangup':return `<div class="ibox">📞 إنهاء المكالمة</div>`;
  case 'transfer_call':return `<div class="ibox">📞 تحويل المكالمة${it.to?` إلى ${esc(it.to)}`:''}</div>`;
  case 'call_recording':return `<div class="ibox">⏺ بدء تسجيل المكالمة</div>`;
  case 'call_settings':return `<div class="ibox">⚙️ تحديث إعدادات المكالمة</div>`;
  case 'trigger_zapier':return `<div class="ibox">⚡ تشغيل Zapier${it.hook?` — ${esc(it.hook)}`:''}</div>`;
  case 'trigger_make':return `<div class="ibox">⚡ تشغيل Make${it.hook?` — ${esc(it.hook)}`:''}</div>`;
  case 'trigger_pabbly':return `<div class="ibox">⚡ تشغيل Pabbly${it.hook?` — ${esc(it.hook)}`:''}</div>`;
  case 'appointment':return `<div class="ibox">📆 جدولة موعد — ${esc(it.service||'اختيار الخدمة والوقت')}</div>`;
  case 'questionnaires':return `<div class="ibox">📋 استبيان: ${esc(it.q||'')}</div>`;
  case 'find_locations':return `<div class="ibox">📍 البحث عن مواقع قريبة → {{${esc(it.field||'nearest_branch')}}}</div>`;
  case 'external_step':return `<div class="ibox">🌐 بدء خطوة خارجية${it.url?` — ${esc(it.url)}`:''}</div>`;
  default:return '';
 }
}
function preview(n){
 const d=n.d||{};
 switch(n.type){
  case 'start':return `<span class="dim">المحفز:</span> ${esc(d.trigger||'')}`;
  case 'msg':return (d.items||[]).map(itemRow).join('')+(d.qrs||[]).map(q=>`<div class="bpill qr">↩ ${esc(q.label)}</div>`).join('')||'<span class="dim">اكتب رسالة…</span>';
  case 'actions':return (d.items||[]).map(actRow).join('')||'<span class="dim">أضف إجراءً من لوحة التحرير</span>';
  case 'setvar':{const lbl=(SETVAR_EXPRS.find(e=>e[0]===(d.expr||'now'))||['',''])[1];return `<div class="kcondbox"><span class="kattr">{{${esc(d.varname||'متغير')}}}</span> <span class="kop">=</span> <span class="kval">${d.expr==='custom'?esc(d.value||'…'):esc(lbl)}</span></div>`;}
  case 'booking':{const EN=window.__YLANG==='en';
  const h=x=>{const v=+x||0;const ap=EN?(v<12?'am':'pm'):(v<12?'ص':'م');const hh=v%12||12;return hh+':00 '+ap;};
  const WD=EN?['Sun','Mon','Tue','Wed','Thu','Fri','Sat']:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  const ds=(d.days==null?'0,1,2,3,4,5,6':String(d.days)).split(',').filter(x=>x!=='');
  const dayChips=ds.length===7?`<span class="bpill" style="font-size:10px;padding:1px 8px;margin:1px">${EN?'Every day':'كل أيام الأسبوع'}</span>`:ds.map(i=>`<span class="bpill" style="font-size:10px;padding:1px 7px;margin:1px">${WD[+i]||''}</span>`).join('');
  const st=(d.start||'today')==='today'?(EN?'from today':'من اليوم'):(EN?'from tomorrow':'من الغد');
  const co=d.cutoff?(EN?` · cutoff after ${d.cutoff}:00`:` · قطع بعد ${d.cutoff}:00`):'';
  const ex=d.excl?`<div class="dim" style="font-size:11px;margin-top:3px">🚫 ${EN?'Excluded':'مستثنى'}: <span style="direction:ltr;unicode-bidi:embed">${esc(d.excl)}</span></div>`:'';
  const line=EN?`${h(d.from||'10')} to ${h(d.to||'19')} · every ${esc(d.slot||'30')} min<br>capacity ${esc(d.cap||'2')} per slot · ${esc(d.days_ahead||'5')} days · ${st}${co}`:`من ${h(d.from||'10')} إلى ${h(d.to||'19')} · كل ${esc(d.slot||'30')} دقيقة<br>سعة ${esc(d.cap||'2')} لكل موعد · ${esc(d.days_ahead||'5')} أيام · ${st}${co}`;
  return `<div class="kcondbox">📅 ${esc(d.service||'داخل المركز')}</div><div style="margin-top:4px;display:flex;flex-wrap:wrap">${dayChips}</div><div class="dim" style="font-size:11px;margin-top:5px;line-height:1.8">${line}</div>${ex}<div class="dim" style="font-size:10.5px;margin-top:4px">${EN?'Saves to {{booking_day}} and {{booking_time}}':'يُحفظ في {{booking_day}} و {{booking_time}}'}</div>`;}
  case 'daypick':{const EN=window.__YLANG==='en';
  const WD=EN?['Sun','Mon','Tue','Wed','Thu','Fri','Sat']:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  const ds=(d.days==null?'0,1,2,3,4,5,6':String(d.days)).split(',').filter(x=>x!=='');
  const dayChips=ds.length===7?`<span class="bpill" style="font-size:10px;padding:1px 8px;margin:1px">${EN?'Every day':'كل أيام الأسبوع'}</span>`:ds.map(i=>`<span class="bpill" style="font-size:10px;padding:1px 7px;margin:1px">${WD[+i]||''}</span>`).join('');
  const st=(d.start||'today')==='today'?(EN?'from today':'من اليوم'):(EN?'from tomorrow':'من الغد');
  const co=d.cutoff?(EN?` · cutoff after ${d.cutoff}:00`:` · قطع بعد ${d.cutoff}:00`):'';
  const ex=d.excl?`<div class="dim" style="font-size:11px;margin-top:3px">🚫 ${EN?'Excluded':'مستثنى'}: <span style="direction:ltr;unicode-bidi:embed">${esc(d.excl)}</span></div>`:'';
  return `<div class="kcondbox">🗓 ${esc(d.service||'داخل المركز')}${EN?'':' — اختيار اليوم'}</div><div style="margin-top:4px;display:flex;flex-wrap:wrap">${dayChips}</div><div class="dim" style="font-size:11px;margin-top:5px;line-height:1.8">${EN?`${esc(d.days_ahead||'5')} days shown · ${st}${co}`:`${esc(d.days_ahead||'5')} أيام معروضة · ${st}${co}`}</div>${ex}<div class="dim" style="font-size:10.5px;margin-top:4px">${EN?'Saves to {{booking_day}} and {{booking_date}}':'يُحفظ في {{booking_day}} و {{booking_date}}'}</div>`;}
  case 'timepick':{const EN=window.__YLANG==='en';const h=x=>{const v=+x||0;const ap=EN?(v<12?'am':'pm'):(v<12?'ص':'م');const hh=v%12||12;return hh+':00 '+ap;};
  return `<div class="kcondbox">⏰ ${EN?'Time Picker':'اختيار الوقت'}</div><div class="dim" style="font-size:11px;margin-top:5px;line-height:1.8">${EN?`${h(d.from||'10')} to ${h(d.to||'19')} · every ${esc(d.slot||'30')} min<br>capacity ${esc(d.cap||'2')} per slot - auto-hides when full`:`من ${h(d.from||'10')} إلى ${h(d.to||'19')} · كل ${esc(d.slot||'30')} دقيقة<br>سعة ${esc(d.cap||'2')} لكل موعد — يُخفى المكتمل تلقائياً`}</div><div class="dim" style="font-size:10.5px;margin-top:4px">${EN?'Reads {{booking_day}} and saves to {{booking_time}}':'يقرأ {{booking_day}} ويُحفظ في {{booking_time}}'}</div>`;}
  case 'condition':{const boxes=(d.conds||[]).map(c=>`<div class="kcondbox"><span class="kattr">${esc(c.field)}</span> <span class="kop">${esc(c.op)}</span> <span class="kval">${esc(c.value||'')}</span></div>`).join('');return `<div class="opt kcondrow" data-o="0"><div class="kcondcol">${boxes||'<div class="kcondbox"><span class="kop">بدون شروط بعد</span></div>'}</div><div class="kout"><span class="odot" style="border-color:#008000"></span></div></div>`;}
  case 'wait':return d.dtype==='duration'?`انتظار ${esc(d.val||'')} ${esc(d.unit||'ثوانٍ')}`:d.dtype==='date'?`حتى تاريخ ${esc(d.date||'')}`:`حتى حقل التاريخ {{${esc(d.field||'')}}}`;
  case 'followup':return `انتظر ${esc(d.after||'1')} ${esc(d.unit||'ساعة')} ومتابعة.<div class="dim" style="font-size:11px;margin-top:5px;line-height:1.6">لن تُرسل المتابعة إذا ردّ العميل قبل انتهاء الوقت.</div>`;
  case 'email':{const subj=(d.subject||'').trim()?esc(d.subject):'<span class="dim">الموضوع</span>';const pre=(d.preheader||'').trim()?esc(d.preheader):'<span class="dim">النص التمهيدي</span>';const head=(d.headline||'').trim()?esc(d.headline):'<span class="dim">أدخل العنوان الرئيسي …</span>';return `<div class="dim" style="font-size:11px">من: <b style="color:var(--text)">${esc(d.from||'info@yorida.chat')}</b></div><div class="dim" style="font-size:11px">إلى: <b style="color:var(--text)">${esc(d.to||'{{email}}')}</b></div><div style="font-weight:600;margin-top:4px">${subj}</div><div style="font-size:12px">${pre}</div><div style="font-weight:700">${head}</div>${d.image?`<div class="ibox">🖼 ${esc(d.image)}</div>`:''}`;}
  case 'split':return '';
  case 'landing':return '';
  case 'note':return `<span class="dim">🗒 ${esc(d.text||'')}</span>`;
  case 'startflow':return `<div class="bub2" style="font-weight:600">تشغيل فلو</div><div class="tpllabel">${esc(d.flow||'— اختر الفلو —')}</div>`;
  default:return '';
 }
}
function render(){
 updTrig();
 const cv=$('canvas');
 cv.querySelectorAll('.node').forEach(e=>e.remove());
 const _ords={};flow.nodes.forEach(n=>{_ords[n.type]=(_ords[n.type]||0)+1;n._ord=_ords[n.type]-1;});
 flow.nodes.forEach(n=>{
  const T=TYPES[n.type];
  const el=document.createElement('div');
  el.className='node t-'+n.type+(sel===n.id?' sel':'');
  el.dataset.id=n.id;
  el.style.left=n.x+'px';el.style.top=n.y+'px';
  let opts='';
  const outs=outlets(n);
  const multi=outs.filter(o=>o.o!==null);
  if(n.type==='condition'){
   opts=`<div class="opt kcondno" data-o="1"><div class="kdescr">لا يطابق كل هذه الشروط</div><div class="kout"><span class="odot" style="border-color:#ff0000"></span></div></div>`;
  }else if(n.type==='actions'&&multi.length){
   opts=`<div class="opt cont" data-o="-1"><span>متابعة</span><span class="odot" style="border-color:#8492a6"></span></div>`;
  }else if(n.type==='msg'&&multi.length){
   const tpl=(n.d.items||[]).find(it=>it.kind==='template');
   if(tpl)opts=`<div class="opt" data-o="0" style="margin-top:8px"><span>تم التسليم</span><span class="odot" style="border-color:#008000"></span></div><div class="opt" data-o="1" style="margin-top:8px"><span>فشل الإرسال</span><span class="odot" style="border-color:#ff0000"></span></div><div class="opt cont" data-o="-1"><span>متابعة</span><span class="odot" style="border-color:#8492a6"></span></div>`;
   else opts=`<div class="btnsbox">`+multi.map(o=>`<div class="opt btnrow" data-o="${o.o}"><span class="btpill">${esc(o.label)}</span><span class="odot"></span></div>`).join('')+`</div>`;
  }else if(n.type==='split'){
   opts=multi.map(o=>`<div class="opt" data-o="${o.o}"><span>${esc(o.label)}</span><span class="odot" style="border-color:${SPLIT_COLORS[o.o%SPLIT_COLORS.length]}"></span></div>`).join('');
  }
  if(!opts&&n.type!=='note'&&n.type!=='start')opts=`<div class="opt cont" data-o="-1"><span>متابعة</span><span class="odot" style="border-color:#8492a6"></span></div>`;
  const wErr=rulesFor(n).filter(r=>r.lvl==='err');
  if(wErr.length)el.classList.add('warn');
  const hLine=n.type==='condition'?'border-bottom:3px solid #008a79':(n.type==='actions'?'border-bottom:3px solid #ffcd58':'');
  el.innerHTML=`<div class="ntools"><button data-nt="preview" title="معاينة من هذه الخطوة">${icon('eye',13)}</button><button data-nt="setstart" title="تعيين كنقطة بداية">${icon('play',13)}</button><button data-nt="link" title="نسخ رابط الخطوة">${icon('link',13)}</button><button data-nt="getid" title="نسخ معرف الخطوة (ID)">${icon('hash',13)}</button><button data-nt="rename" title="إعادة تسمية">${icon('edit',13)}</button><button data-nt="clone" title="تكرار">${icon('clone',13)}</button><button data-nt="del" title="حذف">${icon('trash',13)}</button></div><div class="nhead" style="${hLine}"><span class="ni" style="color:${nodeIconColor(n,T)}">${nodeIcon(n)}</span><span class="nt">${esc(nodeTitle(n,T))}</span>${wErr.length?`<span class="wbadge" title="${esc(wErr.map(x=>x.m).join(' / '))}">⚠${wErr.length}</span>`:''}</div>${n.type==='start'?'':`<div class="nbody">${preview(n)}${opts}</div>`}`;
  el.querySelectorAll('.opt[data-o]').forEach(op=>{const ov=op.dataset.o==='-1'?null:+op.dataset.o;if(flow.edges.some(e=>e.f===n.id&&(e.o===undefined?null:e.o)===ov)){const d=op.querySelector('.odot');if(d)d.style.background=d.style.borderColor||'#8492a6';}});
  if(opts)el.classList.add('hasouts');
  if(n.type!=='start'&&n.type!=='note'){const p=document.createElement('div');p.className='port in';el.appendChild(p);}
  if(n.type!=='note'){const p=document.createElement('div');p.className='port out';p.dataset.id=n.id;el.appendChild(p);}
  el.querySelectorAll('.ntools button').forEach(b=>b.onclick=ev=>{
   ev.stopPropagation();
   const act=b.dataset.nt;
   const copyText=(t,msg)=>{try{navigator.clipboard.writeText(t).then(()=>toast(msg));}catch(e){const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();toast(msg);}};
   if(act==='del'){snap();delNode(n.id);}
   else if(act==='getid'){copyText(n.id,'تم نسخ معرف الخطوة: '+n.id);}
   else if(act==='link'){copyText(location.origin+location.pathname+'#step-'+n.id,'تم نسخ رابط الخطوة');}
   else if(act==='rename'){const t=prompt('اسم الخطوة:',nodeTitle(n,T));if(t!==null){snap();n.d.customTitle=t.trim();render();}}
   else if(act==='clone'){snap();const c=JSON.parse(JSON.stringify(n));c.id=nid();c.x=n.x+44;c.y=n.y+44;delete c._ord;flow.nodes.push(c);sel=c.id;render();toast('تم تكرار الخطوة');}
   else if(act==='setstart'){const st=flow.nodes.find(x=>x.type==='start');if(!st||st.id===n.id){toast('هذه هي نقطة البداية');return;}snap();flow.edges=flow.edges.filter(e=>e.f!==st.id);flow.edges.push({f:st.id,t:n.id,o:null});render();toast('تم تعيينها نقطة بداية الفلو');}
   else if(act==='preview'){toast('المعاينة الحية تتاح عند ربط رقم واتساب — هذا ديمو للتصميم');}
  });
  el.addEventListener('pointerdown',ev=>startNodeDrag(ev,n,el));
  el.addEventListener('click',ev=>{if(!el._moved){sel=n.id;render();openEdit(n);}});
  cv.appendChild(el);
 });
 drawEdges();
 updateMinimap();
}
function updateMinimap(){
 const mm=$('minimap');if(!mm||!flow)return;
 mm.querySelectorAll('.mn,.mview').forEach(e=>e.remove());
 if(!flow.nodes.length)return;
 const xs=flow.nodes.map(n=>n.x),ys=flow.nodes.map(n=>n.y);
 const x0=Math.min(...xs)-100,y0=Math.min(...ys)-100,x1=Math.max(...xs)+330,y1=Math.max(...ys)+230;
 const mscale=Math.min(150/(x1-x0),100/(y1-y0));
 flow.nodes.forEach(n=>{const b=document.createElement('div');b.className='mn';b.style.left=(n.x-x0)*mscale+'px';b.style.top=(n.y-y0)*mscale+'px';b.style.width=Math.max(6,248*mscale)+'px';b.style.height=Math.max(4,90*mscale)+'px';mm.appendChild(b);});
 const cwr=$('cwrap').getBoundingClientRect();
 const v=document.createElement('div');v.className='mview';
 v.style.left=((0-panX)/scale-x0)*mscale+'px';v.style.top=((0-panY)/scale-y0)*mscale+'px';
 v.style.width=cwr.width/scale*mscale+'px';v.style.height=cwr.height/scale*mscale+'px';
 mm.appendChild(v);mm._map={x0,y0,s:mscale};
}
function drawEdges(temp){
 const svg=$('edges');
 svg.innerHTML=`<defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#8492a6"></path></marker><marker id="arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#008000"></path></marker><marker id="arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#ff0000"></path></marker></defs>`;
 flow.edges.forEach(e=>{
  const a=flow.nodes.find(x=>x.id===e.f),b=flow.nodes.find(x=>x.id===e.t);
  if(!a||!b)return;
  svg.appendChild(mkPath(routeFor(a,b,e),e));
 });
 if(temp)svg.appendChild(temp);
}
function routeFor(a,b,e){
 const elA=nodeEl(a),elB=nodeEl(b);
 const bw=elB?elB.offsetWidth:260,bh=elB?elB.offsetHeight:90;
 let p1=portPos(a,e.o===undefined?null:e.o);
 const t=LTR?{x:b.x,y:b.y+bh/2}:{x:b.x+bw,y:b.y+bh/2};
 const k=Math.max(50,Math.abs(p1.x-t.x)/2);
 const sgn=LTR?1:-1;
 return{d:`M ${p1.x} ${p1.y} C ${p1.x+sgn*k} ${p1.y}, ${t.x-sgn*k} ${t.y}, ${t.x} ${t.y}`};
}
function mkPath(r,edge){
 const ns='http://www.w3.org/2000/svg';
 const g=document.createElementNS(ns,'g');
 const p=document.createElementNS(ns,'path');
 p.setAttribute('d',r.d);p.setAttribute('marker-end','url(#arr)');
 if(edge){const src=flow.nodes.find(x=>x.id===edge.f);
  const redGreen=src&&(src.type==='condition'||(src.type==='actions'&&edge.o!=null)||(src.type==='msg'&&(src.d.items||[]).some(it=>it.kind==='template')&&edge.o!=null));
  if(redGreen){const col=edge.o===1?'#ff0000':'#008000';p.style.stroke=col;p.setAttribute('marker-end',edge.o===1?'url(#arrR)':'url(#arrG)');}}
 p.setAttribute('stroke-linejoin','round');
 if(edge){p.style.pointerEvents='stroke';p.addEventListener('click',ev=>{ev.stopPropagation();snap();flow.edges=flow.edges.filter(x=>x!==edge);drawEdges();toast('حُذف الربط — اضغط حفظ');});}
 g.appendChild(p);
 return g;
}
/* سحب بلوك */
function startNodeDrag(ev,n,el){
 if(ev.target.classList.contains('port')||ev.target.classList.contains('ndel'))return;
 ev.preventDefault();
 const sx=ev.clientX,sy=ev.clientY,ox=n.x,oy=n.y;
 el._moved=false;el.setPointerCapture(ev.pointerId);
 let moved=false;
 const mv=e2=>{const dx=(e2.clientX-sx)/scale,dy=(e2.clientY-sy)/scale;
  if(Math.abs(dx)+Math.abs(dy)>3){el._moved=true;if(!moved){moved=true;snap();}}
  n.x=Math.round(ox+dx);n.y=Math.round(oy+dy);
  el.style.left=n.x+'px';el.style.top=n.y+'px';drawEdges();};
 const up=()=>{el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);};
 el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);
}
/* سحب ربط */
document.addEventListener('pointerdown',ev=>{
 if(!ev.target.classList)return;
 const isPort=ev.target.classList.contains('port')&&ev.target.classList.contains('out');
 const isDot=ev.target.classList.contains('odot');
 if(!isPort&&!isDot)return;
 ev.preventDefault();ev.stopPropagation();
 const holderN=ev.target.closest('.node');
 const fromId=isPort?ev.target.dataset.id:(holderN&&holderN.dataset.id);
 if(!fromId)return;
 const from=flow.nodes.find(x=>x.id===fromId);
 const chip=ev.target.closest('.opt');const o=chip?(chip.dataset.o==='-1'?null:+chip.dataset.o):null;
 const ns='http://www.w3.org/2000/svg';
 const temp=document.createElementNS(ns,'g');const tp=document.createElementNS(ns,'path');
 tp.setAttribute('stroke','var(--accent)');tp.setAttribute('stroke-width','2.5');tp.setAttribute('fill','none');tp.setAttribute('stroke-dasharray','6 4');
 temp.appendChild(tp);
 const cw=$('cwrap');
 const mv=e2=>{
  const r=cw.getBoundingClientRect();
  const mx=(e2.clientX-r.left-panX)/scale,my=(e2.clientY-r.top-panY)/scale;
  const p1=portPos(from,o);
  const dx=Math.max(50,Math.abs(mx-p1.x)/2);
  const sgn=LTR?1:-1;
  tp.setAttribute('d',`M ${p1.x} ${p1.y} C ${p1.x+sgn*dx} ${p1.y}, ${mx-sgn*dx} ${my}, ${mx} ${my}`);
  drawEdges(temp);
 };
 const up=e2=>{
  document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);
  const t=document.elementFromPoint(e2.clientX,e2.clientY);
  const node=t&&t.closest?t.closest('.node'):null;
  if(node&&node.dataset.id!==fromId){snap();
   flow.edges=flow.edges.filter(x=>!(x.f===fromId&&x.o===o));
   flow.edges.push({f:fromId,t:node.dataset.id,o});
   toast('تم الربط ✓ — اضغط حفظ');
  }
  drawEdges();
 };
 document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);
},true);
/* إضافة / حذف */
function baseFor(type){return{start:{trigger:'',_v3:1},msg:{channel:'WhatsApp',items:[{kind:'text',body:''}],qrs:[],_v3:1},startflow:{flow:'',_v3:1},actions:{items:[],_v3:1},setvar:{varname:'',expr:'now',value:'',_v3:1},booking:{service:'داخل المركز',days_ahead:'5',slot:'30',days:'0,1,2,3,4,5,6',from:'10',to:'19',cap:'2',start:'today',cutoff:'',excl:'',_v3:1},daypick:{service:'داخل المركز',days_ahead:'5',days:'0,1,2,3,4,5,6',start:'today',cutoff:'',excl:'',_v3:1},timepick:{slot:'30',from:'10',to:'19',cap:'2',_v3:1},condition:{all:true,conds:[],_v3:1},wait:{dtype:'duration',val:'10',unit:'ثوانٍ',interval:false,_v3:1},followup:{after:'1',unit:'ساعة',_v3:1},email:{topic:'',from:'info@yorida.chat',to:'{{email}}',subject:'',preheader:'',headline:'',image:'',body:'',buttons:[],items:[],_v3:1},split:{variants:[{pct:50},{pct:50}],_v3:1},landing:{_v3:1},note:{text:'',_v3:1}}[type];}
function addNode(type,after){
 snap();
 const base=baseFor(type);
 const a=flow.nodes.find(x=>x.id===after);
 let nx=(a?a.x+(LTR?320:-320):600),ny=(a?a.y:380);
 while(flow.nodes.some(m=>Math.abs(m.x-nx)<250&&Math.abs(m.y-ny)<150))ny+=170;
 const n={id:nid(),type,x:nx,y:ny,d:base};
 flow.nodes.push(n);
 if(a&&type!=='start'){
  const free=outlets(a).find(ou=>!flow.edges.some(e=>e.f===a.id&&e.o===ou.o));
  if(free!==undefined)flow.edges.push({f:a.id,t:n.id,o:free.o});
 }
 sel=n.id;render();openEdit(n);
}
function addNodeAt(type,wx,wy){
 snap();
 const n={id:nid(),type,x:wx!=null?Math.round(wx-124):600,y:wy!=null?Math.round(wy-40):380,d:baseFor(type)};
 flow.nodes.push(n);
 sel=n.id;render();openEdit(n);
}
function delNode(id){
 flow.nodes=flow.nodes.filter(n=>n.id!==id);
 flow.edges=flow.edges.filter(e=>e.f!==id&&e.t!==id);
 if(sel===id){sel=null;$('editpane').classList.remove('open');}
 render();
}
/* مودال عام بنمط كرزون */
function kmodal(title,body,onSave,saveLabel){
 const m=$('kmodal');$('kmtitle').textContent=title;$('kmbody').innerHTML=body;
 $('kmsave').textContent=saveLabel||'حفظ';
 m.classList.add('open');
 $('kmcancel').onclick=()=>m.classList.remove('open');
 m.onclick=e=>{if(e.target===m)m.classList.remove('open');};
 $('kmsave').onclick=()=>{onSave&&onSave();m.classList.remove('open');};
}
const BOT_FIELDS=['اسم المالك','رقم البلاغ','الحي','الخدمة','الجوال','وزن السيارة','سنة الصنع'];
function cfSelect(id,val){return `<select id="${id}"><optgroup label="يملؤها البوت">${BOT_FIELDS.map(f=>`<option ${f===val?'selected':''}>${f}</option>`).join('')}</optgroup><optgroup label="حقول مخصصة">${CFLDS.map(f=>`<option ${f===val?'selected':''}>${f}</option>`).join('')}</optgroup></select>`;}
/* لوحة التحرير — درج يسار مثل كرزون */
function openEdit(n){
 const T=TYPES[n.type],p=$('editpane');
 p.classList.add('open');
 const fld=(l,inner)=>`<div class="efield"><label>${l}</label>${inner}</div>`;
 let f='';
 const d=n.d;
 if(n.type==='start')f+=fld('المحفز',`<input data-k="trigger" value="${esc(d.trigger||'')}">`);
 if(n.type==='msg'){
  f+=fld('نوع الرسالة',`<select data-k="channel">${CHANNELS.map(c=>`<option ${c===(d.channel||'WhatsApp')?'selected':''}>${c}</option>`).join('')}</select>`);
  f+=`<div id="items">${(d.items||[]).map((it,i)=>`<div class="eitem" data-item="${i}"><div class="eitem-h"><span>${esc((CONTENT_MENU.find(c=>c[0]===it.kind)||['?','محتوى'])[1])}</span><button class="eitem-x" data-delitem="${i}">✕</button></div><div class="eitem-b">${itemEditor(it,i)}</div></div>`).join('')}</div>`;
  f+=`<div class="efield"><label>الأزرار السريعة (Quick replies)</label><div id="qrs">${(d.qrs||[]).map((q,i)=>`<div class="eoptrow"><input data-qr="${i}" value="${esc(q.label)}" placeholder="نص الزر (حتى 20 حرفاً)"><button data-delqr="${i}">✕</button></div>`).join('')}</div><button class="eaddopt" id="addqr">+ رد سريع</button></div>`;
  f+=`<div class="ddwrap"><button class="eaddopt" id="addcontent">+ إضافة محتوى</button><div class="ddmenu" id="cdd">${CONTENT_MENU.map(([k,l])=>`<div class="dditem" data-kind="${k}">${l}</div>`).join('')}</div></div>`;
 }
 if(n.type==='actions'){
  f+=`<div class="ktabs"><span class="ktab on">💬 WhatsApp</span></div>`;
  f+=`<div id="items">${(d.items||[]).map((it,i)=>`<div class="eitem" data-item="${i}"><div class="eitem-h"><span>${esc(actName(it))}</span><button class="eitem-x" data-delitem="${i}">✕</button></div><div class="eitem-b">${actEditor(it,i)}</div></div>`).join('')}</div>`;
  f+=`<div class="ddwrap"><button class="eaddopt" id="addcontent">+ إضافة محتوى</button><div class="ddmenu" id="cdd">${ACTIONS_MENU.map(([g,items])=>`<div class="ddgrp">${g}</div>`+items.map(([k,l])=>`<div class="dditem" data-kind="${k}">${l}</div>`).join('')).join('')}</div></div>`;
 }
 if(n.type==='setvar'){
  f+=fld('اسم المتغير',`<input data-k="varname" style="direction:ltr" placeholder="order_total" value="${esc(d.varname||'')}">`);
  f+=fld('التعبير',`<select data-k="expr">${SETVAR_EXPRS.map(e=>`<option value="${e[0]}" ${e[0]===(d.expr||'now')?'selected':''}>${e[1]}</option>`).join('')}</select>`);
  if((d.expr||'')==='custom')f+=fld('القيمة',`<input data-k="value" value="${esc(d.value||'')}" placeholder="نص أو {{متغير آخر}}">`);
  f+=`<div class="fnote">استخدمه لاحقاً في النصوص والشروط بصيغة {{${esc(d.varname||'var')}}} — تقنية المتغيرات من Typebot.</div>`;
 }
 if(n.type==='booking'){
  const ARW=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  f+=`<div class="kcondbox" style="margin-bottom:10px"><b>ملخص الإعدادات</b><div class="dim" style="font-size:11px;line-height:1.8;margin-top:3px">أيام العمل، الساعات، الفاصل، السعة، عدد الأيام، بداية العرض، وقت القطع والاستثناءات كلها تظهر على بطاقة البلوك في المحرر وتطبق فوراً في المحاكاة.</div></div>`;
  const daysSet=(d.days==null?'0,1,2,3,4,5,6':String(d.days)).split(',');
  const hrs=Array.from({length:24},(_,h)=>{const ap=h<12?'ص':'م';const hh=h%12||12;return [String(h),hh+':00 '+ap];});
  const dayStyle='font-size:11.5px;font-weight:700;background:var(--panel2);border:1px solid var(--border);border-radius:9px;padding:5px 9px;display:inline-flex;align-items:center;gap:5px;cursor:pointer;margin:2px;';
  f+=fld('اسم الخدمة',`<input data-k="service" value="${esc(d.service||'داخل المركز')}" placeholder="داخل المركز">`);
  f+=fld('عدد الأيام المعروضة',`<select data-k="days_ahead">${['3','5','7'].map(x=>`<option ${x===(d.days_ahead||'5')?'selected':''}>${x}</option>`).join('')}</select>`);
  f+=fld('بداية العرض',`<select data-k="start"><option value="today" ${(d.start||'today')==='today'?'selected':''}>اليوم نفسه</option><option value="tomorrow" ${d.start==='tomorrow'?'selected':''}>من الغد</option></select>`);
  f+=fld('وقت القطع لليوم الحالي',`<select data-k="cutoff"><option value="" ${!d.cutoff?'selected':''}>بلا قطع — اليوم متاح دائماً</option>${[9,10,11,12,13,14,15,16,17,18].map(h=>{const ap=h<12?'ص':'م';const hh=h%12||12;return `<option value="${h}" ${String(h)===String(d.cutoff)?'selected':''}>بعد الساعة ${hh}:00 ${ap} يبدأ العرض من الغد</option>`;}).join('')}</select>`);
  f+=fld('أيام مستثناة بتواريخ محددة',`<input data-k="excl" style="direction:ltr;text-align:left" placeholder="2026-12-25, 2026-12-31" value="${esc(d.excl||'')}">`);
  f+=`<div class="efield"><label>أيام العمل</label><div style="display:flex;flex-wrap:wrap;">${ARW.map((w,i)=>`<label style="${dayStyle}"><input type="checkbox" data-bday="${i}" ${daysSet.includes(String(i))?'checked':''}> ${w}</label>`).join('')}</div></div>`;
  f+=`<div class="efield"><label>الأوقات المتاحة</label><div class="eoptrow"><select data-k="from">${hrs.map(([v,l])=>`<option value="${v}" ${v===(d.from||'10')?'selected':''}>${l}</option>`).join('')}</select><span class="dim">إلى</span><select data-k="to">${hrs.map(([v,l])=>`<option value="${v}" ${v===(d.to||'19')?'selected':''}>${l}</option>`).join('')}</select></div></div>`;
  f+=fld('الفاصل بين المواعيد',`<select data-k="slot">${[['30','٣٠ دقيقة'],['60','٦٠ دقيقة']].map(([v,l])=>`<option value="${v}" ${v===(d.slot||'30')?'selected':''}>${l}</option>`).join('')}</select>`);
  f+=fld('العدد لكل موعد (السعة)',`<select data-k="cap">${['1','2','3','5'].map(x=>`<option ${x===(d.cap||'2')?'selected':''}>${x}</option>`).join('')}</select>`);
  f+=`<div class="fnote">عند اكتمال عدد الحجوزات في موعد يُخفى تلقائياً من قائمة العميل. المحاكاة تعد الحجوزات فعلياً بين جولات Test run. يحفظ اليوم في {{booking_day}} والوقت في {{booking_time}}.</div>`;
 }
 if(n.type==='daypick'){
  const ARW=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  const daysSet=(d.days==null?'0,1,2,3,4,5,6':String(d.days)).split(',');
  const dayStyle='font-size:11.5px;font-weight:700;background:var(--panel2);border:1px solid var(--border);border-radius:9px;padding:5px 9px;display:inline-flex;align-items:center;gap:5px;cursor:pointer;margin:2px;';
  f+=fld('اسم الخدمة',`<input data-k="service" value="${esc(d.service||'داخل المركز')}" placeholder="داخل المركز">`);
  f+=fld('عدد الأيام المعروضة',`<select data-k="days_ahead">${['3','5','7'].map(x=>`<option ${x===(d.days_ahead||'5')?'selected':''}>${x}</option>`).join('')}</select>`);
  f+=fld('بداية العرض',`<select data-k="start"><option value="today" ${(d.start||'today')==='today'?'selected':''}>اليوم نفسه</option><option value="tomorrow" ${d.start==='tomorrow'?'selected':''}>من الغد</option></select>`);
  f+=fld('وقت القطع لليوم الحالي',`<select data-k="cutoff"><option value="" ${!d.cutoff?'selected':''}>بلا قطع — اليوم متاح دائماً</option>${[9,10,11,12,13,14,15,16,17,18].map(h=>{const ap=h<12?'ص':'م';const hh=h%12||12;return `<option value="${h}" ${String(h)===String(d.cutoff)?'selected':''}>بعد الساعة ${hh}:00 ${ap} يبدأ العرض من الغد</option>`;}).join('')}</select>`);
  f+=fld('أيام مستثناة بتواريخ محددة',`<input data-k="excl" style="direction:ltr;text-align:left" placeholder="2026-12-25, 2026-12-31" value="${esc(d.excl||'')}">`);
  f+=`<div class="efield"><label>أيام العمل</label><div style="display:flex;flex-wrap:wrap;">${ARW.map((w,i)=>`<label style="${dayStyle}"><input type="checkbox" data-bday="${i}" ${daysSet.includes(String(i))?'checked':''}> ${w}</label>`).join('')}</div></div>`;
  f+=`<div class="fnote">يحفظ اليوم المختار في {{booking_day}} وتاريخه في {{booking_date}}. أضف بلوك "اختيار الوقت" بعده ليختار العميل الساعة.</div>`;
 }
 if(n.type==='timepick'){
  const hrs=Array.from({length:24},(_,h)=>{const ap=h<12?'ص':'م';const hh=h%12||12;return [String(h),hh+':00 '+ap];});
  f+=`<div class="efield"><label>الأوقات المتاحة</label><div class="eoptrow"><select data-k="from">${hrs.map(([v,l])=>`<option value="${v}" ${v===(d.from||'10')?'selected':''}>${l}</option>`).join('')}</select><span class="dim">إلى</span><select data-k="to">${hrs.map(([v,l])=>`<option value="${v}" ${v===(d.to||'19')?'selected':''}>${l}</option>`).join('')}</select></div></div>`;
  f+=fld('الفاصل بين المواعيد',`<select data-k="slot">${[['30','٣٠ دقيقة'],['60','٦٠ دقيقة']].map(([v,l])=>`<option value="${v}" ${v===(d.slot||'30')?'selected':''}>${l}</option>`).join('')}</select>`);
  f+=fld('العدد لكل موعد (السعة)',`<select data-k="cap">${['1','2','3','5'].map(x=>`<option ${x===(d.cap||'2')?'selected':''}>${x}</option>`).join('')}</select>`);
  f+=`<div class="fnote">يقرأ اليوم من {{booking_day}} (بلوك اختيار اليوم). عند اكتمال العدد يُخفى الموعد تلقائياً من قائمة العميل. يحفظ الوقت في {{booking_time}}.</div>`;
 }
 if(n.type==='condition'){
  f+=`<div class="ktitle2">هل يطابق المستخدم</div>`;
  f+=`<button class="klink" id="allany">${d.all?'كل الشروط التالية (AND)':'أي شرط من التالية (OR)'}</button>`;
  f+=`<div id="conds">${(d.conds||[]).map((c,i)=>`<div class="condrow e"><span>${esc(c.field)} <b>${esc(c.op)}</b> ${esc(c.value||'')}</span><button class="eitem-x" data-delcond="${i}">✕</button></div>`).join('')}</div>`;
  f+=`<button class="eaddopt" id="addcond">+ شرط</button>`;
  f+=`<button class="klink" id="checkcond">فحص الشرط مقابل عميل</button>`;
 }
 if(n.type==='wait'){
  f+=fld('نوع التأخير',`<select data-k="dtype"><option value="duration" ${d.dtype==='duration'?'selected':''}>مدة</option><option value="date" ${d.dtype==='date'?'selected':''}>تاريخ محدد</option><option value="field" ${d.dtype==='field'?'selected':''}>حقل تاريخ مخصص</option></select>`);
  if(d.dtype==='duration')f+=`<div class="efield"><label>المدة</label><div class="eoptrow"><input data-k="val" value="${esc(d.val||'10')}" type="number" min="1"><select data-k="unit">${UNITS_W.map(u=>`<option ${u===d.unit?'selected':''}>${u}</option>`).join('')}</select></div></div>`;
  if(d.dtype==='date')f+=fld('التاريخ والوقت',`<input data-k="date" type="datetime-local" value="${esc(d.date||'')}">`);
  if(d.dtype==='field')f+=fld('الحقل',cfSelect('wfield',d.field));
  f+=`<label class="kcheck"><input type="checkbox" data-k="interval" ${d.interval?'checked':''}> تحديد فترة زمنية للإرسال</label>`;
 }
 if(n.type==='followup'){
  f+=`<div class="efield"><div class="eoptrow"><input data-k="after" type="number" min="1" value="${esc(d.after||'1')}" style="max-width:90px"><select data-k="unit">${['ثانية','دقيقة','ساعة','يوم'].map(o=>`<option ${o===(d.unit||'ساعة')?'selected':''}>${o}</option>`).join('')}</select></div></div>`;
  f+=`<div class="fnote">لن تُرسل المتابعة إذا ردّ العميل قبل انتهاء الوقت.</div>`;
 }
 if(n.type==='email'){
  const emailItemEd=(it,i)=>it.kind==='text'?`<textarea data-ik="${i}:body" placeholder="اكتب نصك …">${esc(it.body||'')}</textarea>`:`<input data-ik="${i}:src" style="direction:ltr" placeholder="https://…" value="${esc(it.src||'')}">`;
  f+=`<div class="efield"><label>موضوع البريد (Email Topic)</label><div class="eoptrow"><select data-k="topic"><option value="">بدون موضوع</option>${emailTopics().map(t=>`<option ${t===d.topic?'selected':''}>${t}</option>`).join('')}</select><button class="klink" id="addtopic" style="flex:none;padding:0 4px">+ جديد</button></div></div>`;
  f+=fld('من',`<input data-k="from" style="direction:ltr" value="${esc(d.from||'info@yorida.chat')}">`);
  f+=fld('إلى',`<input data-k="to" style="direction:ltr" value="${esc(d.to||'{{email}}')}">`);
  f+=fld('الموضوع',`<input data-k="subject" value="${esc(d.subject||'')}">`);
  f+=fld('النص التمهيدي (Preheader)',`<input data-k="preheader" value="${esc(d.preheader||'')}">`);
  f+=fld('العنوان الرئيسي',`<input data-k="headline" placeholder="أدخل العنوان الرئيسي …" value="${esc(d.headline||'')}">`);
  f+=`<div class="efield"><label>الصورة</label><div class="eoptrow"><button class="eaddopt" id="upimg" style="flex:none;width:auto">رفع صورة</button><input data-k="image" style="direction:ltr" placeholder="أو أدخل رابطاً https://…" value="${esc(d.image||'')}"></div></div>`;
  f+=fld('النص',`<textarea data-k="body" placeholder="اكتب نصك …">${esc(d.body||'')}</textarea>`);
  f+=`<div class="efield"><label>زر البريد</label><div>${(d.buttons||[]).map((b,j)=>`<div class="eoptrow"><input data-eb="${j}" value="${esc(b.label)}" placeholder="نص الزر"><input data-ebu="${j}" style="direction:ltr" placeholder="https://…" value="${esc(b.url||'')}"><button data-deleb="${j}">✕</button></div>`).join('')}</div><button class="eaddopt" id="addeb" style="background:var(--accent);color:#fff;border:none">+ إضافة زر</button></div>`;
  f+=`<div class="fnote">استلمت هذا البريد من {{page_name}}. إذا رغبت بإلغاء الاشتراك، &lt;&lt;اضغط هنا&gt;&gt;</div>`;
  f+=`<div id="items">${(d.items||[]).map((it,i)=>`<div class="eitem" data-item="${i}"><div class="eitem-h"><span>${it.kind==='text'?'نص':'صورة'}</span><button class="eitem-x" data-delitem="${i}">✕</button></div><div class="eitem-b">${emailItemEd(it,i)}</div></div>`).join('')}</div>`;
  f+=`<div class="ddwrap"><button class="eaddopt" id="addcontent">+ إضافة محتوى</button><div class="ddmenu" id="cdd">${[['text','نص'],['image','صورة']].map(([k,l])=>`<div class="dditem" data-kind="${k}">${l}</div>`).join('')}</div></div>`;
 }
 if(n.type==='split'){
  f+=`<div class="ktitle2" style="text-align:center">توزيع الزيارات</div><div class="fnote" style="padding-top:0">يجب أن يساوي المجموع 100%.</div>`;
  f+=(d.variants||[]).map((v,i)=>`<div class="efield" style="border-bottom:1px solid var(--border);padding-bottom:12px"><div class="eoptrow"><input data-varrange="${i}" type="range" min="0" max="100" value="${+v.pct||0}" style="flex:1"><input data-varpct="${i}" type="number" min="0" max="100" value="${+v.pct||0}" style="width:64px;flex:none"><span class="dim">%</span></div></div>`).join('');
  f+=`<button class="eaddopt" id="addvar">+ مسار جديد</button>`;
 }
 if(n.type==='landing')f+=`<button class="eaddopt" id="lpadd" style="padding:26px">+ إضافة محتوى</button>`;
 if(n.type==='note')f+=fld('ملاحظة داخلية (لا تُرسل للعميل)',`<textarea data-k="text">${esc(d.text||'')}</textarea>`);
 if(n.type==='startflow')f+=fld('الفلو المستهدف',`<select data-k="flow"><option value="">— اختر الفلو —</option>${FLOWS_LIST.map(x=>`<option ${x===d.flow?'selected':''}>${x}</option>`).join('')}</select>`);
 const R=rulesFor(n);
 const warnHtml=R.length?`<div class="warnbox">${R.map(r=>`<div class="wrow ${r.lvl}">${r.lvl==='err'?'⛔':'ℹ️'} ${esc(r.m)}</div>`).join('')}</div>`:'';
 p.innerHTML=`<div class="ehead"><h3 style="display:flex;align-items:center;gap:7px;color:${nodeIconColor(n,T)}">${nodeIcon(n)}<span style="color:var(--text)">${esc(nodeTitle(n,T))}</span></h3><button class="eclose" id="eclose" title="إغلاق (Esc)">✕</button></div><div class="etype">${T.d}</div>${warnHtml}${f}`;
 bindEdit(n,p);
}
function actName(it){const f=[].concat(...ACTIONS_MENU.map(g=>g[1])).find(x=>x[0]===it.kind);return f?f[1]:it.kind;}
function itemEditor(it,i){
 switch(it.kind){
  case 'text':return `<textarea data-ik="${i}:body" placeholder="اكتب رسالة… يدعم {{المتغيرات}} والإيموجي 😀">${esc(it.body||'')}</textarea><div class="efield" style="margin-top:8px"><label>الأزرار (حتى 3 — نص الزر 20 حرفاً كحد أقصى)</label><div>${(it.buttons||[]).map((b,j)=>`<div class="eoptrow"><input data-ib="${i}:${j}" value="${esc(b.label)}" placeholder="نص الزر"><select data-iba="${i}:${j}"><option value="msg" ${b.action==='msg'?'selected':''}>إرسال رسالة</option><option value="url" ${b.action==='url'?'selected':''}>فتح موقع</option><option value="phone" ${b.action==='phone'?'selected':''}>اتصال برقم</option><option value="flow" ${b.action==='flow'?'selected':''}>تشغيل فلو آخر</option><option value="step" ${b.action==='step'?'selected':''}>الانتقال لخطوة</option></select><button data-delib="${i}:${j}">✕</button></div>${b.action==='url'?`<div class="eoptrow"><input data-ibu="${i}:${j}" style="direction:ltr" placeholder="https://…" value="${esc(b.url||'')}"></div>`:''}${b.action==='phone'?`<div class="eoptrow"><input data-ibp="${i}:${j}" style="direction:ltr" placeholder="9665xxxxxxxx" value="${esc(b.phone||'')}"></div>`:''}`).join('')}</div><button class="eaddopt" data-addib="${i}">+ زر</button></div>`;
  case 'image':case 'video':case 'audio':case 'file':case 'gif':case 'upload_video':case 'fb_video':return `<input data-ik="${i}:src" value="${esc(it.src||'')}" placeholder="اسم الملف أو رابطه">${it.kind==='image'?`<textarea data-ik="${i}:caption" placeholder="تعليق (حتى 1024 حرف)">${esc(it.caption||'')}</textarea>`:''}`;
  case 'headline':return `<input data-ik="${i}:text" value="${esc(it.text||'')}" placeholder="نص العنوان">`;
  case 'button':return `<input data-ik="${i}:label" value="${esc(it.label||'')}" placeholder="نص الزر">`;
  case 'spacing':return `<div class="eoptrow"><input data-ik="${i}:h" type="number" min="4" max="120" value="${esc(it.h||'16')}"><span class="dim">بكسل</span></div>`;
  case 'code':return `<textarea data-ik="${i}:code" style="direction:ltr" placeholder="// code">${esc(it.code||'')}</textarea>`;
  case 'line':return `<div class="dim" style="font-size:11px">سطر فاصل — بلا إعدادات.</div>`;
  case 'userdata':return `<textarea data-ik="${i}:body" placeholder="نص الطلب (السؤال)">${esc(it.body||'')}</textarea><div class="efield"><label>نوع الرد</label><select data-ik="${i}:replytype">${REPLY_TYPES.map(r=>`<option ${r===it.replytype?'selected':''}>${r}</option>`).join('')}</select></div><div class="efield"><label>يُحفظ في حقل مخصص</label>${cfSelect('ud'+i,it.field)}</div><div class="efield"><label>رسالة إعادة المحاولة عند رد غير صالح</label><input data-ik="${i}:retry" value="${esc(it.retry||'')}"></div><div class="efield"><label>نص زر التخطي (اختياري)</label><input data-ik="${i}:skip" value="${esc(it.skip||'')}"></div>`;
  case 'options':return `<textarea data-ik="${i}:body" placeholder="نص السؤال">${esc(it.body||'')}</textarea><div class="efield"><label>الخيارات (10 كحد أقصى — كل خيار مسار خروج)</label><div>${(it.options||[]).map((op,j)=>`<div class="eoptrow"><input data-io="${i}:${j}" value="${esc(op)}"><button data-delio="${i}:${j}">✕</button></div>`).join('')}</div><button class="eaddopt" data-addio="${i}">+ خيار</button></div>`;
  case 'template':{const t=TPLS.find(x=>x.name===it.name);const phs=t?(t.body.match(/\{\{\d+\}\}/g)||[]):[];const tbody=t?t.body:'';const tname=t?it.name:'';return `<div class="efield"><label>القالب المعتمد</label><select data-ik="${i}:name">${TPLS.map(x=>`<option value="${x.name}" ${x.name===it.name?'selected':''}>ar - ${x.name}</option>`).join('')}</select></div><div class="bub2" style="margin-bottom:8px">${esc(tbody)}</div><div class="efield"><label>ربط متغيرات القالب بحقول</label>${phs.map(ph=>{const num=ph.replace(/[{}]/g,'');const pr=(it.params||[]).find(x=>x.from===num)||{};return `<div class="eoptrow"><span class="bpill" style="flex:none">{{${num}}}</span> ← ${cfSelect('tp'+i+'_'+num,pr.to)}</div>`;}).join('')}</div>`;}
  case 'typing':return `<div class="eoptrow"><input data-ik="${i}:secs" type="number" min="1" max="25" value="${esc(it.secs||'3')}"><span class="dim">ثوانٍ</span></div>`;
  case 'card':return `<input data-ik="${i}:title" value="${esc(it.title||'')}" placeholder="عنوان البطاقة">`;
  case 'carousel':{const cards=it.cards||(it.cards=[{},{}]);const btnRow=(b,j,k)=>`<div class="eoptrow"><input data-cb="${i}:${j}:${k}" value="${esc(b.label||'')}" placeholder="نص الزر (20 حرفاً)"><select data-cba="${i}:${j}:${k}"><option value="msg" ${b.action==='msg'?'selected':''}>إرسال رسالة</option><option value="url" ${b.action==='url'?'selected':''}>فتح موقع</option><option value="phone" ${b.action==='phone'?'selected':''}>اتصال برقم</option><option value="flow" ${b.action==='flow'?'selected':''}>تشغيل فلو آخر</option><option value="step" ${b.action==='step'?'selected':''}>الانتقال لخطوة</option></select><button data-delcb="${i}:${j}:${k}">✕</button></div>${b.action==='url'?`<div class="eoptrow"><input data-cbu="${i}:${j}:${k}" style="direction:ltr" placeholder="https://…" value="${esc(b.url||'')}"></div>`:''}${b.action==='phone'?`<div class="eoptrow"><input data-cbp="${i}:${j}:${k}" style="direction:ltr" placeholder="9665xxxxxxxx" value="${esc(b.phone||'')}"></div>`:''}`;
   return `<div class="dim" style="font-size:11px;margin-bottom:6px">كل بطاقة: صورة + عنوان (مطلوب) + نص فرعي + حتى 3 أزرار. من 2 إلى 10 بطاقات (قاعدة ميتا).</div>`+cards.map((c,j)=>`<div class="ecard"><div class="ecardh"><b>بطاقة ${j+1}</b><button data-delcard="${i}:${j}" ${cards.length<=2?'disabled':''}>✕</button></div><input data-cimg="${i}:${j}" style="direction:ltr" placeholder="رابط الصورة https://… (أو ارفعها)" value="${esc(c.img||'')}"><input data-ctitle="${i}:${j}" placeholder="العنوان (مطلوب)" value="${esc(c.title||'')}"><input data-csub="${i}:${j}" placeholder="النص الفرعي" value="${esc(c.sub||'')}"><div class="efield"><label>أزرار البطاقة (حتى 3)</label>${(c.buttons||[]).map((b,k)=>btnRow(b,j,k)).join('')}<button class="eaddopt" data-addcb="${i}:${j}">+ زر</button></div></div>`).join('')+`<button class="eaddopt" data-addcard="${i}" ${cards.length>=10?'disabled':''}>+ بطاقة (${cards.length}/10)</button>`;}
  default:return `<div class="dim" style="font-size:11px">عنصر ${esc(it.kind)} — يُعرض للعميل كما في واتساب.</div>`;
 }
}
function actEditor(it,i){
 switch(it.kind){
  case 'api':return `<button class="eaddopt" data-apiopen="${i}">فتح إعدادات الطلب ⚙️</button><div class="dim" style="font-size:11px;margin-top:6px;direction:ltr;text-align:left">${esc(it.method||'GET')} ${esc(it.url||'')}</div>`;
  case 'notify':return `<textarea data-ak="${i}:text" placeholder="نص الإشعار">${esc(it.text||'')}</textarea><div class="efield"><label>المستلمون</label><select><option>كل المشرفين</option><option>فريق المندوبين</option><option>أدمن محدد…</option></select></div>`;
  case 'transfer_human':return `<div class="efield"><label>إلى فريق / موظف</label><input data-ak="${i}:to" value="${esc(it.to||'')}"></div>`;
  case 'assign_admin':return `<div class="efield"><label>الأدمن</label><select data-ak="${i}:admin"><option ${it.admin==='أحمد'?'selected':''}>أحمد</option><option ${it.admin==='سارة'?'selected':''}>سارة</option></select></div>`;
  case 'add_note':return `<textarea data-ak="${i}:text" placeholder="نص الملاحظة">${esc(it.text||'')}</textarea>`;
  case 'delete_note':return `<div class="efield"><label>نص الملاحظة (اتركه فارغاً لحذف الأخيرة)</label><input data-ak="${i}:text" value="${esc(it.text||'')}"></div>`;
  case 'json_data':return `<div class="efield"><label>رابط JSON</label><input data-ak="${i}:url" style="direction:ltr" value="${esc(it.url||'')}" placeholder="https://…"></div><div class="efield"><label>يُحفظ في حقل</label><input data-ak="${i}:field" value="${esc(it.field||'')}"></div>`;
  case 'execute_js':return `<textarea data-ak="${i}:code" placeholder="// كود JavaScript" style="direction:ltr">${esc(it.code||'')}</textarea>`;
  case 'add_tag':case 'remove_tag':return `<div class="efield"><label>اسم الوسم</label><input data-ak="${i}:tag" value="${esc(it.tag||'')}"></div>`;
  case 'setfield':return `<div class="efield"><label>الحقل المخصص</label>${cfSelect('sf'+i,it.field)}</div><div class="efield"><label>العملية</label><select data-ak="${i}:op">${SETFIELD_OPS.map(o=>`<option ${o===it.op?'selected':''}>${o}</option>`).join('')}</select></div><div class="efield"><label>القيمة</label><input data-ak="${i}:value" value="${esc(it.value||'')}"></div>`;
  case 'clearfield':return `<div class="efield"><label>الحقل</label>${cfSelect('cf'+i,it.field)}</div>`;
  case 'sheets':return `<div class="efield"><label>العملية</label><select data-ak="${i}:mode"><option ${it.mode==='إضافة صف'?'selected':''}>إضافة صف</option><option ${it.mode==='قراءة صف'?'selected':''}>قراءة صف</option></select></div><div class="efield"><label>رابط الجدول</label><input data-ak="${i}:sheet" style="direction:ltr" value="${esc(it.sheet||'')}"></div>`;
  case 'goto_flow':return `<div class="efield"><label>الفلو</label><select data-ak="${i}:flow">${FLOWS_LIST.map(f=>`<option ${f===it.flow?'selected':''}>${f}</option>`).join('')}</select></div>`;
  case 'goto_step':return `<div class="efield"><label>الخطوة</label><select data-ak="${i}:step">${flow.nodes.map(nn=>`<option value="${nn.id}" ${nn.id===it.step?'selected':''}>${esc(nodeTitle(nn))}</option>`).join('')}</select></div>`;
  case 'format_date':return `<div class="efield"><label>حقل التاريخ</label>${cfSelect('fd'+i,it.field)}</div><div class="efield"><label>يُحفظ في</label><input data-ak="${i}:out" value="${esc(it.out||'')}"></div>`;
  case 'random':return `<div class="efield"><label>النوع</label><select data-ak="${i}:rtype"><option>رقمي (طول أدنى/أقصى)</option><option>رقمي (قيمة دنيا/قصوى)</option><option>أحرف وأرقام</option></select></div><div class="efield"><label>يُحفظ في حقل</label><input data-ak="${i}:field" value="${esc(it.field||'')}"></div>`;
  case 'char_count':return `<div class="efield"><label>الحقل المصدر</label>${cfSelect('cc'+i,it.src)}</div><div class="efield"><label>يُحفظ في</label><input data-ak="${i}:field" value="${esc(it.field||'')}"></div>`;
  case 'pipelines':return `<div class="efield"><label>المسار</label><select data-ak="${i}:board"><option ${it.board==='المسار الرئيسي'?'selected':''}>المسار الرئيسي</option><option ${it.board==='مركز الفرص'?'selected':''}>مركز الفرص</option><option ${it.board==='مركز الدعم'?'selected':''}>مركز الدعم</option></select></div><div class="efield"><label>اسم البطاقة</label><input data-ak="${i}:deal" value="${esc(it.deal||'')}" placeholder="مثال: {{customer_name}}"></div>`;
  case 'log_event':return `<div class="efield"><label>اسم الحدث</label><input data-ak="${i}:event" value="${esc(it.event||'')}" placeholder="مثال: completed_booking" style="direction:ltr"></div>`;
  case 'transfer_call':return `<div class="efield"><label>تحويل إلى</label><input data-ak="${i}:to" value="${esc(it.to||'')}" placeholder="اسم الموظف أو الرقم"></div>`;
  case 'trigger_zapier':case 'trigger_make':case 'trigger_pabbly':return `<div class="efield"><label>اسم الـ Hook / السيناريو</label><input data-ak="${i}:hook" value="${esc(it.hook||'')}" style="direction:ltr"></div>`;
  case 'appointment':return `<div class="efield"><label>الخدمة</label><input data-ak="${i}:service" value="${esc(it.service||'')}" placeholder="مثال: حجز سطحة"></div>`;
  case 'questionnaires':return `<div class="efield"><label>الاستبيان</label><input data-ak="${i}:q" value="${esc(it.q||'')}" placeholder="مثال: تقييم الخدمة"></div>`;
  case 'find_locations':return `<div class="efield"><label>يُحفظ في حقل</label><input data-ak="${i}:field" value="${esc(it.field||'nearest_branch')}"></div>`;
  case 'external_step':return `<div class="efield"><label>الرابط الخارجي</label><input data-ak="${i}:url" value="${esc(it.url||'')}" style="direction:ltr" placeholder="https://…"></div>`;
  default:return `<div class="dim" style="font-size:11px">${esc(actName(it))} — يُنفّذ لحظة الوصول لهذا البلوك.</div>`;
 }
}
function bindEdit(n,p){
 const rerender=()=>{render();};
 const reopen=()=>{render();openEdit(n);};
 let snapT;
 const softSnap=()=>{clearTimeout(snapT);snapT=setTimeout(snap,900);};
 p.querySelectorAll('[data-k]').forEach(inp=>inp.addEventListener('input',()=>{softSnap();n.d[inp.dataset.k]=inp.type==='checkbox'?inp.checked:inp.value;rerender();}));
 p.querySelectorAll('select[data-k="dtype"]').forEach(s=>s.addEventListener('change',()=>{snap();n.d.dtype=s.value;reopen();}));
 p.querySelectorAll('select[data-k="expr"]').forEach(s=>s.addEventListener('change',()=>{snap();n.d.expr=s.value;reopen();}));
 const wf=$('wfield');if(wf)wf.onchange=()=>{snap();n.d.field=wf.value;rerender();};
 p.querySelectorAll('[data-bday]').forEach(cb=>cb.onchange=()=>{snap();const arr=(n.d.days==null?'0,1,2,3,4,5,6':String(n.d.days)).split(',').filter(x=>x!=='');const k=cb.dataset.bday;const ix=arr.indexOf(k);if(cb.checked&&ix<0)arr.push(k);if(!cb.checked&&ix>=0)arr.splice(ix,1);n.d.days=arr.sort().join(',');rerender();});
 /* عناصر الرسالة */
 p.querySelectorAll('[data-ik]').forEach(inp=>inp.addEventListener('input',()=>{softSnap();const[i,k]=inp.dataset.ik.split(':');n.d.items[+i][k]=inp.value;rerender();}));
 p.querySelectorAll('select[data-ik]').forEach(s=>s.addEventListener('change',()=>{snap();const[i,k]=s.dataset.ik.split(':');n.d.items[+i][k]=s.value;reopen();}));
 p.querySelectorAll('[data-ib]').forEach(inp=>inp.addEventListener('input',()=>{softSnap();const[i,j]=inp.dataset.ib.split(':');n.d.items[+i].buttons[+j].label=inp.value;rerender();}));
 p.querySelectorAll('[data-iba]').forEach(s=>s.addEventListener('change',()=>{snap();const[i,j]=s.dataset.iba.split(':');n.d.items[+i].buttons[+j].action=s.value;reopen();}));
 p.querySelectorAll('[data-ibu]').forEach(inp=>inp.addEventListener('input',()=>{const[i,j]=inp.dataset.ibu.split(':');n.d.items[+i].buttons[+j].url=inp.value;}));
 p.querySelectorAll('[data-ibp]').forEach(inp=>inp.addEventListener('input',()=>{const[i,j]=inp.dataset.ibp.split(':');n.d.items[+i].buttons[+j].phone=inp.value;}));
 p.querySelectorAll('[data-addib]').forEach(b=>b.onclick=()=>{snap();const it=n.d.items[+b.dataset.addib];it.buttons=it.buttons||[];if(it.buttons.length>=3){toast('الحد الأقصى 3 أزرار (قاعدة ميتا)');return;}it.buttons.push({label:'زر '+(it.buttons.length+1),action:'msg'});reopen();});
 p.querySelectorAll('[data-delib]').forEach(b=>b.onclick=()=>{snap();const[i,j]=b.dataset.delib.split(':');n.d.items[+i].buttons.splice(+j,1);reopen();});
 p.querySelectorAll('[data-cimg]').forEach(inp=>inp.addEventListener('input',()=>{const[i,j]=inp.dataset.cimg.split(':');n.d.items[+i].cards[+j].img=inp.value.trim();rerender();}));
 p.querySelectorAll('[data-ctitle]').forEach(inp=>inp.addEventListener('input',()=>{const[i,j]=inp.dataset.ctitle.split(':');n.d.items[+i].cards[+j].title=inp.value;rerender();}));
 p.querySelectorAll('[data-csub]').forEach(inp=>inp.addEventListener('input',()=>{const[i,j]=inp.dataset.csub.split(':');n.d.items[+i].cards[+j].sub=inp.value;}));
 p.querySelectorAll('[data-cb]').forEach(inp=>inp.addEventListener('input',()=>{const[i,j,k]=inp.dataset.cb.split(':');n.d.items[+i].cards[+j].buttons[+k].label=inp.value;rerender();}));
 p.querySelectorAll('[data-cba]').forEach(s=>s.addEventListener('change',()=>{snap();const[i,j,k]=s.dataset.cba.split(':');n.d.items[+i].cards[+j].buttons[+k].action=s.value;reopen();}));
 p.querySelectorAll('[data-cbu]').forEach(inp=>inp.addEventListener('input',()=>{const[i,j,k]=inp.dataset.cbu.split(':');n.d.items[+i].cards[+j].buttons[+k].url=inp.value;}));
 p.querySelectorAll('[data-cbp]').forEach(inp=>inp.addEventListener('input',()=>{const[i,j,k]=inp.dataset.cbp.split(':');n.d.items[+i].cards[+j].buttons[+k].phone=inp.value;}));
 p.querySelectorAll('[data-addcb]').forEach(b=>b.onclick=()=>{snap();const[i,j]=b.dataset.addcb.split(':');const c=n.d.items[+i].cards[+j];c.buttons=c.buttons||[];if(c.buttons.length>=3){toast('الحد الأقصى 3 أزرار لكل بطاقة (قاعدة ميتا)');return;}c.buttons.push({label:'زر '+(c.buttons.length+1),action:'msg'});reopen();});
 p.querySelectorAll('[data-delcb]').forEach(b=>b.onclick=()=>{snap();const[i,j,k]=b.dataset.delcb.split(':');n.d.items[+i].cards[+j].buttons.splice(+k,1);reopen();});
 p.querySelectorAll('[data-addcard]').forEach(b=>b.onclick=()=>{snap();const it=n.d.items[+b.dataset.addcard];it.cards=it.cards||[];if(it.cards.length>=10){toast('الحد الأقصى 10 بطاقات (قاعدة ميتا)');return;}it.cards.push({buttons:[]});reopen();});
 p.querySelectorAll('[data-delcard]').forEach(b=>b.onclick=()=>{snap();const[i,j]=b.dataset.delcard.split(':');const it=n.d.items[+i];if(it.cards.length<=2){toast('الكاروسيل يحتاج بطاقتين على الأقل (قاعدة ميتا)');return;}it.cards.splice(+j,1);reopen();});
 p.querySelectorAll('[data-io]').forEach(inp=>inp.addEventListener('input',()=>{softSnap();const[i,j]=inp.dataset.io.split(':');n.d.items[+i].options[+j]=inp.value;rerender();}));
 p.querySelectorAll('[data-addio]').forEach(b=>b.onclick=()=>{snap();const it=n.d.items[+b.dataset.addio];if(it.options.length>=10){toast('الحد الأقصى 10 خيارات (قاعدة ميتا)');return;}it.options.push('خيار '+(it.options.length+1));reopen();});
 p.querySelectorAll('[data-delio]').forEach(b=>b.onclick=()=>{snap();const[i,j]=b.dataset.delio.split(':');n.d.items[+i].options.splice(+j,1);reopen();});
 p.querySelectorAll('[data-delitem]').forEach(b=>b.onclick=()=>{snap();n.d.items.splice(+b.dataset.delitem,1);reopen();});
 p.querySelectorAll('[data-qr]').forEach(inp=>inp.addEventListener('input',()=>{softSnap();n.d.qrs[+inp.dataset.qr].label=inp.value;rerender();}));
 p.querySelectorAll('[data-delqr]').forEach(b=>b.onclick=()=>{snap();n.d.qrs.splice(+b.dataset.delqr,1);reopen();});
 const aq=$('addqr');if(aq)aq.onclick=()=>{snap();n.d.qrs=n.d.qrs||[];n.d.qrs.push({label:'رد '+(n.d.qrs.length+1)});reopen();};
 /* عناصر الإجراءات */
 p.querySelectorAll('[data-ak]').forEach(inp=>inp.addEventListener('input',()=>{softSnap();const[i,k]=inp.dataset.ak.split(':');n.d.items[+i][k]=inp.value;rerender();}));
 p.querySelectorAll('select[data-ak]').forEach(s=>s.addEventListener('change',()=>{snap();const[i,k]=s.dataset.ak.split(':');n.d.items[+i][k]=s.value;rerender();}));
 ['sf','cf','fd','cc'].forEach(px=>{p.querySelectorAll(`select[id^="${px}"]`).forEach(s=>s.addEventListener('change',()=>{snap();const i=+s.id.slice(px.length);n.d.items[i][px==='sf'?'field':px==='cf'?'field':px==='fd'?'field':'src']=s.value;rerender();}));});
 p.querySelectorAll('[data-apiopen]').forEach(b=>b.onclick=()=>apiModal(n,+b.dataset.apiopen));
 p.querySelectorAll('[id^="ud"]').forEach(s=>{if(s.id.startsWith('ud'))s.addEventListener('change',()=>{snap();n.d.items[+s.id.slice(2)].field=s.value;rerender();});});
 p.querySelectorAll('[id^="tp"]').forEach(s=>s.addEventListener('change',()=>{snap();const m=s.id.match(/^tp(\d+)_(\d+)$/);if(!m)return;const it=n.d.items[+m[1]];it.params=it.params||[];let pr=it.params.find(x=>x.from===m[2]);if(!pr){pr={from:m[2],to:s.value};it.params.push(pr);}else pr.to=s.value;rerender();}));
 /* قائمة إضافة محتوى */
 const ac=$('addcontent'),cdd=$('cdd');
 if(ac)ac.onclick=e=>{e.stopPropagation();cdd.classList.toggle('open');};
 document.addEventListener('click',()=>{if(cdd)cdd.classList.remove('open');});
 p.querySelectorAll('.dditem').forEach(it2=>it2.onclick=()=>{snap();n.d.items.push(newItem(it2.dataset.kind));cdd.classList.remove('open');reopen();});
 /* الشرط */
 const aa=$('allany');if(aa)aa.onclick=()=>{snap();n.d.all=!n.d.all;reopen();};
 const ad=$('addcond');if(ad)ad.onclick=()=>condModal(n);
 const cc2=$('checkcond');if(cc2)cc2.onclick=()=>toast('فحص تجريبي: الشرط مطابق ✅ (ديمو)');
 p.querySelectorAll('[data-delcond]').forEach(b=>b.onclick=()=>{snap();n.d.conds.splice(+b.dataset.delcond,1);reopen();});
 /* التوزيع */
 p.querySelectorAll('[data-varrange]').forEach(inp=>inp.addEventListener('input',()=>{softSnap();const i=+inp.dataset.varrange;n.d.variants[i].pct=+inp.value||0;const num=p.querySelector(`[data-varpct="${i}"]`);if(num)num.value=inp.value;rerender();}));
 p.querySelectorAll('[data-varpct]').forEach(inp=>inp.addEventListener('input',()=>{softSnap();const i=+inp.dataset.varpct;n.d.variants[i].pct=+inp.value||0;const rg=p.querySelector(`[data-varrange="${i}"]`);if(rg)rg.value=inp.value;rerender();}));
 const av=$('addvar');if(av)av.onclick=()=>{snap();n.d.variants.push({pct:0});reopen();};
 /* البريد */
 const at=$('addtopic');if(at)at.onclick=()=>{const t=prompt('اسم الموضوع الجديد:');if(t&&t.trim()){const ts=emailTopics();ts.push(t.trim());try{localStorage.setItem('yorida-email-topics',JSON.stringify(ts));}catch(e){}snap();n.d.topic=t.trim();reopen();}};
 const ui=$('upimg');if(ui)ui.onclick=()=>toast('الرفع غير مفعّل في الديمو — الصق رابط الصورة');
 const ae=$('addeb');if(ae)ae.onclick=()=>{snap();n.d.buttons=n.d.buttons||[];n.d.buttons.push({label:'زر '+(n.d.buttons.length+1),url:''});reopen();};
 p.querySelectorAll('[data-eb]').forEach(inp=>inp.addEventListener('input',()=>{softSnap();n.d.buttons[+inp.dataset.eb].label=inp.value;rerender();}));
 p.querySelectorAll('[data-ebu]').forEach(inp=>inp.addEventListener('input',()=>{softSnap();n.d.buttons[+inp.dataset.ebu].url=inp.value;}));
 p.querySelectorAll('[data-deleb]').forEach(b=>b.onclick=()=>{snap();n.d.buttons.splice(+b.dataset.deleb,1);reopen();});
 const lp=$('lpadd');if(lp)lp.onclick=()=>toast('تُبنى صفحات الهبوط من محرر الصفحات (ديمو)');
 $('eclose').onclick=()=>{p.classList.remove('open');sel=null;render();};
}
function newItem(kind){
 switch(kind){
  case 'text':return{kind:'text',body:'',buttons:[]};
  case 'image':return{kind:'image',src:'',caption:''};
  case 'video':return{kind:'video',src:''};
  case 'audio':return{kind:'audio',src:''};
  case 'file':return{kind:'file',src:''};
  case 'gif':case 'upload_video':case 'fb_video':return{kind,src:''};
  case 'notifreq':case 'line':return{kind};
  case 'headline':return{kind:'headline',text:''};
  case 'button':return{kind:'button',label:''};
  case 'spacing':return{kind:'spacing',h:'16'};
  case 'code':return{kind:'code',code:''};
  case 'card':return{kind:'card',title:''};
  case 'carousel':return{kind:'carousel',cards:[{},{}]};
  case 'userdata':return{kind:'userdata',body:'',replytype:'نص',field:'',retry:'',skip:''};
  case 'options':return{kind:'options',body:'اختر:',options:['خيار 1','خيار 2']};
  case 'template':return{kind:'template',name:'otp_',lang:'ar',params:[],buttons:[]};
  case 'typing':return{kind:'typing',secs:'3'};
  case 'waflows':return{kind:'waflows',flowname:''};
  case 'api':return{kind:'api',method:'GET',url:'https://',bodytype:'json',headers:[],map:[]};
  case 'notify':return{kind:'notify',text:''};
  case 'transfer_human':return{kind:'transfer_human',to:''};
  case 'assign_admin':return{kind:'assign_admin',admin:'أحمد'};
  case 'add_note':return{kind:'add_note',text:''};
  case 'delete_note':return{kind:'delete_note',text:''};
  case 'json_data':return{kind:'json_data',url:'',field:''};
  case 'execute_js':return{kind:'execute_js',code:''};
  case 'add_tag':case 'remove_tag':return{kind,tag:''};
  case 'setfield':return{kind:'setfield',field:'order_no',op:'تعيين إلى',value:''};
  case 'clearfield':return{kind:'clearfield',field:'order_no'};
  case 'sheets':return{kind:'sheets',mode:'إضافة صف',sheet:''};
  case 'goto_flow':return{kind:'goto_flow',flow:''};
  case 'goto_step':return{kind:'goto_step',step:''};
  case 'format_date':return{kind:'format_date',field:'booking_ref',out:''};
  case 'random':return{kind:'random',rtype:'رقمي (طول أدنى/أقصى)',field:''};
  case 'char_count':return{kind:'char_count',src:'customer_name',field:''};
  case 'pipelines':return{kind:'pipelines',board:'المسار الرئيسي',deal:''};
  case 'log_event':return{kind:'log_event',event:''};
  case 'transfer_call':return{kind:'transfer_call',to:''};
  case 'trigger_zapier':case 'trigger_make':case 'trigger_pabbly':return{kind,hook:''};
  case 'appointment':return{kind:'appointment',service:''};
  case 'questionnaires':return{kind:'questionnaires',q:''};
  case 'find_locations':return{kind:'find_locations',field:'nearest_branch'};
  case 'external_step':return{kind:'external_step',url:''};
  default:return{kind};
 }
}
/* مودال إضافة شرط — 3 قوائم مثل كرزون */
function condModal(n){
 const flds=COND_FIELDS.map(([g,fs])=>`<optgroup label="${g}">${fs.map(f=>`<option>${f}</option>`).join('')}</optgroup>`).join('');
 kmodal('إضافة شرط',`
  <div class="krow3">
   <select id="cdf">${flds}</select>
   <select id="cdo">${COND_OPS.map(o=>`<option>${o}</option>`).join('')}</select>
   <input id="cdv" placeholder="القيمة…">
  </div>`,()=>{snap();n.d.conds.push({field:$('cdf').value,op:$('cdo').value,value:$('cdv').value});render();openEdit(n);});
}
/* مودال طلب API — تبويبات كرزون */
function apiModal(n,i){
 const it=n.d.items[i];
 const tabs=['الترويسات','الجسم','ربط الاستجابة','اختبار الآن'];
 const body=`
  <div class="efield"><label>نوع الطلب</label><select id="apm">${API_METHODS.map(m=>`<option ${m===it.method?'selected':''}>${m}</option>`).join('')}</select></div>
  <div class="efield"><label>الرابط — يدعم {{المتغيرات}}</label><input id="apu" style="direction:ltr" value="${esc(it.url||'')}"></div>
  <div class="ktabs" id="aptabs">${tabs.map((t,ti)=>`<span class="ktab ${ti===0?'on':''}" data-tab="${ti}">${t}</span>`).join('')}</div>
  <div id="apc0" class="apc"><div id="aph">${(it.headers||[]).map((h,hi)=>`<div class="eoptrow"><input data-hk="${hi}" value="${esc(h.k||'')}" placeholder="المفتاح"><input data-hv="${hi}" value="${esc(h.v||'')}" placeholder="القيمة" style="direction:ltr"><button data-delh="${hi}">✕</button></div>`).join('')}</div><button class="eaddopt" id="addh">+ إضافة</button></div>
  <div id="apc1" class="apc" style="display:none"><div class="efield"><label>نوع الجسم</label><select id="apbt"><option value="all" ${it.bodytype==='all'?'selected':''}>كل بيانات العميل</option><option value="json" ${it.bodytype==='json'?'selected':''}>JSON</option><option value="form" ${it.bodytype==='form'?'selected':''}>Form-encoded</option></select></div><label class="kcheck"><input type="checkbox" id="aptags" ${it.inctags?'checked':''}> تضمين وسوم العميل</label><label class="kcheck"><input type="checkbox" id="apcf" ${it.inccf?'checked':''}> تضمين الحقول المخصصة</label><textarea id="apb" style="direction:ltr" placeholder='{"order":"{{order_no}}"}'>${esc(it.body||'')}</textarea></div>
  <div id="apc2" class="apc" style="display:none"><div id="apm2">${(it.map||[]).map((mp,mi)=>`<div class="eoptrow"><input data-mjp="${mi}" value="${esc(mp.jp||'')}" placeholder="JSONPath مثل $.code" style="direction:ltr"><span>→</span>${cfSelect('mps'+mi,mp.field)}<button data-delm="${mi}">✕</button></div>`).join('')}</div><button class="eaddopt" id="addm">+ إضافة</button></div>
  <div id="apc3" class="apc" style="display:none"><button class="eaddopt" id="aptest">اختبار الآن</button><div class="dim" id="apres" style="font-size:11px;margin-top:8px">ديمو: الاختبار لا يرسل طلباً حقيقياً.</div></div>`;
 kmodal('طلب API خارجي',body,()=>{
  snap();
  it.method=$('apm').value;it.url=$('apu').value;it.bodytype=$('apbt').value;it.body=$('apb').value;
  it.inctags=$('aptags').checked;it.inccf=$('apcf').checked;
  document.querySelectorAll('[data-hk]').forEach(inp=>{it.headers=it.headers||[];it.headers[+inp.dataset.hk]=it.headers[+inp.dataset.hk]||{};it.headers[+inp.dataset.hk].k=inp.value;});
  document.querySelectorAll('[data-hv]').forEach(inp=>{it.headers[+inp.dataset.hv].v=inp.value;});
  document.querySelectorAll('[data-mjp]').forEach(inp=>{it.map=it.map||[];it.map[+inp.dataset.mjp]=it.map[+inp.dataset.mjp]||{};it.map[+inp.dataset.mjp].jp=inp.value;});
  document.querySelectorAll('[id^="mps"]').forEach(s=>{it.map[+s.id.slice(3)].field=s.value;});
  render();openEdit(n);
 });
 document.querySelectorAll('#aptabs .ktab').forEach(t=>t.onclick=()=>{document.querySelectorAll('#aptabs .ktab').forEach(x=>x.classList.remove('on'));t.classList.add('on');for(let k2=0;k2<4;k2++)$('apc'+k2).style.display=(+t.dataset.tab===k2)?'block':'none';});
 $('addh').onclick=()=>{it.headers=it.headers||[];it.headers.push({k:'',v:''});$('aph').insertAdjacentHTML('beforeend',`<div class="eoptrow"><input data-hk="${it.headers.length-1}" placeholder="المفتاح"><input data-hv="${it.headers.length-1}" placeholder="القيمة" style="direction:ltr"></div>`);};
 $('addm').onclick=()=>{it.map=it.map||[];it.map.push({jp:'',field:CFLDS[0]});$('apm2').insertAdjacentHTML('beforeend',`<div class="eoptrow"><input data-mjp="${it.map.length-1}" placeholder="JSONPath" style="direction:ltr"><span>→</span>${cfSelect('mps'+(it.map.length-1),CFLDS[0])}</div>`);};
 $('aptest').onclick=()=>{$('apres').textContent='الحالة: 200 ✅ (محاكاة ديمو) — جسم الاستجابة: {"order_no":"CTC-1024"}';};
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){const p=$('editpane');if(p.classList.contains('open')){p.classList.remove('open');sel=null;render();}$('kmodal').classList.remove('open');$('dmodal').classList.remove('open');}
 if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&e.key.toLowerCase()==='z'){e.preventDefault();undo();}
 if((e.ctrlKey||e.metaKey)&&(e.key.toLowerCase()==='y'||(e.shiftKey&&e.key.toLowerCase()==='z'))){e.preventDefault();redo();}
});
/* التحريك والتكبير */
(function(){
 const cw=$('cwrap'),cv=$('canvas');
 function apply(){cv.style.transform=`translate(${panX}px,${panY}px) scale(${scale})`;if(typeof updateMinimap==='function')updateMinimap();}
 window._apply=apply;
 cw.addEventListener('pointerdown',ev=>{
  if(ev.target!==cw&&ev.target!==cv&&ev.target.id!=='edges')return;
  cw.classList.add('panning');
  const sx=ev.clientX,sy=ev.clientY,ox=panX,oy=panY;
  const mv=e2=>{panX=ox+e2.clientX-sx;panY=oy+e2.clientY-sy;apply();};
  const up=()=>{cw.classList.remove('panning');document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);};
  document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);
 });
 cw.addEventListener('click',e=>{if(e.target===cw||e.target===cv||e.target.id==='edges'){const p=$('editpane');if(p.classList.contains('open')){p.classList.remove('open');sel=null;render();}}});
 cw.addEventListener('wheel',e=>{
  e.preventDefault();
  const r=cw.getBoundingClientRect();
  const mx=e.clientX-r.left,my=e.clientY-r.top;
  const ns=Math.min(1.5,Math.max(.3,scale*Math.exp(-e.deltaY*0.0012)));
  panX=mx-(mx-panX)*ns/scale;panY=my-(my-panY)*ns/scale;scale=ns;apply();
 },{passive:false});
 $('zin').onclick=()=>{scale=Math.min(1.5,scale+.15);apply();};
 $('zout').onclick=()=>{scale=Math.max(.35,scale-.15);apply();};
 $('zfit').onclick=()=>{
  if(!flow.nodes.length)return;
  const xs=flow.nodes.map(n=>n.x),ys=flow.nodes.map(n=>n.y);
  const w=Math.max(...xs)+260-Math.min(...xs),h=Math.max(...ys)+220-Math.min(...ys);
  const r=cw.getBoundingClientRect();
  scale=Math.min(1.1,Math.max(.35,Math.min((r.width-60)/w,(r.height-60)/h)));
  apply();
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  cv.querySelectorAll('.node').forEach(el=>{const b=el.getBoundingClientRect();x0=Math.min(x0,b.left);y0=Math.min(y0,b.top);x1=Math.max(x1,b.right);y1=Math.max(y1,b.bottom);});
  panX+=(r.left+r.width/2)-(x0+x1)/2;panY+=(r.top+r.height/2)-(y0+y1)/2;
  apply();
 };
})();
/* قائمة إضافة بلوك — زر أزرق أسفل الوسط + سحب للكانفس مثل كرزون */
(function(){
 const menu=$('blockmenu');if(!menu)return;
 PALETTE.forEach(k=>{
  const T=TYPES[k];
  const el=document.createElement('div');
  el.className='pitem';
  el.draggable=true;
  el.innerHTML=`<span class="pi" style="background:${T.c}">${icon(k,15)}</span><span><div class="pn">${T.n}</div><div class="pd">${T.d}</div></span>`;
  el.onclick=()=>{menu.classList.remove('open');addNodeAt(k);};
  el.addEventListener('dragstart',ev=>{ev.dataTransfer.setData('text/yblock',k);ev.dataTransfer.effectAllowed='copy';});
  menu.appendChild(el);
 });
 const ab=$('addblock');
 ab.onclick=e=>{e.stopPropagation();menu.classList.toggle('open');};
 document.addEventListener('click',e=>{if(!menu.contains(e.target)&&e.target!==ab)menu.classList.remove('open');});
 const cw=$('cwrap');
 cw.addEventListener('dblclick',e=>{if(e.target.closest('.node')||e.target.closest('.editpane')||e.target.closest('.zoombar'))return;menu.classList.add('open');});
 cw.addEventListener('dragover',e=>{if([...e.dataTransfer.types].includes('text/yblock'))e.preventDefault();});
 cw.addEventListener('drop',e=>{
  const k=e.dataTransfer.getData('text/yblock');if(!k)return;
  e.preventDefault();menu.classList.remove('open');
  const r=cw.getBoundingClientRect();
  addNodeAt(k,(e.clientX-r.left-panX)/scale,(e.clientY-r.top-panY)/scale);
 });
 const zp=$('zpreview');if(zp)zp.onclick=()=>toast('المعاينة الحية تتاح عند ربط رقم واتساب — هذا ديمو للتصميم');
})();
(function(){
 const mm=$('minimap');if(!mm)return;
 mm.addEventListener('click',ev=>{
  const rc=mm.getBoundingClientRect(),m=mm._map;if(!m)return;
  const wx=(ev.clientX-rc.left)/m.s+m.x0,wy=(ev.clientY-rc.top)/m.s+m.y0;
  const cwr=$('cwrap').getBoundingClientRect();
  panX=-(wx*scale)+cwr.width/2;panY=-(wy*scale)+cwr.height/2;
  window._apply();
 });
})();
$('savebtn').onclick=save;
$('undobtn').onclick=undo;
$('redobtn').onclick=redo;
$('delbtn').onclick=()=>{
 $('dmname').textContent='«'+(flow.name||'فلو بدون اسم')+'»';
 $('dmodal').classList.add('open');
};
$('dmno').onclick=()=>$('dmodal').classList.remove('open');
$('dmodal').addEventListener('click',e=>{if(e.target.id==='dmodal')$('dmodal').classList.remove('open');});
$('dmyes').onclick=()=>{
 try{
  if(flow.id&&String(flow.id).startsWith('f')){
   localStorage.removeItem('yorida-flow-'+flow.id);
   const ix=JSON.parse(localStorage.getItem('yorida-flows')||'[]').filter(x=>x.id!==flow.id);
   localStorage.setItem('yorida-flows',JSON.stringify(ix));
  }else{
   localStorage.removeItem(LS);
   const h=JSON.parse(localStorage.getItem('yorida-hidden-demo')||'[]');
   if(!h.includes('d1'))h.push('d1');
   localStorage.setItem('yorida-hidden-demo',JSON.stringify(h));
  }
 }catch(e){}
 location.href='flows.html';
};
$('pubsw').onclick=function(){setPub(!this.classList.contains('on'));toast(flow.published?'الفلو منشور الآن — اضغط حفظ':'الفلو مسودة — اضغط حفظ');};
$('fname').addEventListener('input',()=>{flow.name=$('fname').value;});
try{const th=localStorage.getItem('ytheme');if(th==='dark')document.body.classList.add('dark');}catch(e){}
load();
render();
snap();
setTimeout(()=>{
 const r=$('cwrap').getBoundingClientRect();
 const first=flow.nodes[0];if(!first)return;
 scale=0.85;panX=r.width*(LTR?0.28:0.60)-first.x*scale;panY=r.height/2-(first.y+60)*scale;
 window._apply();
},60);
