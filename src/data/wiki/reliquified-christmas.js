const stat = (label, first, best, target, unit, decimals = 2, rate) => ({
    label, first, best, target, unit, decimals, rate
});

const loot = ['Structure chests in any dimension', 'Сундуки структур в любом измерении'];
const sections = [{
    title: ['Where to find', 'Где найти'],
    body: [
        '<p>Uses the shared Relics chest loot rules. This relic has weight 300 in icy or snowy biomes matched by Relics and weight 100 elsewhere.</p>',
        '<p>Реликвия выпадает по общим правилам добычи Relics. Её вес равен 300 в ледяных и снежных биомах, которые определяет Relics, и 100 в остальных.</p>'
    ]
}];
const research = {
    coordinates: [[9, 3], [9, 26], [2, 17], [9, 17], [16, 17]],
    edges: [[0, 3], [3, 2], [3, 4], [3, 1]]
};

function relic(id, title, slot, summary, accent, abilities) {
    return {
        mod: 'reliquified-christmas',
        id,
        title,
        desc: slot.map(text => text + ' · reliauified_christmas:' + id),
        summary,
        accent,
        icon: 'assets/christmas/' + id + '.png',
        group: 'relics',
        loot,
        sections,
        progression: { maxRank: 5, initial: 10, factor: 0.25, abilities, research }
    };
}

