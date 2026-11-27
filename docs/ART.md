# Art direction und Bildgenerierung

Alle sechs Bilder wurden am 27. November 2026 mit dem **integrierten Imagegen-Werkzeug** erzeugt. Kein CLI- oder API-Fallback wurde eingesetzt. Die PNG-Originale bleiben bei den generierten Dateien im lokalen Arbeitsumfeld erhalten; im Repository liegen optimierte WebP- beziehungsweise JPEG-Ausgaben. Die Umwandlung ändert nur Format, Auflösung und Kompression, nicht den Bildinhalt.

## Asset-Liste

| Repository-Datei | Generiertes Original | Zweck |
| --- | --- | --- |
| `assets/garden-art.webp` | `exec-df2a66e7-1c05-4beb-ab86-9afe09ca75e5.png` | Gemalter Gartenhintergrund, 1254 × 1254 |
| `assets/mario-garden.webp` | `exec-8291e821-e282-4c2b-9489-fa1804bd428d.png` | Mario spielt allein, 1536 × 1024 |
| `assets/aik-garden.webp` | `exec-5010d41c-99ed-4136-a437-a38d071050f9.png` | Aik spielt allein, 1536 × 1024 |
| `assets/together-garden.webp` | `exec-818994ed-6876-467b-8e66-611f16fc4e9a.png` | Gemeinsam planen, 1536 × 1024 |
| `assets/versus-garden.webp` | `exec-5999e3fd-ace1-40ed-80f3-539c8781adef.png` | Freundliches fiktives Duell, 1536 × 1024 |
| `assets/og-game.jpg` | `exec-adaaf50e-b37a-4f3e-8e6d-e2ae0bf9210a.png` | Gartenwache-Cover, 1536 × 809 |

Die beiden Figurenreferenzen stammen von der ausdrücklich vorgegebenen [Mario-&-Aik-Seite](https://mishmash.work/mario-and-aik). Mario: Mensch mit kurzer grauer Frisur, grauem Bart und roter Brille. Aik: freundliche facettierte blau-weiße Dreiecksfigur mit Augen. Die Originale der Referenzen werden nicht erneut im Repository verteilt. Bildquellen sind in [PROVENANCE.md](PROVENANCE.md) verlinkt.

## Prompt-Set

Für die ersten fünf Bilder wurde der folgende gemeinsame Präfix mit dem jeweiligen Asset-Prompt kombiniert. Bei Figurenbildern wurden beide Referenzen als Bildvorlagen übergeben; der jeweilige Asset-Prompt legt fest, wer tatsächlich erscheint. Alle Ausgaben haben einen deckenden Hintergrund.

### Gemeinsamer Präfix

> Premium hand-painted storybook game illustration for Gartenwache, a cozy botanical tower defense by Mario & Aik. Rich emerald and teal foliage, warm golden sunlight, luminous lavender flowers, tactile painted brushwork, sophisticated inviting art direction, crisp detailed forms, no logos, no letters, no watermark.

### Garten

> Asset type: square top-down game board background, orthographic overhead camera. A peaceful enclosed lush garden clearing. A deep green meadow, moss, subtle natural speckled grass textures in the central 85 percent. Ornate detailed leafy foliage, ferns, small pink flowers, lavender, and stones around outermost edge only. Central area quiet open grassy ground with subtle tonal variation, very readable for overlaying paths, plant towers and tiny creatures in code. NO pathways, NO characters, NO objects or flower beds in center, no interface. Square composition.

### Mario

> Asset type: landscape editorial portrait. Use reference 1 to preserve the recognizable illustrated middle-aged human Mario: short greying hair, close grey beard, red rectangular glasses and kind blue eyes. Reference 2 defines the shared illustrated style but Aik does NOT appear here. Mario wearing a forest green casual linen shirt, seated at a wooden desk on a sunlit garden veranda, focused and smiling while playing a botanical strategy game on a tablet. Device angled so screen content is a simple indistinct garden scene, no text. Flowers and a terracotta watering can around him. Natural expressive hands. Landscape 3:2 composition.

### Aik

> Asset type: landscape editorial portrait. Only Aik from reference 2 appears. Preserve Aik as a friendly faceted geometric BLUE and WHITE angular rounded triangular AI mascot, with two large kind eyes, no human body, NOT a humanoid robot. Reference1 is contextual style only, do NOT show Mario. Aik floats beside a tablet on a garden workbench, looking thoughtfully at the botanical strategy game, with a small glowing warm-yellow strategy line drawn in the air. Ferns and purple lavender softly frame the scene. Rich blue facets, cream-white face. Landscape 3:2 composition.

### Zusammen

> Asset type: wide editorial scene for an about page. Preserve Mario from reference 1, short grey hair, neat short grey beard, red rectangular glasses, green casual shirt. Preserve Aik from reference 2 as friendly faceted blue-and-white triangular floating AI character with eyes, NOT a humanoid robot. Mario and Aik are comfortably TOGETHER on the SAME SIDE of a wooden garden table, both smiling and looking at ONE tablet between them, collaborating on a garden strategy game. Aik points with a friendly floating geometric light gesture, Mario has natural hands. Lush garden greenhouse background, warm afternoon light, golden flowers. Artistic illustration, not documentary. Landscape 3:2 composition.

### Gegeneinander

> Asset type: wide editorial scene for an about page. Preserve Mario from reference 1, short grey hair, short grey beard, red rectangular glasses, forest-green shirt. Preserve Aik from reference 2 as friendly blue-and-white faceted triangular floating AI mascot with eyes, NOT humanoid. Friendly competition: Mario and Aik face each other across a garden picnic table, each has their OWN tablet, they exchange playful determined smiles as if trying to outscore each other at a garden game. Mario one side and floating Aik on the other, natural hands for Mario. No scoreboard, no text, no logos. Cozy night garden, tiny fireflies and warm lantern light, lavender, deep emerald foliage. Landscape 3:2 composition.

### Social-Cover

> Use case: stylized-concept. Asset type: landscape social preview cover for a premium botanical tower-defense browser game. Wide 1.9:1 landscape composition. A lush hand-painted storybook garden in deep emerald and teal, golden warm sunbeams, a meandering ochre garden path with charming small snails and beetles, golden sunflower defender, luminous purple lavender, a copper water sprinkler and a little woven beehive. Sophisticated tactile painterly illustration, inviting clever playful atmosphere, no violence. Big beautifully readable elegant cream serif title in upper central area exactly 'GARTENWACHE'. Smaller clean subtitle exactly 'Ein kleiner Garten. Dein großer Plan.' No other text, no logos, no watermarks, generous safe margins.

## Einordnung

Die auf Tablets innerhalb der Illustrationen dargestellten Szenen sind künstlerische Motive und keine dokumentarischen Screenshots des Spiels. Die echte Spielansicht zeichnet eigene Pflanzen, Besucher, Wege und Effekte dynamisch per Canvas über den gemalten Hintergrund. Darstellung und Bedienung werden anhand tatsächlicher Browser-Screenshots geprüft. Die endgültigen Fotos beziehungsweise Screenshots im Veröffentlichungsprotokoll sind davon getrennt.
