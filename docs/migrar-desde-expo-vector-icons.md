[English](migrate-from-expo-vector-icons.md) · **Español**

# Migrar desde @expo/vector-icons

youricons sustituye a los juegos de @expo/vector-icons (Feather, MaterialCommunityIcons, Ionicons, Entypo,
MaterialIcons, AntDesign, Octicons, FontAwesome…) con **un solo componente y un solo estilo coherente**:

```tsx
// antes
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
<Feather name="trash-2" size={20} color="#333" />
<MaterialCommunityIcons name="progress-clock" size={20} color="#333" />

// después
import { YIcon } from 'youricons/react-native';
<YIcon name="trash" size={20} color="#333" />
<YIcon name="clock-progress" size={20} color="#333" />
```

Además, cualquier icono puede salir en otro estilo, grosor o esquinas sin cambiar de librería:
`<YIcon name="trash" variant="duotone" weight="bold" corners="soft" />`.

## Peso

| | @expo/vector-icons (los 19 juegos) | youricons `<YIcon>` (todos los iconos y estilos) |
|---|---|---|
| Fuentes TTF dentro de la app | 4,1 MB | ninguna (dibuja en SVG con react-native-svg) |
| Código en la app (Hermes) | ~0,5 MB | ~1,3 MB |
| **Total en la app** | **~4,6 MB** | **~1,3 MB** |

## Nombres que cambian

La mayoría de los iconos de **Feather** tienen el mismo nombre en youricons (`home`, `user`, `camera`,
`chevron-down`, `map-pin`, `bell`…). Estos son los que cambian:

| Juego | Nombre en @expo/vector-icons | youricons |
|---|---|---|
| AntDesign | `close` | `x` |
| AntDesign | `warning` | `alert-triangle` |
| Entypo | `chevron-thin-right` | `chevron-right` |
| Entypo | `dots-three-horizontal` | `more-horizontal` |
| Entypo | `dots-three-vertical` | `more-vertical` |
| Entypo | `progress-two` | `progress-bar` |
| Feather | `bar-chart-2` | `bar-chart` |
| Feather | `check-square` | `square-check` |
| Feather | `download-cloud` | `cloud-download` |
| Feather | `edit-3` | `pencil-line` |
| Feather | `maximize-2` | `maximize` |
| Feather | `message-circle` | `message` |
| Feather | `refresh-cw` | `refresh` |
| Feather | `slash` | `ban` |
| Feather | `trash-2` | `trash` |
| Feather | `upload-cloud` | `cloud-upload` |
| FontAwesome | `exclamation-triangle` | `alert-triangle` |
| FontAwesome | `hand-grab-o` | `hand-fist` |
| FontAwesome | `hand-stop-o` | `hand` |
| FontAwesome6 | `bars-progress` | `gantt-chart` |
| Fontisto | `close` | `x` |
| Foundation | `marker` | `map-pin` |
| Ionicons | `checkmark-done` | `check-double` |
| Ionicons | `close` | `x` |
| Ionicons | `document-outline` | `file` |
| Ionicons | `ellipsis-horizontal` | `more-horizontal` |
| Ionicons | `folder-open-sharp` | `folder-open` |
| Ionicons | `images-outline` | `images` |
| Ionicons | `information-circle-outline` | `info` |
| Ionicons | `trash-outline` | `trash` |
| Ionicons | `warning-outline` | `alert-triangle` |
| MaterialCommunityIcons | `alert-outline` | `alert-triangle` |
| MaterialCommunityIcons | `calendar-edit` | `calendar-pen` |
| MaterialCommunityIcons | `checkbox-marked-outline` | `square-check` |
| MaterialCommunityIcons | `checkbox-multiple-marked-outline` | `copy-check` |
| MaterialCommunityIcons | `clipboard-check-outline` | `clipboard-check` |
| MaterialCommunityIcons | `clipboard-text-outline` | `clipboard-list` |
| MaterialCommunityIcons | `comment-plus-outline` | `message-plus` |
| MaterialCommunityIcons | `file-tree-outline` | `folder-tree` |
| MaterialCommunityIcons | `form-textbox` | `text-input` |
| MaterialCommunityIcons | `format-list-checks` | `list-checks` |
| MaterialCommunityIcons | `pencil-ruler-outline` | `pencil-ruler` |
| MaterialCommunityIcons | `progress-clock` | `clock-progress` |
| MaterialCommunityIcons | `sitemap-outline` | `sitemap` |
| MaterialCommunityIcons | `timer-sand` | `hourglass` |
| MaterialIcons | `change-circle` | `refresh` |
| MaterialIcons | `content-copy` | `copy` |
| MaterialIcons | `draw` | `signature` |
| MaterialIcons | `traffic` | `traffic-light` |
| Octicons | `checklist` | `list-checks` |
| Octicons | `comment-discussion` | `messages` |

## Mismo nombre

`activity` · `alert-circle` · `alert-triangle` · `align-left` · `arrow-left` · `arrow-right` · `bell` · `briefcase` · `calendar` · `calendar-arrow-right` · `calendar-plus` · `camera` · `check` · `check-circle` · `chevron-down` · `chevron-left` · `chevron-right` · `chevron-up` · `circle` · `clipboard` · `clock` · `cloud-off` · `copy` · `corner-down-right` · `corner-up-left` · `cpu` · `crosshair` · `disc` · `download` · `eye` · `eye-off` · `file` · `file-text` · `flag` · `folder` · `folder-plus` · `globe` · `grid` · `hash` · `history` · `home` · `image` · `inbox` · `info` · `layers` · `list` · `lock` · `log-out` · `map` · `map-pin` · `message-square` · `mic` · `minus` · `move` · `paperclip` · `pause` · `pause-circle` · `pencil-ruler` · `pie-chart` · `play` · `plus` · `rotate-ccw` · `rotate-cw` · `save` · `send` · `shield` · `smartphone` · `square` · `tag` · `thumbs-down` · `thumbs-up` · `traffic-cone` · `trending-up` · `type` · `upload` · `user` · `user-check` · `users` · `video` · `wifi` · `wifi-off` · `x` · `x-circle` · `zap`

¿Falta alguno? Búscalo en la web (por nombre o por etiqueta, en español o en inglés) o propón uno nuevo desde la
sección *Comunidad*.
