/* ============ ANRA — i18n.js ============
   Переключение языка без перезагрузки. Словарь по RU-строкам.
   AB (абхазский) частично — остальное наследует RU (абхазские читатели читают и RU).
*/
(function(){
  const DICT = {
    /* nav */
    'Главная':{en:'Home',fr:'Accueil',zh:'首页',ab:'Ихадоу'},
    'Каталог':{en:'Shop',fr:'Catalogue',zh:'商品',ab:'Каталог'},
    'О бренде':{en:'About',fr:'À propos',zh:'品牌',ab:'Абренд'},
    'Опт':{en:'Wholesale',fr:'Gros',zh:'批发',ab:'Опт'},
    'Блог':{en:'Journal',fr:'Journal',zh:'博客',ab:'Блог'},
    /* topbar */
    'Бесплатная доставка от':{en:'Free delivery from',fr:'Livraison offerte dès',zh:'满额包邮'},
    'Подарки к заказам от':{en:'Gifts with orders from',fr:'Cadeaux dès',zh:'订单礼品满'},
    '−15% на первый заказ по промокоду':{en:'−15% on your first order with code',fr:'−15% sur la 1ʳᵉ commande avec le code',zh:'首单输入优惠码立减15%'},
    '100% натуральный состав из Абхазии':{en:'100% natural, made in Abkhazia',fr:'100% naturel, d’Abkhazie',zh:'100% 阿布哈兹天然成分'},
    'Доставка по России, ЕАЭС и Китаю':{en:'Delivery across Russia, EAEU & China',fr:'Livraison Russie, UEEA et Chine',zh:'俄罗斯、欧亚联盟及中国配送'},
    'Абхазия · доставка по РФ, ЕАЭС и Китаю':{en:'Abkhazia · delivery to RF, EAEU & China',fr:'Abkhazie · livraison RF, UEEA, Chine',zh:'阿布哈兹 · 配送至俄、欧亚联盟及中国'},
    /* hero */
    'Российский бренд натуральной косметики, эфирных масел и гидролатов из самого сердца Абхазии':{en:'A Russian brand of natural cosmetics, essential oils and hydrolates from the heart of Abkhazia',fr:'Marque russe de cosmétiques naturels, huiles essentielles et hydrolats, au cœur de l’Abkhazie',zh:'源自阿布哈兹腹地的俄罗斯天然化妆品、精油与纯露品牌'},
    'Продукт ANRA: масло/флакон на тёплом фоне':{en:'ANRA product: oil/bottle on a warm backdrop',fr:'Produit ANRA : flacon sur fond chaud',zh:'ANRA 产品：暖色背景上的精油/瓶'},
    'Модель / макияж крупным планом':{en:'Model / makeup close-up',fr:'Modèle / maquillage en gros plan',zh:'模特 / 妆容特写'},
    'Текстура продукта / макро':{en:'Product texture / macro',fr:'Texture du produit / macro',zh:'产品质地 / 微距'},
    'Уход за кожей / применение':{en:'Skincare / application',fr:'Soin de la peau / application',zh:'护肤 / 使用场景'},
    /* categories */
    'Что вы ищете сегодня':{en:'What are you looking for today',fr:'Que cherchez-vous aujourd’hui',zh:'今天想找点什么'},
    'Косметика':{en:'Cosmetics',fr:'Cosmétiques',zh:'护肤品'},
    'Эфирные масла':{en:'Essential oils',fr:'Huiles essentielles',zh:'精油'},
    'Гидролаты':{en:'Hydrolates',fr:'Hydrolats',zh:'纯露'},
    'Наборы':{en:'Sets',fr:'Coffrets',zh:'套装'},
    'Кремы, флюиды, сыворотки':{en:'Creams, fluids, serums',fr:'Crèmes, fluides, sérums',zh:'面霜、乳液、精华'},
    '100% чистые дистилляты':{en:'100% pure distillates',fr:'Distillats 100% purs',zh:'100% 纯蒸馏液'},
    'Тоник, спрей, уход 3-в-1':{en:'Toner, mist, 3-in-1 care',fr:'Tonique, brume, soin 3-en-1',zh:'爽肤、喷雾、三合一'},
    'Готовые бьюти-системы':{en:'Ready beauty systems',fr:'Routines beauté prêtes',zh:'成套美护方案'},
    'Смотреть':{en:'Shop',fr:'Voir',zh:'查看'},
    'Натуральный уход и\u00a0wellness':{en:'Natural care & wellness',fr:'Soin naturel & bien-être',zh:'天然护理与健康'},
    'Эфирные масла Абхазии':{en:'Essential oils of Abkhazia',fr:'Huiles essentielles d’Abkhazie',zh:'阿布哈兹精油'},
    'Живые гидролаты':{en:'Living hydrolates',fr:'Hydrolats vivants',zh:'鲜活纯露'},
    'Уходовая косметика':{en:'Skincare cosmetics',fr:'Cosmétiques de soin',zh:'护肤化妆品'},
    'Готовые наборы':{en:'Ready-made sets',fr:'Coffrets prêts',zh:'现成套装'},
    /* bestsellers */
    'Покупают чаще всего':{en:'Best sellers',fr:'Les plus vendus',zh:'热销榜'},
    'Бестселлеры':{en:'Bestsellers',fr:'Best-sellers',zh:'畅销产品'},
    'Все':{en:'All',fr:'Tout',zh:'全部'},
    'Весь каталог':{en:'Full catalogue',fr:'Tout le catalogue',zh:'查看全部'},
    'Быстрый просмотр':{en:'Quick view',fr:'Aperçu rapide',zh:'快速预览'},
    'ANRA AI о товаре':{en:'ANRA AI: about this product',fr:'ANRA AI : à propos',zh:'ANRA AI 商品解读'},
    'Полное описание по клику':{en:'Full description in one click',fr:'Description complète en un clic',zh:'一键查看完整说明'},
    /* quiz */
    'Растения и продукты ANRA — флэтлэй':{en:'ANRA plants & products — flat lay',fr:'Plantes & produits ANRA — flat lay',zh:'ANRA 植物与产品平铺图'},
    'Подбор ухода · ANRA AI':{en:'Care finder · ANRA AI',fr:'Trouver son soin · ANRA AI',zh:'护理推荐 · ANRA AI'},
    'Готово · ANRA AI':{en:'Done · ANRA AI',fr:'Terminé · ANRA AI',zh:'完成 · ANRA AI'},
    'Шаг 1 из 3':{en:'Step 1 of 3',fr:'Étape 1 sur 3',zh:'第 1 步 / 共 3 步'},
    'Шаг 2 из 3':{en:'Step 2 of 3',fr:'Étape 2 sur 3',zh:'第 2 步 / 共 3 步'},
    'Шаг 3 из 3':{en:'Step 3 of 3',fr:'Étape 3 sur 3',zh:'第 3 步 / 共 3 步'},
    'Для чего ищете уход?':{en:'What are you looking for?',fr:'Que recherchez-vous ?',zh:'您想要哪种护理？'},
    'Уход за лицом':{en:'Facial care',fr:'Soin visage',zh:'面部护理'},
    'Уход за телом':{en:'Body care',fr:'Soin corps',zh:'身体护理'},
    'Аромат и настроение':{en:'Aroma & mood',fr:'Arôme & humeur',zh:'香氛与情绪'},
    'Какая у вас кожа?':{en:'What’s your skin type?',fr:'Quel est votre type de peau ?',zh:'您的肤质？'},
    'Сухая, обезвоженная':{en:'Dry, dehydrated',fr:'Sèche, déshydratée',zh:'干性、缺水'},
    'Жирная или комбинированная':{en:'Oily or combination',fr:'Grasse ou mixte',zh:'油性或混合性'},
    'Чувствительная':{en:'Sensitive',fr:'Sensible',zh:'敏感性'},
    'Нормальная':{en:'Normal',fr:'Normale',zh:'中性'},
    'Что вам ближе?':{en:'What suits you?',fr:'Qu’est-ce qui vous convient ?',zh:'您更倾向于？'},
    'Отдельные средства':{en:'Individual products',fr:'Produits à l’unité',zh:'单品'},
    'Готовый набор':{en:'A ready set',fr:'Un coffret prêt',zh:'成套套装'},
    'Мы подобрали для вас':{en:'We’ve picked for you',fr:'Notre sélection pour vous',zh:'为您推荐'},
    'На основе ответов — подойдёт для вашей цели и типа кожи.':{en:'Based on your answers — matched to your goal and skin type.',fr:'D’après vos réponses — adapté à votre objectif et type de peau.',zh:'根据您的回答，匹配您的目标与肤质。'},
    'Смотреть в каталоге':{en:'View in catalogue',fr:'Voir au catalogue',zh:'在商品中查看'},
    'Пройти заново':{en:'Start over',fr:'Recommencer',zh:'重新开始'},
    '← Назад':{en:'← Back',fr:'← Retour',zh:'← 返回'},
    /* about hero */
    'Мы бережно сохраняем силу дикой природы Абхазии и абсолютную чистоту растений в\u00a0каждой капле.':{en:'We carefully preserve the power of Abkhazia’s wild nature and the absolute purity of plants in\u00a0every drop.',fr:'Nous préservons avec soin la force de la nature sauvage d’Abkhazie et la pureté absolue des plantes dans\u00a0chaque goutte.',zh:'我们用心保留阿布哈兹野生自然的力量，让每一滴都凝聚植物的纯净。'},
    'Не гонимся за количеством — уделяем внимание чистым, безопасным и работающим составам, проверенным в собственной лаборатории.':{en:'We don’t chase quantity — we focus on clean, safe and effective formulas, verified in our own laboratory.',fr:'Nous ne cherchons pas la quantité — nous misons sur des formules propres, sûres et efficaces, validées dans notre propre laboratoire.',zh:'我们不追求数量，而专注于干净、安全、有效的配方，并在自有实验室中验证。'},
    'Команда ANRA':{en:'The ANRA team',fr:'L’équipe ANRA',zh:'ANRA 团队'},
    'Подробнее о бренде':{en:'More about the brand',fr:'En savoir plus',zh:'了解更多'},
    'Продукт ANRA / основатель бренда':{en:'ANRA product / brand founder',fr:'Produit ANRA / fondateur',zh:'ANRA 产品 / 品牌创始人'},
    /* blog teaser */
    'База знаний ANRA':{en:'ANRA knowledge base',fr:'Base de connaissances ANRA',zh:'ANRA 知识库'},
    'О силе растений, ароматерапии и правильном уходе — простым языком':{en:'On the power of plants, aromatherapy and proper care — in plain words',fr:'Sur le pouvoir des plantes, l’aromathérapie et le bon soin — simplement',zh:'用通俗的语言讲述植物的力量、芳香疗法与正确护理'},
    'Читать все статьи':{en:'Read all articles',fr:'Lire tous les articles',zh:'阅读全部文章'},
    'Обложка статьи':{en:'Article cover',fr:'Couverture de l’article',zh:'文章封面'},
    '#Гидролаты':{en:'#Hydrolates',fr:'#Hydrolats',zh:'#纯露'},
    '#Ароматерапия':{en:'#Aromatherapy',fr:'#Aromathérapie',zh:'#芳香疗法'},
    '#Уход':{en:'#Care',fr:'#Soin',zh:'#护理'},
    '#Бизнес':{en:'#Business',fr:'#Business',zh:'#商务'},
    'Чем гидролат отличается от тоника и термальной воды':{en:'How a hydrolate differs from toner and thermal water',fr:'Hydrolat, tonique et eau thermale : les différences',zh:'纯露与爽肤水、温泉水有何不同'},
    'Хвойные масла Абхазии: как они работают':{en:'Coniferous oils of Abkhazia: how they work',fr:'Huiles de conifères d’Abkhazie : comment elles agissent',zh:'阿布哈兹针叶精油的作用原理'},
    'Уход за чувствительной кожей без агрессии':{en:'Gentle care for sensitive skin',fr:'Soin doux pour peaux sensibles',zh:'敏感肌的温和护理'},
    'Натуральное сырьё для бренда: на что смотреть':{en:'Natural raw material for a brand: what to look for',fr:'Matière première naturelle pour une marque : que vérifier',zh:'品牌天然原料：选购要点'},
    'Разбираем состав и три способа применять гидролат каждый день.':{en:'We break down the composition and three daily ways to use a hydrolate.',fr:'Nous décryptons la composition et trois usages quotidiens de l’hydrolat.',zh:'解析成分与每日三种使用方法。'},
    'Криптомерия, лавр и кедр — польза дикорастущих хвойных для тела и ума.':{en:'Cryptomeria, laurel and cedar — the benefits of wild conifers for body and mind.',fr:'Cryptomeria, laurier et cèdre — les bienfaits des conifères sauvages pour le corps et l’esprit.',zh:'柳杉、月桂与雪松——野生针叶植物对身心的益处。'},
    'Почему натуральные формулы — мягкая замена салонной косметике.':{en:'Why natural formulas are a gentle alternative to salon cosmetics.',fr:'Pourquoi les formules naturelles remplacent en douceur les cosmétiques de salon.',zh:'为何天然配方是沙龙护肤品的温和替代。'},
    'Гид по выбору поставщика эфирных масел и гидролатов оптом.':{en:'A guide to choosing a wholesale supplier of essential oils and hydrolates.',fr:'Guide pour choisir un fournisseur en gros d’huiles essentielles et d’hydrolats.',zh:'精油与纯露批发供应商选择指南。'},
    /* footer */
    'Натуральная косметика, эфирные масла и гидролаты полного цикла из экологических предгорий Абхазии. Сила дикой природы в каждой капле.':{en:'Full-cycle natural cosmetics, essential oils and hydrolates from the ecological foothills of Abkhazia. The power of wild nature in every drop.',fr:'Cosmétiques naturels, huiles essentielles et hydrolats à cycle complet, issus des contreforts écologiques d’Abkhazie. La force de la nature sauvage dans chaque goutte.',zh:'源自阿布哈兹生态山麓的全周期天然化妆品、精油与纯露。每一滴都蕴含野生自然的力量。'},
    'Меню':{en:'Menu',fr:'Menu',zh:'菜单'},
    'Где купить':{en:'Where to buy',fr:'Où acheter',zh:'购买渠道'},
    'Контакты':{en:'Contacts',fr:'Contact',zh:'联系方式'},
    'Стать партнёром':{en:'Become a partner',fr:'Devenir partenaire',zh:'成为合作伙伴'},
    'Получить консультацию':{en:'Get a consultation',fr:'Obtenir un conseil',zh:'获取咨询'},
    'В каталог · Для себя':{en:'Shop · For you',fr:'Catalogue · Pour soi',zh:'购物 · 为自己'},
    'Для бизнеса · Опт':{en:'For business · Wholesale',fr:'Pour les pros · Gros',zh:'企业 · 批发'},
    'Поможем подобрать подходящее решение для вас':{en:'We’ll help you find the right solution',fr:'Nous vous aiderons à trouver la bonne solution',zh:'我们将帮您找到合适的方案'},
    'Натуральные гидролаты — время для заботы о себе':{en:'Natural hydrolates — time to care for yourself',fr:'Hydrolats naturels — prenez soin de vous',zh:'天然纯露——是时候善待自己'},
    'Косметика + гидролаты в одной системе':{en:'Cosmetics + hydrolates in one system',fr:'Cosmétiques + hydrolats dans un seul système',zh:'化妆品 + 纯露，一套体系'},
    'Выбрать':{en:'Choose',fr:'Choisir',zh:'选择'},
    'Заказать набор':{en:'Order the set',fr:'Commander le coffret',zh:'订购套装'},
    'Республика Абхазия, Очамчырский р-н, с. Баслаху':{en:'Republic of Abkhazia, Ochamchira district, Baslakhu village',fr:'République d’Abkhazie, district d’Otchamtchira, village de Baslakhou',zh:'阿布哈兹共和国，奥昌奇拉区，巴斯拉胡村'},
    'Юридическая информация':{en:'Legal information',fr:'Mentions légales',zh:'法律信息'},
    'Политика конфиденциальности':{en:'Privacy policy',fr:'Politique de confidentialité',zh:'隐私政策'},
    'Договор оферты':{en:'Public offer',fr:'Offre publique',zh:'公开要约'},
    'Карта проезда к производству':{en:'Directions to production',fr:'Accès à la production',zh:'生产地路线'},
    /* drawers / cart / fav */
    'Корзина':{en:'Cart',fr:'Panier',zh:'购物车'},
    'Избранное':{en:'Favourites',fr:'Favoris',zh:'收藏'},
    'Корзина пуста':{en:'Your cart is empty',fr:'Votre panier est vide',zh:'购物车为空'},
    'Добавьте товары из каталога':{en:'Add products from the catalogue',fr:'Ajoutez des produits du catalogue',zh:'从商品中添加'},
    'В каталог':{en:'To catalogue',fr:'Au catalogue',zh:'去购物'},
    'Бесплатная доставка':{en:'Free delivery',fr:'Livraison offerte',zh:'已包邮'},
    'Итого':{en:'Total',fr:'Total',zh:'合计'},
    'Оформить заказ':{en:'Checkout',fr:'Commander',zh:'去结算'},
    'В избранном пусто':{en:'No favourites yet',fr:'Aucun favori',zh:'暂无收藏'},
    'Нажимайте на сердечко у товара':{en:'Tap the heart on a product',fr:'Cliquez sur le cœur d’un produit',zh:'点击商品上的爱心'},
    'В корзину':{en:'Add to cart',fr:'Ajouter au panier',zh:'加入购物车'},
    'Добавить в корзину':{en:'Add to cart',fr:'Ajouter au panier',zh:'加入购物车'},
    'О товаре':{en:'Product',fr:'Le produit',zh:'商品详情'},
    'Характеристики':{en:'Specs',fr:'Caractéristiques',zh:'参数'},
    'Описание':{en:'Description',fr:'Description',zh:'描述'},
    'Описание · ANRA AI':{en:'Description · ANRA AI',fr:'Description · ANRA AI',zh:'描述 · ANRA AI'},
    'Искусственный интеллект расскажет о товаре':{en:'AI will tell you about this product',fr:'L’IA vous présente le produit',zh:'AI 为您介绍这款产品'},
    'До бесплатной доставки осталось':{en:'Left for free delivery:',fr:'Avant la livraison offerte :',zh:'距离包邮还差'},
    /* search */
    'Поиск: масло, гидролат, крем, набор…':{en:'Search: oil, hydrolate, cream, set…',fr:'Recherche : huile, hydrolat, crème, coffret…',zh:'搜索：精油、纯露、面霜、套装…'},
    'Популярное':{en:'Popular',fr:'Populaire',zh:'热门'},
    /* product page */
    'Вам может понравиться':{en:'You may also like',fr:'Vous aimerez aussi',zh:'您可能喜欢'},
    'Рецепт в блоге':{en:'Recipe in the journal',fr:'Recette dans le journal',zh:'博客中的配方'},
    'Статья в блоге':{en:'Article in the journal',fr:'Article du journal',zh:'博客文章'},
    'Товары из рецепта':{en:'Products from the recipe',fr:'Produits de la recette',zh:'配方所用产品'},
    'Купить →':{en:'Buy →',fr:'Acheter →',zh:'购买 →'},
    'Из той же линейки':{en:'From the same line',fr:'De la même gamme',zh:'同系列产品'},
    'Бесплатная доставка от 5000 ₽ · отгрузка 1–2 дня':{en:'Free delivery from 5000 ₽ · ships in 1–2 days',fr:'Livraison offerte dès 5000 ₽ · expédition 1–2 jours',zh:'满 5000 ₽ 包邮 · 1–2 天发货'},
    /* opt page */
    'Опт и B2B':{en:'Wholesale & B2B',fr:'Gros & B2B',zh:'批发与 B2B'},
    'Опт и сотрудничество':{en:'Wholesale & partnership',fr:'Gros & partenariat',zh:'批发与合作'},
    'Натуральная косметика, эфирные масла и гидролаты из Абхазии — оптом для маркетплейсов, розницы, салонов и SPA.':{en:'Natural cosmetics, essential oils and hydrolates from Abkhazia — wholesale for marketplaces, retail, salons and SPA.',fr:'Cosmétiques naturels, huiles essentielles et hydrolats d’Abkhazie — en gros pour marketplaces, retail, salons et SPA.',zh:'源自阿布哈兹的天然化妆品、精油与纯露——面向电商、零售、沙龙与SPA的批发。'},
    'Ассортимент под реализацию':{en:'Assortment for resale',fr:'Assortiment à la revente',zh:'可供分销的品类'},
    'Виды продукции':{en:'Product types',fr:'Types de produits',zh:'产品类型'},
    'Косметика для лица':{en:'Face care',fr:'Soin visage',zh:'面部护理'},
    'Косметика для тела':{en:'Body care',fr:'Soin corps',zh:'身体护理'},
    'Подарочные наборы':{en:'Gift sets',fr:'Coffrets cadeaux',zh:'礼品套装'},
    'Смотреть весь каталог':{en:'View full catalogue',fr:'Voir tout le catalogue',zh:'查看全部商品'},
    'Кому подходит':{en:'Who it’s for',fr:'Pour qui',zh:'适合谁'},
    'С кем мы работаем':{en:'Who we work with',fr:'Avec qui nous travaillons',zh:'我们的合作方'},
    'Маркетплейсы':{en:'Marketplaces',fr:'Marketplaces',zh:'电商平台'},
    'OZON, Wildberries, Яндекс Маркет — поможем с карточками и контентом.':{en:'OZON, Wildberries, Yandex Market — we help with listings and content.',fr:'OZON, Wildberries, Yandex Market — aide aux fiches et au contenu.',zh:'OZON、Wildberries、Yandex Market——协助上架与内容。'},
    'Розница':{en:'Retail',fr:'Retail',zh:'零售'},
    'Магазины косметики, экомаркеты, корнеры — выгодная закупочная цена.':{en:'Cosmetics shops, eco-markets, corners — attractive wholesale price.',fr:'Boutiques cosmétiques, éco-marchés, corners — prix d’achat avantageux.',zh:'化妆品店、生态超市、专柜——优惠采购价。'},
    'Салоны и SPA':{en:'Salons & SPA',fr:'Salons & SPA',zh:'沙龙与SPA'},
    'Профессиональный уход и ароматерапия для процедур.':{en:'Professional care and aromatherapy for treatments.',fr:'Soin professionnel et aromathérapie pour les soins.',zh:'用于护理的专业护肤与芳疗。'},
    'Эко-проекты':{en:'Eco projects',fr:'Projets éco',zh:'生态项目'},
    'Натуральный ассортимент с документами и историей бренда.':{en:'A natural assortment with documents and a brand story.',fr:'Un assortiment naturel avec documents et histoire de marque.',zh:'附带文件与品牌故事的天然品类。'},
    'Как начать':{en:'How to start',fr:'Comment commencer',zh:'如何开始'},
    'Всего 4 шага до первой поставки':{en:'Just 4 steps to your first delivery',fr:'4 étapes jusqu’à la première livraison',zh:'仅需4步即可首次供货'},
    'Заявка':{en:'Request',fr:'Demande',zh:'提交申请'},
    'Оставляете заявку — обсуждаем ассортимент и объём.':{en:'You leave a request — we discuss assortment and volume.',fr:'Vous laissez une demande — nous discutons assortiment et volume.',zh:'您提交申请——我们沟通品类与数量。'},
    'Прайс и условия':{en:'Price & terms',fr:'Tarif & conditions',zh:'报价与条款'},
    'Присылаем оптовый прайс-лист и считаем вашу выгоду.':{en:'We send the wholesale price list and calculate your benefit.',fr:'Nous envoyons le tarif de gros et calculons votre bénéfice.',zh:'我们发送批发报价并核算您的收益。'},
    'Договор':{en:'Contract',fr:'Contrat',zh:'合同'},
    'Оформляем сделку с полным пакетом документов.':{en:'We formalize the deal with a full set of documents.',fr:'Nous formalisons l’accord avec un dossier complet.',zh:'以完整文件办理交易。'},
    'Отгрузка':{en:'Shipment',fr:'Expédition',zh:'发货'},
    'Отгружаем партию со склада за 1–2 дня и сопровождаем.':{en:'We ship the batch from stock in 1–2 days and support you.',fr:'Nous expédions le lot sous 1–2 jours et vous accompagnons.',zh:'1–2天内从仓库发货并提供支持。'},
    'Производство полного цикла · Абхазия':{en:'Full-cycle production · Abkhazia',fr:'Production à cycle complet · Abkhazie',zh:'全周期生产 · 阿布哈兹'},
    'Видите, как рождается каждый продукт':{en:'See how every product is born',fr:'Voyez comment naît chaque produit',zh:'见证每件产品的诞生'},
    'Натуральное сырьё, готовая продукция и контрактное производство для вашего бренда.':{en:'Natural raw materials, finished products and contract manufacturing for your brand.',fr:'Matières premières naturelles, produits finis et fabrication à façon pour votre marque.',zh:'为您的品牌提供天然原料、成品及代工生产。'},
    'Получить прайс-лист':{en:'Get the price list',fr:'Obtenir le tarif',zh:'获取报价单'},
    'Получить оптовый прайс-лист':{en:'Get the wholesale price list',fr:'Obtenir le tarif de gros',zh:'获取批发报价单'},
    'Что вы получаете':{en:'What you get',fr:'Ce que vous obtenez',zh:'您将获得'},
    /* certificates page */
    'Контроль качества':{en:'Quality control',fr:'Contrôle qualité',zh:'质量控制'},
    'Качество, подтверждённое документами':{en:'Quality confirmed by documents',fr:'Une qualité attestée par documents',zh:'有据可查的品质'},
    'декларации соответствия':{en:'declarations of conformity',fr:'déclarations de conformité',zh:'合格声明'},
    'Документы':{en:'Documents',fr:'Documents',zh:'文件'},
    'Сертификаты и декларации':{en:'Certificates & declarations',fr:'Certificats & déclarations',zh:'证书与声明'},
    'Скан документа':{en:'Document scan',fr:'Scan du document',zh:'文件扫描件'},
    'Что мы гарантируем':{en:'What we guarantee',fr:'Ce que nous garantissons',zh:'我们的保证'},
    'Вопросы и ответы':{en:'Q&A',fr:'Questions & réponses',zh:'问答'},
    'О сертификации':{en:'About certification',fr:'À propos de la certification',zh:'关于认证'},
    'Можно ли получить копии деклараций?':{en:'Can I get copies of the declarations?',fr:'Puis-je obtenir des copies des déclarations ?',zh:'可以获取声明副本吗？'},
    'Да. Оставьте заявку или напишите нам — пришлём актуальные декларации соответствия ЕАЭС и протоколы испытаний на интересующую продукцию.':{en:'Yes. Leave a request or write to us — we’ll send current EAEU declarations of conformity and test reports for the products you need.',fr:'Oui. Laissez une demande ou écrivez-nous — nous enverrons les déclarations UEEA et rapports d’essais pour les produits souhaités.',zh:'可以。提交申请或联系我们——我们将发送相关产品的欧亚联盟合格声明与检测报告。'},
    'Подходит ли продукция для экспорта?':{en:'Is the product suitable for export?',fr:'Le produit convient-il à l’export ?',zh:'产品适合出口吗？'},
    'Да, мы оформляем полный пакет документов для поставок в ЕАЭС, СНГ и на экспорт, включая сопроводительные сертификаты.':{en:'Yes, we prepare a full document package for supplies to the EAEU, CIS and export, including accompanying certificates.',fr:'Oui, nous préparons un dossier complet pour l’UEEA, la CEI et l’export, certificats inclus.',zh:'是的，我们为欧亚联盟、独联体及出口准备完整文件，包括随附证书。'},
    'Какой срок годности у продуктов?':{en:'What is the shelf life of the products?',fr:'Quelle est la durée de conservation ?',zh:'产品保质期是多久？'},
    'Срок годности указан на каждой упаковке и в сопроводительных документах; он подтверждён испытаниями стабильности.':{en:'The shelf life is shown on each package and in accompanying documents; it’s confirmed by stability testing.',fr:'La durée de conservation figure sur chaque emballage et les documents ; confirmée par des tests de stabilité.',zh:'保质期标注于每件包装与随附文件，并经稳定性测试确认。'},
    /* toasts */
    'Добавлено в корзину':{en:'Added to cart',fr:'Ajouté au panier',zh:'已加入购物车'},
    'Добавлено в избранное':{en:'Added to favourites',fr:'Ajouté aux favoris',zh:'已加入收藏'},
    'Удалено из избранного':{en:'Removed from favourites',fr:'Retiré des favoris',zh:'已取消收藏'},
    'Заказ оформлен! Менеджер свяжется с вами.':{en:'Order placed! Our manager will contact you.',fr:'Commande passée ! Notre conseiller vous contactera.',zh:'下单成功！客服将与您联系。'},
    /* ===== названия товаров ===== */
    'Крем для тела серии LAURUS':{en:'LAURUS body cream',fr:'Crème corps LAURUS',zh:'LAURUS 身体霜'},
    'Крем для кожи вокруг глаз':{en:'Eye contour cream',fr:'Crème contour des yeux',zh:'眼周护理霜'},
    'Флюид для лица серии LAURUS':{en:'LAURUS facial fluid',fr:'Fluide visage LAURUS',zh:'LAURUS 面部乳液'},
    'Пенка для умывания':{en:'Cleansing foam',fr:'Mousse nettoyante',zh:'洁面泡沫'},
    'Омолаживающая сыворотка':{en:'Anti-age serum',fr:'Sérum anti-âge',zh:'抗衰精华'},
    'Набор «Хвойный детокс»':{en:'Coniferous detox set',fr:'Coffret détox conifères',zh:'针叶排毒套装'},
    'Можжевельник пахучий, 5 мл':{en:'Fragrant juniper, 5 ml',fr:'Genévrier odorant, 5 ml',zh:'香杜松精油 5 мл'},
    'Испанский кедр (Cedrela), 5 мл':{en:'Spanish cedar (Cedrela), 5 ml',fr:'Cèdre d’Espagne (Cedrela), 5 ml',zh:'西班牙雪松 5 мл'},
    'Эфирное масло лавра, 5 мл':{en:'Laurel essential oil, 5 ml',fr:'Huile essentielle de laurier, 5 ml',zh:'月桂精油 5 мл'},
    'Гидролат криптомерии':{en:'Cryptomeria hydrolate',fr:'Hydrolat de cryptomeria',zh:'柳杉纯露'},
    'Гидролат лавра':{en:'Laurel hydrolate',fr:'Hydrolat de laurier',zh:'月桂纯露'},
    'Гидролат эвкалипта':{en:'Eucalyptus hydrolate',fr:'Hydrolat d’eucalyptus',zh:'桉树纯露'},
    'Набор «Детокс»':{en:'Detox set',fr:'Coffret détox',zh:'排毒套装'},
    'Набор «Увлажнение»':{en:'Hydration set',fr:'Coffret hydratation',zh:'保湿套装'},
    'Набор «Антистресс»':{en:'Anti-stress set',fr:'Coffret anti-stress',zh:'舒缓套装'},
    /* ===== описания товаров (EN) ===== */
    'Ежедневный уход за телом: глубоко восстанавливает, питает и защищает кожу.':{en:'Daily body care: deeply restores, nourishes and protects the skin.',fr:'Soin quotidien du corps : restaure, nourrit et protège la peau en profondeur.',zh:'日常身体护理：深层修护、滋养并保护肌肤。'},
    'Деликатный уход: уменьшает отёчность и восстанавливает упругость нежной кожи.':{en:'Gentle care: reduces puffiness and restores the firmness of delicate skin.',fr:'Soin délicat : réduit les poches et raffermit la peau fragile.',zh:'温和护理：减轻浮肿，恢复娇嫩肌肤弹性。'},
    'Восстанавливает кожу на клеточном уровне. Лёгкая текстура для нормальной кожи.':{en:'Restores skin at the cellular level. Light texture for normal skin.',fr:'Régénère la peau au niveau cellulaire. Texture légère pour peau normale.',zh:'细胞层面修护肌肤，轻盈质地，适合中性肌肤。'},
    'Мягкое ежедневное очищение без сульфатов. Сохраняет гидролипидный барьер кожи.':{en:'Gentle daily sulfate-free cleansing. Preserves the skin’s hydrolipid barrier.',fr:'Nettoyage quotidien doux sans sulfates. Préserve la barrière hydrolipidique.',zh:'温和无硫酸盐日常清洁，保护肌肤水脂膜。'},
    'Концентрат активных растительных экстрактов для упругости и сияния кожи.':{en:'A concentrate of active plant extracts for firmness and radiance.',fr:'Concentré d’extraits végétaux actifs pour fermeté et éclat.',zh:'活性植物萃取浓缩，紧致焕亮肌肤。'},
    'Эфирные масла с хвойными ароматами: снимают усталость и улучшают настроение.':{en:'Essential oils with coniferous aromas: relieve fatigue and lift the mood.',fr:'Huiles essentielles aux arômes de conifères : anti-fatigue et bonne humeur.',zh:'针叶香氛精油：缓解疲劳，提振情绪。'},
    '100% эфирное масло можжевельника (Juniperus). Древесно-хвойный аромат.':{en:'100% juniper essential oil (Juniperus). Woody-coniferous aroma.',fr:'Huile essentielle de genévrier 100% (Juniperus). Arôme boisé-résineux.',zh:'100% 杜松精油（Juniperus），木质针叶香。'},
    '100% эфирное масло премиум-класса. Цедрела — тропическое дерево Латинской Америки.':{en:'100% premium essential oil. Cedrela — a tropical tree of Latin America.',fr:'Huile essentielle premium 100%. Cedrela — arbre tropical d’Amérique latine.',zh:'100% 高端精油。Cedrela——拉丁美洲热带树木。'},
    'Благородный лавр Абхазии. Тонизирует, очищает воздух, поддерживает иммунитет.':{en:'Noble laurel of Abkhazia. Tones, purifies the air, supports immunity.',fr:'Laurier noble d’Abkhazie. Tonifie, purifie l’air, soutient l’immunité.',zh:'阿布哈兹月桂。提神、净化空气、增强免疫。'},
    'Тонизирует, освежает и успокаивает кожу. Хвойный аромат японской криптомерии.':{en:'Tones, refreshes and soothes the skin. Coniferous aroma of Japanese cryptomeria.',fr:'Tonifie, rafraîchit et apaise la peau. Arôme de cryptomeria du Japon.',zh:'提神、清爽、舒缓肌肤，日本柳杉针叶香。'},
    'Матирует и сужает поры, помогает при жирной и проблемной коже.':{en:'Mattifies and tightens pores, helps oily and problem skin.',fr:'Matifie et resserre les pores, aide les peaux grasses et à problèmes.',zh:'控油收缩毛孔，改善油性及问题肌肤。'},
    'Освежает, очищает и поддерживает дыхание. Подходит для ингаляций.':{en:'Refreshes, cleanses and supports breathing. Suitable for inhalations.',fr:'Rafraîchit, purifie et facilite la respiration. Convient aux inhalations.',zh:'清新、净化、助呼吸，适合吸入使用。'},
    'Очищение и обновление: гидролат, пенка и сыворотка для перезагрузки кожи.':{en:'Cleansing and renewal: hydrolate, foam and serum to reset the skin.',fr:'Nettoyage et renouvellement : hydrolat, mousse et sérum.',zh:'清洁与焕新：纯露、泡沫与精华，重启肌肤。'},
    'Глубокое насыщение влагой: крем, флюид и гидролат в одной системе.':{en:'Deep hydration: cream, fluid and hydrolate in one system.',fr:'Hydratation intense : crème, fluide et hydrolat en un système.',zh:'深层补水：面霜、乳液与纯露一体方案。'},
    'Ароматерапия и восстановление: эфирные масла и успокаивающий уход.':{en:'Aromatherapy and recovery: essential oils and soothing care.',fr:'Aromathérapie et récupération : huiles essentielles et soin apaisant.',zh:'芳疗与修复：精油搭配舒缓护理。'},
    /* ===== характеристики (ключи и значения) ===== */
    'Серия':{en:'Line',fr:'Gamme',zh:'系列'},'Объём':{en:'Volume',fr:'Volume',zh:'容量'},'Тип кожи':{en:'Skin type',fr:'Type de peau',zh:'肤质'},
    'Эффект':{en:'Effect',fr:'Effet',zh:'功效'},'Зона':{en:'Area',fr:'Zone',zh:'部位'},'Текстура':{en:'Texture',fr:'Texture',zh:'质地'},
    'Тип':{en:'Type',fr:'Type',zh:'类型'},'Состав':{en:'Contents',fr:'Composition',zh:'成分'},'Аромат':{en:'Aroma',fr:'Arôme',zh:'香调'},
    'Сырьё':{en:'Raw material',fr:'Matière première',zh:'原料'},'Чистота':{en:'Purity',fr:'Pureté',zh:'纯度'},'Спирт':{en:'Alcohol',fr:'Alcool',zh:'酒精'},
    'Применение':{en:'Use',fr:'Utilisation',zh:'用法'},'Программа':{en:'Programme',fr:'Programme',zh:'方案'},'Упаковка':{en:'Packaging',fr:'Emballage',zh:'包装'},
    'сухая, обезвоженная':{en:'dry, dehydrated',fr:'sèche, déshydratée',zh:'干性、缺水'},'питание и восстановление':{en:'nourishing & repair',fr:'nutrition et réparation',zh:'滋养修护'},
    'вокруг глаз':{en:'eye contour',fr:'contour des yeux',zh:'眼周'},'против отёчности':{en:'anti-puffiness',fr:'anti-poches',zh:'消肿'},
    'флюид':{en:'fluid',fr:'fluide',zh:'乳液'},'регенерация':{en:'regeneration',fr:'régénération',zh:'再生'},
    'очищение':{en:'cleansing',fr:'nettoyage',zh:'清洁'},'все типы':{en:'all types',fr:'tous types',zh:'所有肤质'},
    'сыворотка':{en:'serum',fr:'sérum',zh:'精华'},'хвойный':{en:'coniferous',fr:'résineux',zh:'针叶'},'детокс, тонус':{en:'detox, tone',fr:'détox, tonus',zh:'排毒、提振'},
    '3 масла + диффузор':{en:'3 oils + diffuser',fr:'3 huiles + diffuseur',zh:'3 款精油 + 香薰器'},'древесный':{en:'woody',fr:'boisé',zh:'木质'},
    'пряный':{en:'spicy',fr:'épicé',zh:'辛香'},'Японская криптомерия':{en:'Japanese cryptomeria',fr:'Cryptomeria du Japon',zh:'日本柳杉'},
    'тоник, спрей':{en:'toner, mist',fr:'tonique, brume',zh:'爽肤、喷雾'},'Благородный лавр':{en:'Noble laurel',fr:'Laurier noble',zh:'月桂'},
    'тоник':{en:'toner',fr:'tonique',zh:'爽肤水'},'Эвкалипт':{en:'Eucalyptus',fr:'Eucalyptus',zh:'桉树'},'ингаляции, тоник':{en:'inhalations, toner',fr:'inhalations, tonique',zh:'吸入、爽肤'},
    '3 средства':{en:'3 products',fr:'3 produits',zh:'3 件产品'},'детокс':{en:'detox',fr:'détox',zh:'排毒'},'эко-бокс':{en:'eco-box',fr:'éco-boîte',zh:'环保礼盒'},
    'увлажнение':{en:'hydration',fr:'hydratation',zh:'保湿'},'масла + уход':{en:'oils + care',fr:'huiles + soin',zh:'精油 + 护理'},'антистресс':{en:'anti-stress',fr:'anti-stress',zh:'舒缓'},
    /* ===== каталог ===== */
    'Фильтры':{en:'Filters',fr:'Filtres',zh:'筛选'},'Цена, ₽':{en:'Price, ₽',fr:'Prix, ₽',zh:'价格, ₽'},'Свойства':{en:'Properties',fr:'Propriétés',zh:'属性'},
    'Со скидкой':{en:'On sale',fr:'En promo',zh:'促销'},'Новинки':{en:'New',fr:'Nouveautés',zh:'新品'},'Сбросить фильтры':{en:'Reset filters',fr:'Réinitialiser',zh:'重置筛选'},
    'Показать ещё':{en:'Show more',fr:'Voir plus',zh:'加载更多'},'Сортировка:':{en:'Sort:',fr:'Trier :',zh:'排序：'},
    'по популярности':{en:'by popularity',fr:'par popularité',zh:'按人气'},'сначала новинки':{en:'newest first',fr:'nouveautés d’abord',zh:'最新优先'},
    'цена по возрастанию':{en:'price: low to high',fr:'prix croissant',zh:'价格从低到高'},'цена по убыванию':{en:'price: high to low',fr:'prix décroissant',zh:'价格从高到低'},
    'по названию':{en:'by name',fr:'par nom',zh:'按名称'},'Каталог':{en:'Catalogue',fr:'Catalogue',zh:'商品目录'},
    /* ===== карточка товара ===== */
    'Фото 1':{en:'Photo 1',fr:'Photo 1',zh:'图片 1'},'Фото 2':{en:'Photo 2',fr:'Photo 2',zh:'图片 2'},'Фото 3':{en:'Photo 3',fr:'Photo 3',zh:'图片 3'},
    'Чистый натуральный состав':{en:'Clean natural formula',fr:'Formule naturelle pure',zh:'纯净天然配方'},
    'Без парабенов и агрессивных ПАВ':{en:'No parabens or harsh surfactants',fr:'Sans parabènes ni tensioactifs agressifs',zh:'无防腐剂与刺激性表活'},
    'Подходит для чувствительной кожи':{en:'Suitable for sensitive skin',fr:'Convient aux peaux sensibles',zh:'适合敏感肌'},
    '100% эфирное масло без примесей':{en:'100% pure essential oil',fr:'Huile essentielle 100% pure',zh:'100% 纯精油'},
    'Дикорастущее сырьё из Абхазии':{en:'Wild-harvested raw material from Abkhazia',fr:'Matière première sauvage d’Abkhazie',zh:'阿布哈兹野生原料'},
    'Для ароматерапии и ухода':{en:'For aromatherapy and care',fr:'Pour l’aromathérapie et le soin',zh:'用于芳疗与护理'},
    '0% спирта в составе':{en:'0% alcohol',fr:'0% d’alcool',zh:'0% 酒精'},'Замена тоника и термальной воды':{en:'Replaces toner and thermal water',fr:'Remplace tonique et eau thermale',zh:'替代爽肤水与温泉水'},
    'Первичный дистиллят':{en:'Primary distillate',fr:'Distillat primaire',zh:'初级蒸馏液'},'Готовая система ухода':{en:'Complete care system',fr:'Système de soin complet',zh:'完整护理体系'},
    'Экономия при покупке набором':{en:'Save when buying a set',fr:'Économies en coffret',zh:'套装更优惠'},'Фирменная эко-упаковка':{en:'Signature eco-packaging',fr:'Éco-emballage signature',zh:'品牌环保包装'},
    'Добавить в корзину':{en:'Add to cart',fr:'Ajouter au panier',zh:'加入购物车'},'Характеристики':{en:'Specs',fr:'Caractéristiques',zh:'参数'},
    'Описание · ANRA AI':{en:'Description · ANRA AI',fr:'Description · ANRA AI',zh:'描述 · ANRA AI'},
    'Что говорят о товаре':{en:'What people say',fr:'Ce qu’on en dit',zh:'用户评价'},'Отзывы покупателей':{en:'Customer reviews',fr:'Avis clients',zh:'顾客评价'},
    'Оставить отзыв':{en:'Write a review',fr:'Laisser un avis',zh:'写评价'},'покупка подтверждена':{en:'verified purchase',fr:'achat vérifié',zh:'已验证购买'},
    '✓ покупка подтверждена':{en:'✓ verified purchase',fr:'✓ achat vérifié',zh:'✓ 已验证购买'},
    'Июнь 2026':{en:'June 2026',fr:'Juin 2026',zh:'2026年6月'},'Май 2026':{en:'May 2026',fr:'Mai 2026',zh:'2026年5月'},'Апрель 2026':{en:'April 2026',fr:'Avril 2026',zh:'2026年4月'},
    'Состав действительно чистый, кожа стала мягче уже через неделю. Аромат натуральный, ненавязчивый.':{en:'The formula really is clean, my skin felt softer within a week. Natural, subtle scent.',fr:'La formule est vraiment propre, peau plus douce en une semaine. Parfum naturel et discret.',zh:'配方确实干净，一周内肌肤更柔软。香味自然不冲。'},
    'Беру не первый раз. Качество стабильное, упаковка приятная, доставка быстрая.':{en:'Not my first order. Consistent quality, nice packaging, fast delivery.',fr:'Pas ma première commande. Qualité constante, bel emballage, livraison rapide.',zh:'不是第一次购买。质量稳定，包装精美，发货快。'},
    'Подошло чувствительной коже — никакого раздражения. Очень довольна, буду заказывать ещё.':{en:'Worked for my sensitive skin — no irritation. Very happy, will reorder.',fr:'Parfait pour ma peau sensible — aucune irritation. Très satisfaite.',zh:'适合我的敏感肌，没有刺激。非常满意，会回购。'},
    'Заметила результат быстро. Чувствуется, что продукт натуральный, без липкости.':{en:'Saw results quickly. You can tell it’s natural, no stickiness.',fr:'Résultats rapides. On sent que c’est naturel, sans coller.',zh:'见效很快，能感觉到是天然的，不黏腻。'},
    'Отличное средство по своей цене. Расход экономичный, хватает надолго.':{en:'Great value for the price. Economical, lasts a long time.',fr:'Excellent rapport qualité-prix. Économique, longue durée.',zh:'性价比很高，用量省，能用很久。'},
    'Покупала в подарок — оценили и аромат, и эффект. Рекомендую.':{en:'Bought as a gift — they loved the scent and the effect. Recommend.',fr:'Offert en cadeau — parfum et effet appréciés. Je recommande.',zh:'作为礼物购买——香味和效果都受好评。推荐。'},
    'Бесплатная доставка от 5000 ₽ · отгрузка 1–2 дня':{en:'Free delivery from 5000 ₽ · ships in 1–2 days',fr:'Livraison offerte dès 5000 ₽ · expédition 1–2 jours',zh:'满 5000 ₽ 包邮 · 1–2 天发货'},
    'Искусственный интеллект расскажет о товаре':{en:'AI will tell you about this product',fr:'L’IA vous présente le produit',zh:'AI 为您介绍这款产品'},
    /* ===== about / b2b / blog заголовки ===== */
    'О бренде':{en:'About the brand',fr:'À propos',zh:'品牌故事'},
    'Философия бренда':{en:'Brand philosophy',fr:'Philosophie de la marque',zh:'品牌理念'},
    'Лаборатория и качество':{en:'Lab & quality',fr:'Laboratoire & qualité',zh:'实验室与品质'},
    'Слово основателей':{en:'A word from the founders',fr:'Le mot des fondateurs',zh:'创始人寄语'},
    'Опт и B2B':{en:'Wholesale & B2B',fr:'Gros & B2B',zh:'批发与 B2B'},
    'Как мы работаем':{en:'How we work',fr:'Comment nous travaillons',zh:'合作流程'},
    'Производство':{en:'Production',fr:'Production',zh:'生产'},
    'Блог ANRA':{en:'ANRA Journal',fr:'Journal ANRA',zh:'ANRA 博客'},
    'Сертификаты':{en:'Certificates',fr:'Certificats',zh:'证书'},
    'Сертификация и качество':{en:'Certification & quality',fr:'Certification & qualité',zh:'认证与质量'},
    'Контрактное производство и СТМ':{en:'Contract manufacturing & private label',fr:'Production à façon & MDD',zh:'代工生产与自有品牌'},
    /* ===== USP / trust ===== */
    '100% натурально':{en:'100% natural',fr:'100% naturel',zh:'100% 天然'},
    'дикоросы Абхазии':{en:'wild-harvested in Abkhazia',fr:'récolte sauvage d’Abkhazie',zh:'阿布哈兹野生采集'},
    'Своя лаборатория':{en:'Own laboratory',fr:'Laboratoire propre',zh:'自有实验室'},
    'контроль качества':{en:'quality control',fr:'contrôle qualité',zh:'品质把控'},
    'Доставка от 1–2 дней':{en:'Ships in 1–2 days',fr:'Expédition 1–2 jours',zh:'1–2 天发货'},
    'РФ, ЕАЭС и Китай':{en:'RF, EAEU & China',fr:'RF, UEEA et Chine',zh:'俄、欧亚联盟及中国'},
    'Подарок к заказу':{en:'Gift with order',fr:'Cadeau offert',zh:'订单赠礼'},
    'от 3400 ₽':{en:'from 3400 ₽',fr:'dès 3400 ₽',zh:'满 3400 ₽'},
    /* ===== hero ===== */
    'Натуральная косметика · Абхазия':{en:'Natural cosmetics · Abkhazia',fr:'Cosmétiques naturels · Abkhazie',zh:'天然化妆品 · 阿布哈兹'},
    'Живая косметика из\u00a0сердца Абхазии':{en:'Living cosmetics from the\u00a0heart of Abkhazia',fr:'Cosmétiques vivants du\u00a0cœur de l’Abkhazie',zh:'源自阿布哈兹腹地的鲜活化妆品'},
    'Чистота растений в каждой капле — для красоты и здоровья.':{en:'The purity of plants in every drop — for beauty and health.',fr:'La pureté des plantes dans chaque goutte — pour la beauté et la santé.',zh:'每一滴都凝聚植物的纯净——为美丽与健康。'},
    'Живая косметика, эфирные масла и\u00a0гидролаты из\u00a0сердца Абхазии':{en:'Living cosmetics, essential oils and\u00a0hydrolates from the\u00a0heart of Abkhazia',fr:'Cosmétiques vivants, huiles essentielles et\u00a0hydrolats du\u00a0cœur de l’Abkhazie',zh:'源自阿布哈兹腹地的鲜活化妆品、精油与纯露'},
    'Бережно сохраняем силу дикой природы и абсолютную чистоту растений в каждой капле — для вашей красоты и здоровья.':{en:'We carefully preserve the power of wild nature and the absolute purity of plants in every drop — for your beauty and health.',fr:'Nous préservons la force de la nature sauvage et la pureté des plantes dans chaque goutte — pour votre beauté et votre santé.',zh:'我们用心保留野生自然的力量与植物的纯净于每一滴——为您的美丽与健康。'},
    '100% дикоросы Абхазии':{en:'100% wild-harvested in Abkhazia',fr:'100% sauvage d’Abkhazie',zh:'100% 阿布哈兹野生采集'},
    'Без спирта и парабенов':{en:'No alcohol or parabens',fr:'Sans alcool ni parabènes',zh:'无酒精与防腐剂'},
    'Своя лаборатория':{en:'Own laboratory',fr:'Laboratoire propre',zh:'自有实验室'},
  };
  /* суффиксы со счётчиками — заменяются как подстроки */
  const WORDS = {
    en:[['отзывов','reviews'],['отзыва','reviews'],['отзыв','review'],['товаров','products'],['товара','products'],['мин чтения','min read'],['Блог ANRA','ANRA Journal'],['Все права защищены','All rights reserved'],['Ничего не найдено по запросу','No results for'],['чтения',''],['шт.','pcs']],
    fr:[['отзывов','avis'],['отзыва','avis'],['отзыв','avis'],['товаров','produits'],['товара','produits'],['мин чтения','min de lecture'],['Блог ANRA','Journal ANRA'],['Все права защищены','Tous droits réservés'],['Ничего не найдено по запросу','Aucun résultat pour'],['чтения',''],['шт.','pcs']],
    zh:[['отзывов','条评价'],['отзыва','条评价'],['отзыв','条评价'],['товаров','件商品'],['товара','件商品'],['мин чтения','分钟阅读'],['Блог ANRA','ANRA 博客'],['Все права защищены','版权所有'],['Ничего не найдено по запросу','未找到结果'],['чтения',''],['шт.','件']],
  };

  let CUR = 'ru';
  try{ CUR = localStorage.getItem('anra_lang') || 'ru'; }catch(e){}
  const ORIG = new WeakMap();

  function trNode(node, lang){
    let base;
    if(ORIG.has(node)) base = ORIG.get(node);
    else { base = node.nodeValue; if(base && base.trim()) ORIG.set(node, base); }
    if(base==null || !base.trim()) return;
    if(lang==='ru'){ node.nodeValue = base; return; }
    const key = base.trim();
    const d = DICT[key];
    if(d && d[lang]){ node.nodeValue = base.replace(key, d[lang]); return; }
    // суффиксы-счётчики
    const wm = WORDS[lang];
    if(wm){
      let out = base, hit=false;
      wm.forEach(([ru,tr])=>{ if(out.indexOf(ru)>=0){ out=out.split(ru).join(tr); hit=true; } });
      if(hit) node.nodeValue = out;
    }
  }
  function trAttr(el, lang){
    if(el.hasAttribute('placeholder')){
      let base = el.__phOrig != null ? el.__phOrig : el.getAttribute('placeholder');
      if(el.__phOrig==null) el.__phOrig = base;
      const d=DICT[(base||'').trim()];
      el.setAttribute('placeholder', lang==='ru'?base:((d&&d[lang])||base));
    }
  }
  function trTree(root, lang){
    if(root.nodeType===3){ trNode(root, lang); return; }
    if(root.nodeType!==1) return;
    if(root.closest && root.closest('.ai-content, #pDescContent, .spec-table')) {/* AI/спеки не трогаем построчно */}
    const w=document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const list=[]; while(w.nextNode()) list.push(w.currentNode);
    list.forEach(n=>trNode(n, lang));
    if(root.hasAttribute && root.hasAttribute('placeholder')) trAttr(root, lang);
    root.querySelectorAll && root.querySelectorAll('[placeholder]').forEach(el=>trAttr(el, lang));
  }

  function setLang(lang){
    CUR = lang;
    try{ localStorage.setItem('anra_lang', lang); }catch(e){}
    document.documentElement.lang = lang;
    trTree(document.body, lang);
  }
  window.ANRA_setLang = setLang;
  window.ANRA_getLang = ()=>CUR;

  // живой перевод динамически добавленных узлов
  const mo = new MutationObserver(muts=>{
    if(CUR==='ru') return;
    muts.forEach(m=>m.addedNodes.forEach(n=>{
      if(n.nodeType===1) trTree(n, CUR);
      else if(n.nodeType===3) trNode(n, CUR);
    }));
  });

  function boot(){
    mo.observe(document.body, {childList:true, subtree:true});
    if(CUR!=='ru') trTree(document.body, CUR);
    // отметить активный язык в меню + код в шапке
    const cur=document.getElementById('langCur');
    if(cur) cur.childNodes[0].nodeValue = CUR.toUpperCase()+' ';
    document.querySelectorAll('.lang-menu button').forEach(b=>{
      b.classList.toggle('active', b.dataset.lang===CUR);
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
