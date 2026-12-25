/* Golden Trust Paints: everything you would edit lives here.
   Every text is [English, Arabic]. */
var GT = {
  brand: 'Golden Trust Paints',
  whatsapp: '96176882610',                       // the number that receives requests
  phones: [['03 249 006', '+9613249006'], ['76 882 610', '+96176882610']],
  instagram: 'https://www.instagram.com/golden.trust.paints/'
};

/* 8 families, 4 shades each, light to deep. They colour the feathers of the wings. */
var FAMILIES = [
  { id:'white',  name:['Whites','أبيضات'],  shades:[['101','Jasmine','ياسمين','#f3efe4'],['102','Labneh','لبنة','#ece5d6'],['103','Almond Milk','حليب اللوز','#e4d8c4'],['104','Sesame','سمسم','#d8c8ab']] },
  { id:'sand',   name:['Sands','رمليات'],   shades:[['201','Batroun Sand','رمل البترون','#dcc29a'],['202','Wheat','قمح','#d0aa70'],['203','Honey','عسل','#c28f45'],['204','Saffron','زعفران','#b5772a']] },
  { id:'clay',   name:['Clays','ترابيات'],  shades:[['301','Peach','درّاق','#e5b598'],['302','Terracotta','فخّار','#c77f5c'],['303','Roof Tile','قرميد','#a8553a'],['304','Sumac','سمّاق','#7d2f2b']] },
  { id:'rose',   name:['Roses','ورديات'],   shades:[['401','Rosewater','ماء الورد','#ead0cb'],['402','Damask','جوري','#cf9d97'],['403','Fig','تين','#8f5560'],['404','Mulberry','توت','#5b2a3d']] },
  { id:'green',  name:['Greens','أخضر'],    shades:[['501','Mint','نعنع','#d3dccb'],['502','Sage','مريمية','#a7b59a'],['503','Olive','زيتون','#7b8258'],['504','Cedar','أرز','#3d5243']] },
  { id:'sea',    name:['Seas','بحريات'],    shades:[['601','Sea Mist','ضباب البحر','#cfdfe0'],['602','Tyre','صور','#8fb3b9'],['603','Raouche','الروشة','#3f7c8a'],['604','Peacock','طاووس','#12495c']] },
  { id:'night',  name:['Nights','ليليات'],  shades:[['701','Clear Sky','سما صافية','#cbd6e3'],['702','Dusk','مغيب','#8a9bb8'],['703','Indigo','نيلي','#3f527e'],['704','Midnight','نصف الليل','#1c2a47']] },
  { id:'stone',  name:['Stones','حجريات'],  shades:[['801','Limestone','كلس','#dedbd3'],['802','Cement','ترابة','#b3afa6'],['803','Basalt','بازلت','#6c6a68'],['804','Charcoal','فحم','#34322f']] }
];
var DEFAULT_COLOUR = '604';
var HERO_SWATCHES = ['604','304','504','203','704','402'];

var CATS = [
  ['all',      ['Everything','الكل']],
  ['interior', ['Inside walls','جدران داخلية']],
  ['exterior', ['Outside and roof','خارجي وأسطح']],
  ['prep',     ['Preparation','تحضير وأساس']],
  ['woodmetal',['Wood and metal','خشب وحديد']],
  ['decor',    ['Decorative','ديكور']]
];

