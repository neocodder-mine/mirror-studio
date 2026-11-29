export const backpackArticles = [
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
  }
];
