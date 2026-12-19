-- Первые 100 товаров публичного каталога Lumin в порядке витрины.
-- https://lumin-shop-dusky.vercel.app/catalog/
-- Данные предназначены для разработки и тестирования.
BEGIN;
SET LOCAL client_encoding = 'UTF8';

INSERT INTO brands (slug, name) VALUES
    ('afnan', 'Afnan'),
    ('chanel', 'Chanel'),
    ('french-avenue', 'French Avenue'),
    ('jean-paul-gaultier', 'Jean Paul Gaultier'),
    ('kilian', 'Kilian'),
    ('lattafa-perfumes', 'Lattafa Perfumes'),
    ('louis-vuitton', 'Louis Vuitton'),
    ('parfums-de-marly', 'Parfums de Marly'),
    ('rasasi', 'Rasasi'),
    ('tom-ford', 'Tom Ford'),
    ('xerjoff', 'Xerjoff'),
    ('yves-saint-laurent', 'Yves Saint Laurent')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO notes (slug, name) VALUES
    ('акигалавуд', 'Акигалавуд'),
    ('аккорд-яблочного-кальяна', 'Аккорд яблочного кальяна'),
    ('альдегиды', 'Альдегиды'),
    ('амбра', 'Амбра'),
    ('амбровое-дерево', 'Амбровое дерево'),
    ('амброксан', 'Амброксан'),
    ('амброфикс', 'Амброфикс'),
    ('ананас', 'Ананас'),
    ('апельсин', 'Апельсин'),
    ('апельсиновыи-цвет', 'Апельсиновый цвет'),
    ('арбуз', 'Арбуз'),
    ('ароматические-специи', 'Ароматические специи'),
    ('бадьян', 'Бадьян'),
    ('банан', 'Банан'),
    ('бархатцы', 'Бархатцы'),
    ('белые-цветы', 'Белые цветы'),
    ('белыи-мускус', 'Белый мускус'),
    ('белыи-шоколад', 'Белый шоколад'),
    ('бензоин', 'Бензоин'),
    ('бергамот', 'Бергамот'),
    ('бере-за', 'Берёза'),
    ('благовония', 'Благовония'),
    ('бобы-тонка', 'Бобы тонка'),
    ('бурбонская-ваниль', 'Бурбонская ваниль'),
    ('ваниль', 'Ваниль'),
    ('ванильная-орхидея', 'Ванильная орхидея'),
    ('ветивер', 'Ветивер'),
    ('взбитые-сливки', 'Взбитые сливки'),
    ('виргинскии-кедр', 'Виргинский кедр'),
    ('вишня', 'Вишня'),
    ('водяная-лилия', 'Водяная лилия'),
    ('восточные-ноты', 'Восточные ноты'),
    ('гардения', 'Гардения'),
    ('гваяковое-дерево', 'Гваяковое дерево'),
    ('гедион', 'Гедион'),
    ('гелиотроп', 'Гелиотроп'),
    ('герань', 'Герань'),
    ('греи-пфрут', 'Грейпфрут'),
    ('груша', 'Груша'),
    ('давана', 'Давана'),
    ('дамасская-роза', 'Дамасская роза'),
    ('древесные-ноты', 'Древесные ноты'),
    ('дуб', 'Дуб'),
    ('дубовыи-мох', 'Дубовый мох'),
    ('дульсе-де-лече', 'Дульсе-де-лече'),
    ('душистыи-перец', 'Душистый перец'),
    ('дыня', 'Дыня'),
    ('жасмин', 'Жасмин'),
    ('жасмин-самбак', 'Жасмин самбак'),
    ('замша', 'Замша'),
    ('засахаренныи-миндаль', 'Засахаренный миндаль'),
    ('зеле-ные-пачули', 'Зелёные пачули'),
    ('зеле-ныи-мандарин', 'Зелёный мандарин'),
    ('иланг-иланг', 'Иланг-иланг'),
    ('имбирь', 'Имбирь'),
    ('инжир', 'Инжир'),
    ('ирис', 'Ирис'),
    ('итальянскии-лимон', 'Итальянский лимон'),
    ('итальянскии-мандарин', 'Итальянский мандарин'),
    ('какао', 'Какао'),
    ('калабрии-скии-бергамот', 'Калабрийский бергамот'),
    ('капля-росы', 'Капля росы'),
    ('карамель', 'Карамель'),
    ('кардамон', 'Кардамон'),
    ('кашемировое-дерево', 'Кашемировое дерево'),
    ('кашмеран', 'Кашмеран'),
    ('каштан', 'Каштан'),
    ('кедр', 'Кедр'),
    ('кипарис', 'Кипарис'),
    ('китаи-скии-че-рныи-чаи', 'Китайский чёрный чай'),
    ('клубника', 'Клубника'),
    ('кожа', 'Кожа'),
    ('кокос', 'Кокос'),
    ('кокосовая-вода', 'Кокосовая вода'),
    ('коньяк', 'Коньяк'),
    ('корень-ириса', 'Корень ириса'),
    ('кориандр', 'Кориандр'),
    ('корица', 'Корица'),
    ('кофе', 'Кофе'),
    ('красныи-апельсин', 'Красный апельсин'),
    ('лабданум', 'Лабданум'),
    ('лаванда', 'Лаванда'),
    ('ладан', 'Ладан'),
    ('лаи-м', 'Лайм'),
    ('лакрица', 'Лакрица'),
    ('лактоны', 'Лактоны'),
    ('ландыш', 'Ландыш'),
    ('лимон', 'Лимон'),
    ('лимонныи-пирог-с-меренгои', 'Лимонный пирог с меренгой'),
    ('листья-че-рнои-смородины', 'Листья чёрной смородины'),
    ('лотос', 'Лотос'),
    ('магнолия', 'Магнолия'),
    ('магониаль', 'Магониаль'),
    ('малина', 'Малина'),
    ('манго', 'Манго'),
    ('мандарин', 'Мандарин'),
    ('маракуи-я', 'Маракуйя'),
    ('маршмэллоу', 'Маршмэллоу'),
    ('ме-д', 'Мёд'),
    ('мимоза', 'Мимоза'),
    ('миндаль', 'Миндаль'),
    ('мирабель', 'Мирабель'),
    ('мирра', 'Мирра'),
    ('мистикаль', 'Мистикаль'),
    ('молоко', 'Молоко'),
    ('морская-соль', 'Морская соль'),
    ('морские-ноты', 'Морские ноты'),
    ('мох', 'Мох'),
    ('мускатныи-орех', 'Мускатный орех'),
    ('мускатныи-шалфеи', 'Мускатный шалфей'),
    ('мускус', 'Мускус'),
    ('мята', 'Мята'),
    ('нероли', 'Нероли'),
    ('нигерии-скии-имбирь', 'Нигерийский имбирь'),
    ('орхидея', 'Орхидея'),
    ('османтус', 'Османтус'),
    ('пассифлора', 'Пассифлора'),
    ('пачули', 'Пачули'),
    ('перец', 'Перец'),
    ('персик', 'Персик'),
    ('петитгреи-н', 'Петитгрейн'),
    ('печенье', 'Печенье'),
    ('пион', 'Пион'),
    ('питахаи-я', 'Питахайя'),
    ('плавучая-древесина', 'Плавучая древесина'),
    ('пралине', 'Пралине'),
    ('пряности', 'Пряности'),
    ('пряные-ноты', 'Пряные ноты'),
    ('ревень', 'Ревень'),
    ('роза', 'Роза'),
    ('розмарин', 'Розмарин'),
    ('розовыи-перец', 'Розовый перец'),
    ('сандал', 'Сандал'),
    ('сахар', 'Сахар'),
    ('серая-амбра', 'Серая амбра'),
    ('сицилии-скии-апельсин', 'Сицилийский апельсин'),
    ('сицилии-скии-бергамот', 'Сицилийский бергамот'),
    ('сладкие-ноты', 'Сладкие ноты'),
    ('сладкии-апельсин', 'Сладкий апельсин'),
    ('слива', 'Слива'),
    ('сливовыи-лике-р', 'Сливовый ликёр'),
    ('смолы', 'Смолы'),
    ('стручок-ванили', 'Стручок ванили'),
    ('сухая-древесина', 'Сухая древесина'),
    ('сухофрукты', 'Сухофрукты'),
    ('табак', 'Табак'),
    ('табачныи-лист', 'Табачный лист'),
    ('танжерин', 'Танжерин'),
    ('тубероза', 'Тубероза'),
    ('тунисскии-апельсиновыи-цвет', 'Тунисский апельсиновый цвет'),
    ('тунисскии-нероли', 'Тунисский нероли'),
    ('уд', 'Уд'),
    ('удовыи-дым', 'Удовый дым'),
    ('фиалка', 'Фиалка'),
    ('финики', 'Финики'),
    ('фисташка', 'Фисташка'),
    ('фисташковыи-крем', 'Фисташковый крем'),
    ('франжипани', 'Франжипани'),
    ('фруктовые-ноты', 'Фруктовые ноты'),
    ('фрукты', 'Фрукты'),
    ('фундук', 'Фундук'),
    ('цветочные-ноты', 'Цветочные ноты'),
    ('цветы-персика', 'Цветы персика'),
    ('цветы-табака', 'Цветы табака'),
    ('цеи-лонская-корица', 'Цейлонская корица'),
    ('цивет', 'Цивет'),
    ('цикламен', 'Цикламен'),
    ('цитрон', 'Цитрон'),
    ('цитрусы', 'Цитрусы'),
    ('цукаты', 'Цукаты'),
    ('чаи-рои-буш', 'Чай ройбуш'),
    ('че-рная-смородина', 'Чёрная смородина'),
    ('че-рныи-перец', 'Чёрный перец'),
    ('че-рныи-чаи', 'Чёрный чай'),
    ('шалфеи', 'Шалфей'),
    ('шампанское', 'Шампанское'),
    ('шафран', 'Шафран'),
    ('шипучие-клубничные-конфеты', 'Шипучие клубничные конфеты'),
    ('элеми', 'Элеми'),
    ('яблоко', 'Яблоко'),
    ('ягоды-можжевельника', 'Ягоды можжевельника')