export const christmasArticles = [
    relic('snow_globe', ['Snow Globe', 'Шар со снегом'], ['Hand', 'В руке'],
        ['Throw the globe to summon a freezing snow cloud.', 'Бросьте шар, чтобы вызвать замораживающее снежное облако.'],
        '#8acbdc', [{
            name: ['Snow Cloud', 'Снежное облако'],
            stats: [
                stat(['Damage per second', 'Урон в секунду'], 2.7, 3, 20, 'HP', 4, 0.137805),
                stat(['Cloud duration', 'Длительность облака'], 4.5, 5, 30, 's', 4, 0.146927)
            ],
            description: [
                'Right-click to throw the globe. On impact, a snow cloud with a radius of 2 blocks forms for {1}. It deals {0} per second and gradually freezes selected targets. The globe recharges while the cloud lasts.',
                'Бросьте шар ПКМ. В месте падения на {1} появляется облако радиусом 2 блока. Оно наносит {0} урона в секунду и постепенно замораживает выбранные цели. Шар перезаряжается, пока действует облако.'
            ],
            modifiers: [],
            experience: ['+12 relic XP per throw.', '+12 опыта реликвии за бросок.']
        }]),
    relic('santa_sack', ["Santa's Sack", 'Мешок Санты'], ['Curios back', 'Curios: спина'],
        ['Get surprise gifts by wearing the sack.', 'Наденьте мешок, чтобы получать случайные подарки.'],
        '#df8067', [{
            name: ['Surprise Delivery', 'Подарок с сюрпризом'],
            stats: [stat(['Delivery interval', 'Интервал доставки'], 396, 360, 180, 's', 4)],
            description: [
                'Every {0}, a random item appears in an empty inventory slot. If the inventory is full, a random hostile mob appears nearby.',
                'Раз в {0} в пустом слоте инвентаря появляется случайный предмет. Если инвентарь заполнен, рядом появляется случайный враждебный моб.'
            ],
            modifiers: [],
            experience: ['+100 relic XP per gift or mob.', '+100 опыта реликвии за появление подарка или моба.']
        }]),
    relic('gingerbread_belt', ['Gingerbread Belt', 'Пряничный пояс'], ['Curios belt', 'Curios: пояс'],
        ['Gain a rechargeable absorption shield.', 'Получите запас поглощения, который восстанавливается после исчерпания.'],
        '#d69c68', [{
            name: ['Gingerbread Guard', 'Пряничная защита'],
            stats: [stat(['Absorption', 'Поглощение'], 4, 5, 9, 'HP')],
            description: [
                'The belt grants {0} of absorption. It fully recovers 30 seconds after depletion.',
                'Пояс даёт {0} поглощения. Запас полностью восстанавливается через 30 секунд после исчерпания.'
            ],
            modifiers: [{ rank: 2, text: [
                'On lethal damage, the belt spends its charge to leave you with 1 HP. The charge returns after 360 seconds.',
                'При смертельном уроне пояс расходует заряд и оставляет вам 1 ОЗ. Заряд возвращается через 360 секунд.'
            ] }],
            experience: ['+1 relic XP per loaf of bread eaten.', '+1 опыта реликвии за съеденный хлеб.']
        }]),
    relic('new_year_amulet', ['New Year Amulet', 'Новогодний амулет'], ['Curios necklace', 'Curios: шея'],
        ['The amulet periodically applies a random effect.', 'Амулет периодически накладывает случайный эффект.'],
        '#e6b870', [{
            name: ['Strange Energy', 'Странная энергия'],
            stats: [
                stat(['Effect interval', 'Интервал эффектов'], 180, 160, 80, 's'),
                stat(['Effect duration', 'Длительность эффекта'], 10, 12, 22, 's')
            ],
            description: [
                'Every {0}, gain a random beneficial or harmful level I effect for {1}. Instant effects apply immediately.',
                'Раз в {0} амулет даёт случайный положительный или отрицательный эффект I уровня на {1}. Мгновенные эффекты срабатывают сразу.'
            ],
            modifiers: [{ rank: 2, text: [
                'The random effect can be any level from I to V.',
                'Выпавший эффект может быть любого уровня от I до V.'
            ] }],
            experience: ['+60 relic XP for receiving an effect.', '+60 опыта реликвии за получение эффекта.']
        }]),
    relic('new_year_hat', ['New Year Hat', 'Новогодний колпак'], ['Curios head', 'Curios: голова'],
        ['Break blocks, eat and drink faster.', 'Добывайте блоки, ешьте и пейте быстрее.'],
        '#e66a75', [{
            name: ['Festive Spirit', 'Праздничное настроение'],
            stats: [
                stat(['Block breaking speed', 'Скорость добычи блоков'], 22, 25, 50, '%'),
                stat(['Eating and drinking speed', 'Скорость еды и питья'], 15, 20, 40, '%')
            ],
            description: [
                'Increases block breaking speed by {0} and eating and drinking speed by {1}.',
                'Увеличивает скорость добычи блоков на {0} и ускоряет еду и питьё на {1}.'
            ],
            modifiers: [],
            experience: [
                '+1 relic XP per block broken, +2 per food eaten and +10 per potion drunk (water bottles excluded).',
                '+1 опыта реликвии за сломанный блок, +2 за еду и +10 за выпитое зелье, кроме бутылочки воды.'
            ]
        }]),
    relic('elf_boots', ['Elf Boots', 'Ботинки эльфа'], ['Curios feet', 'Curios: ноги'],
        ['Shrink to one block tall and move faster.', 'Уменьшитесь до одного блока и двигайтесь быстрее.'],
        '#8bc68e', [{
            name: ['Elf Stride', 'Эльфийская лёгкость'],
            stats: [
                stat(['Movement speed', 'Скорость движения'], 15, 20, 50, '%'),
                stat(['Jump height', 'Высота прыжка'], 15, 20, 50, '%'),
                stat(['Maximum height at rank 2+', 'Максимальный рост с 2-го ранга'], 5, 6, 25, 'blocks')
            ],
            description: [
                'The boots shrink a standing player to one block tall, increase movement speed by {0} and increase jump height by {1}. The maximum height while growing from rank 2 is {2}.',
                'Ботинки уменьшают рост стоящего игрока до одного блока, повышают скорость движения на {0} и высоту прыжка на {1}. Со второго ранга можно вырасти до {2}.'
            ],
            modifiers: [{ rank: 2, text: [
                'Hold Sneak to grow when there is room. Release it to shrink back to elf size.',
                'Удерживайте клавишу приседания, чтобы расти, пока вокруг есть свободное место. Отпустите её, чтобы вернуться к росту эльфа.'
            ] }],
            experience: ['+1 relic XP per jump while wearing the boots.', '+1 опыта реликвии за прыжок в ботинках.']
        }]),
    relic('festive_candy', ['Festive Candy Cane', 'Праздничный леденец'], ['Hand', 'В руке'],
        ['Raise solid candy canes that damage targets on contact.', 'Призывайте твёрдые леденцы, которые наносят урон при касании.'],
        '#f0848b', [{
            name: ['Candy Barriers', 'Леденцовые преграды'],
            stats: [
                stat(['Summon radius', 'Радиус призыва'], 5, 6, 10, 'blocks'),
                stat(['Candy canes', 'Количество леденцов'], 3, 4, 7, '', 0),
                stat(['Contact damage', 'Урон при касании'], 4, 5, 10, 'HP'),
                stat(['Duration', 'Длительность'], 15, 18, 30, 's')
            ],
            description: [
                'Right-click to summon {1} solid, invulnerable candy canes within {0}. They last {3} and deal {2} to selected targets on contact up to once per second.',
                'Нажмите ПКМ, чтобы в радиусе {0} появилось {1} неуязвимых леденцов. Они остаются на {3} и при касании наносят выбранным целям {2} урона не чаще раза в секунду.'
            ],
            modifiers: [{ rank: 2, text: [
                'An extra candy cane grows beneath you and lifts you to its top.',
                'Под вами вырастает дополнительный леденец и поднимает вас на свою вершину.'
            ] }],
            experience: ['+12 relic XP per successful summon.', '+12 опыта реликвии за успешный вызов.']
        }]),
    relic('festive_sled', ['Festive Sled', 'Праздничные сани'], ['Placeable vehicle', 'Транспорт'],
        [
            'Right-click the ground to place the sled and right-click again to ride. Sneak-right-click an empty sled to pick it up.',
            'Поставьте сани ПКМ на землю и нажмите ПКМ по саням, чтобы сесть. Чтобы подобрать пустые сани, нажмите Shift + ПКМ.'
        ],
        '#78b6e2', [{
            name: ['Ice Trail', 'Ледяной след'],
            stats: [
                stat(['Land speed', 'Скорость по земле'], 7.2, 8, 12, ['blocks/s', 'бл./с']),
                stat(['Ice beyond the sides', 'Отступ заморозки от краёв'], 0.25, 0.5, 1, 'blocks')
            ],
            description: [
                'The sled climbs steps up to one block tall and reaches {0} on land and powder snow. It freezes water along its path up to {1} beyond its sides. On ice it moves faster and slides farther.',
                'Сани преодолевают ступени высотой до блока и разгоняются до {0} на земле и рыхлом снегу. Они замораживают воду с отступом до {1} от своих краёв. На льду сани едут быстрее и дольше скользят.'
            ],
            modifiers: [{ rank: 2, text: [
                'Hold Jump while riding to lift the sled into the air. Release it to descend smoothly.',
                'Удерживайте клавишу прыжка во время езды, чтобы подняться в воздух. Отпустите её для плавного спуска.'
            ] }],
            experience: ['+1 relic XP per 8 blocks ridden.', '+1 опыта реликвии за каждые 8 блоков езды.']
        }, {
            name: ['Snow Boost', 'Снежное ускорение'],
            stats: [
                stat(['Snow capacity', 'Запас снега'], 100, 120, 200, ['units', 'ед.'], 1),
                stat(['Recharge rate', 'Скорость восстановления'], 5, 6, 10, ['units/s', 'ед./с'])
            ],
            description: [
                'Hold Sprint while driving forward to double the sled’s speed. The sled stores up to {0}. Boosting uses 10 units per second; otherwise the charge recovers at {1}.',
                'Удерживайте клавишу спринта при езде вперёд, чтобы удвоить скорость. Сани хранят до {0} снега. Ускорение тратит 10 ед./с, а в остальное время запас восстанавливается со скоростью {1}.'
            ],
            modifiers: [],
            experience: ['+1 relic XP per 10 snow units spent on boosting.', '+1 опыта реликвии за каждые 10 единиц снега, потраченных на ускорение.']
        }])
];
