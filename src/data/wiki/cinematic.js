export const cinematicArticles = [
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
];
