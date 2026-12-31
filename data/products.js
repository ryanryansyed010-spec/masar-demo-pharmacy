// بيانات المنتجات المحلية (خطة بديلة لو جوجل شيت مش متاح).
// كل منتج: title, author (الشركة), category, price, desc, available, icon, qty, discount
// ملاحظة: ده ديمو — الأسماء والأسعار وهمية ومش منتجات حقيقية.
// في الوصف بنكتب الأعراض اللي المنتج بيستخدم لها، عشان البحث بالعرض يشتغل.
window.BOOKS = [
  // ===== مسكنات وخوافض حرارة =====
  {id:"m1", title:"باراسيتامول ٥٠٠ مجم — ٢٠ قرص", author:"نور فارما", category:"مسكنات وخوافض حرارة", price:12, desc:"للصداع وألم الأسنان والحمى الخفيفة. خافض حرارة ومسكن.", available:true, icon:"pill", qty:60},
  {id:"m2", title:"إيبوبروفين ٤٠٠ مجم — ٢٠ قرص", author:"نور فارما", category:"مسكنات وخوافض حرارة", price:18, desc:"للصداع والتهاب الحلق وألم العضلات وألم الدورة. مضاد للالتهاب.", available:true, icon:"pill", qty:45},
  {id:"m3", title:"ديكلوفيناك جل ١٪ — ٥٠ جم", author:"ميديكو", category:"مسكنات وخوافض حرارة", price:45, desc:"دهان موضعي لألم الظهر والركبة والعضلات ولتورم المفاصل.", available:true, icon:"pill", qty:24},
  {id:"m4", title:"أسبرين ٧٥ مجم — ٣٠ قرص", author:"هيلث لاين", category:"مسكنات وخوافض حرارة", price:25, desc:"سيولة الدم وحماية القلب — بالوصفة وتحت إشراف الطبيب.", available:true, icon:"pill", qty:30},
  {id:"m5", title:"مسكن أسنان موضعي — ١٠ مل", author:"دنتا كير", category:"مسكنات وخوافض حرارة", price:30, desc:"جل موضعي لألم الأسنان واللثة قبل زيارة الطبيب.", available:true, icon:"pill", qty:18},

  // ===== برد وكحة =====
  {id:"c1", title:"بخاخ أنف للزكام — ٢٠ مل", author:"نازو كلين", category:"برد وكحة", price:35, desc:"انسداد الأنف والرشح والزكام وصعوبة التنفس بالليل.", available:true, icon:"spray", qty:26},
  {id:"c2", title:"شراب كحة للكبار — ١٢٠ مل", author:"هيلث لاين", category:"برد وكحة", price:42, desc:"كحة جافة والتهاب الحلق وتهيج الشعب.", available:true, icon:"spray", qty:22},
  {id:"c3", title:"أقراص استحلاب للحلق — ٢٤ قرص", author:"سوفت ثروت", category:"برد وكحة", price:28, desc:"التهاب الحلق وبحة الصوت وجفاف الحلق.", available:true, icon:"spray", qty:40},
  {id:"c4", title:"كبسولات مضاد هيستامين — ١٠ كبسولات", author:"ألرجو ستوب", category:"برد وكحة", price:22, desc:"حساسية والرشح والعطس وحكة العين والأنف.", available:true, icon:"spray", qty:34},

  // ===== معدة وهضم =====
  {id:"s1", title:"أوميبرازول ٢٠ مجم — ١٤ كبسولة", author:"جاسترو نور", category:"معدة وهضم", price:30, desc:"حرقان المعدة والحموضة وارتجاع المرئ.", available:true, icon:"stomach", qty:36},
  {id:"s2", title:"مضاد حموضة شراب — ١٢٠ مل", author:"جاسترو نور", category:"معدة وهضم", price:26, desc:"حموضة وحرقان المعدة بعد الأكل.", available:true, icon:"stomach", qty:28},
  {id:"s3", title:"أقراص هضم وإنزيمات — ٢٠ قرص", author:"داي جست", category:"معدة وهضم", price:24, desc:"انتفاخ وامتلاء وعسر هضم بعد الوجبات الدسمة.", available:true, icon:"stomach", qty:30},
  {id:"s4", title:"أكياس معالجة الجفاف ORS — ٦ أكياس", author:"هيدرا لايف", category:"معدة وهضم", price:20, desc:"الإسهال والنزلة المعوية وتعويض الأملاح والسوائل.", available:true, icon:"stomach", qty:44},

  // ===== فيتامينات ومكملات =====
  {id:"v1", title:"فيتامين د٣ ٥٠٠٠ — ٣٠ كبسولة", author:"فيتا نور", category:"فيتامينات ومكملات", price:65, desc:"نقص فيتامين د وضعف العظام والإجهاد المستمر.", available:true, icon:"vitamin", qty:20},
  {id:"v2", title:"حديد + فوليك — ٣٠ قرص", author:"فيرولايف", category:"فيتامينات ومكملات", price:48, desc:"أنيميا ونقص الحديد والإجهاد وشحوب الوجه.", available:true, icon:"vitamin", qty:22},
  {id:"v3", title:"فيتامين سي فوار — ٢٠ قرص", author:"فيتا نور", category:"فيتامينات ومكملات", price:40, desc:"مناعة والبرد وفيتامين سي للجسم.", available:true, icon:"vitamin", qty:32},
  {id:"v4", title:"أوميغا ٣ — ٣٠ كبسولة", author:"سي لايف", category:"فيتامينات ومكملات", price:120, desc:"صحة القلب والذاكرة والتركيز.", available:true, icon:"vitamin", qty:14},

  // ===== جلدية وعناية =====
  {id:"d1", title:"كريم مرطب للبشرة الجافة — ١٠٠ جم", author:"ديرما نور", category:"جلدية وعناية", price:55, desc:"جفاف البشرة وتشققات اليدين والكعب.", available:true, icon:"skin", qty:26},
  {id:"d2", title:"واقي شمس SPF 50 — ٥٠ مل", author:"ديرما نور", category:"جلدية وعناية", price:110, desc:"حماية من الشمس والتصبغات والبقع الداكنة.", available:true, icon:"skin", qty:16},
  {id:"d3", title:"كريم مضاد للفطريات — ٣٠ جم", author:"ميكو ستوب", category:"جلدية وعناية", price:32, desc:"فطريات الجلد والقدم الرياضي والحكة بين الأصابع.", available:true, icon:"skin", qty:20},
  {id:"d4", title:"غسول مطهر للجلد — ١٠٠ مل", author:"سكين كلين", category:"جلدية وعناية", price:45, desc:"تطهير الجروح البسيطة وحبوب الشباب والدهون الزايدة.", available:true, icon:"skin", qty:24},

  // ===== أطفال ورضع =====
  {id:"k1", title:"خافض حرارة للأطفال شراب — ١٠٠ مل", author:"كيدز نور", category:"أطفال ورضع", price:28, desc:"سخونية وحمى عند الأطفال والتسنين.", available:true, icon:"baby", qty:30},
  {id:"k2", title:"نقط فيتامين د للرضع — ١٠ مل", author:"كيدز نور", category:"أطفال ورضع", price:35, desc:"فيتامين د للرضع ونمو العظام والوقاية من الكساح.", available:true, icon:"baby", qty:18},
  {id:"k3", title:"كريم حفاض للأطفال — ٥٠ جم", author:"بيبي سوفت", category:"أطفال ورضع", price:38, desc:"التهاب الحفاض واحمرار جلد الطفل والتهيج.", available:true, icon:"baby", qty:22},
  {id:"k4", title:"شراب مغص للرضع — ١٠٠ مل", author:"كيدز نور", category:"أطفال ورضع", price:30, desc:"مغص وانتفاخ وغازات عند الرضع.", available:false, icon:"baby", qty:0},

  // ===== إسعافات أولية =====
  {id:"f1", title:"شاش طبي معقم ١٠×١٠ — ٥ قطع", author:"كلين ميد", category:"إسعافات أولية", price:18, desc:"تغطية الجروح والحروق البسيطة وتضميد.", available:true, icon:"aid", qty:40},
  {id:"f2", title:"لاصق جروح مقاوم للماء — ٢٠ لاصقة", author:"كلين ميد", category:"إسعافات أولية", price:15, desc:"جروح صغيرة وسحجات وخدوش.", available:true, icon:"aid", qty:50},
  {id:"f3", title:"مطهر للجروح — ١٢٠ مل", author:"ميديكو", category:"إسعافات أولية", price:40, desc:"تطهير الجروح والخدوش وتعقيم الأسطح.", available:true, icon:"aid", qty:28},
  {id:"f4", title:"كمامات طبية — ٥٠ قطعة", author:"كلين ميد", category:"إسعافات أولية", price:60, desc:"حماية من العدوى والغبار والزحمة.", available:true, icon:"aid", qty:20},
  {id:"f5", title:"ميزان حرارة رقمي", author:"ميديكو", category:"أجهزة ومنزل", price:180, desc:"قياس حرارة الجسم بدقة من الفم أو تحت الإبط أو الأذن.", available:true, icon:"device", qty:14},

  // ===== أجهزة ومنزل =====
  {id:"dv1", title:"جهاز قياس ضغط الدم الرقمي", author:"ميديكو", category:"أجهزة ومنزل", price:950, desc:"قياس الضغط والنبض في البيت، متابعة الضغط العالي والمنخفض.", available:true, icon:"device", qty:8},
  {id:"dv2", title:"جهاز قياس السكر بالدم", author:"جلو كير", category:"أجهزة ومنزل", price:480, desc:"متابعة سكر الدم ومتابعة مريض السكري في البيت.", available:true, icon:"device", qty:11},
  {id:"dv3", title:"شرائط قياس السكر — ٥٠ شريط", author:"جلو كير", category:"أجهزة ومنزل", price:190, desc:"شرائط تعويضية لجهاز قياس السكر.", available:true, icon:"device", qty:25},
  {id:"dv4", title:"جهاز استنشاق (نيبيولايزر)", author:"إيرو ميد", category:"أجهزة ومنزل", price:650, desc:"جلسات استنشاق للربو والكحة والتهاب الشعب عند الكبار والأطفال.", available:true, icon:"device", qty:6},
  {id:"dv5", title:"جهاز قياس نسبة الأكسجين", author:"إيرو ميد", category:"أجهزة ومنزل", price:320, desc:"قياس نسبة الأكسجين في الدم والنبض، لمتابعة ضيق النفس.", available:false, icon:"device", qty:0},
  {id:"dv6", title:"كمادة حرارية للظهر والرقبة", author:"وورم كير", category:"أجهزة ومنزل", price:220, desc:"ألم الظهر والرقبة وتيبس العضلات، حرارة جاهزة للاستخدام.", available:true, icon:"device", qty:17}
];
