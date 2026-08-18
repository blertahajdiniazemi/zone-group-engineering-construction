"""Generates the six project placeholder illustrations.

Run once: python3 build_placeholders.py
Not needed at runtime — the SVGs it writes are committed to images/.
"""
import os

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "images")

HEAD = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#241E1A"/><stop offset="100%" stop-color="#14110F"/>
    </linearGradient>
    <pattern id="g" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M24 0H0V24" stroke="#D4C2AF" stroke-opacity="0.07"/>
    </pattern>
  </defs>
  <rect width="480" height="360" fill="url(#bg)"/>
  <rect width="480" height="360" fill="url(#g)"/>
  <g stroke="#D4C2AF" stroke-opacity="0.12">
    <path d="M0 60h480M0 300h480M60 0v360M420 0v360"/>
  </g>
"""

FOOT = """
  <g stroke="#C78157" stroke-opacity="0.8">
    <path d="M24 24h20M24 24v20M456 24h-20M456 24v20M24 336h20M24 336v-20M456 336h-20M456 336v-20"/>
  </g>
  <text x="240" y="338" font-family="monospace" font-size="9" fill="#C78157" fill-opacity="0.7"
        text-anchor="middle" letter-spacing="3">SHEMBULL — ZËVENDËSO</text>
  <text x="240" y="46" font-family="monospace" font-size="9" fill="#D4C2AF" fill-opacity="0.45"
        text-anchor="middle" letter-spacing="2">{label}</text>
</svg>
"""

MOTIFS = {}

# --- Office: open-plan floor plan with desk clusters ---
MOTIFS["project-office"] = ("PLAN — ZYRE", """
  <g stroke="#D4C2AF" stroke-opacity="0.5" stroke-width="1.5">
    <rect x="84" y="88" width="312" height="184"/>
  </g>
  <g stroke="#D4C2AF" stroke-opacity="0.3">
    <path d="M84 200h96M180 88v184M300 88v112M300 200h96"/>
  </g>
  <g stroke="#C78157" stroke-width="1.3">
    <rect x="102" y="106" width="28" height="44"/><rect x="138" y="106" width="28" height="44"/>
    <rect x="102" y="222" width="28" height="34"/><rect x="138" y="222" width="28" height="34"/>
    <rect x="204" y="116" width="72" height="28"/>
  </g>
  <g stroke="#C78157" stroke-opacity="0.45">
    <circle cx="240" cy="220" r="24"/><path d="M216 220h48M240 196v48"/>
  </g>
  <g stroke="#D4C2AF" stroke-opacity="0.35">
    <path d="M330 118h48M330 134h48M330 150h30"/>
    <path d="M318 232h60v24h-60z"/>
  </g>
  <g stroke="#C78157" stroke-opacity="0.7">
    <path d="M84 160h-14M396 160h14"/>
  </g>
""")

# --- Residential: apartment block elevation ---
MOTIFS["project-residential"] = ("ELEVACION — BANIM", """
  <g stroke="#D4C2AF" stroke-opacity="0.45" stroke-width="1.5">
    <path d="M108 276V104h264v172"/>
    <path d="M96 276h288"/>
  </g>
  <g stroke="#D4C2AF" stroke-opacity="0.28">
    <path d="M108 148h264M108 190h264M108 232h264"/>
  </g>
  <g stroke="#C78157" stroke-opacity="0.85" stroke-width="1.2">
    <rect x="126" y="118" width="34" height="22"/><rect x="178" y="118" width="34" height="22"/>
    <rect x="268" y="118" width="34" height="22"/><rect x="320" y="118" width="34" height="22"/>
    <rect x="126" y="160" width="34" height="22"/><rect x="178" y="160" width="34" height="22"/>
    <rect x="268" y="160" width="34" height="22"/><rect x="320" y="160" width="34" height="22"/>
    <rect x="126" y="202" width="34" height="22"/><rect x="320" y="202" width="34" height="22"/>
  </g>
  <g fill="#C78157" fill-opacity="0.12">
    <rect x="178" y="202" width="34" height="22"/><rect x="268" y="202" width="34" height="22"/>
  </g>
  <g stroke="#D4C2AF" stroke-opacity="0.4">
    <path d="M222 232h36v44h-36z"/>
    <path d="M228 148h24v84h-24z" stroke-opacity="0.2"/>
  </g>
  <g stroke="#D4C2AF" stroke-opacity="0.3">
    <path d="M88 104v172M82 104h12M82 276h12"/>
  </g>
""")

# --- Hospitality: hotel room plan repeated ---
MOTIFS["project-hospitality"] = ("PLAN — HOTELIERI", """
  <g stroke="#D4C2AF" stroke-opacity="0.5" stroke-width="1.5">
    <rect x="72" y="92" width="336" height="176"/>
  </g>
  <g stroke="#D4C2AF" stroke-opacity="0.32">
    <path d="M72 156h336M72 204h336"/>
    <path d="M156 92v64M240 92v64M324 92v64M156 204v64M240 204v64M324 204v64"/>
  </g>
  <g stroke="#C78157" stroke-opacity="0.85" stroke-width="1.2">
    <rect x="92" y="106" width="40" height="30"/><rect x="176" y="106" width="40" height="30"/>
    <rect x="260" y="106" width="40" height="30"/><rect x="344" y="106" width="40" height="30"/>
    <rect x="92" y="222" width="40" height="30"/><rect x="176" y="222" width="40" height="30"/>
    <rect x="260" y="222" width="40" height="30"/><rect x="344" y="222" width="40" height="30"/>
  </g>
  <g stroke="#D4C2AF" stroke-opacity="0.28">
    <path d="M112 142v14M196 142v14M280 142v14M364 142v14"/>
    <path d="M112 218v-14M196 218v-14M280 218v-14M364 218v-14"/>
  </g>
  <path d="M72 180h336" stroke="#C78157" stroke-opacity="0.4" stroke-dasharray="6 5"/>
  <text x="240" y="184" font-family="monospace" font-size="8" fill="#C78157" fill-opacity="0.6"
        text-anchor="middle" letter-spacing="2">KORRIDOR</text>