/* Sample range for the demo. cov = square metres per litre, one coat (per kg for the putty). */
var PRODUCTS = [
 { slug:'velour-matt', cat:'interior', colour:'#7a8f86', surf:'matt', name:['Velour Matt','فيلور مات'], line:['Washable matt for inside walls','دهان مطفي قابل للغسل للجدران الداخلية'],
   text:['A soft, flat wall that you can still wipe clean. The matt finish hides small marks on the plaster, which makes it the safe choice for living rooms and bedrooms.','جدار ناعم بلا لمعة، ويمكن مسحه وتنظيفه. اللمسة المطفية تُخفي عيوب الورقة الصغيرة، لذلك هو الخيار الآمن للصالون وغرف النوم.'],
   finish:['Matt','مطفي'], base:['Acrylic, water based','أكريليك، أساس مائي'], cov:12, touch:['1 hour','ساعة'], recoat:['4 hours','4 ساعات'], coats:2, sizes:['1 L','3.6 L','18 L'], tint:true,
   use:[['Living rooms','صالونات'],['Bedrooms','غرف نوم'],['Corridors','ممرات']], next:['wall-putty','prime-seal','pure-ceiling'] },
 { slug:'silk-satin', cat:'interior', colour:'#c08a7c', surf:'satin', name:['Silk Satin','سيلك ساتان'], line:['Satin with a quiet glow','ساتان بلمعة هادئة'],
   text:['A light sheen that reflects daylight and takes daily cleaning. Good where hands touch the wall: children\'s rooms, entrances and stairs.','لمعة خفيفة تعكس ضوء النهار وتتحمّل التنظيف اليومي. مناسب للأماكن التي تلمسها الأيدي: غرف الأولاد والمداخل والأدراج.'],
   finish:['Satin','ساتان'], base:['Acrylic, water based','أكريليك، أساس مائي'], cov:12, touch:['1 hour','ساعة'], recoat:['4 hours','4 ساعات'], coats:2, sizes:['1 L','3.6 L','18 L'], tint:true,
   use:[['Children\'s rooms','غرف الأولاد'],['Entrances','مداخل'],['Stairs','أدراج']], next:['wall-putty','prime-seal','velour-matt'] },
 { slug:'kitchen-bath', cat:'interior', colour:'#4f8ea3', surf:'satin', name:['Kitchen & Bath','مطبخ وحمّام'], line:['Stands up to steam and mould','يقاوم البخار والعفن'],
   text:['Semi-gloss paint for wet rooms. It slows mould on the surface and lets you wash off grease and soap without losing the colour.','نصف لمعة للغرف الرطبة. يبطّئ ظهور العفن على السطح، ويُغسل عنه الدهن والصابون من دون أن يبهت اللون.'],
   finish:['Semi-gloss','نصف لمعة'], base:['Acrylic, water based','أكريليك، أساس مائي'], cov:11, touch:['1 hour','ساعة'], recoat:['6 hours','6 ساعات'], coats:2, sizes:['1 L','3.6 L'], tint:true,
   use:[['Kitchens','مطابخ'],['Bathrooms','حمّامات'],['Laundry rooms','غرف غسيل']], next:['prime-seal','pure-ceiling','hard-gloss'] },
 { slug:'pure-ceiling', cat:'interior', colour:'#dcdcd8', surf:'matt', name:['Pure Ceiling','بيور للأسقف'], line:['Dead-flat white for ceilings','أبيض مطفي تماماً للأسقف'],
   text:['A thick, flat white that drips less overhead and hides roller marks when the light comes from the side.','أبيض كثيف بلا لمعة، يقلّل التنقيط أثناء العمل ويُخفي آثار الرولو عندما يأتي الضوء من الجانب.'],
   finish:['Flat','مطفي كامل'], base:['Vinyl, water based','فينيل، أساس مائي'], cov:10, touch:['1 hour','ساعة'], recoat:['4 hours','4 ساعات'], coats:2, sizes:['3.6 L','18 L'], tint:false,
   use:[['Ceilings','أسقف'],['Gypsum board','جبصين بورد'],['Cornices','كرانيش']], next:['wall-putty','prime-seal','velour-matt'] },
 { slug:'facade-shield', cat:'exterior', colour:'#c9a36a', surf:'matt', name:['Facade Shield','فاساد شيلد'], line:['Weatherproof paint for facades','دهان واجهات مقاوم للعوامل الجوية'],
   text:['Made for sun, rain and salt air. The film stays flexible, so it follows small movements in the wall instead of cracking and peeling.','مخصّص للشمس والمطر وهواء البحر المالح. تبقى طبقته مرنة، فتتبع حركة الجدار البسيطة بدل أن تتشقّق وتتقشّر.'],
   finish:['Matt','مطفي'], base:['Pure acrylic, water based','أكريليك صافي، أساس مائي'], cov:9, touch:['2 hours','ساعتان'], recoat:['6 hours','6 ساعات'], coats:2, sizes:['3.6 L','18 L'], tint:true,
   use:[['Facades','واجهات'],['Balconies','بلاكين'],['Garden walls','حيطان الحدائق']], next:['prime-seal','stone-coat','roof-guard'] },
 { slug:'stone-coat', cat:'exterior', colour:'#a89a86', surf:'texture', name:['Stone Coat','ستون كوت'], line:['Textured coat that hides uneven walls','رشّة محبّبة تُخفي عيوب الجدار'],
   text:['A grained finish applied by trowel or spray. It covers hairline cracks and uneven plaster and gives the facade the feel of cut stone.','لمسة محبّبة تُنفَّذ بالمالج أو بالرش. تغطّي الشعيرات والورقة غير المستوية وتعطي الواجهة ملمس الحجر.'],
   finish:['Textured','محبّب'], base:['Acrylic with stone grain','أكريليك مع حبيبات حجر'], cov:.6, touch:['4 hours','4 ساعات'], recoat:['24 hours','24 ساعة'], coats:1, sizes:['18 L'], tint:true,
   use:[['Facades','واجهات'],['Building entrances','مداخل الأبنية'],['Fences','أسوار']], next:['prime-seal','facade-shield','roof-guard'] },
 { slug:'roof-guard', cat:'exterior', colour:'#b5432f', surf:'satin', name:['Roof Guard','روف غارد'], line:['Rubber coat against leaks','طبقة مطاطية ضد النش'],
   text:['An elastic waterproof layer for flat roofs and terraces. Rolled on in crossed coats, it dries into one skin with no joints for the water to find.','طبقة عازلة مرنة للأسطح والتراسات. تُمدّ بوجوه متعاكسة وتجفّ كقطعة واحدة بلا فواصل يدخل منها الماء.'],
   finish:['Satin rubber','مطاطي ساتان'], base:['Elastomeric acrylic','أكريليك مطاطي'], cov:1.4, touch:['4 hours','4 ساعات'], recoat:['24 hours','24 ساعة'], coats:2, sizes:['3.6 L','18 L'], tint:false,
   use:[['Flat roofs','أسطح'],['Terraces','تراسات'],['Water tanks, outside','خزانات من الخارج']], next:['prime-seal','facade-shield','rust-stop'] },
 { slug:'wall-putty', cat:'prep', colour:'#8a8f96', surf:'smooth', name:['Wall Putty','معجونة جدران'], line:['Levels the wall before paint','تسوّي الجدار قبل الدهان'],
   text:['Fine powder mixed with water on site. Two thin layers, sanded, and the paint above looks as good as the wall below it.','بودرة ناعمة تُخلط بالماء في الورشة. وجهان رقيقان مع حفّ، ويصبح الدهان بجودة الجدار الذي تحته.'],
   finish:['Smooth','ناعم'], base:['Cement and polymer powder','بودرة إسمنت وبوليمر'], cov:1, per:'kg', touch:['3 hours','3 ساعات'], recoat:['12 hours','12 ساعة'], coats:2, sizes:['5 kg','20 kg'], tint:false,
   use:[['New plaster','ورقة جديدة'],['Old painted walls','جدران مدهونة قديمة'],['Ceilings','أسقف']], next:['prime-seal','velour-matt','silk-satin'] },
 { slug:'prime-seal', cat:'prep', colour:'#e2ddd2', surf:'matt', name:['Prime & Seal','برايم أند سيل'], line:['Primer that saves you a coat','أساس يوفّر عليك وجه دهان'],
   text:['Closes the pores so the wall stops drinking the paint. The colour comes out even, and you use less of it.','يسدّ مسام الجدار فلا يعود يشرب الدهان. يطلع اللون متساوياً وتستهلك كمية أقل.'],
   finish:['Matt','مطفي'], base:['Acrylic, water based','أكريليك، أساس مائي'], cov:12, touch:['1 hour','ساعة'], recoat:['4 hours','4 ساعات'], coats:1, sizes:['3.6 L','18 L'], tint:false,
   use:[['Plaster and putty','ورقة ومعجونة'],['Gypsum board','جبصين بورد'],['Concrete','باطون']], next:['velour-matt','facade-shield','velvet-sand'] },
 { slug:'rust-stop', cat:'woodmetal', colour:'#7c3a28', surf:'matt', name:['Rust Stop','راست ستوب'], line:['First coat on any metal','الوجه الأول على أي حديد'],
   text:['Grips clean steel and blocks rust from coming back through the paint. Use it under Hard Gloss on doors, railings and gates.','يتمسّك بالحديد النظيف ويمنع الصدأ من الظهور تحت الدهان. استعمله تحت هارد غلوس للأبواب والدرابزين والبوابات.'],
   finish:['Matt','مطفي'], base:['Alkyd','ألكيد'], cov:10, touch:['2 hours','ساعتان'], recoat:['16 hours','16 ساعة'], coats:1, sizes:['1 L','3.6 L'], tint:false,
   use:[['Railings','درابزين'],['Gates','بوابات'],['Steel doors','أبواب حديد']], next:['hard-gloss','gold-leaf','cedar-varnish'] },
 { slug:'hard-gloss', cat:'woodmetal', colour:'#1f3b66', surf:'gloss', name:['Hard Gloss','هارد غلوس'], line:['Enamel for doors and railings','زيتي لمّاع للأبواب والدرابزين'],
   text:['A hard, glassy coat for wood and metal. It takes knocks, wipes clean and keeps its shine outside.','طبقة قاسية تشبه الزجاج للخشب والحديد. تتحمّل الضربات وتُمسح بسهولة وتحافظ على لمعتها في الخارج.'],
   finish:['High gloss','لمعة عالية'], base:['Alkyd enamel','زيتي ألكيد'], cov:13, touch:['4 hours','4 ساعات'], recoat:['16 hours','16 ساعة'], coats:2, sizes:['1 L','3.6 L'], tint:true,
   use:[['Doors','أبواب'],['Window frames','إطارات شبابيك'],['Railings','درابزين']], next:['rust-stop','cedar-varnish','gold-leaf'] },
 { slug:'cedar-varnish', cat:'woodmetal', colour:'#8a4f24', surf:'wood', name:['Cedar Varnish','ورنيش الأرز'], line:['Clear coat that shows the grain','طبقة شفّافة تُظهر عروق الخشب'],
   text:['Protects wood from sun and water and leaves the grain visible. For doors, shutters, pergolas and garden furniture.','يحمي الخشب من الشمس والماء ويُبقي عروقه ظاهرة. للأبواب والأباجورات والبرغولا وأثاث الحديقة.'],
   finish:['Satin, clear','ساتان شفّاف'], base:['Polyurethane alkyd','ألكيد بولي يوريثان'], cov:14, touch:['3 hours','3 ساعات'], recoat:['12 hours','12 ساعة'], coats:3, sizes:['1 L','3.6 L'], tint:false,
   use:[['Wooden doors','أبواب خشب'],['Shutters','أباجورات'],['Pergolas','برغولا']], next:['hard-gloss','rust-stop','gold-leaf'] },
 { slug:'velvet-sand', cat:'decor', colour:'#b99a78', surf:'sand', name:['Velvet Sand','فيلفت ساند'], line:['Brushed sand effect for one wall','تأثير الرمل لجدار مميّز'],
   text:['Fine grains catch the light as you walk past, like brushed suede. Made for the wall behind the sofa or the bed.','حبيبات ناعمة تلتقط الضوء وأنت تمرّ بجانبها، مثل الشمواه. مصمَّم للجدار خلف الكنبة أو السرير.'],
   finish:['Sand, pearl','رملي لؤلؤي'], base:['Acrylic with fine sand','أكريليك مع رمل ناعم'], cov:6, touch:['2 hours','ساعتان'], recoat:['8 hours','8 ساعات'], coats:2, sizes:['1 L','3.6 L'], tint:true,
   use:[['Feature walls','جدار مميّز'],['Headboard walls','خلف السرير'],['Shops','محلات']], next:['prime-seal','gold-leaf','wall-putty'] },
 { slug:'gold-leaf', cat:'decor', colour:'#c79a45', surf:'metal', name:['Gold Wing','الجناح الذهبي'], line:['Metallic gold for the details','ذهبي معدني للتفاصيل'],
   text:['The colour of our own wings. A fine metallic paint for cornices, frames, ironwork and stencils, brushed or sprayed.','لون جناحينا. دهان معدني ناعم للكرانيش والإطارات والحديد المشغول والزخارف، بالفرشاة أو بالرش.'],
   finish:['Metallic','معدني'], base:['Acrylic with mica','أكريليك مع ميكا'], cov:12, touch:['1 hour','ساعة'], recoat:['4 hours','4 ساعات'], coats:2, sizes:['250 ml','1 L'], tint:false,
   use:[['Cornices','كرانيش'],['Frames','إطارات'],['Ironwork','حديد مشغول']], next:['velvet-sand','rust-stop','hard-gloss'] }
];

