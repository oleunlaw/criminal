"""형사 대표 유튜브 채널(@lawoleun)의 최신 영상 목록을 videos.json 으로 만든다.
깃허브 자동 작업(.github/workflows/videos.yml)이 하루 한 번 돌린다. 직접 돌려도 된다: python tools/update_videos.py
- 채널 RSS(최신 15편)를 읽는다. 쇼츠·롱폼을 섞어 올린 순서대로 둔다.
- 쇼츠인지는 youtube.com/shorts/<ID> 가 그대로 열리는지(200)로 가린다. 롱폼은 다른 주소로 넘긴다.
- 제목 끝의 #해시태그는 화면에서 빼고, 일반 태그가 아닌 첫 해시태그를 작은 분류 칸에 쓴다.
"""
import json, os, re, sys, urllib.request, urllib.error
import xml.etree.ElementTree as ET

CHANNEL_ID = "UCU3Yi-AuahS7YRPROZe-nHA"  # @lawoleun
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "videos.json")
GENERIC = {"형사사건", "형사전문변호사", "형사변호사", "고소대리변호사", "고소대리", "shorts", "쇼츠", "법무법인오른", "박석주변호사"}
UA = {"User-Agent": "Mozilla/5.0 (site video list updater)"}
NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None


def is_short(vid):
    op = urllib.request.build_opener(NoRedirect)
    try:
        r = op.open(urllib.request.Request(f"https://www.youtube.com/shorts/{vid}", headers=UA, method="HEAD"), timeout=15)
        return r.status == 200
    except urllib.error.HTTPError as e:
        return False if 300 <= e.code < 400 else None
    except Exception:
        return None


def main():
    raw = urllib.request.urlopen(urllib.request.Request(
        f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL_ID}", headers=UA), timeout=20).read()
    root = ET.fromstring(raw)
    old = {}
    if os.path.exists(OUT):
        try:
            old = {v["id"]: v for v in json.load(open(OUT, encoding="utf-8"))["videos"]}
        except Exception:
            old = {}
    vids = []
    for e in root.findall("a:entry", NS):
        vid = e.find("yt:videoId", NS).text
        title = e.find("a:title", NS).text or ""
        tags = re.findall(r"#([^\s#]+)", title)
        clean = re.sub(r"\s*#[^\s#]+", "", title).strip()
        cat = next((t for t in tags if t not in GENERIC), "")
        short = is_short(vid)
        if short is None:  # 확인이 안 되면 예전 값, 그것도 없으면 롱폼으로 둔다
            short = old.get(vid, {}).get("short", False)
        vids.append({"id": vid, "title": clean, "cat": cat, "short": short,
                     "published": e.find("a:published", NS).text[:10]})
    if not vids:
        sys.exit("영상을 하나도 못 읽었습니다. 기존 파일을 그대로 둡니다.")
    data = {"channel": "@lawoleun", "videos": vids}
    new = json.dumps(data, ensure_ascii=False, indent=1)
    if os.path.exists(OUT) and open(OUT, encoding="utf-8").read() == new:
        print("바뀐 것 없음"); return
    open(OUT, "w", encoding="utf-8", newline="\n").write(new)
    print(f"videos.json 저장: {len(vids)}편 (쇼츠 {sum(v['short'] for v in vids)}편)")


if __name__ == "__main__":
    main()
