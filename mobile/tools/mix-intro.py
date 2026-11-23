"""Lipește jingle-ul și strigătul copiilor într-un singur fișier pentru intro.

Rulare (din rădăcina repo-ului), cu fișierele WAV stereo 44,1 kHz făcute cu afconvert:
  afconvert -f WAVE -d LEI16@44100 -c 2 jingle.m4a jingle.wav
  afconvert -f WAVE -d LEI16@44100 -c 2 strigat.mp3 strigat.wav
  python3 mobile/tools/mix-intro.py jingle.wav strigat.wav 2.5 out.wav
  afconvert -f m4af -d aac -b 128000 out.wav mobile/assets/audio/intro.m4a

Al treilea argument = secunda la care începe fișierul cu strigătul. Momentele din
mobile/src/components/intro.tsx (SHOUT_AT, CHEER_AT, TOTAL) se potrivesc după rezultat.
"""
import struct, sys, wave

SR = 44100


def read(path):
    b = open(path, "rb").read()
    i, ch = 12, 2
    while True:
        cid = b[i : i + 4]
        sz = struct.unpack("<I", b[i + 4 : i + 8])[0]
        if cid == b"fmt ":
            ch = struct.unpack("<H", b[i + 10 : i + 12])[0]
        if cid == b"data":
            data = b[i + 8 : i + 8 + sz]
            break
        i += 8 + sz + (sz & 1)
    s = struct.unpack("<%dh" % (len(data) // 2), data)
    if ch == 1:
        return list(s), list(s)
    return list(s[0::2]), list(s[1::2])


jingle, shout, offset, out = sys.argv[1], sys.argv[2], float(sys.argv[3]), sys.argv[4]
# Al cincilea argument (opțional): cât de lungă e stingerea de la final, în secunde.
fade_seconds = float(sys.argv[5]) if len(sys.argv) > 5 else 0.45
jl, jr = read(jingle)
sl, sr_ = read(shout)
start = int(offset * SR)
n = max(len(jl), start + len(sl))
fade = int(fade_seconds * SR)  # coada strigătului se stinge lin
gain_shout = 1.15
frames = []
for i in range(n):
    l = jl[i] if i < len(jl) else 0
    r = jr[i] if i < len(jr) else 0
    k = i - start
    if 0 <= k < len(sl):
        g = gain_shout * min(1.0, (len(sl) - k) / fade)
        l += sl[k] * g
        r += sr_[k] * g
    # limitare blândă, ca vârfurile să nu „spargă” sunetul
    for v in (l, r):
        v = v / 32768.0
        v = v if abs(v) < 0.8 else (0.8 + (abs(v) - 0.8) / (1 + (abs(v) - 0.8) * 5)) * (1 if v > 0 else -1)
        frames.append(int(max(-1, min(1, v)) * 32767))
w = wave.open(out, "w")
w.setnchannels(2)
w.setsampwidth(2)
w.setframerate(SR)
w.writeframes(struct.pack("<%dh" % len(frames), *frames))
w.close()
print("durata %.2f s" % (n / SR))