var SERVICES = [
 { id:'inside',  name:['Interior painting','دهان داخلي'], text:['Walls, ceilings, doors and woodwork. Furniture covered, edges taped, floors protected.','جدران وأسقف وأبواب وخشبيات. نغطّي الأثاث، نحدّد الأطراف، ونحمي الأرض.'] },
 { id:'outside', name:['Exterior painting','دهان خارجي'], text:['Facades, balconies, railings and roofs, with paints that take sun, rain and salt.','واجهات وبلاكين ودرابزين وأسطح، بدهانات تتحمّل الشمس والمطر والملح.'] },
 { id:'sites',   name:['Site contracting','تعهدات ورش'], text:['We take the whole painting job on your site: people, materials and schedule.','نتعهّد شغل الدهان في ورشتك كاملاً: العمّال والمواد والبرنامج.'] },
 { id:'turnkey', name:['From stone to key','من الحجر إلى المفتاح'], text:['We take the place at bare stone and give it back finished, ready to live in.','نستلم المكان على الحجر ونسلّمه جاهزاً للسكن، على المفتاح.'] }
];

var STAGES = [
 { img:'s1', name:['Bare stone','على الحجر'], text:['Block walls, open windows, rough floor. This is where we take the job.','جدران خفّان، شبابيك مفتوحة، وأرض باطون. من هنا نستلم الورشة.'] },
 { img:'s2', name:['Plaster','الورقة'], text:['The walls are plastered, brought to a straight line and left to dry.','نورّق الجدران ونضبطها على الخيط، ثم نتركها لتجفّ.'] },
 { img:'s3', name:['Putty and primer','معجونة وأساس'], text:['Two thin layers of putty, sanded smooth, then a primer to seal them.','وجهان رقيقان من المعجونة مع حفّ، ثم أساس يسدّ المسام.'] },
 { img:'s4', coat:'s4_coat', name:['Paint','الدهان'], text:['Edges taped, floor covered, and your colour goes on coat by coat.','نحدّد الأطراف، نغطّي الأرض، ويبدأ لونك وجهاً بعد وجه.'] },
 { img:'s5', coat:'s5_coat', name:['The key','على المفتاح'], text:['We clean, walk through it with you, fix what you point at and hand you the key.','ننظّف، نجول معك في المكان، نصلّح ما تشير إليه، ونسلّمك المفتاح.'] }
];

