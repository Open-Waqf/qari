"""Recording rig: the laptop plays each clip on its speakers, the phone browser records its raw
microphone (no echo cancelling, noise suppression or gain control, like the app) and sends the sound back.

Usage: python rig/rig.py <workspace dir> <position name, for example near or far>
1) python rig/make_playlist.py <workspace dir>
2) plug the phone in, run: adb reverse tcp:8765 tcp:8765
3) start this script, open http://localhost:8765/ in the phone browser, tap Start, keep the room quiet
Recordings land in <workspace>/phone/<position>/. Needs ffmpeg and ffplay."""
import json, subprocess, sys, threading, time, struct
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
ROOT, COND = Path(sys.argv[1]), sys.argv[2]
OUT = ROOT / "phone" / COND; OUT.mkdir(parents=True, exist_ok=True)
PL = json.load(open(ROOT / "playlist.json"))
todo = [c for c in PL if not (OUT / (c["id"] + ".wav")).exists()]
state = {"i": 0, "done": False}
PAGE = """<!doctype html><meta name=viewport content="width=device-width"><body style="font:20px sans-serif;padding:24px">
<h3>Qari Finder test recorder</h3><button id=b style="font-size:28px;padding:20px">Start</button><pre id=l></pre><script>
const log=t=>l.textContent=t+"\\n"+l.textContent.slice(0,600);
b.onclick=async()=>{b.disabled=true;
 const s=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
 try{await navigator.wakeLock.request('screen')}catch(e){}
 const ctx=new AudioContext();const src=ctx.createMediaStreamSource(s);const sp=ctx.createScriptProcessor(4096,1,1);
 let buf=null;sp.onaudioprocess=e=>{if(buf)buf.push(new Float32Array(e.inputBuffer.getChannelData(0)))};
 const g=ctx.createGain();g.gain.value=0;src.connect(sp);sp.connect(g);g.connect(ctx.destination);
 log("mic on, rate "+ctx.sampleRate+" "+JSON.stringify(s.getAudioTracks()[0].getSettings()));
 while(true){const j=await (await fetch('/next')).json();if(j.done){log("ALL DONE. You can close this tab.");break}
  log("recording "+j.id);buf=[];await new Promise(r=>setTimeout(r,j.ms));const b2=buf;buf=null;
  await fetch('/up?id='+encodeURIComponent(j.id)+'&sr='+ctx.sampleRate,{method:'POST',body:new Blob(b2)});}
 s.getTracks().forEach(t=>t.stop());ctx.close();};
</script>"""
class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def _send(self, body, ct="application/json"):
        self.send_response(200); self.send_header("Content-Type", ct); self.send_header("Content-Length", str(len(body))); self.end_headers(); self.wfile.write(body)
    def do_GET(self):
        if self.path == "/": return self._send(PAGE.encode(), "text/html")
        if self.path == "/next":
            if state["i"] >= len(todo):
                state["done"] = True; return self._send(b'{"done":true}')
            c = todo[state["i"]]
            threading.Timer(0.7, lambda: subprocess.run(["ffplay", "-v", "error", "-nodisp", "-autoexit", c["file"]])).start()
            return self._send(json.dumps({"id": c["id"], "ms": 11500}).encode())
    def do_POST(self):
        q = dict(p.split("=") for p in self.path.split("?")[1].split("&"))
        raw = self.rfile.read(int(self.headers["Content-Length"]))
        from urllib.parse import unquote
        cid, sr = unquote(q["id"]), int(float(q["sr"]))
        tmp = OUT / "_t.f32"; tmp.write_bytes(raw)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", str(tmp), str(OUT / (cid + ".wav"))], check=True)
        tmp.unlink(); state["i"] += 1
        print(f"[{state['i']}/{len(todo)}] {cid} sr={sr} {len(raw)//4/sr:.1f}s", flush=True)
        self._send(b"{}")
srv = ThreadingHTTPServer(("127.0.0.1", 8765), H)
threading.Thread(target=srv.serve_forever, daemon=True).start()
print(f"rig ready, position={COND}, {len(todo)} clips to record", flush=True)
t0 = time.time()
while not state["done"] and time.time() - t0 < 3600: time.sleep(1)
time.sleep(1); print("finished" if state["done"] else "TIMEOUT", flush=True)
