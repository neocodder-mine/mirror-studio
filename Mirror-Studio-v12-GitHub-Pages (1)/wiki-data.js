window.WIKI_DATA = {
  "mods": [
    {
      "id": "reliquified",
      "name": "Reliquified Goety",
      "repo": "reliquified-goety",
      "icon": "https://cdn.modrinth.com/data/406HdE7Y/5f06a072d9cd00b90a8e5ed46bab364dfcc5a6ca.gif",
      "initial": "RG",
      "version": "1.21.1 · NeoForge",
      "desc": [
        "Relics, abilities and loot locations.",
        "Реликвии, способности и места добычи."
      ]
    },
    {
      "id": "backpacks",
      "name": "A Just a Backpack",
      "repo": "just-a-backpack",
      "icon": "https://media.forgecdn.net/avatars/thumbnails/2240/412/256/256/639312032688911453.png",
      "initial": "AB",
      "version": "1.21.1 / 26.3",
      "desc": [
        "Storage, styles and custom Blockbench models.",
        "Хранение, стили и собственные модели Blockbench."
      ]
    },
    {
      "id": "cinematic",
      "name": "NEO’s Cinematic API",
      "repo": "Neos-Cinematic-API",
      "icon": "https://media.forgecdn.net/avatars/thumbnails/2229/926/256/256/639309089367994059.png",
      "initial": "NC",
      "version": "1.21.1 · NeoForge",
      "desc": [
        "Java integration, scenes, actors and camera.",
        "Java-интеграция, сцены, актёры и камера."
      ]
    }
  ],
  "articles": [
    {
      "mod": "reliquified",
      "id": "boots_of_swiftness",
      "title": [
        "Boots of Swiftness",
        "Сапоги стремительности"
      ],
      "desc": [
        "Curios feet · relicgoety:boots_of_swiftness",
        "Curios: ноги · relicgoety:boots_of_swiftness"
      ],
      "sections": [
        {
          "title": [
            "Ability and use",
            "Способности и применение"
          ],
          "body": [
            "<p>Speed increases movement speed. Sky Walking unlocks at relic level 5: step off a ledge to walk on air, sneak to descend, then slow falling begins when the time expires. Cooldown: 5 seconds; land before starting again.</p>",
            "<p>Скорость увеличивает скорость движения. На 5-м уровне открывается хождение по воздуху: сойдите с края блока, приседайте для спуска; по истечении времени включается медленное падение. Откат 5 сек., перед новым проходом нужна опора.</p>"
          ]
        },
        {
          "title": [
            "Experience",
            "Опыт"
          ],
          "body": [
            "<p>1 relic XP for a second spent moving at least 2 blocks on foot.</p>",
            "<p>1 XP реликвии за секунду, в которую пройдено не менее 2 блоков пешком.</p>"
          ]
        },
        {
          "title": [
            "Where to find",
            "Где найти"
          ],
          "body": [
            "<p>15% chance in each matching loot table:</p><ul><li><code>goety:chests/shrine_loot</code></li><li><code>goety:chests/shrine_treasure</code></li><li><code>goety:chests/wind_shrine_vault</code></li></ul>",
            "<p>Шанс 15% для каждой подходящей таблицы добычи:</p><ul><li><code>goety:chests/shrine_loot</code></li><li><code>goety:chests/shrine_treasure</code></li><li><code>goety:chests/wind_shrine_vault</code></li></ul>"
          ]
        }
      ],
      "group": "relics",
      "icon": "assets/relics/boots_of_swiftness.png",
      "progression": {
        "maxRank": 5,
        "initial": 10,
        "factor": 0.24,
        "abilities": [
          {
            "name": [
              "Speed",
              "Скорость"
            ],
            "stats": [
              {
                "label": [
                  "Movement speed",
                  "Скорость движения"
                ],
                "first": 16,
                "best": 24,
                "target": 50,
                "unit": "%"
              }
            ],
            "requiredLevel": 0,
            "modifiers": [],
            "description": [
              "Increases movement speed by {0}.",
              "Увеличивает скорость передвижения на {0}."
            ],
            "experience": [
              "+1 relic XP per second when moving at least 2 blocks on foot.",
              "+1 XP реликвии за секунду, в которую пройдено не менее 2 блоков пешком."
            ]
          },
          {
            "name": [
              "Sky Walking",
              "Хождение по воздуху"
            ],
            "stats": [
              {
                "label": [
                  "Duration",
                  "Длительность"
                ],
                "first": 6,
                "best": 10,
                "target": 30,
                "unit": "s"
              }
            ],
            "requiredLevel": 5,
            "modifiers": [],
            "description": [
              "Step off a block to walk on air for up to {0}. Sneak to descend. When time expires, slow falling begins. Cooldown: 5 seconds; land before starting again.",
              "Сойдите с блока, чтобы ходить по воздуху до {0}. Shift позволяет опуститься. После окончания времени начинается медленное падение. Перезарядка 5 сек.; для повторного применения нужна опора."
            ],
            "experience": null
          }
        ]
      },
      "summary": [
        "Run faster and walk across the air.",
        "Бегите быстрее и ходите по воздуху."
      ],
      "accent": "#65a8ec",
      "loot": [
        "Wind Shrines",
        "Святилища ветра"
      ]
    },
    {
      "mod": "reliquified",
      "id": "corrupted_seeds",
      "title": [
        "Corrupted Seeds",
        "Порченные семена"
      ],
      "desc": [
        "Hand · relicgoety:corrupted_seeds",
        "В руке · relicgoety:corrupted_seeds"
      ],
      "sections": [
        {
          "title": [
            "Ability and use",
            "Способности и применение"
          ],
          "body": [
            "<p>Right-click to throw the pouch. On impact it creates Poison I cloud and returns to your inventory. Cooldown: 30 seconds from throw. Rank 5 grants immunity to your own cloud.</p>",
            "<p>ПКМ бросает мешочек: при попадании возникает облако Яда I, а мешочек возвращается в инвентарь. Откат 30 сек. с броска. На 5-м ранге открывается иммунитет к собственному облаку.</p>"
          ]
        },
        {
          "title": [
            "Experience",
            "Опыт"
          ],
          "body": [
            "<p>12 relic XP per spawned cloud.</p>",
            "<p>12 XP за создание облака.</p>"
          ]
        },
        {
          "title": [
            "Where to find",
            "Где найти"
          ],
          "body": [
            "<p>15% chance in each matching loot table:</p><ul><li><code>goety:chests/shack_loot</code></li><li><code>goety:chests/shack_basement</code></li><li><code>goety:chests/shack_treasure</code></li></ul>",
            "<p>Шанс 15% для каждой подходящей таблицы добычи:</p><ul><li><code>goety:chests/shack_loot</code></li><li><code>goety:chests/shack_basement</code></li><li><code>goety:chests/shack_treasure</code></li></ul>"
          ]
        }
      ],
      "group": "relics",
      "icon": "assets/relics/corrupted_seeds.png",
      "progression": {
        "maxRank": 5,
        "initial": 10,
        "factor": 0.24,
        "abilities": [
          {
            "name": [
              "Poison Cloud",
              "Ядовитое облако"
            ],
            "stats": [
              {
                "label": [
                  "Duration",
                  "Длительность"
                ],
                "first": 7,
                "best": 9,
                "target": 15,
                "unit": "s"
              }
            ],
            "requiredLevel": 0,
            "modifiers": [
              {
                "rank": 5,
                "text": [
                  "Immunity to your own cloud",
                  "Иммунитет к собственному облаку"
                ]
              }
            ],
            "description": [
              "Right-click to throw the reusable pouch. On impact it creates a Poison I cloud lasting {0} and returns to your inventory. Cooldown: 30 seconds from the throw.",
              "Бросьте мешочек ПКМ. При попадании создаётся облако Яда I на {0}, а мешочек возвращается в инвентарь. Откат: 30 сек. с момента броска."
            ],
            "experience": [
              "+12 relic XP for creating a poison cloud.",
              "+12 XP реликвии за создание облака яда."
            ]
          }
        ]
      },
      "summary": [
        "Throw a reusable pouch that releases poison.",
        "Бросайте многоразовый мешочек с ядовитым облаком."
      ],
      "accent": "#b8d549",
      "loot": [
        "Blighted Shacks",
        "Осквернённые хижины"
      ]
    },
    {
      "mod": "reliquified",
      "id": "soul_healer",
      "title": [
        "Soul Healer",
        "Исцелитель душ"
      ],
      "desc": [
        "Curios necklace · relicgoety:soul_healer",
        "Curios: ожерелье · relicgoety:soul_healer"
      ],
      "sections": [
        {
          "title": [
            "Ability and use",
            "Способности и применение"
          ],
          "body": [
            "<p>Automatically restores health when at half health or lower. A successful heal consumes 100 souls and starts a 40-second cooldown.</p>",
            "<p>Автоматически лечит при половине здоровья или ниже. Успешное лечение расходует 100 душ, откат 40 сек.</p>"
          ]
        },
        {
          "title": [
            "Experience",
            "Опыт"
          ],
          "body": [
            "<p>16 relic XP for successful healing.</p>",
            "<p>16 XP за успешное лечение.</p>"
          ]
        },
        {
          "title": [
            "Where to find",
            "Где найти"
          ],
          "body": [
            "<p>15% chance in each matching loot table:</p><ul><li><code>goety:chests/ruined_monastery_loot</code></li><li><code>goety:chests/ruined_monastery_alchemy</code></li></ul>",
            "<p>Шанс 15% для каждой подходящей таблицы добычи:</p><ul><li><code>goety:chests/ruined_monastery_loot</code></li><li><code>goety:chests/ruined_monastery_alchemy</code></li></ul>"
          ]
        }
      ],
      "group": "relics",
      "icon": "assets/relics/soul_healer.png",
      "progression": {
        "maxRank": 5,
        "initial": 10,
        "factor": 0.24,
        "abilities": [
          {
            "name": [
              "Soul Healing",
              "Исцеление душой"
            ],
            "stats": [
              {
                "label": [
                  "Health restored",
                  "Восстановление здоровья"
                ],
                "first": 7,
                "best": 9,
                "target": 16,
                "unit": "HP"
              }
            ],
            "requiredLevel": 0,
            "modifiers": [],
            "description": [
              "When health falls to half or below, restore {0}. A successful activation consumes 100 souls and starts a 40-second cooldown.",
              "При половине здоровья или меньше восстанавливает {0}. Успешное срабатывание расходует 100 душ и запускает перезарядку на 40 сек."
            ],
            "experience": [
              "+16 relic XP for successful healing.",
              "+16 XP реликвии за успешное лечение."
            ]
          }
        ]
      },
      "summary": [
        "Trade stored souls for emergency healing.",
        "Расходуйте души для экстренного лечения."
      ],
      "accent": "#8296ff",
      "loot": [
        "Ruined Monasteries",
        "Разрушенные монастыри"
      ]
    },
    {
      "mod": "reliquified",
      "id": "ghoste_cloack",
      "title": [
        "Ghost Cloak",
        "Призрачный плащ"
      ],
      "desc": [
        "Curios back · relicgoety:ghoste_cloack",
        "Curios: спина · relicgoety:ghoste_cloack"
      ],
      "sections": [
        {
          "title": [
            "Ability and use",
            "Способности и применение"
          ],
          "body": [
            "<p>Spectral Protection reduces every Nth qualifying hit from an entity. Ghost Breath (level 5) triggers when a hit drops you from above 3 hearts to 3 or fewer: pass through blocks and entities, immune to damage inside blocks; jump to rise up to 25 blocks above the starting point. Cooldown 30 s after exiting; toggleable. Soul Mending (level 5) saves tools and weapons from breaking, repairing one durability per soul. Without enough souls it leaves 1 durability and costs 2 hearts, or applies Hunger I if fatal. Rank 10 extends this to equipped armor.</p>",
            "<p>Призрачная защита ослабляет каждое N-е подходящее попадание сущности. Дуновение призрака (уровень 5) срабатывает, когда удар снижает здоровье с более 3 сердец до 3 или ниже: проход сквозь блоки и сущностей, защита от урона внутри блоков, прыжком можно подняться на 25 блоков. Откат 30 сек. после выхода; способность отключается. Починка души (уровень 5) спасает инструменты и оружие от поломки за 1 душу на единицу прочности. При нехватке душ оставляет 1 прочность и отнимает 2 сердца либо накладывает Голод I при угрозе смерти. Ранг 10 распространяет починку на надетую броню.</p>"
          ]
        },
        {
          "title": [
            "Experience",
            "Опыт"
          ],
          "body": [
            "<p>16 relic XP per softened hit.</p>",
            "<p>16 XP за ослабленный удар.</p>"
          ]
        },
        {
          "title": [
            "Where to find",
            "Где найти"
          ],
          "body": [
            "<p>15% chance in each matching loot table:</p><ul><li><code>goety:chests/crypt_tomb</code></li><li><code>goety:chests/rich_crypt_loot</code></li></ul>",
            "<p>Шанс 15% для каждой подходящей таблицы добычи:</p><ul><li><code>goety:chests/crypt_tomb</code></li><li><code>goety:chests/rich_crypt_loot</code></li></ul>"
          ]
        }
      ],
      "group": "relics",
      "icon": "assets/relics/ghoste_cloack.png",
      "progression": {
        "maxRank": 10,
        "initial": 11,
        "factor": 0.092,
        "abilities": [
          {
            "name": [
              "Spectral Protection",
              "Призрачная защита"
            ],
            "stats": [
              {
                "label": [
                  "Damage reduction",
                  "Снижение урона"
                ],
                "first": 10,
                "best": 15,
                "target": 50,
                "unit": "%"
              },
              {
                "label": [
                  "Hit interval",
                  "Интервал попаданий"
                ],
                "first": 15,
                "best": 12,
                "target": 5,
                "unit": ""
              }
            ],
            "requiredLevel": 0,
            "modifiers": [],
            "description": [
              "Reduces incoming damage by {0} every {1} qualifying hits. Only entity-attributed damage that does not bypass invulnerability counts.",
              "Уменьшает урон на {0} за каждые {1} подходящих попаданий. Учитывается только урон от сущностей, не обходящий неуязвимость."
            ],
            "experience": [
              "+16 relic XP for a softened hit.",
              "+16 XP реликвии за ослабленный удар."
            ]
          },
          {
            "name": [
              "Ghost Breath",
              "Дуновение призрака"
            ],
            "stats": [
              {
                "label": [
                  "Duration",
                  "Длительность"
                ],
                "first": 3,
                "best": 4,
                "target": 20,
                "unit": "s"
              }
            ],
            "requiredLevel": 5,
            "modifiers": [],
            "description": [
              "When damage drops health from above three hearts to three hearts or fewer, enter ghost form for {0}. Pass through blocks and creatures, avoid suffocation, and rise up to 25 blocks by jumping. Cooldown: 30 seconds after ghost form ends.",
              "Когда урон снижает здоровье с более чем трёх сердец до трёх или ниже, носитель становится призраком на {0}. Можно проходить через блоки и существ, не получая урон внутри блоков; прыжок поднимает до 25 блоков. Откат 30 сек. после выхода из формы."
            ],
            "experience": null,
            "modes": [
              {
                "name": [
                  "Enabled",
                  "Включено"
                ],
                "rank": 0,
                "description": [
                  "When damage drops health from above three hearts to three hearts or fewer, enter ghost form for {0}. Pass through blocks and creatures, avoid suffocation, and rise up to 25 blocks by jumping. Cooldown: 30 seconds after ghost form ends.",
                  "Когда урон снижает здоровье с более чем трёх сердец до трёх или ниже, носитель становится призраком на {0}. Можно проходить через блоки и существ, не получая урон внутри блоков; прыжок поднимает до 25 блоков. Откат 30 сек. после выхода из формы."
                ]
              },
              {
                "name": [
                  "Disabled",
                  "Выключено"
                ],
                "rank": 0,
                "description": [
                  "Ghost form does not trigger when taking damage.",
                  "При получении урона форма призрака не активируется."
                ]
              }
            ]
          },
          {
            "name": [
              "Soul Mending",
              "Починка души"
            ],
            "stats": [
              {
                "label": [
                  "Durability restored",
                  "Восстановление прочности"
                ],
                "first": 15,
                "best": 20,
                "target": 50,
                "unit": ""
              },
              {
                "label": [
                  "Cooldown",
                  "Перезарядка"
                ],
                "first": 120,
                "best": 110,
                "target": 90,
                "unit": "s"
              },
              {
                "label": [
                  "Hunger duration",
                  "Длительность голода"
                ],
                "first": 90,
                "best": 80,
                "target": 45,
                "unit": "s"
              }
            ],
            "requiredLevel": 5,
            "modifiers": [
              {
                "rank": 10,
                "text": [
                  "Also saves equipped armor",
                  "Защищает также надетую броню"
                ]
              }
            ],
            "description": [
              "Prevents a tool or weapon from breaking, restoring up to {0} durability at one soul per point. Without sufficient souls, restores 1 durability at a cost of 2 hearts, or applies Hunger I for {2} if the damage would be fatal. Cooldown: {1}.",
              "Спасает инструмент или оружие от поломки, восстанавливая до {0} прочности за столько же душ. При нехватке душ оставляет 1 прочность и отнимает 2 сердца, либо накладывает Голод I на {2}, если урон был бы смертельным. Перезарядка: {1}."
            ],
            "experience": null
          }
        ]
      },
      "summary": [
        "Soften blows, mend equipment and become a ghost.",
        "Ослабляйте удары, чините снаряжение и становитесь призраком."
      ],
      "accent": "#b474ee",
      "loot": [
        "Crypts",
        "Склепы"
      ]
    },
    {
      "mod": "reliquified",
      "id": "flaming_quiver",
      "title": [
        "Flaming Quiver",
        "Огненный колчан"
      ],
      "desc": [
        "Curios back · relicgoety:flaming_quiver",
        "Curios: спина · relicgoety:flaming_quiver"
      ],
      "sections": [
        {
          "title": [
            "Ability and use",
            "Способности и применение"
          ],
          "body": [
            "<p>Ignites bow arrows until the supply is exhausted, then recharges. Rank 1 also ignites crossbow arrows using the same supply. Rank 5 fires a second ordinary arrow 11 ticks later without extra ammunition; it cannot be picked up.</p>",
            "<p>Поджигает стрелы лука до исчерпания запаса, затем перезаряжается. Ранг 1 добавляет арбалет с общим запасом. Ранг 5 выпускает через 11 тиков вторую обычную стрелу без расхода боеприпаса; подобрать её нельзя.</p>"
          ]
        },
        {
          "title": [
            "Experience",
            "Опыт"
          ],
          "body": [
            "<p>3 relic XP per ignited shot.</p>",
            "<p>3 XP за подожжённый выстрел.</p>"
          ]
        },
        {
          "title": [
            "Where to find",
            "Где найти"
          ],
          "body": [
            "<p>15% chance in each matching loot table:</p><ul><li><code>goety:chests/blacksmith_loot</code></li><li><code>goety:chests/blacksmith_treasure</code></li></ul>",
            "<p>Шанс 15% для каждой подходящей таблицы добычи:</p><ul><li><code>goety:chests/blacksmith_loot</code></li><li><code>goety:chests/blacksmith_treasure</code></li></ul>"
          ]
        }
      ],
      "group": "relics",
      "icon": "assets/relics/flaming_quiver.png",
      "progression": {
        "maxRank": 5,
        "initial": 10,
        "factor": 0.24,
        "abilities": [
          {
            "name": [
              "Flaming Arrows",
              "Огненные стрелы"
            ],
            "stats": [
              {
                "label": [
                  "Flaming shots",
                  "Огненные выстрелы"
                ],
                "first": 7,
                "best": 8,
                "target": 14,
                "unit": ""
              },
              {
                "label": [
                  "Cooldown",
                  "Перезарядка"
                ],
                "first": 17,
                "best": 13,
                "target": 10,
                "unit": "s"
              }
            ],
            "requiredLevel": 0,
            "modifiers": [
              {
                "rank": 1,
                "text": [
                  "Crossbow support",
                  "Поддержка арбалета"
                ]
              },
              {
                "rank": 5,
                "text": [
                  "Follow-up arrow after 11 ticks",
                  "Дополнительная стрела через 11 тиков"
                ]
              }
            ],
            "description": [
              "Ignites arrows fired from a bow. After {0} flaming shots, the quiver goes on cooldown for {1}.",
              "Поджигает стрелы при выстреле из лука. После {0} огненных выстрелов колчан уходит на перезарядку на {1}."
            ],
            "experience": [
              "+3 relic XP per arrow ignited by the quiver.",
              "+3 XP реликвии за подожжённую колчаном стрелу."
            ]
          }
        ]
      },
      "summary": [
        "Ignite arrows and unlock a follow-up shot.",
        "Поджигайте стрелы и открывайте дополнительный выстрел."
      ],
      "accent": "#f29d4f",
      "loot": [
        "Blacksmith chests",
        "Сундуки кузницы"
      ]
    },
    {
      "mod": "reliquified",
      "id": "absorption_ring",
      "title": [
        "Ring of Absorption",
        "Кольцо поглощения"
      ],
      "desc": [
        "Curios ring · relicgoety:absorption_ring",
        "Curios: кольцо · relicgoety:absorption_ring"
      ],
      "sections": [
        {
          "title": [
            "Ability and use",
            "Способности и применение"
          ],
          "body": [
            "<p>Absorption may double souls earned from kills. If gamerule relicgoetyRingPvp is enabled, weapon/tool hits against players can steal souls or heal the wearer if the target has none. Rank 5 guarantees an effect every fifth damaging weapon/tool hit within the PvP mechanic (up to 15 souls or 1 HP; stronger random effect wins). Torment fills one shared charge from bonus souls or restored health. At full charge an empty-hand strike damages and knocks back. Its rank-5 modifier allows sneak + right-click top of block underfoot with empty hand for a shockwave (3 damage, visible targets within 5 blocks). Torment can be disabled while charge accumulates.</p>",
            "<p>Поглощение может удвоить души за убийство. При включённом gamerule relicgoetyRingPvp удары оружием/инструментом по игрокам могут красть души либо лечить носителя, если у цели их нет. Ранг 5 гарантирует эффект каждого пятого подходящего удара в PvP (до 15 душ или 1 HP; более сильный случайный эффект имеет приоритет). Мучение копит единый заряд из бонусных душ и восстановленного здоровья. При полном заряде удар пустой рукой наносит урон и отбрасывает. Модификатор 5-го ранга: Shift + ПКМ пустой рукой по верхней стороне блока под ногами выпускает волну (3 урона, видимые цели в 5 блоках). Мучение можно отключить, сохранив накопление.</p>"
          ]
        },
        {
          "title": [
            "Experience",
            "Опыт"
          ],
          "body": [
            "<p>3 XP for bonus souls or successful healing; 8 XP for releasing Torment.</p>",
            "<p>3 XP за бонусные души или лечение; 8 XP за выпуск Мучения.</p>"
          ]
        },
        {
          "title": [
            "Where to find",
            "Где найти"
          ],
          "body": [
            "<p>15% chance in each matching loot table:</p><ul><li><code>goety:chests/assembly_treasure</code></li></ul>",
            "<p>Шанс 15% для каждой подходящей таблицы добычи:</p><ul><li><code>goety:chests/assembly_treasure</code></li></ul>"
          ]
        }
      ],
      "group": "relics",
      "icon": "assets/relics/absorption_ring.png",
      "progression": {
        "maxRank": 5,
        "initial": 10,
        "factor": 0.24,
        "abilities": [
          {
            "name": [
              "Absorption",
              "Поглощение"
            ],
            "stats": [
              {
                "label": [
                  "Double souls chance",
                  "Шанс удвоения душ"
                ],
                "first": 15,
                "best": 18,
                "target": 30,
                "unit": "%"
              },
              {
                "label": [
                  "Steal chance",
                  "Шанс кражи душ"
                ],
                "first": 10,
                "best": 12,
                "target": 25,
                "unit": "%"
              },
              {
                "label": [
                  "Souls stolen",
                  "Количество душ"
                ],
                "first": 10,
                "best": 13,
                "target": 25,
                "unit": ""
              },
              {
                "label": [
                  "Leech chance",
                  "Шанс лечения"
                ],
                "first": 5,
                "best": 7,
                "target": 15,
                "unit": "%"
              },
              {
                "label": [
                  "Health restored",
                  "Восстановление здоровья"
                ],
                "first": 1,
                "best": 2,
                "target": 6,
                "unit": "HP"
              }
            ],
            "requiredLevel": 0,
            "modifiers": [
              {
                "rank": 5,
                "text": [
                  "Guaranteed effect on every fifth qualifying weapon hit",
                  "Гарантированный эффект каждого пятого подходящего удара"
                ]
              }
            ],
            "description": [
              "Killing a mob has a {0} chance to double earned souls. If ring PvP is enabled, a weapon or tool hit on a player has a {1} chance to steal up to {2} souls. If the target has no souls, it has a {3} chance to restore up to {4}.",
              "Убийство моба с вероятностью {0} удваивает полученные души. При включённом PvP кольца удар оружием или инструментом по игроку с шансом {1} крадёт до {2} душ. Если душ нет, с шансом {3} восстанавливается до {4}."
            ],
            "experience": [
              "+3 relic XP for collecting bonus souls or successfully restoring health.",
              "+3 XP реликвии за получение дополнительных душ или восстановление здоровья."
            ]
          },
          {
            "name": [
              "Torment",
              "Мучение"
            ],
            "stats": [
              {
                "label": [
                  "Soul threshold",
                  "Порог душ"
                ],
                "first": 300,
                "best": 270,
                "target": 150,
                "unit": ""
              },
              {
                "label": [
                  "Health threshold",
                  "Порог здоровья"
                ],
                "first": 40,
                "best": 36,
                "target": 20,
                "unit": "HP"
              },
              {
                "label": [
                  "Strike damage",
                  "Урон удара"
                ],
                "first": 2,
                "best": 3,
                "target": 8,
                "unit": "HP"
              }
            ],
            "requiredLevel": 0,
            "modifiers": [
              {
                "rank": 5,
                "text": [
                  "Ground shockwave",
                  "Наземная ударная волна"
                ]
              }
            ],
            "description": [
              "Collect {0} bonus souls or restore {1} through Absorption to fill the charge. When full, an empty-handed strike deals {2} and knocks the target back.",
              "Наберите {0} дополнительных душ или восстановите {1} через Поглощение, чтобы заполнить заряд. При полном заряде удар пустой рукой наносит {2} и отбрасывает цель."
            ],
            "experience": [
              "+8 relic XP for releasing Torment.",
              "+8 XP реликвии за высвобождение Мучения."
            ],
            "modes": [
              {
                "name": [
                  "Enabled",
                  "Включено"
                ],
                "rank": 0,
                "description": [
                  "Collect {0} bonus souls or restore {1} through Absorption to fill the charge. When full, an empty-handed strike deals {2} and knocks the target back.",
                  "Наберите {0} дополнительных душ или восстановите {1} через Поглощение, чтобы заполнить заряд. При полном заряде удар пустой рукой наносит {2} и отбрасывает цель."
                ]
              },
              {
                "name": [
                  "Disabled",
                  "Выключено"
                ],
                "rank": 0,
                "description": [
                  "Charge still builds. Enable Torment to release it.",
                  "Заряд продолжает накапливаться. Включите Мучение для его высвобождения."
                ]
              }
            ]
          }
        ]
      },
      "summary": [
        "Gather extra souls and unleash Torment.",
        "Собирайте дополнительные души и высвобождайте Мучение."
      ],
      "accent": "#e3ba64",
      "loot": [
        "Assembly treasure",
        "Сокровищница сборочного комплекса"
      ]
    },
    {
      "mod": "reliquified",
      "id": "compulsion_pearl",
      "title": [
        "Pearl of Compulsion",
        "Жемчужина принуждения"
      ],
      "desc": [
        "Hand · relicgoety:compulsion_pearl",
        "В руке · relicgoety:compulsion_pearl"
      ],
      "sections": [
        {
          "title": [
            "Ability and use",
            "Способности и применение"
          ],
          "body": [
            "<p>Right-click the top of a block to control nearby mobs in 8 blocks; left-click a mob to control one target for longer. Set valid attack targets in Relics settings. Excludes bosses, minibosses, owned creatures and mobs over 75 maximum HP. Shared cooldown 30 seconds after control ends. Rank 1: 10 s grace against caster; rank 5: wild peaceful and neutral ground-AI mobs; rank 10: Strength I.</p>",
            "<p>ПКМ по верхней стороне блока подчиняет мобов в радиусе 8 блоков, ЛКМ по мобу — одну цель на более долгий срок. Настройте цели атак в Relics. Не действует на боссов, мини-боссов, приручённых существ и мобов с максимумом здоровья выше 75 HP. Общий откат 30 сек. после завершения контроля. Ранг 1: защита от подчинённых 10 сек.; ранг 5: дикие мирные и нейтральные мобы с наземным ИИ; ранг 10: Сила I.</p>"
          ]
        },
        {
          "title": [
            "Experience",
            "Опыт"
          ],
          "body": [
            "<p>12 relic XP per compelled mob.</p>",
            "<p>12 XP за каждого подчинённого моба.</p>"
          ]
        },
        {
          "title": [
            "Where to find",
            "Где найти"
          ],
          "body": [
            "<p>15% chance in each matching loot table:</p><ul><li><code>goety:chests/sorcerous_keep_treasure</code></li></ul>",
            "<p>Шанс 15% для каждой подходящей таблицы добычи:</p><ul><li><code>goety:chests/sorcerous_keep_treasure</code></li></ul>"
          ]
        }
      ],
      "group": "relics",
      "icon": "assets/relics/compulsion_pearl.png",
      "progression": {
        "maxRank": 10,
        "initial": 11,
        "factor": 0.092,
        "abilities": [
          {
            "name": [
              "Kneel",
              "Падите ниц"
            ],
            "stats": [
              {
                "label": [
                  "Target count",
                  "Количество целей"
                ],
                "first": 3,
                "best": 4,
                "target": 15,
                "unit": ""
              },
              {
                "label": [
                  "Area duration",
                  "Длительность по области"
                ],
                "first": 15,
                "best": 20,
                "target": 60,
                "unit": "s"
              },
              {
                "label": [
                  "Single duration",
                  "Длительность одной цели"
                ],
                "first": 25,
                "best": 30,
                "target": 90,
                "unit": "s"
              }
            ],
            "requiredLevel": 0,
            "modifiers": [
              {
                "rank": 1,
                "text": [
                  "10-second grace period",
                  "10 сек. защиты после подчинения"
                ]
              },
              {
                "rank": 5,
                "text": [
                  "Peaceful and neutral creatures",
                  "Мирные и нейтральные существа"
                ]
              },
              {
                "rank": 10,
                "text": [
                  "Strength I",
                  "Сила I"
                ]
              }
            ],
            "description": [
              "Right-click the top of a block to compel up to {0} mobs within 8 blocks for {1}. Left-click a mob to compel a single target for {2}. Both modes share a 30-second cooldown after control ends. Bosses, minibosses, owned creatures and mobs with more than 75 maximum health are excluded.",
              "ПКМ по верхней стороне блока подчиняет до {0} мобов в радиусе 8 блоков на {1}. ЛКМ по мобу подчиняет одну цель на {2}. Общий откат 30 сек. после завершения контроля. Не действует на боссов, мини-боссов, приручённых существ и мобов с максимальным здоровьем выше 75."
            ],
            "experience": [
              "+12 relic XP per compelled mob.",
              "+12 XP реликвии за каждого подчинённого моба."
            ]
          }
        ]
      },
      "summary": [
        "Temporarily bend hostile creatures to your will.",
        "Временно подчиняйте существ своей воле."
      ],
      "accent": "#cf8df1",
      "loot": [
        "Sorcerous Keep treasure",
        "Сокровищница колдовской крепости"
      ]
    },
    {
      "mod": "reliquified",
      "id": "scalk_mask",
      "title": [
        "Scalk Mask",
        "Скалковая маска"
      ],
      "desc": [
        "Curios head · relicgoety:scalk_mask",
        "Curios: голова · relicgoety:scalk_mask"
      ],
      "sections": [
        {
          "title": [
            "Ability and use",
            "Способности и применение"
          ],
          "body": [
            "<p>Hold Sneak + Use to prepare a sonic boom; releasing either cancels without soul cost. Release and press again for another volley. Rank 5 fires in four directions with one shared cost and cooldown; each target is hit at most once.</p>",
            "<p>Удерживайте Shift + ПКМ для подготовки звукового удара; отпускание любой клавиши отменяет подготовку без расхода душ. Для нового залпа отпустите и зажмите снова. Ранг 5 выпускает четыре волны с единой стоимостью и откатом; каждая цель получает урон не более раза.</p>"
          ]
        },
        {
          "title": [
            "Experience",
            "Опыт"
          ],
          "body": [
            "<p>12 relic XP per volley damaging at least one target.</p>",
            "<p>12 XP за залп с уроном хотя бы одной цели.</p>"
          ]
        }
      ],
      "group": "relics",
      "icon": "assets/relics/scalk_mask.png",
      "progression": {
        "maxRank": 5,
        "initial": 10,
        "factor": 0.24,
        "abilities": [
          {
            "name": [
              "Sonic Boom",
              "Звуковой удар"
            ],
            "stats": [
              {
                "label": [
                  "Damage",
                  "Урон"
                ],
                "first": 4,
                "best": 5,
                "target": 10,
                "unit": "HP"
              },
              {
                "label": [
                  "Range",
                  "Дальность"
                ],
                "first": 8,
                "best": 9,
                "target": 15,
                "unit": "blocks"
              },
              {
                "label": [
                  "Preparation",
                  "Подготовка"
                ],
                "first": 6,
                "best": 5,
                "target": 3,
                "unit": "s"
              },
              {
                "label": [
                  "Cooldown",
                  "Перезарядка"
                ],
                "first": 6,
                "best": 5,
                "target": 2,
                "unit": "s"
              },
              {
                "label": [
                  "Soul cost",
                  "Стоимость душ"
                ],
                "first": 32,
                "best": 28,
                "target": 16,
                "unit": ""
              }
            ],
            "requiredLevel": 0,
            "modifiers": [
              {
                "rank": 5,
                "text": [
                  "Four directional sonic booms",
                  "Четыре направленных звуковых удара"
                ]
              }
            ],
            "description": [
              "Hold Sneak + Use for {2} to release a sonic boom that deals {0} at a range of {1}. Each volley costs {4} souls and has a cooldown of {3}. Releasing either key cancels preparation without spending souls.",
              "Удерживайте Shift + ПКМ в течение {2} для звукового удара с уроном {0} на дальность {1}. Залп расходует {4} душ, перезарядка {3}. Отпускание любой клавиши отменяет подготовку без затрат."
            ],
            "experience": [
              "+12 relic XP for a volley that damages at least one target.",
              "+12 XP реликвии за залп, нанёсший урон хотя бы одной цели."
            ]
          }
        ]
      },
      "summary": [
        "Charge and release a sonic blast.",
        "Подготовьте и выпустите звуковой удар."
      ],
      "accent": "#38c4c8",
      "loot": null
    },
    {
      "mod": "reliquified",
      "id": "resonance_beads",
      "title": [
        "Beads of Two Schools",
        "Чётки двух школ"
      ],
      "desc": [
        "Off hand + Goety wand/staff in main hand · relicgoety:resonance_beads",
        "Вторая рука + жезл/посох Goety в основной · relicgoety:resonance_beads"
      ],
      "sections": [
        {
          "title": [
            "Ability and use",
            "Способности и применение"
          ],
          "body": [
            "<p>Hit an enemy with a Goety spell, then another school within the mark window. Shield mode absorbs half of the next hit, up to the health cap, for 6 seconds. Rank 5 unlocks Quickening: next non-channeled spell preparation is 25% shorter, valid for 12 seconds. A completed combo starts a 12-second cooldown.</p>",
            "<p>Попадите заклинанием Goety, затем заклинанием другой школы по той же цели до истечения метки. Режим «Щит» на 6 сек. поглощает половину следующего удара до лимита HP. Ранг 5 открывает «Подхват»: подготовка следующего обычного заклинания на 25% короче, бонус действует 12 сек. Успешная связка запускает откат 12 сек.</p>"
          ]
        },
        {
          "title": [
            "Experience",
            "Опыт"
          ],
          "body": [
            "<p>12 relic XP per completed combo.</p>",
            "<p>12 XP за успешную связку.</p>"
          ]
        }
      ],
      "group": "relics",
      "icon": "assets/relics/resonance_beads.png",
      "progression": {
        "maxRank": 5,
        "initial": 10,
        "factor": 0.24,
        "abilities": [
          {
            "name": [
              "Resonance",
              "Созвучие"
            ],
            "stats": [
              {
                "label": [
                  "Mark duration",
                  "Длительность метки"
                ],
                "first": 6,
                "best": 7,
                "target": 10,
                "unit": "s"
              },
              {
                "label": [
                  "Shield capacity",
                  "Ёмкость щита"
                ],
                "first": 2,
                "best": 3,
                "target": 6,
                "unit": "HP"
              }
            ],
            "requiredLevel": 0,
            "modifiers": [
              {
                "rank": 5,
                "text": [
                  "Quickening mode",
                  "Режим «Подхват»"
                ]
              }
            ],
            "description": [
              "Hold the beads in your off hand and cast Goety spells using your main hand. Hits mark the target for {0}. Hitting it with a different school grants a shield for 6 seconds that absorbs half the next hit, up to {1}. Combo cooldown: 12 seconds.",
              "Держите чётки во второй руке и колдуйте жезлом или посохом Goety. Попадание оставляет метку на {0}. Заклинание другой школы по той же цели даёт щит на 6 сек., поглощающий половину следующего удара до {1}. Откат связки 12 сек."
            ],
            "experience": [
              "+12 relic XP for a completed combo.",
              "+12 XP реликвии за успешную связку."
            ],
            "modes": [
              {
                "name": [
                  "Shield",
                  "Щит"
                ],
                "rank": 0,
                "description": [
                  "Hold the beads in your off hand and cast Goety spells using your main hand. Hits mark the target for {0}. Hitting it with a different school grants a shield for 6 seconds that absorbs half the next hit, up to {1}. Combo cooldown: 12 seconds.",
                  "Держите чётки во второй руке и колдуйте жезлом или посохом Goety. Попадание оставляет метку на {0}. Заклинание другой школы по той же цели даёт щит на 6 сек., поглощающий половину следующего удара до {1}. Откат связки 12 сек."
                ]
              },
              {
                "name": [
                  "Quickening",
                  "Подхват"
                ],
                "rank": 5,
                "description": [
                  "Hit the same enemy with a spell from a different school within {0} to shorten preparation of your next non-channeled spell by 25%. Use the bonus within 12 seconds. Combo cooldown: 12 seconds.",
                  "Попадите по той же цели заклинанием другой школы в течение {0}, чтобы сократить подготовку следующего заклинания с обычным временем каста на 25%. Бонус действует 12 сек. Откат связки 12 сек."
                ]
              }
            ]
          }
        ]
      },
      "summary": [
        "Combine spells from different schools.",
        "Соединяйте заклинания разных школ."
      ],
      "accent": "#e8b263",
      "loot": null
    },
    {
      "mod": "backpacks",
      "id": "overview",
      "title": [
        "Getting started",
        "Начало игры"
      ],
      "desc": [
        "Everything you need to use the backpack.",
        "Как пользоваться рюкзаком."
      ],
      "sections": [
        {
          "title": [
            "Compatibility",
            "Совместимость"
          ],
          "body": [
            "<div class=\"table-scroll\"><table><tr><th>Minecraft</th><th>Loader</th><th>Dependencies</th></tr><tr><td>1.21.1</td><td>NeoForge</td><td>Curios API</td></tr><tr><td>26.3</td><td>NeoForge</td><td>Curios API</td></tr><tr><td>26.3</td><td>Fabric</td><td>Fabric API, Trinkets Updated</td></tr></table></div>",
            "<div class=\"table-scroll\"><table><tr><th>Minecraft</th><th>Загрузчик</th><th>Зависимости</th></tr><tr><td>1.21.1</td><td>NeoForge</td><td>Curios API</td></tr><tr><td>26.3</td><td>NeoForge</td><td>Curios API</td></tr><tr><td>26.3</td><td>Fabric</td><td>Fabric API, Trinkets Updated</td></tr></table></div>"
          ]
        },
        {
          "title": [
            "Storage and controls",
            "Хранение и управление"
          ],
          "body": [
            "<ul><li>27 storage slots.</li><li>Right-click in air while holding the backpack, or press B (rebindable).</li><li>Wear on your back or sneak + right-click a block to place it. Right-click the placed backpack to open it.</li></ul>",
            "<ul><li>27 слотов хранения.</li><li>ПКМ по воздуху с рюкзаком в руке или B (клавишу можно изменить).</li><li>Носите на спине или Shift + ПКМ по блоку, чтобы поставить. ПКМ по поставленному рюкзаку открывает его.</li></ul>"
          ]
        },
        {
          "title": [
            "Lighting",
            "Освещение"
          ],
          "body": [
            "<p>Placed Standard backpack emits level 6 block light. Optional LambDynamicLights adds dynamic light while held or worn.</p>",
            "<p>Поставленный Standard излучает свет уровня 6. С дополнительным LambDynamicLights рюкзак светится в руке или на спине.</p>"
          ]
        }
      ],
      "group": "guide",
      "branch": false
    },
    {
      "mod": "backpacks",
      "id": "styles",
      "title": [
        "Choosing a style",
        "Выбор стиля"
      ],
      "desc": [
        "Customize the appearance without replacing your storage.",
        "Настройка внешнего вида."
      ],
      "sections": [
        {
          "title": [
            "Style picker",
            "Меню кастомизации"
          ],
          "body": [
            "<ol><li>Open your backpack.</li><li>Expand the customization tab.</li><li>Select Standard, JO-39, Strawberry or an imported style.</li><li>Drag the rotating preview to inspect the model.</li></ol>",
            "<ol><li>Откройте рюкзак.</li><li>Разверните вкладку кастомизации.</li><li>Выберите Standard, JO-39, Strawberry или импортированный стиль.</li><li>Перетаскивайте вращающееся превью, чтобы осмотреть модель.</li></ol>"
          ]
        },
        {
          "title": [
            "Built-in styles",
            "Встроенные стили"
          ],
          "body": [
            "<p>Standard, JO-39 and Strawberry are included. For a personal design, create a Blockbench project using the custom model guide.</p>",
            "<p>Встроены Standard, JO-39 и Strawberry. Для собственной внешности создайте модель по руководству Blockbench.</p>"
          ]
        }
      ],
      "group": "guide",
      "branch": false
    },
    {
      "mod": "backpacks",
      "id": "custom-models",
      "title": [
        "Create your own model",
        "Создание своей модели"
      ],
      "desc": [
        "A practical Blockbench workflow, from geometry to in-game style.",
        "Практический гайд Blockbench — от геометрии до выбора стиля."
      ],
      "sections": [
        {
          "title": [
            "1. Create a project",
            "1. Создайте проект"
          ],
          "body": [
            "<ol><li>Open Blockbench and create a Java Block/Item or Generic Model project.</li><li>Build the backpack with cuboids (not polygon meshes). Keep geometry within Java model bounds.</li><li>For rotated cubes use a single axis and 0°, ±22.5° or ±45°. Face UV rotation must be a multiple of 90°.</li><li>Paint and assign PNG textures to each visible face.</li></ol>",
            "<ol><li>Откройте Blockbench и создайте Java Block/Item или Generic Model.</li><li>Соберите рюкзак из кубоидов, не полигональных mesh. Соблюдайте границы Java-модели.</li><li>Поворачивайте куб по одной оси на 0°, ±22,5° или ±45°. Поворот UV грани кратен 90°.</li><li>Нарисуйте PNG-текстуры и назначьте их видимым граням.</li></ol>"
          ]
        },
        {
          "title": [
            "2. Save and import",
            "2. Сохраните и импортируйте"
          ],
          "body": [
            "<ol><li>Save the project as .bbmodel with embedded PNG textures (not references to external files).</li><li>Open your Minecraft instance folder.</li><li>Place the .bbmodel in config/Backpacks; create the directory if needed.</li><li>Restart Minecraft, open the backpack customization menu and select the style by filename.</li></ol>",
            "<ol><li>Сохраните проект .bbmodel со встроенными PNG-текстурами, не только внешними ссылками.</li><li>Откройте папку экземпляра Minecraft.</li><li>Положите .bbmodel в config/Backpacks; создайте папку при необходимости.</li><li>Перезапустите Minecraft, откройте кастомизацию и выберите стиль по имени файла.</li></ol><pre><code>config/Backpacks/My Backpack.bbmodel</code></pre>"
          ]
        },
        {
          "title": [
            "3. Import limits",
            "3. Ограничения импорта"
          ],
          "body": [
            "<div class=\"table-scroll\"><table><tr><th>Limit (26.3 NeoForge main)</th><th>Value</th></tr><tr><td>.bbmodel</td><td>8 MiB</td></tr><tr><td>Exported cuboids</td><td>1–512 (project element limit 512)</td></tr><tr><td>Embedded PNGs</td><td>1–16</td></tr><tr><td>Texture dimensions</td><td>≤1024 × 1024 each</td></tr><tr><td>Total texture pixels per model</td><td>4,194,304</td></tr></table></div>",
            "<div class=\"table-scroll\"><table><tr><th>Ограничение (26.3 NeoForge main)</th><th>Значение</th></tr><tr><td>.bbmodel</td><td>8 МиБ</td></tr><tr><td>Кубоиды</td><td>1–512 (лимит элементов проекта 512)</td></tr><tr><td>Встроенные PNG</td><td>1–16</td></tr><tr><td>Размер каждой текстуры</td><td>до 1024 × 1024</td></tr><tr><td>Пикселей на модель</td><td>4 194 304</td></tr></table></div>"
          ]
        },
        {
          "title": [
            "4. Troubleshooting",
            "4. Если модель не появилась"
          ],
          "body": [
            "<ul><li>Verify the file extension and folder, then restart.</li><li>Check the game log for skipped models.</li><li>Replace mesh elements with cubes; embed PNG files and check UV assignments.</li><li>If a model looks wrong, adjust scale, position and display transforms in Blockbench, save and restart.</li></ul>",
            "<ul><li>Проверьте расширение и папку, затем перезапустите игру.</li><li>Проверьте лог на сообщения о пропущенных моделях.</li><li>Замените mesh на кубоиды, встройте PNG и проверьте UV.</li><li>Если внешний вид неправильный, скорректируйте масштаб, позицию и display-трансформации в Blockbench, сохраните и перезапустите.</li></ul>"
          ]
        }
      ],
      "group": "guide",
      "branch": false
    },
    {
      "mod": "backpacks",
      "id": "multiplayer",
      "title": [
        "Multiplayer models",
        "Модели в мультиплеере"
      ],
      "desc": [
        "Personal and server-provided styles.",
        "Личные и серверные стили."
      ],
      "sections": [
        {
          "title": [
            "Shared server styles",
            "Общие стили сервера"
          ],
          "body": [
            "<p>Server owners place compatible .bbmodel files in the server config/Backpacks and restart. The server distributes its models to connected clients.</p>",
            "<p>Администратор размещает совместимые .bbmodel в серверной config/Backpacks и перезапускает сервер. Сервер передаёт модели подключённым клиентам.</p>"
          ]
        },
        {
          "title": [
            "Personal styles",
            "Личные стили"
          ],
          "body": [
            "<p>With player uploads enabled, select your local model in customization. Other players can see it, but only its owner can select that personal style.</p>",
            "<p>При разрешённой загрузке игрок выбирает локальную модель в кастомизации. Другие видят её, но выбрать этот личный стиль может только владелец.</p>"
          ]
        },
        {
          "title": [
            "Server setting (26.3 NeoForge source)",
            "Настройка сервера (код 26.3 NeoForge)"
          ],
          "body": [
            "<p>The model configuration is registered as justabackpack-models.toml. allowPlayerModels defaults to true. The current code also limits personal uploads to 8 models per player and 8 MiB per upload.</p>",
            "<p>Конфигурация моделей зарегистрирована как justabackpack-models.toml. allowPlayerModels по умолчанию true. В текущем коде также установлен предел 8 личных моделей на игрока и 8 МиБ на загрузку.</p><pre><code>allowPlayerModels = true</code></pre>"
          ]
        }
      ],
      "group": "guide",
      "branch": false
    },
    {
      "mod": "cinematic",
      "id": "overview",
      "title": [
        "Installation & integration",
        "Установка и интеграция"
      ],
      "desc": [
        "Start developing cinematic addons.",
        "Начало разработки аддонов для кат-сцен."
      ],
      "sections": [
        {
          "title": [
            "Requirements",
            "Требования"
          ],
          "body": [
            "<p>API 0.1.0 · Minecraft 1.21.1 · NeoForge 21.1.265 · Java 21 · mod ID neoscutapi. Install on the server and participating clients for independent camera scenes.</p>",
            "<p>API 0.1.0 · Minecraft 1.21.1 · NeoForge 21.1.265 · Java 21 · ID neoscutapi. Для независимой камеры установите API на сервер и участвующие клиенты.</p>"
          ]
        },
        {
          "title": [
            "Gradle",
            "Gradle"
          ],
          "body": [
            "<p>Put the API JAR in libs and add this dependency.</p><pre><code>dependencies {\n    implementation files(&quot;libs/neoscutapi-0.1.0.jar&quot;)\n}</code></pre>",
            "<p>Поместите JAR API в libs и добавьте зависимость.</p><pre><code>dependencies {\n    implementation files(&quot;libs/neoscutapi-0.1.0.jar&quot;)\n}</code></pre>"
          ]
        },
        {
          "title": [
            "Mod metadata",
            "Метаданные мода"
          ],
          "body": [
            "<p>Replace example_addon with your mod ID in META-INF/neoforge.mods.toml.</p><pre><code>[[dependencies.example_addon]]\nmodId = &quot;neoscutapi&quot;\ntype = &quot;required&quot;\nversionRange = &quot;[0.1.0,0.2)&quot;\nordering = &quot;AFTER&quot;\nside = &quot;BOTH&quot;</code></pre>",
            "<p>Замените example_addon на ID своего мода в META-INF/neoforge.mods.toml.</p><pre><code>[[dependencies.example_addon]]\nmodId = &quot;neoscutapi&quot;\ntype = &quot;required&quot;\nversionRange = &quot;[0.1.0,0.2)&quot;\nordering = &quot;AFTER&quot;\nside = &quot;BOTH&quot;</code></pre>"
          ]
        }
      ],
      "group": "guide",
      "branch": false
    },
    {
      "mod": "cinematic",
      "id": "first-scene",
      "title": [
        "Your first scene",
        "Первая кат-сцена"
      ],
      "desc": [
        "Register a reusable Java scene and play it.",
        "Регистрация Java-сцены и запуск."
      ],
      "sections": [
        {
          "title": [
            "Register once",
            "Регистрация один раз"
          ],
          "body": [
            "<p>Place registration in your addon initialization. The default scene type is INTERACTIVE: the player retains controls and normal camera.</p><pre><code>import com.neocodder.darkmirror.cinematics.CinematicsAPI;\nimport com.neocodder.darkmirror.cinematics.api.scene.CinematicScene;\nimport net.minecraft.network.chat.Component;\nimport net.minecraft.resources.ResourceLocation;\nimport net.neoforged.fml.common.Mod;\n\n@Mod(&quot;example_addon&quot;)\npublic final class ExampleAddon {\n    public ExampleAddon() {\n        ResourceLocation id = ResourceLocation.fromNamespaceAndPath(&quot;example_addon&quot;, &quot;intro&quot;);\n        CinematicsAPI.registerScene(CinematicScene.builder(id)\n            .title(Component.literal(&quot;Observatory&quot;), Component.literal(&quot;The ritual begins&quot;), 5, 40, 10)\n            .waitTicks(20)\n            .dialogue(Component.literal(&quot;Guide: Look toward the tower.&quot;), 60)\n            .waitTicks(60)\n            .build());\n    }\n}</code></pre>",
            "<p>Разместите регистрацию в инициализации аддона. По умолчанию INTERACTIVE: управление и обычная камера остаются у игрока.</p><pre><code>import com.neocodder.darkmirror.cinematics.CinematicsAPI;\nimport com.neocodder.darkmirror.cinematics.api.scene.CinematicScene;\nimport net.minecraft.network.chat.Component;\nimport net.minecraft.resources.ResourceLocation;\nimport net.neoforged.fml.common.Mod;\n\n@Mod(&quot;example_addon&quot;)\npublic final class ExampleAddon {\n    public ExampleAddon() {\n        ResourceLocation id = ResourceLocation.fromNamespaceAndPath(&quot;example_addon&quot;, &quot;intro&quot;);\n        CinematicsAPI.registerScene(CinematicScene.builder(id)\n            .title(Component.literal(&quot;Observatory&quot;), Component.literal(&quot;The ritual begins&quot;), 5, 40, 10)\n            .waitTicks(20)\n            .dialogue(Component.literal(&quot;Guide: Look toward the tower.&quot;), 60)\n            .waitTicks(60)\n            .build());\n    }\n}</code></pre>"
          ]
        },
        {
          "title": [
            "Play it",
            "Запуск"
          ],
          "body": [
            "<p>Run as an in-game operator:</p><pre><code>/cutscene &quot;example_addon:intro&quot;</code></pre>",
            "<p>Выполните от имени оператора в игре:</p><pre><code>/cutscene &quot;example_addon:intro&quot;</code></pre>"
          ]
        }
      ],
      "group": "guide",
      "branch": false
    },
    {
      "mod": "cinematic",
      "id": "lifecycle",
      "title": [
        "Scene lifecycle",
        "Жизненный цикл сцены"
      ],
      "desc": [
        "Start, stop, participants and events.",
        "Запуск, остановка, участники и события."
      ],
      "sections": [
        {
          "title": [
            "Manage instances",
            "Управление экземплярами"
          ],
          "body": [
            "<p>Operate on the main server thread. The scene definition is identified by ResourceLocation and each run by its returned UUID.</p><pre><code>var scenes = CinematicsAPI.scenes();\nvar instanceId = scenes.start(server, id, List.of(player.getUUID()));\nboolean cancelled = scenes.stop(server, instanceId, &quot;Quest cancelled&quot;);\nvar result = scenes.result(server, instanceId);</code></pre>",
            "<p>Работайте в главном серверном потоке. Определение сцены идентифицируется ResourceLocation, запуск — возвращённым UUID.</p><pre><code>var scenes = CinematicsAPI.scenes();\nvar instanceId = scenes.start(server, id, List.of(player.getUUID()));\nboolean cancelled = scenes.stop(server, instanceId, &quot;Quest cancelled&quot;);\nvar result = scenes.result(server, instanceId);</code></pre>"
          ]
        },
        {
          "title": [
            "Participants & events",
            "Участники и события"
          ],
          "body": [
            "<ul><li>At least one connected player is required. addParticipant/removeParticipant change audience; old effects are not replayed. Losing the last participant cancels the run.</li><li>find and activeScenes expose immutable snapshots; result returns terminal outcome (up to 256 retained).</li><li>Subscribe to SceneEvent on NeoForge.EVENT_BUS: COMPLETED, CANCELLED, FAILED. Events can occur before start returns.</li></ul>",
            "<ul><li>Нужен хотя бы один подключённый игрок. addParticipant/removeParticipant меняют аудиторию; прошлые эффекты не повторяются. Потеря последнего участника отменяет запуск.</li><li>find и activeScenes дают неизменяемые снимки; result — итог (до 256 результатов).</li><li>Подпишитесь на SceneEvent в NeoForge.EVENT_BUS: COMPLETED, CANCELLED, FAILED. События могут возникнуть до возврата start.</li></ul>"
          ]
        }
      ],
      "group": "guide",
      "branch": false
    },
    {
      "mod": "cinematic",
      "id": "camera-actions",
      "title": [
        "Camera & timing",
        "Камера и тайминг"
      ],
      "desc": [
        "Sequential and parallel actions.",
        "Последовательные и параллельные действия."
      ],
      "sections": [
        {
          "title": [
            "Scene modes",
            "Режимы сцен"
          ],
          "body": [
            "<p>INTERACTIVE preserves controls. CINEMATIC uses a separate camera, hides HUD and locks input without moving the server-side player. One cinematic instance can own a player camera. Chain camera scenes on the following server tick.</p>",
            "<p>INTERACTIVE сохраняет управление. CINEMATIC использует отдельную камеру, скрывает HUD и блокирует управление, не перемещая серверного игрока. Камера принадлежит одному экземпляру; запускайте следующую сцену на следующем тике.</p>"
          ]
        },
        {
          "title": [
            "Timing",
            "Тайминг"
          ],
          "body": [
            "<div class=\"table-scroll\"><table><tr><th>Action</th><th>Advances</th></tr><tr><td>waitTicks</td><td>After delay</td></tr><tr><td>title / dialogue / playSound</td><td>Immediately after dispatch</td></tr><tr><td>fadeOut / fadeIn</td><td>After timer</td></tr><tr><td>cameraMove / cameraFollowEntity</td><td>After duration</td></tr><tr><td>parallel</td><td>When group completes</td></tr><tr><td>finish</td><td>Immediately completes</td></tr></table></div><p>20 ticks ≈ 1 second at 20 TPS; lag can lengthen timing.</p>",
            "<div class=\"table-scroll\"><table><tr><th>Действие</th><th>Переход</th></tr><tr><td>waitTicks</td><td>После задержки</td></tr><tr><td>title / dialogue / playSound</td><td>Сразу после отправки</td></tr><tr><td>fadeOut / fadeIn</td><td>После таймера</td></tr><tr><td>cameraMove / cameraFollowEntity</td><td>После длительности</td></tr><tr><td>parallel</td><td>После завершения группы</td></tr><tr><td>finish</td><td>Немедленно завершает</td></tr></table></div><p>20 тиков ≈ 1 секунда при 20 TPS; лаг увеличивает длительность.</p>"
          ]
        },
        {
          "title": [
            "Parallel shot",
            "Параллельная сцена"
          ],
          "body": [
            "<pre><code>CinematicScene shot = CinematicScene.builder(shotId)\n    .type(SceneType.CINEMATIC)\n    .parallel(\n        BuiltInActions.cameraMove(12.5, 82.0, -4.5, 90, 10, 60),\n        BuiltInActions.dialogue(Component.literal(&quot;The tower is ahead.&quot;), 60))\n    .waitTicks(20)\n    .build();</code></pre>",
            "<pre><code>CinematicScene shot = CinematicScene.builder(shotId)\n    .type(SceneType.CINEMATIC)\n    .parallel(\n        BuiltInActions.cameraMove(12.5, 82.0, -4.5, 90, 10, 60),\n        BuiltInActions.dialogue(Component.literal(&quot;The tower is ahead.&quot;), 60))\n    .waitTicks(20)\n    .build();</code></pre>"
          ]
        }
      ],
      "group": "guide",
      "branch": false
    },
    {
      "mod": "cinematic",
      "id": "actors",
      "title": [
        "Scripted actors",
        "Актёры"
      ],
      "desc": [
        "Spawn temporary entities and follow them.",
        "Создавайте временные сущности и следите камерой."
      ],
      "sections": [
        {
          "title": [
            "Actor builder",
            "ActorBuilder"
          ],
          "body": [
            "<p>spawnActor creates a temporary entity with scene-local ID. Use endActor to return to the scene builder, actor(id) to add actions. Actors can look, move, jump, speak and execute callbacks.</p>",
            "<p>spawnActor создаёт временную сущность с локальным ID. endActor возвращает к сцене, actor(id) добавляет действия. Актёры могут смотреть, двигаться, прыгать, говорить и исполнять callbacks.</p>"
          ]
        },
        {
          "title": [
            "Camera follow",
            "Слежение камеры"
          ],
          "body": [
            "<pre><code>CinematicScene follow = CinematicScene.builder(followId)\n    .type(SceneType.CINEMATIC)\n    .spawnActor(&quot;guide&quot;, ResourceLocation.withDefaultNamespace(&quot;villager&quot;),\n        ResourceLocation.withDefaultNamespace(&quot;overworld&quot;), 10.5, 80.0, -4.5)\n        .lookAtPlayer()\n        .say(Component.literal(&quot;Guide: This way.&quot;), 60)\n        .endActor()\n    .parallel(\n        BuiltInActions.cameraFollowEntity(\n            context -&gt; context.actors().find(&quot;guide&quot;).orElse(null), -3, 2, 0, 100),\n        ActorActions.moveTo(&quot;guide&quot;, 14.5, 80.0, -4.5, 0.05))\n    .build();</code></pre>",
            "<pre><code>CinematicScene follow = CinematicScene.builder(followId)\n    .type(SceneType.CINEMATIC)\n    .spawnActor(&quot;guide&quot;, ResourceLocation.withDefaultNamespace(&quot;villager&quot;),\n        ResourceLocation.withDefaultNamespace(&quot;overworld&quot;), 10.5, 80.0, -4.5)\n        .lookAtPlayer()\n        .say(Component.literal(&quot;Guide: This way.&quot;), 60)\n        .endActor()\n    .parallel(\n        BuiltInActions.cameraFollowEntity(\n            context -&gt; context.actors().find(&quot;guide&quot;).orElse(null), -3, 2, 0, 100),\n        ActorActions.moveTo(&quot;guide&quot;, 14.5, 80.0, -4.5, 0.05))\n    .build();</code></pre>"
          ]
        },
        {
          "title": [
            "Cleanup & animation",
            "Очистка и анимации"
          ],
          "body": [
            "<ul><li>Use loaded chunks and tracked entities in the audience dimension. Camera does not load distant chunks.</li><li>Actors removed at scene end unless keepAfterScene(); despawn() removes early. physics(noAi, noGravity) controls behavior.</li><li>Register ActorAnimationAdapter via CinematicsAPI.actorAnimations(); adapter synchronizes its own animation.</li></ul>",
            "<ul><li>Используйте загруженные чанки и отслеживаемые сущности в измерении аудитории. Камера не грузит далёкие чанки.</li><li>Актёры удаляются при завершении, кроме keepAfterScene(); despawn() удаляет раньше. physics(noAi, noGravity) управляет поведением.</li><li>Регистрируйте ActorAnimationAdapter через CinematicsAPI.actorAnimations(); адаптер сам синхронизирует анимации.</li></ul>"
          ]
        }
      ],
      "group": "guide",
      "branch": false
    },
    {
      "mod": "cinematic",
      "id": "custom-actions",
      "title": [
        "Custom actions",
        "Собственные действия"
      ],
      "desc": [
        "Extend the API with reusable actions.",
        "Расширение API своими действиями."
      ],
      "sections": [
        {
          "title": [
            "Action execution",
            "Исполнение"
          ],
          "body": [
            "<p>Use serverAction(context -> ...) for short callbacks. For multi-tick actions implement SceneAction and create fresh ActionExecution via createExecution(). Keep mutable state in the execution and release resources in cancel.</p>",
            "<p>Для коротких callbacks используйте serverAction(context -> ...). Для многотиковых действий реализуйте SceneAction и создавайте новый ActionExecution через createExecution(). Храните состояние в исполнении и освобождайте ресурсы в cancel.</p>"
          ]
        },
        {
          "title": [
            "Registry & capabilities",
            "Реестр и возможности"
          ],
          "body": [
            "<p>ActionResult controls running, advancing, completing or failing. optional() permits skips on failure; requiredFeatures() declares client features. Register factories through CinematicsAPI.customActions(). Use SceneContext and resolved world objects only during the callback.</p>",
            "<p>ActionResult управляет продолжением, переходом, завершением или ошибкой. optional() разрешает пропуск при ошибке; requiredFeatures() задаёт клиентские требования. Фабрики регистрируются через CinematicsAPI.customActions(). Используйте SceneContext и объекты мира только в рамках текущего callback.</p>"
          ]
        }
      ],
      "group": "guide",
      "branch": false
    },
    {
      "mod": "cinematic",
      "id": "commands",
      "title": [
        "Commands & troubleshooting",
        "Команды и диагностика"
      ],
      "desc": [
        "Test scenes and diagnose camera issues.",
        "Тестирование сцен и диагностика камеры."
      ],
      "sections": [
        {
          "title": [
            "Commands",
            "Команды"
          ],
          "body": [
            "<div class=\"table-scroll\"><table><tr><th>Command</th><th>Purpose</th></tr><tr><td>/cutscene &quot;namespace:path&quot;</td><td>Play scene</td></tr><tr><td>/cutscene debugg</td><td>19 showcase episodes</td></tr><tr><td>/cutscene debugg stop</td><td>Stop showcase during gap/interactive episode</td></tr><tr><td>/cutscene &quot;neoscutapi:debug/interactive&quot;</td><td>Interactive example</td></tr><tr><td>/cutscene &quot;neoscutapi:debug/camera_follow&quot;</td><td>Camera follow</td></tr><tr><td>/cutscene &quot;neoscutapi:debug/camera_path&quot;</td><td>Camera flythrough</td></tr></table></div>",
            "<div class=\"table-scroll\"><table><tr><th>Команда</th><th>Назначение</th></tr><tr><td>/cutscene &quot;namespace:path&quot;</td><td>Запустить сцену</td></tr><tr><td>/cutscene debugg</td><td>19 демонстрационных эпизодов</td></tr><tr><td>/cutscene debugg stop</td><td>Остановить в паузе или интерактивном эпизоде</td></tr><tr><td>/cutscene &quot;neoscutapi:debug/interactive&quot;</td><td>Интерактивный пример</td></tr><tr><td>/cutscene &quot;neoscutapi:debug/camera_follow&quot;</td><td>Слежение камеры</td></tr><tr><td>/cutscene &quot;neoscutapi:debug/camera_path&quot;</td><td>Пролёт камеры</td></tr></table></div>"
          ]
        },
        {
          "title": [
            "Troubleshooting",
            "Диагностика"
          ],
          "body": [
            "<ul><li>Run commands as an in-game operator. Verify client API and camera capability.</li><li>Check actor ID, dimension, loaded chunks and tracking. Inspect terminal SceneEvent and SceneResult.</li><li>0.1.0 has no visual editor, external scene format, pause/resume or restart persistence.</li></ul>",
            "<ul><li>Запускайте команды оператором в игре. Проверьте API клиента и возможность камеры.</li><li>Проверьте ID актёра, измерение, загруженные чанки и отслеживание. Изучите итоговые SceneEvent и SceneResult.</li><li>В 0.1.0 нет визуального редактора, внешнего формата сцен, паузы/возобновления и сохранения при рестарте.</li></ul>"
          ]
        }
      ],
      "group": "guide",
      "branch": false
    }
  ]
};