var T = {
 'doc.title':['Golden Trust Paints | Paints and painting contractors','غولدن ترست للدهانات | دهانات وتعهدات ورش'],
 'nav.services':['What we do','خدماتنا'], 'nav.stages':['Stone to key','من الحجر إلى المفتاح'], 'nav.colours':['Colours','الألوان'], 'nav.products':['Paints','المنتجات'], 'nav.calc':['How much paint','كم أحتاج'], 'nav.request':['My request','طلبي'],
 'nav.menu':['Menu','القائمة'], 'nav.close':['Close','إغلاق'], 'nav.home':['Golden Trust Paints, home','غولدن ترست للدهانات، الرئيسية'],
 'hero.h':['We take it at bare stone and hand you the key.','نستلمها على الحجر ونسلّمها على المفتاح.'],
 'hero.p':['Interior and exterior painting, full site contracts, and the paints to do it with.','دهان داخلي وخارجي، تعهدات ورش كاملة، والدهانات اللازمة لها.'],
 'hero.cta':['Ask for a price','اطلب سعراً'], 'hero.cta2':['See the paints','شاهد المنتجات'], 'hero.try':['Paint this wall','ادهن هذا الجدار'],
 'svc.h':['Four ways to hire us','أربع طرق للعمل معنا'], 'svc.ask':['Ask about this','اسأل عن هذه الخدمة'],
 'st.h':['One room, from stone to key','غرفة واحدة، من الحجر إلى المفتاح'], 'st.p':['Keep scrolling and watch it get finished.','تابع النزول وشاهدها تكتمل.'],
 'col.h':['Every feather is a colour','كل ريشة لون'], 'col.p':['Pick one and the room is painted. The rest of this page follows.','اختر لوناً فتُدهن الغرفة، ويتبعها باقي الموقع.'],
 'col.room':['Living room','صالون'], 'col.house':['House, outside','البيت من الخارج'], 'col.add':['Add this colour to my request','أضف اللون إلى طلبي'], 'col.added':['Colour is in your request','اللون في طلبك'],
 'col.note':['Screens change colours a little. Ask us for a painted sample before you decide.','الشاشات تغيّر اللون قليلاً. اطلب منا عيّنة مدهونة قبل أن تقرّر.'],
 'pr.h':['The shelf','الرفّ'], 'pr.p':['Fourteen paints, from the first layer of putty to the last line of gold.','أربعة عشر منتجاً، من أول وجه معجونة إلى آخر خط ذهبي.'],
 'pr.note':['This range is a sample made for the demo. Final names, sizes and prices come from Golden Trust Paints.','هذه المجموعة عيّنة للعرض. الأسماء والأحجام والأسعار النهائية تحدّدها غولدن ترست للدهانات.'],
 'pd.back':['Back to the shelf','عودة إلى الرفّ'], 'pd.size':['Size','الحجم'], 'pd.add':['Add to my request','أضف إلى طلبي'], 'pd.added':['Added. See my request','أُضيف. شاهد طلبي'], 'pd.price':['Price on request','السعر عند الطلب'],
 'pd.finish':['Finish','اللمسة'], 'pd.base':['Base','النوع'], 'pd.cov':['Coverage','التغطية'], 'pd.touch':['Dry to touch','يجفّ على اللمس'], 'pd.recoat':['Next coat after','الوجه التالي بعد'], 'pd.coats':['Coats','عدد الوجوه'], 'pd.tint':['Colours','الألوان'], 'pd.tint1':['Any of our 32 shades','أي لون من ألواننا الـ32'], 'pd.tint0':['As shown','كما في الصورة'],
 'pd.use':['Where to use it','أين تستعمله'], 'pd.next':['Works with','يكمّله'], 'pd.surface':['How it looks on the wall','كيف يبدو على الجدار'], 'pd.unit':['m² per litre, per coat','م² لكل ليتر، للوجه الواحد'], 'pd.unitkg':['m² per kilo, per coat','م² لكل كيلو، للوجه الواحد'],
 'ca.h':['How much paint do you need?','كم تحتاج من الدهان؟'], 'ca.p':['Give us the room. We work out the walls, take off the doors and windows, and pick the cans.','أعطنا قياس الغرفة. نحسب الجدران، نطرح الأبواب والشبابيك، ونختار العلب.'],
 'ca.in':['Inside','داخلي'], 'ca.out':['Outside','خارجي'], 'ca.l':['Length','الطول'], 'ca.w':['Width','العرض'], 'ca.ht':['Height','الارتفاع'], 'ca.d':['Doors','أبواب'], 'ca.win':['Windows','شبابيك'], 'ca.c':['Coats','وجوه'], 'ca.m':['m','م'],
 'ca.litres':['litres','ليتر'], 'ca.for':['for {a} m² of wall in {c} coats of {p}','لـ {a} م² من الجدران، {c} وجوه من {p}'], 'ca.add':['Add these to my request','أضفها إلى طلبي'], 'ca.note':['An estimate. New plaster drinks more. We measure on site before we price.','تقدير أولي. الورقة الجديدة تشرب أكثر. نقيس في المكان قبل التسعير.'], 'ca.less':['Less','أقل'], 'ca.more':['More','أكثر'],
 'rq.h':['Tell us about the job','أخبرنا عن الشغل'], 'rq.p':['Fill in what you know. It opens in WhatsApp, ready to send, and we reply with a price or a visit.','عبّئ ما تعرفه. تُفتح الرسالة في واتساب جاهزة للإرسال، ونردّ عليك بسعر أو بموعد زيارة.'],
 'rq.what':['What do you need?','ماذا تحتاج؟'], 'rq.paints':['Paints only','دهانات فقط'], 'rq.name':['Your name','اسمك'], 'rq.phone':['Phone','رقم الهاتف'], 'rq.place':['Where is it?','أين المكان؟'], 'rq.placeph':['Town, building, floor','البلدة، البناية، الطابق'], 'rq.notes':['Anything else','ملاحظات'], 'rq.notesph':['Size, current state, when you want to start','المساحة، حالة المكان، متى تريد أن تبدأ'],
 'rq.send':['Send on WhatsApp','أرسل عبر واتساب'], 'rq.list':['In your request','في طلبك'], 'rq.empty':['No paints yet. Pick a colour or take something off the shelf and it shows up here.','لا يوجد شيء بعد. اختر لوناً أو منتجاً من الرفّ فيظهر هنا.'], 'rq.colour':['Colour','اللون'], 'rq.remove':['Remove','إزالة'], 'rq.call':['Prefer to talk? Call us.','تفضّل الكلام؟ اتصل بنا.'],
 'rq.eWhat':['Choose what you need first.','اختر ما تحتاجه أولاً.'], 'rq.eName':['Write your name so we know who to call.','اكتب اسمك لنعرف بمن نتصل.'], 'rq.ePhone':['Write a phone number with at least 7 digits.','اكتب رقم هاتف من 7 أرقام على الأقل.'],
 'ft.line':['Paints and painting contractors, Lebanon','دهانات وتعهدات ورش، لبنان'], 'ft.ig':['Instagram','إنستغرام'],
 'wa.hi':['Hello Golden Trust Paints, I would like a price.','مرحباً غولدن ترست للدهانات، أريد سعراً.'], 'wa.need':['Need','المطلوب'], 'wa.name':['Name','الاسم'], 'wa.phone':['Phone','الهاتف'], 'wa.place':['Place','المكان'], 'wa.notes':['Notes','ملاحظات'], 'wa.colour':['Colour','اللون'], 'wa.items':['Paints','المنتجات']
};