ON CONFLICT (slug) DO NOTHING;

CREATE TEMP TABLE seed_catalog_products ON COMMIT DROP AS
SELECT * FROM jsonb_to_recordset($lumin_catalog$[
    {
      "slug":"warehouse-224d0e8482085173","brand_slug":"french-avenue","name":"Liquid Brun","audience":null,"type_label":"Парфюмерная вода","seo_title":"FRENCH AVENUE Liquid Brun","seo_description":null,"sort_position":0,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/94713.jpg"],
      "note_slugs":["корица","апельсиновыи-цвет","кардамон","бергамот","бурбонская-ваниль","элеми","пралине","амброксан","мускус","гваяковое-дерево"],
      "variants":[
        {"sku":"wh-6f956e3a3d813268","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":339500,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-86dd177fbaef63c4","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":339500,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-a2a466549486e936","label":"5 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":5,"price_minor":74100,"availability":"unknown","position":2,"preview_position":null},
        {"sku":"wh-7be94d015b77e498","label":"2 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":2,"price_minor":36300,"availability":"unknown","position":3,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-4fc9b1627e61e307","brand_slug":"lattafa-perfumes","name":"Khamrah","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Khamrah","seo_description":null,"sort_position":1,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/75805.jpg"],
      "note_slugs":["корица","мускатныи-орех","бергамот","финики","пралине","тубероза","магониаль","ваниль","бобы-тонка","амбровое-дерево","мирра","бензоин","акигалавуд"],
      "variants":[
        {"sku":"wh-6e98b525a81a5413","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":306800,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-bc9d3b0c45ba0c83","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":306800,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-47736a7f3525da55","label":"5 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":5,"price_minor":46500,"availability":"unknown","position":2,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-a5ae05290e232fc6","brand_slug":"afnan","name":"Supremacy Collector'S Edition","audience":null,"type_label":"Парфюмерная вода","seo_title":"AFNAN Supremacy Collector'S Edition","seo_description":null,"sort_position":2,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/98689.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-3021a98abdc40370","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":428400,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-66c3bb1cc5ae291b","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":428400,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-de95353e40db83f8","label":"2 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":2,"price_minor":36300,"availability":"unknown","position":2,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-46ad20ea4e4b9e63","brand_slug":"louis-vuitton","name":"Imagination","audience":"men","type_label":"Парфюмерная вода","seo_title":"LOUIS VUITTON Imagination","seo_description":null,"sort_position":3,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/67370.jpg"],
      "note_slugs":["цитрон","калабрии-скии-бергамот","сицилии-скии-апельсин","тунисскии-нероли","нигерии-скии-имбирь","цеи-лонская-корица","китаи-скии-че-рныи-чаи","амброксан","гваяковое-дерево","ладан"],
      "variants":[
        {"sku":"wh-244abe2db98045ed","label":"200 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":200,"price_minor":6380200,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-949e9745523c2c6e","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":4165300,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-86d69a9e1dbdedb2","label":"200 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":200,"price_minor":6654500,"availability":"unknown","position":2,"preview_position":null},
        {"sku":"wh-ea219d9bf0cfbfd3","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":4216200,"availability":"unknown","position":3,"preview_position":null},
        {"sku":"wh-a448624da2bfc9e8","label":"5 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":5,"price_minor":199300,"availability":"unknown","position":4,"preview_position":null},
        {"sku":"wh-c0d43f37aee2a918","label":"2 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":2,"price_minor":99800,"availability":"unknown","position":5,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-74ce58ac5baeb5fd","brand_slug":"jean-paul-gaultier","name":"Le Male Le Parfum","audience":"men","type_label":"Парфюмерная вода","seo_title":"JEAN PAUL GAULTIER Le Male Le Parfum","seo_description":null,"sort_position":4,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/61856.jpg"],
      "note_slugs":["кардамон","лаванда","ирис","ваниль","восточные-ноты","древесные-ноты"],
      "variants":[
        {"sku":"wh-3cbed41319d26bbf","label":"125 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":125,"price_minor":995800,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-605c358552c13798","label":"75 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":75,"price_minor":701800,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-f0a6140152c67b84","label":"125 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":125,"price_minor":927100,"availability":"unknown","position":2,"preview_position":null},
        {"sku":"wh-ee84a9a9fed60b82","label":"5 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":5,"price_minor":99800,"availability":"unknown","position":3,"preview_position":null},
        {"sku":"wh-17c2bace0ec8c384","label":"2 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":2,"price_minor":42300,"availability":"unknown","position":4,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-fb22eb1221fb69dc","brand_slug":"lattafa-perfumes","name":"Khamrah Qahwa","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Khamrah Qahwa","seo_description":null,"sort_position":5,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/88175.jpg"],
      "note_slugs":["корица","кардамон","имбирь","пралине","цукаты","белые-цветы","ваниль","кофе","бобы-тонка","бензоин","мускус"],
      "variants":[
        {"sku":"wh-b94b6564e47adc23","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":288300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-1882b9657664c6fa","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":301600,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-de28d1447d1ad351","brand_slug":"french-avenue","name":"Vulcan Feu","audience":null,"type_label":"Парфюмерная вода","seo_title":"FRENCH AVENUE Vulcan Feu","seo_description":null,"sort_position":6,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/105520.jpg"],
      "note_slugs":["манго","лимон","имбирь","ревень","розовыи-перец","жасмин","фиалка","пралине","бобы-тонка","кедр","серая-амбра","мох"],
      "variants":[
        {"sku":"wh-7d5023e01b4d229d","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":329200,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-3e6408301b069b2c","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":329200,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-886dca45cc63fa5b","brand_slug":"xerjoff","name":"Xj 1861 Naxos","audience":null,"type_label":"Парфюмерная вода","seo_title":"XERJOFF Xj 1861 Naxos","seo_description":null,"sort_position":7,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/30529.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-5637dc7682d72410","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":1288600,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-536a045c0674c976","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":1305500,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-118f6b7faeac1d8d","label":"5 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":5,"price_minor":140700,"availability":"unknown","position":2,"preview_position":null},
        {"sku":"wh-43cf65f51467e0f6","label":"2 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":2,"price_minor":52500,"availability":"unknown","position":3,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-619d69b591a1b5bc","brand_slug":"rasasi","name":"Hawas Ice","audience":null,"type_label":"Парфюмерная вода","seo_title":"RASASI Hawas Ice","seo_description":null,"sort_position":8,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/89050.jpg"],
      "note_slugs":["яблоко","итальянскии-лимон","сицилии-скии-бергамот","бадьян","слива","апельсиновыи-цвет","кардамон","мускус","амбра","плавучая-древесина","мох"],
      "variants":[
        {"sku":"wh-7df400732d45d628","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":418200,"availability":"unknown","position":0,"preview_position":0}
      ]
    },
    {
      "slug":"warehouse-f4319091b0ef8e37","brand_slug":"jean-paul-gaultier","name":"Le Elixir","audience":"men","type_label":"Духи (Parfum)","seo_title":"JEAN PAUL GAULTIER Le Elixir","seo_description":null,"sort_position":9,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/81642.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-e3150d89b284d933","label":"200 мл","type_label":"Духи (Parfum)","format_label":"Флакон","volume_ml":200,"price_minor":1746300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-7caf89b5dd0701a9","label":"125 мл","type_label":"Духи (Parfum)","format_label":"Флакон","volume_ml":125,"price_minor":1027700,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-9e2ac8c0a0d23875","label":"125 мл · тестер","type_label":"Духи (Parfum)","format_label":"Тестер","volume_ml":125,"price_minor":919800,"availability":"unknown","position":2,"preview_position":null},
        {"sku":"wh-3ea13f2f630d5fe6","label":"5 мл · отливант","type_label":"Духи (Parfum)","format_label":"Отливант","volume_ml":5,"price_minor":121300,"availability":"unknown","position":3,"preview_position":null},
        {"sku":"wh-166736cde7d206ee","label":"2 мл · отливант","type_label":"Духи (Parfum)","format_label":"Отливант","volume_ml":2,"price_minor":50200,"availability":"unknown","position":4,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-110d5ca81b21f8df","brand_slug":"kilian","name":"Angels’ Share","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"KILIAN Angels’ Share","seo_description":null,"sort_position":10,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/62615.jpg"],
      "note_slugs":["коньяк","корица","бобы-тонка","дуб","гедион","ваниль","пралине","сандал","засахаренныи-миндаль"],
      "variants":[
        {"sku":"wh-97f4c99e47530af3","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":2248300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-ffadf4cb345463ce","label":"50 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":50,"price_minor":1646100,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-5f18a101845131ca","label":"30 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":30,"price_minor":1187700,"availability":"unknown","position":2,"preview_position":null},
        {"sku":"wh-99a0d3a8483c3571","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":2392600,"availability":"unknown","position":3,"preview_position":null},
        {"sku":"wh-50c237ddecdae2f5","label":"50 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":50,"price_minor":1519500,"availability":"unknown","position":4,"preview_position":null},
        {"sku":"wh-dfeb4a4c4ca74000","label":"30 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":30,"price_minor":1477300,"availability":"unknown","position":5,"preview_position":null},
        {"sku":"wh-aaebc1d3c35f5a76","label":"5 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":5,"price_minor":161100,"availability":"unknown","position":6,"preview_position":null},
        {"sku":"wh-0caf3e7efe94eeda","label":"2 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":2,"price_minor":51400,"availability":"unknown","position":7,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-52341caebb501b75","brand_slug":"yves-saint-laurent","name":"MYSLF","audience":"men","type_label":"Парфюмерная вода","seo_title":"YVES SAINT LAURENT MYSLF","seo_description":null,"sort_position":11,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/84094.jpg"],
      "note_slugs":["калабрии-скии-бергамот","бергамот","тунисскии-апельсиновыи-цвет","амброфикс","пачули"],
      "variants":[
        {"sku":"wh-ce7b5a08ca461c5e","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":1036600,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-e3ac4f0f458ffbb1","label":"60 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":60,"price_minor":759300,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-14866e2d503ff606","label":"40 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":40,"price_minor":870700,"availability":"unknown","position":2,"preview_position":null},
        {"sku":"wh-5e6cafa97b41244f","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":1057200,"availability":"unknown","position":3,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-72693508868666ac","brand_slug":"chanel","name":"Bleu de Chanel","audience":"men","type_label":"Парфюмерная вода","seo_title":"CHANEL Bleu de Chanel","seo_description":null,"sort_position":12,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/25967.jpg"],
      "note_slugs":["греи-пфрут","лимон","мята","бергамот","розовыи-перец","альдегиды","кориандр","имбирь","жасмин","мускатныи-орех","дыня","благовония","амбра","кедр","сандал","амбровое-дерево","пачули","лабданум"],
      "variants":[
        {"sku":"wh-90d2c8104b9650ca","label":"150 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":150,"price_minor":2097800,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-7eddbe57cf0b3100","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":1646800,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-b88fc45760c0bf26","label":"50 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":50,"price_minor":1168100,"availability":"unknown","position":2,"preview_position":null},
        {"sku":"wh-776d49f291934771","label":"150 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":150,"price_minor":2182400,"availability":"unknown","position":3,"preview_position":null},
        {"sku":"wh-cf4a9eb4bcf26c0e","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":1506800,"availability":"unknown","position":4,"preview_position":null},
        {"sku":"wh-3834a51462bc5901","label":"50 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":50,"price_minor":1047400,"availability":"unknown","position":5,"preview_position":null},
        {"sku":"wh-994c4ff9829abb08","label":"5 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":5,"price_minor":99800,"availability":"unknown","position":6,"preview_position":null},
        {"sku":"wh-f676d43cea243744","label":"2 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":2,"price_minor":36300,"availability":"unknown","position":7,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-34656b1436152fff","brand_slug":"jean-paul-gaultier","name":"Le Beau Le Parfum","audience":null,"type_label":"Парфюмерная вода","seo_title":"JEAN PAUL GAULTIER Le Beau Le Parfum","seo_description":null,"sort_position":13,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/72158.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-8ff2306274d00e3e","label":"125 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":125,"price_minor":1217200,"availability":"unknown","position":0,"preview_position":0}
      ]
    },
    {
      "slug":"warehouse-63e75988f8ccc054","brand_slug":"tom-ford","name":"Tobacco Vanille","audience":"women","type_label":"Парфюмерная вода","seo_title":"TOM FORD Tobacco Vanille","seo_description":null,"sort_position":14,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/1825.jpg"],
      "note_slugs":["табачныи-лист","пряные-ноты","ваниль","какао","бобы-тонка","цветы-табака","сухофрукты","древесные-ноты"],
      "variants":[
        {"sku":"wh-adfe5c66e1ce0746","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":2377300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-ca840bfd46ace53f","label":"50 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":50,"price_minor":2003700,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-52ab2e048e91bcc0","label":"30 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":30,"price_minor":1486100,"availability":"unknown","position":2,"preview_position":null},
        {"sku":"wh-c41cec274a773563","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":2464700,"availability":"unknown","position":3,"preview_position":null},
        {"sku":"wh-1571cf1b7280fe98","label":"50 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":50,"price_minor":1550900,"availability":"unknown","position":4,"preview_position":null},
        {"sku":"wh-9480483d58a3fce0","label":"30 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":30,"price_minor":1806100,"availability":"unknown","position":5,"preview_position":null},
        {"sku":"wh-3536693a628e1bf5","label":"5 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":5,"price_minor":110000,"availability":"unknown","position":6,"preview_position":null},
        {"sku":"wh-ca8340131ebb7820","label":"2 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":2,"price_minor":42200,"availability":"unknown","position":7,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-5c2ef465c300d118","brand_slug":"parfums-de-marly","name":"Althair","audience":"men","type_label":"Парфюмерная вода","seo_title":"PARFUMS DE MARLY Althair","seo_description":null,"sort_position":15,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/84109.jpg"],
      "note_slugs":["корица","апельсиновыи-цвет","кардамон","бергамот","бурбонская-ваниль","элеми","пралине","мускус","амброксан","бобы-тонка","гваяковое-дерево","засахаренныи-миндаль"],
      "variants":[
        {"sku":"wh-8e0c0200320f0891","label":"200 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":200,"price_minor":3555800,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-764d181b5addf182","label":"125 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":125,"price_minor":1956700,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-915f461ee45a5e47","label":"200 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":200,"price_minor":3555800,"availability":"unknown","position":2,"preview_position":null},
        {"sku":"wh-c95552e9a472b400","label":"125 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":125,"price_minor":1936900,"availability":"unknown","position":3,"preview_position":null},
        {"sku":"wh-44df8811904a3609","label":"5 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":5,"price_minor":149800,"availability":"unknown","position":4,"preview_position":null},
        {"sku":"wh-6007f1517d135313","label":"2 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":2,"price_minor":74800,"availability":"unknown","position":5,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-01919cf7d7d07af1","brand_slug":"lattafa-perfumes","name":"Habik","audience":"men","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Habik","seo_description":null,"sort_position":16,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/110353.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-4c8f74346b6d4515","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":194300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-7c9570dcee8b2844","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":194300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-07626565accd1300","brand_slug":"lattafa-perfumes","name":"Musamam","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Musamam","seo_description":null,"sort_position":17,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/84720.jpg"],
      "note_slugs":["шафран","итальянскии-мандарин","лаванда","амбровое-дерево","виргинскии-кедр","герань","акигалавуд","благовония","лабданум"],
      "variants":[
        {"sku":"wh-19f428d582c7120e","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":308800,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-6415d6e288a09ef0","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":308800,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-0a7cdeb60ba2ebce","brand_slug":"lattafa-perfumes","name":"Maahir Legacy","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Maahir Legacy","seo_description":null,"sort_position":18,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/82727.jpg"],
      "note_slugs":["лаи-м","мята","греи-пфрут","лаванда","ананас","че-рныи-перец","розмарин","ягоды-можжевельника","герань","ладан","амброксан","ветивер","дубовыи-мох","бобы-тонка","кашмеран"],
      "variants":[
        {"sku":"wh-4d527c98c92db362","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":308800,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-435b0413e2866218","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":308800,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-0abed71f3a1fbb9d","brand_slug":"lattafa-perfumes","name":"King Of Arabia","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES King Of Arabia","seo_description":null,"sort_position":19,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/113195.jpg"],
      "note_slugs":["малина","бергамот","кедр","корень-ириса","османтус","кожа","пачули","ваниль"],
      "variants":[
        {"sku":"wh-69d23ba14451fc91","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":288300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-81a181c62e4bea7e","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":288300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-0c0944c7516f94a3","brand_slug":"lattafa-perfumes","name":"Victoria","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Victoria","seo_description":null,"sort_position":20,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/102906.jpg"],
      "note_slugs":["лимонныи-пирог-с-меренгои","нероли","ваниль"],
      "variants":[
        {"sku":"wh-48ab8aa17ae1ecd3","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":276100,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-9e08f9cd9b6e8496","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":276100,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-0c76f25a8c270383","brand_slug":"lattafa-perfumes","name":"Liam","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Liam","seo_description":null,"sort_position":21,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/85097.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-42dad79d71b8e9cd","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":257700,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-f85ffe16a5205268","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":257700,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-105bdd1964b287f5","brand_slug":"lattafa-perfumes","name":"Niche Emarati Vintage Castle","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Niche Emarati Vintage Castle","seo_description":null,"sort_position":22,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/99139.jpg"],
      "note_slugs":["зеле-ные-пачули","ирис","пачули","мимоза","цивет","маршмэллоу"],
      "variants":[
        {"sku":"wh-cfc8c39749c1c360","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":520500,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-87d7ac6ebe40b1a7","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":520500,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-1209ba92eec809b3","brand_slug":"lattafa-perfumes","name":"Badee al Oud Sublime","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Badee al Oud Sublime","seo_description":null,"sort_position":23,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/83309.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-edb9484897d8ed11","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":278100,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-9c4f611d3c0e6bc4","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":278100,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-13eba21937e65735","brand_slug":"lattafa-perfumes","name":"Dalal","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Dalal","seo_description":null,"sort_position":24,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/119588.jpg"],
      "note_slugs":["яблоко","мандарин","жасмин","иланг-иланг","апельсин","ваниль","мускус","дубовыи-мох"],
      "variants":[
        {"sku":"wh-8e30937478f36e7b","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":308800,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-6463d50d775f7129","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":308800,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-14cfa328f8b042ae","brand_slug":"lattafa-perfumes","name":"Qaed Al Fursan Untamed","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Qaed Al Fursan Untamed","seo_description":null,"sort_position":25,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/105383.jpg"],
      "note_slugs":["корица","мандарин","кардамон","мускатныи-орех","карамель","лаванда","мускатныи-шалфеи","герань","кипарис","амбра","кедр","ладан","ветивер","лабданум"],
      "variants":[
        {"sku":"wh-d0f8ad77d4622a6f","label":"90 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":90,"price_minor":194300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-c581e1fe72de555f","label":"90 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":90,"price_minor":194300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-1503dcb2a11576b3","brand_slug":"lattafa-perfumes","name":"Lail Maleki Moroccan Blue","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Lail Maleki Moroccan Blue","seo_description":null,"sort_position":26,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/107705.jpg"],
      "note_slugs":["ароматические-специи","цитрусы","бергамот","амбра","мускус","цветочные-ноты","сандал","уд","пачули"],
      "variants":[
        {"sku":"wh-c3a79d765ec8ccb0","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":194300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-16d46960f965e950","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":257700,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-16259b9fb2f8cb1a","brand_slug":"lattafa-perfumes","name":"Musamam White Intense","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Musamam White Intense","seo_description":null,"sort_position":27,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/85087.jpg"],
      "note_slugs":["пряности","бергамот","апельсин","кокос","иланг-иланг","амброксан","магониаль","сандал","мускус","бензоин"],
      "variants":[
        {"sku":"wh-79340439209d6f47","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":359900,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-b4ae17c1f71bf8c6","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":359900,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-17d62b6641885bca","brand_slug":"lattafa-perfumes","name":"Muna","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Muna","seo_description":null,"sort_position":28,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/89897.jpg"],
      "note_slugs":["арбуз","клубника","дамасская-роза","цикламен","пион","магнолия","древесные-ноты","мускус"],
      "variants":[
        {"sku":"wh-181ae37dcc380114","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":349800,"availability":"unknown","position":0,"preview_position":0}
      ]
    },
    {
      "slug":"warehouse-17d6d8d002936dc3","brand_slug":"lattafa-perfumes","name":"Yara Candy","audience":"women","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Yara Candy","seo_description":null,"sort_position":29,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/95752.jpg"],
      "note_slugs":["че-рная-смородина","зеле-ныи-мандарин","шипучие-клубничные-конфеты","гардения","ваниль","мускус","амбра","сандал"],
      "variants":[
        {"sku":"wh-867ec13af3f5142c","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":214700,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-f1b157544360674c","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":214700,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-2b521b9e8e10bba1","label":"5 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":5,"price_minor":36300,"availability":"unknown","position":2,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-17fe6428e90979e0","brand_slug":"lattafa-perfumes","name":"Atheeri","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Atheeri","seo_description":null,"sort_position":30,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/105152.jpg"],
      "note_slugs":["пассифлора","капля-росы","орхидея","жасмин","ваниль","амбровое-дерево"],
      "variants":[
        {"sku":"wh-542c5c50b47048f3","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":278100,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-117ec1aa003ebe77","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":278100,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-185289c2b1fc5135","brand_slug":"lattafa-perfumes","name":"Emaan","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Emaan","seo_description":null,"sort_position":31,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/85091.jpg"],
      "note_slugs":["апельсиновыи-цвет","че-рная-смородина","бергамот","тубероза","жасмин","бархатцы","мускус","ваниль","кедр","пачули"],
      "variants":[
        {"sku":"wh-972f01e3be0ceaa7","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":194300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-ef6fc0bb962d6b92","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":199400,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-1893970c4ae7b31f","brand_slug":"lattafa-perfumes","name":"Ramz Lattafa Gold","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Ramz Lattafa Gold","seo_description":null,"sort_position":32,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/70368.jpg"],
      "note_slugs":["яблоко","персик","че-рная-смородина","груша","сладкии-апельсин","роза","жасмин-самбак","апельсиновыи-цвет","сандал","белыи-мускус","пачули","ваниль"],
      "variants":[
        {"sku":"wh-a0e0ab5ae9fe0668","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":194300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-212b4a7141e0e672","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":194300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-1c85cd0dc437a236","brand_slug":"lattafa-perfumes","name":"Ajwad","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Ajwad","seo_description":null,"sort_position":33,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/75099.jpg"],
      "note_slugs":["фруктовые-ноты","роза","жасмин","ваниль","мускус","амбра","кедр"],
      "variants":[
        {"sku":"wh-e210bb428986a731","label":"60 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":60,"price_minor":257700,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-6c492c3404a59a09","label":"60 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":60,"price_minor":257700,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-1e99dbc4eaac5a12","brand_slug":"lattafa-perfumes","name":"Niche Emarati Mughal Fort","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Niche Emarati Mughal Fort","seo_description":null,"sort_position":34,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/95456.jpg"],
      "note_slugs":["кардамон","душистыи-перец","карамель","кедр","мускус","ваниль","амбра"],
      "variants":[
        {"sku":"wh-42739f48c82bc378","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":520500,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-b3fa016acb275a75","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":520500,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-1f00c2f8f05cf429","brand_slug":"lattafa-perfumes","name":"Teriaq Intense","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Teriaq Intense","seo_description":null,"sort_position":35,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/99586.jpg"],
      "note_slugs":["шафран","бергамот","сливовыи-лике-р","корица","амбра","бобы-тонка","бензоин"],
      "variants":[
        {"sku":"wh-2f3bee5dab67b9f2","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":308800,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-66d72870f61d44e1","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":308800,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-242970bad0248262","brand_slug":"lattafa-perfumes","name":"Eclaire Pistache","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Eclaire Pistache","seo_description":null,"sort_position":36,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/113777.jpg"],
      "note_slugs":["фисташковыи-крем","фисташка","взбитые-сливки","какао","кокос","ваниль","молоко","мускус"],
      "variants":[
        {"sku":"wh-dc0dfa6bb9e7a2f3","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":225000,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-822b21b7de568466","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":225000,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-9a63745896fc7995","label":"5 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":5,"price_minor":74100,"availability":"unknown","position":2,"preview_position":null},
        {"sku":"wh-4d4e704809502c47","label":"2 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":2,"price_minor":41400,"availability":"unknown","position":3,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-286e7772c8ad5550","brand_slug":"lattafa-perfumes","name":"Art of Arabia II","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Art of Arabia II","seo_description":null,"sort_position":37,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/92424.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-7df5297cdc3af573","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":469300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-c5467ced2201cfbc","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":469300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-28b66129de6633f7","brand_slug":"lattafa-perfumes","name":"Liam Blue Shine","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Liam Blue Shine","seo_description":null,"sort_position":38,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/85096.jpg"],
      "note_slugs":["бергамот","розмарин","перец","морские-ноты","фиалка","мускус","амбра","пачули"],
      "variants":[
        {"sku":"wh-88164fcb513878b8","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":257700,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-3d04ed7a60006825","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":257700,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-2905f9f6db5af950","brand_slug":"lattafa-perfumes","name":"Art of Arabia III","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Art of Arabia III","seo_description":null,"sort_position":39,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/92425.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-93cf602710561a19","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":393700,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-510950d5b6ab6b40","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":393700,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-298b41a7c6733ed4","brand_slug":"lattafa-perfumes","name":"Confidential Private Gold","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Confidential Private Gold","seo_description":null,"sort_position":40,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/84305.jpg"],
      "note_slugs":["персик","маракуи-я","груша","малина","листья-че-рнои-смородины","ландыш","мускус","ваниль","сандал","пачули","гелиотроп"],
      "variants":[
        {"sku":"wh-69d263a7d2007dc1","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":194300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-d05c77301728eba9","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":194300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-29c279bf2ff4e846","brand_slug":"lattafa-perfumes","name":"Musamam Black Intense","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Musamam Black Intense","seo_description":null,"sort_position":41,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/119987.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-06b321f4463beb79","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":339500,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-4f0d6a51429b44b2","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":339500,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-3a75b045a79d2783","label":"5 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":5,"price_minor":74100,"availability":"unknown","position":2,"preview_position":null},
        {"sku":"wh-e13536f455ec1787","label":"2 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":2,"price_minor":41400,"availability":"unknown","position":3,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-2a70bc3e3881c230","brand_slug":"lattafa-perfumes","name":"Al Dur Al Maknoon Silver","audience":"men","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Al Dur Al Maknoon Silver","seo_description":null,"sort_position":42,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/25890.jpg"],
      "note_slugs":["ананас","бергамот","яблоко","бере-за","пачули","жасмин","кожа","дубовыи-мох","мускус","амбра"],
      "variants":[
        {"sku":"wh-163cd41aac33ec30","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":194300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-948dd7ff1776d1b4","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":194300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-2a9dbfa6fce651e7","brand_slug":"lattafa-perfumes","name":"Raghba","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Raghba","seo_description":null,"sort_position":43,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/25807.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-a578d9a0536a4977","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":204500,"availability":"unknown","position":0,"preview_position":0}
      ]
    },
    {
      "slug":"warehouse-2aaa303d78e2ffc9","brand_slug":"lattafa-perfumes","name":"Angham","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Angham","seo_description":null,"sort_position":44,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/96768.jpg"],
      "note_slugs":["имбирь","мандарин","розовыи-перец","лаванда","пралине","какао","жасмин","ваниль","амбра","мускус"],
      "variants":[
        {"sku":"wh-2ffa01e26c80c1d9","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":222900,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-bb7c23fd056eaa93","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":222900,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-2fe496cc7fe6877f","brand_slug":"lattafa-perfumes","name":"Eclaire","audience":"women","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Eclaire","seo_description":null,"sort_position":45,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/93628.jpg"],
      "note_slugs":["карамель","молоко","сахар","ме-д","белые-цветы","ваниль","пралине","мускус"],
      "variants":[
        {"sku":"wh-34d2194fcecd49fd","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":306800,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-bcd189148b586f1e","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":306800,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-32472e11b2e60896","brand_slug":"lattafa-perfumes","name":"Eclaire Banoffi","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Eclaire Banoffi","seo_description":null,"sort_position":46,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/113778.jpg"],
      "note_slugs":["банан","дульсе-де-лече","ваниль","взбитые-сливки","печенье","пралине","мускус"],
      "variants":[
        {"sku":"wh-2ae816fd4f394bf9","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":225000,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-8b3355eb9c5ec186","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":225000,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-1eeb0fc9cb70bf2f","label":"5 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":5,"price_minor":74100,"availability":"unknown","position":2,"preview_position":null},
        {"sku":"wh-ba91215b552186e7","label":"2 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":2,"price_minor":31200,"availability":"unknown","position":3,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-33f6f308fd84fe08","brand_slug":"lattafa-perfumes","name":"Atlas Glacial Valley","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Atlas Glacial Valley","seo_description":null,"sort_position":47,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/143900.jpg"],
      "note_slugs":["мята","инжир","ананас","жасмин","морская-соль","пачули","мускус","амбра","ваниль","мох"],
      "variants":[
        {"sku":"wh-e64471994e3551f3","label":"55 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":55,"price_minor":308800,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-69755ceec030c5d5","label":"55 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":55,"price_minor":308800,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-3690d903d4fda75b","brand_slug":"lattafa-perfumes","name":"Art of Universe","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Art of Universe","seo_description":null,"sort_position":48,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/101314.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-0afe28fea01cfcdd","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":613500,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-16a9d01c4f60759e","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":613500,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-c80ed8b317984efd","label":"5 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":5,"price_minor":74100,"availability":"unknown","position":2,"preview_position":null},
        {"sku":"wh-b6d6538a7cb98365","label":"2 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":2,"price_minor":41400,"availability":"unknown","position":3,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-37c01052c816c678","brand_slug":"lattafa-perfumes","name":"Hayaati Al Maleky","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Hayaati Al Maleky","seo_description":null,"sort_position":49,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/84306.jpg"],
      "note_slugs":["розовыи-перец","бергамот","имбирь","мускатныи-орех","кедр","благовония","древесные-ноты","лабданум","мускус","серая-амбра","амбра"],
      "variants":[
        {"sku":"wh-2e3fb0314a61312a","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":194300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-d34c5848b709bde6","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":194300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-37cfe7f31a4c4445","brand_slug":"lattafa-perfumes","name":"Badee al Oud Oud for Glory","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Badee al Oud Oud for Glory","seo_description":null,"sort_position":50,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/64948.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-a1e6b2268f503130","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":257700,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-da96432634ae2a28","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":257700,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-3aac12a42e296f78","brand_slug":"lattafa-perfumes","name":"Qaed Al Fursan Unlimited","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Qaed Al Fursan Unlimited","seo_description":null,"sort_position":51,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/82590.jpg"],
      "note_slugs":["кокос","ананас","цитрусы","иланг-иланг","франжипани","жасмин","ваниль","мускус","сандал","сладкие-ноты"],
      "variants":[
        {"sku":"wh-263d4d964a256b85","label":"90 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":90,"price_minor":194300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-c42a009d81eac128","label":"90 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":90,"price_minor":194300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-3b1820818622794b","brand_slug":"lattafa-perfumes","name":"Ana Abiyedh","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Ana Abiyedh","seo_description":null,"sort_position":52,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/59149.jpg"],
      "note_slugs":["бергамот","апельсин","ваниль","груша","мускус","амбра"],
      "variants":[
        {"sku":"wh-c33d1bf9c060d4fc","label":"60 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":60,"price_minor":171300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-66d3b1dd5ec4c020","label":"60 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":60,"price_minor":194300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-3b3114da3f9689ab","brand_slug":"lattafa-perfumes","name":"Qaa'Ed","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Qaa'Ed","seo_description":null,"sort_position":53,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/64949.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-110393770ba2f80d","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":225000,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-eb8e73e8050a198c","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":225000,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-3b8c43114314e0ad","brand_slug":"lattafa-perfumes","name":"Safwaan L'Autre Oud","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Safwaan L'Autre Oud","seo_description":null,"sort_position":54,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/84243.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-c755d59c9def5e08","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":225000,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-45e44e0e28707019","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":225000,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-42350db6d6b5a983","brand_slug":"lattafa-perfumes","name":"Taraf","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Taraf","seo_description":null,"sort_position":55,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/108458.jpg"],
      "note_slugs":["вишня","клубника","ландыш","жасмин","амбра","ваниль","мускус"],
      "variants":[
        {"sku":"wh-09d18ed624c01647","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":390600,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-b6014403193b88c4","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":390600,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-437dbd5776d019f2","brand_slug":"lattafa-perfumes","name":"Shahd","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Shahd","seo_description":null,"sort_position":56,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/92446.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-04103706e239f690","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":194300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-a731ace0ebe7e2ca","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":194300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-44323f7fd1d3b09c","brand_slug":"lattafa-perfumes","name":"Yara Moi","audience":"women","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Yara Moi","seo_description":null,"sort_position":57,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/80722.jpg"],
      "note_slugs":["жасмин","персик","карамель","амбра","пачули","сандал"],
      "variants":[
        {"sku":"wh-ebf5f95e40f05109","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":194300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-705cbb1cd138db59","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":194300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-44f5877bcbf3be57","brand_slug":"lattafa-perfumes","name":"Raghba Wood Intense","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Raghba Wood Intense","seo_description":null,"sort_position":58,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/28713.jpg"],
      "note_slugs":["карамель","лакрица","гваяковое-дерево","кедр","уд","сахар","сандал","кашемировое-дерево","благовония","ваниль","амбра","дубовыи-мох","мускус"],
      "variants":[
        {"sku":"wh-5c6b4509238bb7f5","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":194300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-dda33a9eee1e26b3","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":194300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-48adf272b7e5c555","brand_slug":"lattafa-perfumes","name":"Mayar Natural Intense","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Mayar Natural Intense","seo_description":null,"sort_position":59,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/89759.jpg"],
      "note_slugs":["зеле-ныи-мандарин","инжир","дыня","кокосовая-вода","лотос","водяная-лилия","жасмин","мускус","амброксан","сандал","ваниль"],
      "variants":[
        {"sku":"wh-30a30abb7d6fbf36","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":257700,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-ef774d0fed3be9c6","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":257700,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-491cd4026592f426","brand_slug":"lattafa-perfumes","name":"Oud Mood","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Oud Mood","seo_description":null,"sort_position":60,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/46814.jpg"],
      "note_slugs":["роза","шафран","душистыи-перец","уд","карамель","цветочные-ноты","пачули","древесные-ноты","амбра","благовония","смолы","мускус"],
      "variants":[
        {"sku":"wh-fbebdfa834e3d871","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":171300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-0fbfd857acd06e08","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":166200,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-4ecbb42c93e400a8","brand_slug":"lattafa-perfumes","name":"Al Awsaaf","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Al Awsaaf","seo_description":null,"sort_position":61,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/89895.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-b7330965a4ad93de","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":194300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-872b8d443cb1946a","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":194300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-5002028f35721c76","brand_slug":"lattafa-perfumes","name":"Opulent Dubai","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Opulent Dubai","seo_description":null,"sort_position":62,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/105609.jpg"],
      "note_slugs":["манго","греи-пфрут","лимон","имбирь","жасмин","кедр","фиалка","древесные-ноты","серая-амбра","дубовыи-мох","бензоин"],
      "variants":[
        {"sku":"wh-b94421e6f2430a46","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":166200,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-3baef40f67ddd9d2","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":166200,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-517f842729f16d25","brand_slug":"lattafa-perfumes","name":"Blue Sapphire","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Blue Sapphire","seo_description":null,"sort_position":63,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/82808.jpg"],
      "note_slugs":["мята","лимон","яблоко","морские-ноты","мускатныи-шалфеи","герань","пачули","кедр"],
      "variants":[
        {"sku":"wh-724db7f4b2ab8810","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":390600,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-12a6c1af1bc916da","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":390600,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-555602ca8b565312","brand_slug":"lattafa-perfumes","name":"Sondos","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Sondos","seo_description":null,"sort_position":64,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/84245.jpg"],
      "note_slugs":["мандарин","шафран","тубероза","цветы-персика","роза","ваниль","замша","пачули"],
      "variants":[
        {"sku":"wh-1fc3a88269d1e9b1","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":288300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-7925d07369597e9b","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":288300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-57c3281b5cf0a7a8","brand_slug":"lattafa-perfumes","name":"Opulent Musk","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Opulent Musk","seo_description":null,"sort_position":65,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/67940.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-09c54851778dc404","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":194300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-d9f4723a0876f4f6","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":194300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-583eecea9c8f5ba8","brand_slug":"lattafa-perfumes","name":"Atlas Canyon","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Atlas Canyon","seo_description":null,"sort_position":66,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/143899.jpg"],
      "note_slugs":["имбирь","бергамот","лимон","ландыш","морские-ноты","амброксан","пачули","дубовыи-мох","мускус"],
      "variants":[
        {"sku":"wh-fa8200344c4abb7b","label":"55 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":55,"price_minor":339500,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-97844f87c5af58ef","label":"55 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":55,"price_minor":339500,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-5b9cc8c2aff3372b","brand_slug":"lattafa-perfumes","name":"Dynasty","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Dynasty","seo_description":null,"sort_position":67,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/112859.jpg"],
      "note_slugs":["бергамот","имбирь","мускатныи-шалфеи","малина","мускатныи-орех","чаи-рои-буш","замша","кедр","кашмеран","амбровое-дерево"],
      "variants":[
        {"sku":"wh-01bfd9d47b1b3a1b","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":359900,"availability":"unknown","position":0,"preview_position":0}
      ]
    },
    {
      "slug":"warehouse-5e18505ba7a9cb2c","brand_slug":"lattafa-perfumes","name":"Qimmah","audience":"women","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Qimmah","seo_description":null,"sort_position":68,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/82793.jpg"],
      "note_slugs":["миндаль","кофе","жасмин","тубероза","бобы-тонка","ваниль","какао","сандал"],
      "variants":[
        {"sku":"wh-040b23f09d1bd7a0","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":194300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-e1266a98c45e1234","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":194300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-5f3405ba98fb32b0","brand_slug":"lattafa-perfumes","name":"Hayaati Florence","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Hayaati Florence","seo_description":null,"sort_position":69,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/84769.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-c7c5db084f570ae3","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":225000,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-3fd23aab8cc8ab97","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":225000,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-5f67848038eca989","brand_slug":"lattafa-perfumes","name":"Art of Nature I","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Art of Nature I","seo_description":null,"sort_position":70,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/98241.jpg"],
      "note_slugs":["инжир","слива","че-рная-смородина","кожа","ревень","роза","уд","серая-амбра","ваниль"],
      "variants":[
        {"sku":"wh-ffb85ea9cbd6feb4","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":428400,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-709ac82a17fc59cf","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":390600,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-f50d6cf064ceddc0","label":"5 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":5,"price_minor":74100,"availability":"unknown","position":2,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-61719dd8fc29cc31","brand_slug":"lattafa-perfumes","name":"Khamrah Waha","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Khamrah Waha","seo_description":null,"sort_position":71,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/132409.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-78c2658b7dca452d","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":349700,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-5fe7e5582901d589","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":339500,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-8555050e8dc5b6a2","label":"5 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":5,"price_minor":74100,"availability":"unknown","position":2,"preview_position":null},
        {"sku":"wh-d36db76d40e48a67","label":"2 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":2,"price_minor":36300,"availability":"unknown","position":3,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-65a6a1b793e074dd","brand_slug":"lattafa-perfumes","name":"Ekhtiari","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Ekhtiari","seo_description":null,"sort_position":72,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/75903.jpg"],
      "note_slugs":["мандарин","фрукты","жасмин","гардения","мускус","ваниль","бобы-тонка"],
      "variants":[
        {"sku":"wh-05e78634c636eee2","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":125300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-d4cd75865d183677","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":125300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-65c19a4c5a27d4a2","brand_slug":"lattafa-perfumes","name":"Ramz Lattafa Silver","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Ramz Lattafa Silver","seo_description":null,"sort_position":73,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/71868.jpg"],
      "note_slugs":["груша","лаванда","бергамот","мята","кардамон","шалфеи","ваниль","амбра","мускус","пачули"],
      "variants":[
        {"sku":"wh-058f6dfe79240414","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":194300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-7dec43f756c1cda0","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":194300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-69041a7e2ffe32a3","brand_slug":"lattafa-perfumes","name":"Nadira","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Nadira","seo_description":null,"sort_position":74,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/113189.jpg"],
      "note_slugs":["манго","че-рная-смородина","карамель","клубника","молоко","бензоин","амбра","ваниль"],
      "variants":[
        {"sku":"wh-e38692b280b36538","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":288300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-13fbff9481772df9","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":288300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-6906a704dd7c9117","brand_slug":"lattafa-perfumes","name":"Her Confession","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Her Confession","seo_description":null,"sort_position":75,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/96864.jpg"],
      "note_slugs":["корица","мистикаль","тубероза","жасмин","благовония","магониаль","ваниль","мускус","бобы-тонка"],
      "variants":[
        {"sku":"wh-f1189247509a391f","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":418200,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-47727a21dbded275","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":418200,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-c6ebd386c8c2369d","label":"5 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":5,"price_minor":84400,"availability":"unknown","position":2,"preview_position":null},
        {"sku":"wh-f4cca78bcb0e4a90","label":"2 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":2,"price_minor":41400,"availability":"unknown","position":3,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-6b733904156a9f0e","brand_slug":"lattafa-perfumes","name":"Al Nashama Caprice","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Al Nashama Caprice","seo_description":null,"sort_position":76,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/89764.jpg"],
      "note_slugs":["кардамон","имбирь","бергамот","лимон","лаванда","герань","мята","амбра","кедр","пачули","ветивер"],
      "variants":[
        {"sku":"wh-1fe1a420bc65a288","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":204500,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-fbaa7bf3a538142e","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":204500,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-6bbbdc0188e4fa67","brand_slug":"lattafa-perfumes","name":"Ameer Al Oudh","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Ameer Al Oudh","seo_description":null,"sort_position":77,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/25826.jpg"],
      "note_slugs":["уд","древесные-ноты","лабданум","сахар","ваниль"],
      "variants":[
        {"sku":"wh-5f69501945d77e34","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":169200,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-37a0645e7527f58a","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":125300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-6c16a007782b7f65","brand_slug":"lattafa-perfumes","name":"Mashrabya","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Mashrabya","seo_description":null,"sort_position":78,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/100127.jpg"],
      "note_slugs":["аккорд-яблочного-кальяна","розовыи-перец","табак","корица","финики","удовыи-дым","карамель","ваниль","пачули"],
      "variants":[
        {"sku":"wh-12fa9b2b1f2f81fa","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":308800,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-fc4812c0348678f7","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":308800,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-6dcfdf79123d20b0","brand_slug":"lattafa-perfumes","name":"Fakhar Platin","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Fakhar Platin","seo_description":null,"sort_position":79,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/107363.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-4d85032cb5c84b0a","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":174300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-1ac1e44ecd179144","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":174300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-6fa475016b0ae066","brand_slug":"lattafa-perfumes","name":"Asad Bourbon","audience":"men","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Asad Bourbon","seo_description":null,"sort_position":80,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/101124.jpg"],
      "note_slugs":["лаванда","мирабель","розовыи-перец","какао","мускатныи-орех","давана","бурбонская-ваниль","амбра","ветивер"],
      "variants":[
        {"sku":"wh-35310d186f8b50ab","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":199400,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-f605f302690f51ca","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":209600,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-70e6a0e75a96aed2","brand_slug":"lattafa-perfumes","name":"Mishlah","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Mishlah","seo_description":null,"sort_position":81,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/128548.jpg"],
      "note_slugs":["лаванда","че-рныи-перец","бергамот","ирис","петитгреи-н","мускус","амбра","ладан","кедр"],
      "variants":[
        {"sku":"wh-b5a83321b21aacb2","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":194300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-d33fe0448ff5ad91","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":194300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-71786298110504b0","brand_slug":"lattafa-perfumes","name":"Ra'ed Absolu","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Ra'ed Absolu","seo_description":null,"sort_position":82,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/131196.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-42b93cdde8981ee3","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":257700,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-cb7072eaec78b78e","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":257700,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-73219db8f4589087","brand_slug":"lattafa-perfumes","name":"Ejaazi","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Ejaazi","seo_description":null,"sort_position":83,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/68228.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-38efce1156da661c","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":257700,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-c2e7e4c4c58a282b","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":257700,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-760c1fe397ee49d3","brand_slug":"lattafa-perfumes","name":"Sheikh Al Shuyukh Supreme","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Sheikh Al Shuyukh Supreme","seo_description":null,"sort_position":84,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/110556.jpg"],
      "note_slugs":["корица","роза","шафран","карамель","пачули","ваниль","амброксан","древесные-ноты","амбра"],
      "variants":[
        {"sku":"wh-af6e61fa5b281458","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":194300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-c9bc535059e8a681","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":194300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-762ca0604a2ce0fc","brand_slug":"lattafa-perfumes","name":"Velvet Oud","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Velvet Oud","seo_description":null,"sort_position":85,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/60262.jpg"],
      "note_slugs":["кожа","уд","благовония","цитрусы","амбра","мускус","корица"],
      "variants":[
        {"sku":"wh-4b1909bb21d87703","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":225000,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-53ad738e5aaf9e8a","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":225000,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-7b0d6d8824005b5d","brand_slug":"lattafa-perfumes","name":"Afeef","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Afeef","seo_description":null,"sort_position":86,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/100126.jpg"],
      "note_slugs":["персик","розовыи-перец","бергамот","апельсиновыи-цвет","тубероза","жасмин","пралине","амбра","сандал","пачули"],
      "variants":[
        {"sku":"wh-a94fe188f5bbbc2a","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":418200,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-ab6372a1409a2be8","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":418200,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-706c64c7c2658219","label":"5 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":5,"price_minor":74100,"availability":"unknown","position":2,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-8066e6e6de09b991","brand_slug":"lattafa-perfumes","name":"Asad","audience":"men","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Asad","seo_description":null,"sort_position":87,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/72821.jpg"],
      "note_slugs":["че-рныи-перец","табак","ананас","пачули","кофе","ирис","ваниль","амбра","сухая-древесина","бензоин","лабданум"],
      "variants":[
        {"sku":"wh-a41724342b0edb98","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":235200,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-f458341fbc431164","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":235200,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-816cf60b900bce96","brand_slug":"lattafa-perfumes","name":"Art of Arabia I","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Art of Arabia I","seo_description":null,"sort_position":88,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/92423.jpg"],
      "note_slugs":["бергамот","мята","че-рныи-чаи","имбирь","лаванда","амброксан","ладан","корица"],
      "variants":[
        {"sku":"wh-74e248cb1db31944","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":359900,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-bba7d79b6339a23e","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":469300,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-e61bb17abae483a7","label":"5 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":5,"price_minor":52500,"availability":"unknown","position":2,"preview_position":null},
        {"sku":"wh-746539ec5c9b0e9d","label":"2 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":2,"price_minor":41300,"availability":"unknown","position":3,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-87ce187019be99f4","brand_slug":"lattafa-perfumes","name":"Ajwad Pink To Pink Creamy Elixir","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Ajwad Pink To Pink Creamy Elixir","seo_description":null,"sort_position":89,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/138399.jpg"],
      "note_slugs":["малина","че-рная-смородина","груша","белыи-шоколад","стручок-ванили","мускус","амбровое-дерево"],
      "variants":[
        {"sku":"wh-6136f87aa42c9e04","label":"60 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":60,"price_minor":204500,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-935e94f277d5d8d4","label":"60 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":60,"price_minor":204500,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-89e25161921f2f77","brand_slug":"lattafa-perfumes","name":"Khamrah Dukhan","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Khamrah Dukhan","seo_description":null,"sort_position":90,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/104529.jpg"],
      "note_slugs":["пряности","душистыи-перец","мандарин","благовония","лабданум","апельсиновыи-цвет","пачули","пралине","табак","амбра","бобы-тонка","бензоин"],
      "variants":[
        {"sku":"wh-c2c630bc38112e5d","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":288300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-df141f480f3a5f64","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":288300,"availability":"unknown","position":1,"preview_position":1},
        {"sku":"wh-e82daf427e423999","label":"5 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":5,"price_minor":46500,"availability":"unknown","position":2,"preview_position":null},
        {"sku":"wh-0980d41b8fd784d4","label":"2 мл · отливант","type_label":"Парфюмерная вода","format_label":"Отливант","volume_ml":2,"price_minor":31200,"availability":"unknown","position":3,"preview_position":null}
      ]
    },
    {
      "slug":"warehouse-8f2322e4013efbc3","brand_slug":"lattafa-perfumes","name":"Ser Hubbee","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Ser Hubbee","seo_description":null,"sort_position":91,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/82589.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-b2ba2fd96c3e8a79","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":194300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-831866141c535bc1","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":194300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-913434fe2e9bb283","brand_slug":"lattafa-perfumes","name":"Affection","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Affection","seo_description":null,"sort_position":92,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/92183.jpg"],
      "note_slugs":["фисташка","фундук","че-рная-смородина","лактоны","жасмин","ландыш","малина","ваниль","бобы-тонка"],
      "variants":[
        {"sku":"wh-48c90374b8ed237d","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":267900,"availability":"unknown","position":0,"preview_position":0}
      ]
    },
    {
      "slug":"warehouse-97103d0cd742b9c8","brand_slug":"lattafa-perfumes","name":"Rouat Al Oud","audience":"women","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Rouat Al Oud","seo_description":null,"sort_position":93,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/71251.jpg"],
      "note_slugs":["шафран","малина","роза","герань","пачули","уд","амбра","кожа","кедр"],
      "variants":[
        {"sku":"wh-c9dbdcf26fd1b3c0","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":194300,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-01598d3d9ca0747d","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":194300,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-9b6ddf4701c8b7f9","brand_slug":"lattafa-perfumes","name":"Beyond Precious","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Beyond Precious","seo_description":null,"sort_position":94,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/143163.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-6c21f08e2d693c5e","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":380400,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-eebcdd2223ed6dc0","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":380400,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-9e290c099cda5077","brand_slug":"lattafa-perfumes","name":"Jouri","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Jouri","seo_description":null,"sort_position":95,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/132097.jpg"],
      "note_slugs":["питахаи-я","вишня","апельсин","пион","малина","франжипани","водяная-лилия","ваниль","пачули","бобы-тонка"],
      "variants":[
        {"sku":"wh-a6fe1becc1cb6b2a","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":308800,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-efbaab0fd71c2583","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":308800,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-9ea0a465143b633e","brand_slug":"lattafa-perfumes","name":"Haya","audience":"women","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Haya","seo_description":null,"sort_position":96,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/85031.jpg"],
      "note_slugs":["шампанское","клубника","танжерин","красныи-апельсин","роза","гардения","жасмин","ванильная-орхидея","амбра","сандал","каштан"],
      "variants":[
        {"sku":"wh-d9a586e20adcd37f","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":225000,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-35d5251f52eb13f0","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":225000,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-a0fc1640d893c56f","brand_slug":"lattafa-perfumes","name":"Nasmaat","audience":null,"type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Nasmaat","seo_description":null,"sort_position":97,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/130457.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-5ba2e17a1a34a01c","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":225000,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-3c331e94b7e6ed8d","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":225000,"availability":"unknown","position":1,"preview_position":1}
      ]
    },
    {
      "slug":"warehouse-a25e1b8425d08996","brand_slug":"lattafa-perfumes","name":"Shaheen Silver","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Shaheen Silver","seo_description":null,"sort_position":98,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/82815.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-b82a65e5297a42f8","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":332300,"availability":"unknown","position":0,"preview_position":0}
      ]
    },
    {
      "slug":"warehouse-a2727f0e900d2ef8","brand_slug":"lattafa-perfumes","name":"Badee Al Oud Noble Blush","audience":"unisex","type_label":"Парфюмерная вода","seo_title":"LATTAFA PERFUMES Badee Al Oud Noble Blush","seo_description":null,"sort_position":99,
      "image":["https://lumin-shop-dusky.vercel.app/assets/images/fragrantica/122812.jpg"],
      "note_slugs":[],
      "variants":[
        {"sku":"wh-d18483cbb93bb41d","label":"100 мл","type_label":"Парфюмерная вода","format_label":"Флакон","volume_ml":100,"price_minor":230100,"availability":"unknown","position":0,"preview_position":0},
        {"sku":"wh-45de8b3241e0a39a","label":"100 мл · тестер","type_label":"Парфюмерная вода","format_label":"Тестер","volume_ml":100,"price_minor":230100,"availability":"unknown","position":1,"preview_position":1}
      ]
    }
]$lumin_catalog$::jsonb) AS source (
    slug text, brand_slug text, name text, audience text, type_label text,
    seo_title text, seo_description text, sort_position integer, image text[],
    note_slugs text[], variants jsonb
);

INSERT INTO products (
    slug, brand_id, name, audience, type_label, seo_title, seo_description,
    sort_position, image, is_published, published_at
)
SELECT seed.slug, brand.id, seed.name, seed.audience, seed.type_label, seed.seo_title,
       seed.seo_description, seed.sort_position, seed.image, true, CURRENT_TIMESTAMP
FROM seed_catalog_products AS seed
JOIN brands AS brand ON brand.slug = seed.brand_slug
ORDER BY seed.sort_position
ON CONFLICT (slug) DO NOTHING;

INSERT INTO product_variants (
    product_id, sku, label, type_label, format_label, volume_ml, price_minor,
    availability, position, preview_position
)
SELECT product.id, variant.sku, variant.label, variant.type_label, variant.format_label,
       variant.volume_ml, variant.price_minor, variant.availability,
       variant.position, variant.preview_position
FROM seed_catalog_products AS seed
JOIN products AS product ON product.slug = seed.slug
CROSS JOIN LATERAL jsonb_to_recordset(seed.variants) AS variant (
    sku text, label text, type_label text, format_label text, volume_ml numeric,
    price_minor bigint, availability text, position integer, preview_position integer
)
ON CONFLICT DO NOTHING;

INSERT INTO product_notes (product_id, note_id, position)
SELECT product.id, note.id, source_note.ordinality - 1
FROM seed_catalog_products AS seed
JOIN products AS product ON product.slug = seed.slug
CROSS JOIN LATERAL unnest(seed.note_slugs) WITH ORDINALITY AS source_note (slug, ordinality)
JOIN notes AS note ON note.slug = source_note.slug
ON CONFLICT DO NOTHING;

COMMIT;