""")

# --- Industrial: portal frame hall with duct ---
MOTIFS["project-industrial"] = ("SEKSION — INDUSTRI", """
  <g stroke="#C78157" stroke-width="2.2">
    <path d="M96 276V150M384 276V150M96 150l144-46 144 46"/>
  </g>
  <g stroke="#C78157" stroke-opacity="0.4">
    <path d="M240 104v46M168 127v23M312 127v23"/>
    <path d="M96 150l72-23M168 127l72 23M240 150l72-23M312 127l72 23"/>
  </g>
  <path d="M72 276h336" stroke="#D4C2AF" stroke-opacity="0.45" stroke-width="1.5"/>
  <g stroke="#D4C2AF" stroke-opacity="0.3">
    <path d="M96 200h288"/>
    <path d="M144 276V200M192 276V200M288 276V200M336 276V200" stroke-opacity="0.16"/>
  </g>
  <g stroke="#C78157" stroke-opacity="0.8" stroke-width="1.4">
    <path d="M120 178h216"/>
    <path d="M160 178v16h24v-16M280 178v16h24v-16"/>
  </g>
  <g stroke="#D4C2AF" stroke-opacity="0.35">
    <rect x="204" y="232" width="72" height="44"/>
    <path d="M204 254h72M240 232v44"/>
  </g>
  <g stroke="#D4C2AF" stroke-opacity="0.3">
    <path d="M96 300h288M96 294v12M384 294v12"/>
  </g>
""")

# --- Renovation: split existing / upgraded ---
MOTIFS["project-renovation"] = ("RIKONSTRUKSION", """
  <g stroke="#D4C2AF" stroke-opacity="0.32" stroke-width="1.4">
    <rect x="72" y="100" width="156" height="168"/>
    <path d="M72 160h156M72 214h156M124 100v168M176 100v168"/>
  </g>
  <text x="150" y="288" font-family="monospace" font-size="8.5" fill="#D4C2AF" fill-opacity="0.4"
        text-anchor="middle" letter-spacing="2">EKZISTUESE</text>
  <g stroke="#C78157" stroke-width="1.6">
    <rect x="252" y="100" width="156" height="168"/>
  </g>
  <g stroke="#C78157" stroke-opacity="0.55">
    <path d="M252 186h156"/>
    <path d="M320 100v86M356 186v82"/>
  </g>
  <g stroke="#C78157" stroke-opacity="0.85" stroke-width="1.2">
    <rect x="268" y="118" width="36" height="24"/><rect x="336" y="118" width="56" height="24"/>
    <path d="M268 206h30v46h-30zM372 206h20v46h-20z"/>
  </g>
  <g fill="#C78157" fill-opacity="0.09"><rect x="252" y="100" width="156" height="168"/></g>
  <text x="330" y="288" font-family="monospace" font-size="8.5" fill="#C78157" fill-opacity="0.75"
        text-anchor="middle" letter-spacing="2">E MODERNIZUAR</text>
  <g stroke="#C78157" stroke-width="1.6">
    <path d="M232 184h16M242 178l8 6-8 6"/>
  </g>
""")

# --- Fit-out: reflected ceiling plan ---
MOTIFS["project-fitout"] = ("PLAN TAVANI — FIT-OUT", """
  <g stroke="#D4C2AF" stroke-opacity="0.5" stroke-width="1.5">
    <rect x="84" y="92" width="312" height="176"/>
  </g>
  <g stroke="#D4C2AF" stroke-opacity="0.2">
    <path d="M84 128h312M84 164h312M84 200h312M84 236h312"/>
    <path d="M136 92v176M188 92v176M240 92v176M292 92v176M344 92v176"/>
  </g>
  <g stroke="#C78157" stroke-width="1.4">
    <path d="M100 110h24M152 110h24M204 110h24M256 110h24M308 110h24M360 110h24"/>
    <path d="M100 182h24M152 182h24M204 182h24M256 182h24M308 182h24M360 182h24"/>
    <path d="M100 254h24M152 254h24M204 254h24M256 254h24M308 254h24M360 254h24"/>
  </g>
  <g stroke="#C78157" stroke-opacity="0.5">
    <rect x="146" y="140" width="32" height="14"/><rect x="302" y="140" width="32" height="14"/>
    <rect x="146" y="212" width="32" height="14"/><rect x="302" y="212" width="32" height="14"/>
  </g>
  <g stroke="#D4C2AF" stroke-opacity="0.35">
    <circle cx="240" cy="146" r="6"/><circle cx="240" cy="218" r="6"/>
  </g>
""")


def main():
    for name, (label, motif) in MOTIFS.items():
        svg = HEAD + motif + FOOT.format(label=label)
        path = os.path.join(OUT, name + ".svg")
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(svg)
        print("wrote", path)


if __name__ == "__main__":
    main()
