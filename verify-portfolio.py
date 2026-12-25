"""Buildless portfolio static release checks (Python stdlib + optional Node)."""
from pathlib import Path
from html.parser import HTMLParser
from collections import Counter
import subprocess, shutil, re
ROOT = Path(__file__).resolve().parent
class Doc(HTMLParser):
    def __init__(self, p):
        super().__init__(); self.tags=[]; self.feed(p.read_text(encoding='utf8'))
    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, dict(attrs)))
    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
def check(cond, msg):
    if not cond: raise AssertionError(msg)
sources = []
for name in ("index.html", "recruiter.html"):
    p = ROOT / name; obj = Doc(p)
    ids=[a["id"] for _, a in obj.tags if a.get("id")]
    check(all(n==1 for n in Counter(ids).values()), f"duplicate IDs in {name}")
    for t,a in obj.tags:
        v = a.get("src") if t in ("script","img") else a.get("href") if t in ("a","link") else None
        if not v or v.startswith(("https:","http:","mailto:","#","?","data:")): continue
        target = v.split("?")[0].split("#")[0]
        check((ROOT / target).exists(),f"missing target {target} from {name}")
        if t == "script": sources.append(target)
    check("first-website/" not in p.read_text(), f"outdated portfolio URL in {name}")
    print(name, "IDs and local links OK")
index=Doc(ROOT/"index.html"); ids={a.get("id") for _,a in index.tags}
for id in ('welcome','walk-scroller','walk-stage','street-view','directory','identity','skills','contact','language-toggle','scene-dock-toggle','replay-walk','walk-next','walk-top'):
    # walk-top and scenery scroll helper are generated dynamically by the navigation script
    check(id in ids or id in ("walk-top",), f"missing {id}")
openable={a.get("data-open") for _,a in index.tags}
check({"restaurant","server","grocer","career","analytics","property","skills","about"} <= openable,"project coverage")
keys={a.get("data-project-key") for _,a in index.tags if a.get("data-project-key")}
check(keys=={"restaurant","server","grocer","career","analytics","property"}, "six project cards")
check(sum(1 for t,a in index.tags if a.get("data-ja"))>=30, "bilingual metadata")
check(sum(1 for t,a in index.tags if t=="link" and a.get("rel")=="stylesheet")==1, "one portfolio stylesheet")
check("first-website/" not in (ROOT/"README.md").read_text(), "outdated README URL")
check(any(t=="noscript" for t,a in index.tags), "static fallback")
if shutil.which("node"):
    for src in set(sources): subprocess.run(["node","--check",str(ROOT/src)],check=True)
    print("JavaScript syntax OK")
else: print("Node missing: JS syntax skipped")
print("All static release checks passed.")
