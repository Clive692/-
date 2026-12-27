# Data Plan

User-generated content only (profiles, activities, posts, chats) stored via server actions.

Map coordinates: city-center coordinates for 12 common cities and 8 New York-area meeting spots
(Bear Mountain, Harriman State Park, Breakneck Ridge, Central Park, Flushing Meadows Corona Park,
Prospect Park, Liberty State Park, Jones Beach) were resolved at build time on 2026-12-23 with the
Meta geocoder (`map.geocode`) and hard-coded in `client/src/App.tsx` (`CITY_COORDS`, `MEET_SPOTS`).
Activity pins use coordinates the host picks (a preset spot or their own device location);
people are shown only at their city's center, never at a precise location.
The interactive map is `MapViewer` from `@hatch/space-sdk/map` (Meta maps).

Activity content supplied by the user on 2026-12-23: the July 5 Pennsylvania waterfall
loop hike announcement (Hackers Falls/Raymondskill Falls, meeting point, GPS
41.30376,-74.83289, route stats, star ratings, equipment, radio frequency, carpool
fee, signup-chain format, disclaimer and Drive link), the hiking team rules (updated 2026-06-18, incl. badge conditions and photo/video Drive links),
and the carpool pickup-spot notice. These are stored/shown verbatim-ish: the hike is
imported once via the `importTeamActivities` action (next July 5, 10:00 ET, limit 15,
host as signup #1), together with the July 20 ice-cave loop hike and its 10-car
carpool table (drivers, passengers, pickup spots/times) the user supplied the same day, and the rules/notice/carpool text lives as constants in
`client/src/App.tsx`.

Update 2026-12-23: per user request, the disclaimer/rules content now lives entirely
in-app (full disclaimer text + team rules in `client/src/App.tsx`); all external
Google Drive links (disclaimer/rules, photos, video) were removed from the UI,
activity form, import action, and stored activity rows (migration 0007 clears
`disclaimer_url`).
Meeting spots added 2026-12-23 from the user's activity posts (waterfall GPS as
posted; Sam's Point and the area pickup addresses geocoded with `map.geocode`).

Update 2026-12-23 (later): user supplied the June 28 Elk Pen / 七星湖 loop hike post and asked
for it in 攻略 with its address extracted into the common meeting spots. It now lives as a
`ROUTE_GUIDES` card in `client/src/App.tsx` (ShareFeed/攻略 tab; Drive links omitted per the
earlier in-app-only instruction, disclaimer referenced in-app), and
"七星湖 Elk Pen Parking lot, Tuxedo, NY 10975" (GPS 41.2646873, -74.1543446 as posted) was
added to `MEET_SPOTS`; the waterfall spot name now carries its full posted address
(1978 18324, River Rd, Milford, PA 18337, GPS 41.30376, -74.83289). The user's notes app
(写字板/备忘录) with the remaining meeting points was not accessible; he will send posts
piecemeal and each gets the same treatment.

Update 2026-12-23 (later still): user said the waterfall and ice-cave route posts were
mistakenly in 大厅 and belong in 攻略. Both are now `ROUTE_GUIDES` cards in the 攻略 tab
(alongside 七星湖; ice-cave card keeps its 10-car carpool table as text), and the
`removeImportedRouteActivities` action (run once post-submit) deletes the two imported
activity rows plus their members/cars/reviews/chat messages so they no longer appear as
activities or 大厅 group chats. `importTeamActivities` was removed so they cannot be
re-imported. 大厅 city groups per user: 纽约 renamed (expands to 纽约总群 + 五大区
曼哈顿/布鲁克林/皇后区/布朗克斯/史坦顿岛), plus 新泽西, 华盛顿DC, 洛杉矶, 旧金山·湾区,
圣何塞, 西雅图, 圣地亚哥, 拉斯维加斯, 休斯顿, 达拉斯, 芝加哥, 波士顿, 费城, 亚特兰大
(`CITY_GROUPS` in server/src/actions.ts; a profile city outside the list is appended).
Per user 2026-12-23, all route-guide cards drop everything from 报名（限15名）down:
signup chain, 格式 rules, disclaimer note, and the ice-cave carpool table text.
Guides keep only route/meeting/equipment/radio/carpool-fee info.
Map tab (2026-12-23): user sent a Nomadtable map screenshot and asked 动态 to become a
map page with the same functions (not the same look): full-screen map, own location/address,
nearby people, top avatar with profile-completeness %, notifications, people, search,
"N 位搭子在这里" pill, recommend (sparkles), locate button, + publish menu
（发攻略/城市快闪；no 发起活动 on this page). Precise location is device-only local state,
never stored; other people stay at city-center pins. City-center coords for 史坦顿岛/新泽西/
圣何塞/圣地亚哥/拉斯维加斯/达拉斯/费城/亚特兰大 resolved with map.geocode 2026-12-23.

Update 2026-12-23 (later): bottom nav is 地图/攻略/聊天/纽约/成就 (搭子 tab removed, replaced
by 纽约 per user: 旅游→纽约旅游→纽约）. The 纽约 page is city tourism only — museums,
landmarks, attractions (NY_SPOTS in App.tsx, coordinates resolved with map.geocode
2026-12-23) with map pins + navigation links and borough chat entries; hiking routes and
meeting spots stay in 攻略. Route-post activities are also filtered out of getState and
listThreads server-side so they never show in 聊天 even before the post-submit cleanup
deletes the rows. User considered renaming 攻略 to 路线 and cancelled it — keep 攻略.

Update 2026-12-23 (later still): 纽约 page expanded per user — all NYC landmarks,
attractions, museums, famous parks and restaurants (no hotels), annual parades/events
（跨年/感恩节游行/圣帕特里克/农历新年/万圣节/马拉松/餐馆周/美网/美人鱼游行）, and transport
（地铁 OMNY/Penn Station/港务局/罗斯福岛缆车/JFK/LGA), classified by the five boroughs
plus kind filters. Lists grounded in web search 2026-12-23 (atriptony.com/where-to-go,
newyorkcity.life annual events, wonderbox/resy iconic restaurants); coordinates via
map.geocode 2026-12-23. 常用集合点 and 周边路线攻略 removed from 纽约 page (hiking stays
in 攻略； 攻略 name kept after user cancelled 路线 rename).

Update 2026-12-23 (later): per user, the 纽约 page's 发起活动 is now the original
city-activity style （发起城市活动： 约饭/咖啡/喝一杯/纽约游/城市游行/摄影/汉服/羽毛球/
瑜伽/萌宠/烧烤/跑步/骑行， quick-start chips, place picked from NY spots, no hiking
route/carpool/disclaimer fields; city-activity detail/signup is name-only). 纽约 page
lists upcoming 纽约城市活动 and each spot has 约这里. Map page now pins all NY 公园+沙滩
spots (city parks, nearby parks, Long Island parks/beaches, off-road beaches) with a
tap card （介绍/导航/约这里）. Added Long Island parks (Bayville Adventure Park,
Planting Fields, Old Westbury Gardens, Caumsett, Sunken Meadow, Connetquot River,
Heckscher) and off-road beaches (Gilgo, Cedar, Smith Point; Robert Moses/Fire Island
already listed) to NY_SPOTS; coordinates resolved with map.geocode 2026-12-23.
Added 2026-12-23 per user follow-ups: East Orchard Pavilion (Sunken Meadow),
Blydenburgh Boat Launch and Parking, horseback-riding spots (Kensington Stables/
Prospect Park, Riverdale Equestrian Centre/Van Cortlandt Park, Sweet Hills/West
Hills, Thomas School of Horsemanship) as 公园 spots so they pin on the map, 骑马
added to interests/activity categories/city categories, and 蒙托克 renamed to
蒙托克角燈塔 Montauk Point Lighthouse Museum. Coordinates via map.geocode 2026-12-23
(East Orchard Pavilion resolved to Sunken Meadow State Park).
Also added Ditch Plains Beach and Shadmoor State Park Beach (Montauk), coords via map.geocode 2026-12-23.
Also added Edward Vincent Ecker, Sr. County Park (Nickerson Beach Park, Lido Beach), coords via map.geocode 2026-12-23.
Correction 2026-12-23 per user: parks/beaches/horse spots are NOT pinned on the
地图 tab (map tab shows only me + nearby people's positions); they show in the
纽约 tab list and on the 纽约 tab's own map (widened to zoom 9 so Long Island
shows). Also added Napeague State Park, coords via map.geocode 2026-12-23.
Also added 钓鱼 to the 纽约 tab (kind filter + Canarsie Pier, 69th St/American
Veterans Memorial Pier, Sheepshead Bay party boats, Captree State Park) and as a
city-activity category; coords via map.geocode 2026-12-23.
Chat groups 2026-12-23 per user: users create their own groups and are 群主
(chat_groups/chat_group_members, migration 0008; create/join/leave, owner adds/
removes members and dissolves; 👑 群主 entry in 聊天 opens create-group). 社群
filter is now one group per interest （爬山群/徒步群/…/骑马群， ref 兴趣·X).
Chat category row restored 2026-12-23 per user (Messages screenshot): below search, one
horizontally scrolling row 大厅/未读/社群/活动/城市/私信/群组 (chips, no overlap),
filtering threads client-side; 社群 = 爬山/徒步/露营/滑雪群 only, 城市 = 纽约（五大区）/
洛杉矶/湾区 only. 攻略 tab icon: bigger 👣 double footprints, white fill, black outline.
New-user registration flow 2026-12-23 per user screenshots (function flow only, own
brand 户外运动协会， no copied brand/logo/counts): welcome with Apple/Google/email/
phone/partner entries + privacy/terms, then hear-from, gender （男/女/非二元）,
home country (flag on profile), Instagram (optional), traveler type (max 2),
destination city (optional), bio 200 chars (optional), then existing profile basics
(name/city/age/home, languages/interests/avatar); answers stored on profiles
(migration 0010), finish lands on 地图.

Renamed 2026-12-23 per user: app name is now 磨坊 (space.json name, page title, and all in-app brand text formerly 户外运动协会).

Update 2026-12-23 (later): chat entry 「创立新群」 renamed 「我的小伙伴」 (function unchanged).
攻略 route cards: order is route content (incl. 装备要求 when expanded) → 「开始导航」
(the old 「路线导航到集合点」 wording removed) → route photo at the bottom with a
「选择照片」 entry to upload/replace that route's photo (one per route, stored in
route_guide_photos + blobs via setGuidePhoto, returned in getState.guidePhotos).
成就 badges: 攻略大师 icon is a cartoon young-Yoda-style figure (green head, big ears/eyes,
tan robe, small green lightsaber, drawn SVG); 好评搭子 icon is a
gold badge/medal and its condition is 收到30个好评 (goodRatingCount = reviews ≥4 stars).
同行达人 condition: 50+ distinct people have joined activities the user hosted.
同行达人 icon is a cartoon person (backpacker waving, drawn SVG; wolf pack
rejected by user), 全能搭子 a cartoon megalodon shark (dolphin rejected), 攻略大师 a cute young Yoda —
all three unified flat-cartoon style with no dark background, per user 2026-12-23.
城市印章 is now 城市地标印章： 60 major world tourist cities, each a small
landmark icon only (no Chinese labels under icons), six per row, lit when the
user joined an activity in that city, grayed otherwise (CITY_LANDMARKS).
攻略大师 (cute Grogu-style little master) and 环球旅行 swapped positions.
Reference screenshots from user 2026-12-23: Grogu plush (light-green skin,
pink inner ears, beige fleece-collar robe, sleeves out) for 攻略大师, and
black outdoor silhouette icons — 同行达人 is now a two-hiker silhouette and
全能搭子 a megalodon silhouette, both black on transparent (no dark bg).
同行达人 refined per user: two hikers white-filled with black outlines
(center white, not solid black). 攻略大师 Grogu is a drawn cartoon version.
Medal stages per user 2026-12-23: 小白初级 3 levels lit at 3 participations,
驯鹿中级 levels at 4th/5th/6th lit at 6, 大神高级 15 levels lit at 15
participations; 领队徽章 = 20 participations. Name-side medal mini icons
(PersonCard + own header) lit by the same thresholds; profile stats
(joinedCount/hostedParticipants/postCount/joinedCats) computed server-side.
Interest icons row under name replaces age/from/current-city text, lit per
joined activity category.
环球旅行 medal (2026-12-23 per user): earned at six countries visited, not six cities —
activity-city stamps are mapped to countries via CITY_LANDMARKS.country (plus common
US/other city aliases in EXTRA_CITY_COUNTRY) and deduped in visitedCountryCount.
脚印 section renamed 城市脚印.
领队徽章 (2026-12-23 per user): 参加30次爬山活动 (hikeCount = joined 爬山/徒步
activities, computed server-side in loadMaps; replaces 参加20次活动）.
Update 2026-12-23 (later): 导航 (route navigation) lives only in 攻略「开始导航」:
full-screen map, cyan trail lines + blue dots (real OSM path/footway/track ways
within 4.5km of each trailhead, client/src/trail-routes.ts, © OpenStreetMap
contributors ODbL), peak elevation labels (ft, OSM natural=peak), top record bar
(red record button / 距离 in miles / 爬升 ft from GPS altitude), bottom-right
定位/搜索路线/＋. Meta MapViewer has no topo/contour basemap, so contour lines
themselves are not drawn; peak heights + route miles/elevation are shown instead.
攻略 routes are 九宫格 tiles (3 per row, incl. 七星湖/宾州瀑布/冰洞）, dates/times
removed from guides, route photos multi-select up to 9 at once
(route_guide_photos now multi-row, migration 0013).
本地 tab renamed to the current city name with that city's landmark icon
(CITY_LANDMARKS); auto-switch by profile/registration city then device location
(nearest of 60 cities; no IP geolocation available inside the artifact), manual
city picker + 定位 button. All 60 landmark cities have local eat/play spots
(client/src/local-cities.ts, curated famous places, addresses/coords verified
via OpenStreetMap/Photon 2026-12-23; 纽约 uses detailed NY_SPOTS incl. new
州立公园 section, 烧烤公园 with addresses, famous Chinese restaurants).
City page map moved above city activities. 成就页朋友圈 below 编辑资料， order
朋友圈→我发起的活动→我参加的活动→我的路线攻略→群聊天. 聊天「大厅」renamed
「活动照片墙」.
Update 2026-12-23 (later): 攻略「开始导航」 now draws real terrain contour lines
(client/src/contour-lines.ts) generated at build time from AWS Terrain Tiles
(Terrarium DEM, sourced from USGS/public elevation data): 50 ft minor contours,
200 ft index contours with ft height labels, ~9 km around each trailhead, over a
pale-green terrain wash under the cyan trail lines. Ice-cave guide length/gain
filled from AllTrails "Sam's Point, Ice Caves, and Indian Rock Loop"
(https://www.alltrails.com/trail/us/new-york/sams-point-ice-caves-and-indian-rock-loop):
约 6.1 迈 / 约 705 ft; route lengths shown in 迈. Logo: 磨坊 calligraphy cropped
from the user's reference image (client/src/assets/mofang-calligraphy.png),
footprints smaller, "MILL US" where the pinyin was.
Update 2026-12-23 (later): chat 洛杉矶 expands like 纽约五大区 into 洛杉矶总群 +
华人城市分群 （尔湾 Irvine/橙县/圣盖博/钻石湾/罗兰岗/亚凯迪亚/蒙特利公园/东谷
Eastvale/阿罕布拉/哈仙达岗/奇诺岗/天普市/核桃市/柔似蜜/蒙罗维亚/喜瑞都）.
活动照片墙： upload photos (createPost) + tap photo for lightbox (also PostCard).
Guide photo button renamed 路线风景照片 directly under 徒步导航， no 一次最多九张 text.
拉斯维加斯 local spots enriched (Sphere/STRAT/AREA15/霓虹博物馆/火焰谷/七彩石，
coords via map.geocode 2026-12-23; 唐人街 coords corrected to Spring Mountain Rd).
Logo tweak 2026-12-23 (later): footprints + MILL US shrunk and tightened together
directly above the 坊 character; stone-mill icon moved up slightly and the 磨坊
calligraphy down slightly. Chat page top title 「活动照片墙 💬」 removed per user
(the 活动照片墙 category chip and photo-wall section remain).
Correction same day: the chat category chip below search is renamed back from
活动照片墙 to 大厅 (default filter; photo section + 我的小伙伴 show under 大厅).
Photo wall delete 2026-12-23 (later): own uploaded activity photos can be deleted
from the 大厅 photo grid (🗑 overlay, tap again to confirm) and from the lightbox
（删除 → 确认删除？); server deletePost already restricts to the author.
Chat/成就/攻略 tweaks 2026-12-23 (later): 活动照片墙 is now a small 📷 icon above
chat search (photo count badge); tapping opens the photo wall page (upload, tap
for lightbox, delete own photos). Chat city groups （纽约/洛杉矶/湾区 etc.) render
as a 九宫格 3-column tile grid; 纽约/洛杉矶 tiles expand their sub-groups as tiles
below the grid (search results stay list rows). 成就 order: 朋友圈 → 群聊天 →
勋章墙 → 城市脚印 → 我发起/我参加/我的路线攻略. 攻略 expanded category panel no
longer repeats 全部 (only the top-row 全部 remains). 发起活动/发起城市活动 forms:
日期 date picker sits in front of the 标题 row (pick month/day), 集合时间 is a
time picker; combined into startsAt via useStartDateTime.
发起活动 form 2026-12-23 (later): scenery rating label is now 风景指数 (form,
activity detail, route guides). 装备要求 is tap-to-select equipment chips
(EQUIPMENT_OPTIONS; toggling adds/removes the item in the equipment text, which
stays editable below for custom notes).
Chat first category chip is now All (not 大厅), per user screenshot. Bottom tab
成就 renamed 我 (page heading 👤 我).
Bottom tab 攻略 renamed 发现 with a WeChat-Discover-style compass icon (circle +
diagonal needle); 我 tab icon is a person outline. Route-guide content inside
still called 攻略/路线攻略.
Chat top row: 摇一摇 icon next to 活动照片墙； tapping shakes and randomly
surfaces another member (avatar/city/interests/bio) with 打招呼 opening a DM
and 再摇一次 to reshake.
Three avatars + shake matching 2026-12-23 (later): profiles gain
photo2/photo3_blob_key (migration 0014) with setAvatarPhoto per slot; edit
profile shows three upload slots, 我 header shows AvatarTrio, shake cards show
up to three photos. 摇一摇 is real same-time matching: shake_presence records
each shake, shakeMatch returns others who shook within 30s (blocks excluded),
client polls a few times while the shake page is open. Logo: stone mill moved
left/up closer to 磨坊， calligraphy down a bit more, canvas cropped.
照片墙/摇一摇/九宫格 2026-12-23 (later): 活动照片墙 renamed 照片墙； upload
takes an optional 简介 caption (shown on tile + detail, editable later via
updatePostCaption), photo detail page has 留言 comments (post thread) and
delete-own. 摇一摇 icon is a blue shaking-phone SVG. 社群 interest groups
（爬山/徒步/露营/滑雪群） also render as 九宫格 tiles with category icons.
湾区 split into city sub-groups （旧金山·戴利城·南旧金山 / 圣何塞·米尔皮塔斯 /
弗里蒙特·纽瓦克·联合城 / 硅谷四城 / 奥克兰·伯克利·阿拉米达 / 半岛三城 /
沃尔纳特克里克·都柏林·普莱森顿·圣拉蒙 / 康科德·匹兹堡·安条克） under 湾区总群.
Chat 社群 groups added: 美甲群/餐馆群/二手装备群/钓鱼群 (INTEREST_GROUPS),
九宫格 tiles with 💅🍽️♻️🎣 icons. Bay Area sub-groups include more Chinese
cities （圣克拉拉/海沃德/圣莱安德罗 added).
Update 2026-12-23 (later): per user, 纽约/洛杉矶/湾区 chat sub-groups removed for now
(each is a single city group tile; subgroups may return later), and chat entry
「我的小伙伴」 renamed 「我的聊天群」.
Update 2026-12-23 (later): 羽毛球群 added to chat 社群 groups; 二手装备群 keeps its name
(user considered 装备群 then cancelled).
租房群 added to chat 社群 groups (INTEREST_GROUPS, 🏠 icon) per user 2026-12-23.
纽约/本地页 deletions per user 2026-12-23: removed 「一个人逛纽约」block, NY intro line
（纽约本地总信息…), NY 好吃的/好玩的/州立公园/烧烤公园 cards (non-NY city cards kept),
and 「本地吃喝玩乐 · 自动按你的城市切换」header line + local intro paragraph.
Spot lists/filters below remain.
Map activity pins per user 2026-12-23 (reference screenshot, function only, own brand/style):
Discover map now pins upcoming activities (category icon + title + 人数） at meet coords or
city center (jittered), top filter row All (n) / 日期 （任意日期/今天/明天/本周末/未来7天） /
category chips with counts, a direct-join activity strip under the filters （上面也可以直接加入）,
and tapping a pin opens a card: 谁想做什么活动、时间地点、几个人一起、成员头像+名字（发起人 👑),
green 加入聊天 button (quick-join then activity chat; disclaimer activities route to detail
to agree first; full activities disabled).
Personal profile + report activity per user 2026-12-23 (reference screenshots, function only):
tapping a member avatar on the map activity card (or a person row) opens 个人主页 — map
background of their city, big avatar with home-country flag, name+age, Instagram link,
lit activity icons (joinedCats), 👍点赞数 (goodRatingCount) / 🛡️见面次数 (joinedCount) /
rating, 加好友 (friends table migration 0015; mutual = friends, pending/incoming states in
getState) + 私信 buttons, 介绍 (bio/interests/languages/traveler types), 照片 (avatar photos
+ their post photos). Activity card has 举报活动 (re-confirmed 2026-12-24 with reference screenshots, function/
layout pattern only — 磨坊 name, Chinese copy, real activity data; no copied brand/people/
content): map activity card header is ‹ 全部活动 | category icon | 文A/分享/red-! and the
activity detail sheet title row also carries the red !; tapping ! opens 举报活动 with reasons
诈骗/垃圾信息/商业推广/不当或色情内容/约会意图/虚假活动/涉及未成年人/安全问题/其他
(multi-select) + required 补充说明 + 取消/提交, stored via reportActivity into reports as
activity:{id}.
Profile page lower sections per user 2026-12-23: 照片 -> 关于我 （距离 chip from city centers
in miles / 性别 / 语言 / 介绍 + 翻译 via translateText inference action, toggle 原文） ->
活动 （即将参加/参加过， tap opens activity detail) -> 即将去的旅行 (trips/destination,
visited-country count) -> 旅行风格和兴趣标签 (shared interests outlined). Multi-select
images: user said not 磨坊's problem, no change.
Local page per user 2026-12-23: removed 「📍 本地 · 纽约」heading + 切换城市/定位 row
(city still auto by profile/location), spots list （大都会/自然历史博物馆等） is now a
九宫格 3-column tile grid (tap tile -> intro sheet with map/导航）, bottom 五大区群 section
deleted. Profile 旅行 section: 住的城市 row, 护照印章 dashed stamp chips (landmark icon,
×count), 去过的国家 globe MapViewer (zoom 1, stamp-city pins), 探索百分比 countries/195.
城市后国名 removed from display (home-country line shows flag only; city switcher with
city·country options already removed). 我的聊天群 entries removed from chat list and
新建聊天 sheet per user 2026-12-23 (existing own groups still list under 群组）.
Update 2026-12-23 (later): 纽约/本地页底下改成大分类一行行、左右滑：三大华人区最上面
（法拉盛/八大道/曼哈顿唐人街，原「法拉盛唐人街」「布鲁克林八大道唐人街」改名，重复的
法拉盛景点条目合并），其次「纽约最有名」一排（自由女神/大都会/帝国大厦/中央公园/时代广场/
布鲁克林大桥/圣帕特里克大教堂/自然历史博物馆/洛克菲勒/大中央车站/铜牛/世贸一号），再
法拉盛吃喝（海底捞/快乐小羊/杨国福/张亮/夸父炸串/喜茶/一芳/贡茶 + 南翔小笼包/上海豫园，
地址坐标 2026-12-23 经 map.geocode 核对）、博物馆、地标、景点、公园、州立公园、沙滩、
烧烤公园、钓鱼、餐馆美食、游行活动、交通各一排。地标自己的图标（手绘 SVG）：
大都会艺术博物馆（门面+红旗）、美国自然历史博物馆（蓝鲸）、自由女神像、圣帕特里克大教堂
（双尖塔+玫瑰窗）、布鲁克林大桥（石塔尖拱+悬索）、中央公园（楼群中间的长条绿地）；
文字标签用专属 emoji（⛪/🌉/🦕 等）。
Update 2026-12-23 (later): 法拉盛吃喝收进法拉盛里面（点开法拉盛看），八大道里面加中餐馆/
奶茶/打卡点（东海大酒楼/竹园/敦煌/每味鱼/蜜雪冰城/贡茶/ ViVi/万波/日落公园观景台/
飞龙超市），曼哈顿唐人街里面加打卡点（哥伦布公园/勿街/孔子广场 + 南华茶室/金丰/鹿鸣春/
北京楼/西安名吃/纽约大酒家/和合饭店）；三大华人区格子不写区名。地标全部自己的图标：
帝国大厦/时代广场/洛克菲勒中心/大中央车站/纽约公共图书馆/世贸一号/华尔街铜牛（手绘 SVG）。
餐馆行改「网红打卡美食」：加 Levain/Dominique Ansel/Magnolia/Carbone/Russ & Daughters/
Prince Street Pizza/Shake Shack + 日料寿司（Sushi Nakazawa/Sugarfish/一兰）/牛排（Keens）/
空中餐厅（Manhatta/Peak）；与三大唐人街里面重复的中餐馆不重复出现在餐馆行，其余中餐馆保留。
交通行顺序：纽约地铁（点开有 MTA 地铁路线图 client/src/assets/nyc-subway-map.jpg，
图源 image-search 2026-12-23，substackcdn 转载的 MTA 新版图，裁切后存本地 + 每条线去哪）、
纽约公交（紧跟地铁后面，点开有曼哈顿公交图 nyc-bus-map.jpg，图源 image-search 2026-12-23
appassets.mvtdev.com 的 MTA 2023-11 版）、宾州车站（Amtrak/LIRR/NJ Transit 各方向路线）、
港务局、罗斯福岛缆车、曼哈顿渡轮（原史坦顿岛渡轮改名并从景点挪到交通）、肯尼迪 JFK
（1/4/5/6/8 号航站楼各航班，6号2026-12新开、7号已关闭）、拉瓜迪亚 LGA（B/C 楼，A 楼关闭）、
纽瓦克 EWR（新增，A/B/C 楼各航班）；机场/车站资料 2026-12-23 经 web search 核对
（terminalcompass/newyorkairports/newarkairport.com 等），新店地址坐标经 map.geocode 核对。
Update 2026-12-23 (later): 纽约页「纽约最有名」一行改名为「纽约 popular」per user.
Update 2026-12-23 (later): 纽约页「纽约最有名」一行最终改名为「纽约最受欢迎」（经纽约 popular、纽约必去两次改名）；「三大华人区」一行改名为「唐人街」（格子/详情标签同步为🏮 唐人街，内部 kind/group 仍为华人区）。新增「攀岩馆」一行（钓鱼之后）：14 家纽约室内攀岩馆（Movement LIC/Gowanus/Harlem、VITAL Brooklyn/LES/Upper East/West Harlem、Central Rock Manhattan/Chelsea、Brooklyn Boulders Queensbridge、MetroRock Bushwick、Bouldering Project Brooklyn、GP81、HAPIK Industry City），地址经 web search 核对（newyork-gyms.com、climbnear.com、climbnyc.com、newyorkfamily.com 等 2026-12-23），坐标经 map.geocode 核对。
Update 2026-12-23 (later): 「地标」一行去掉与「纽约最受欢迎」重复的条目（groupRows 对地标行过滤 NY_FAMOUS，且 otherSpots 同步排除 NY_FAMOUS，避免掉进「其他」行；地标行只剩纽约公共图书馆）。「唐人街」一行顺序改为八大道、法拉盛、曼哈顿唐人街，并新增新泽西唐人街（Edison Route 27/1 沿线，borough 新泽西）、86街唐人街（Bensonhurst 86th St & Bay Pkwy，广东大道）、Kings Highway 唐人街（Kings Hwy & E 12th St）、Corona 唐人街（Roosevelt Ave & 103rd St）；位置经 web search 核对（Edison 华人圈、宾臣墟新兴唐人街/Canton Avenue 等 2026-12-23），坐标经 map.geocode 核对。
Update 2026-12-23 (later): Bayside 唐人街 added to the 唐人街 row (Bell Blvd & Northern Blvd, Bayside, Queens; coords via map.geocode 2026-12-23).
Update 2026-12-23 (later): 唐人街 row reordered per user 曼哈顿/法拉盛/八大道/86街/Kings Highway/Corona/Elmhurst/新泽西/Bayside, names are place names only （唐人街 suffix removed, incl. tile label); Elmhurst added (Broadway & Whitney Ave, coords via map.geocode 2026-12-23).
Update 2026-12-23 (later): 唐人街 row reordered per user 曼哈顿/法拉盛/Corona/Elmhurst/八大道/86街/Kings Highway/Edison/Bayside; 新泽西 renamed Edison (place name only, no 唐人街 suffix), centered on Festival Plaza (1745 State Route 27, Edison, NJ 08817, coords 40.51308,-74.40861 via map.geocode 2026-12-23), navigation address points there.
Update 2026-12-23 (later): Jersey City and 北伯根 (North Bergen) added to 唐人街 row after Edison (before Bayside), place names only. Jersey City centered on 99 Ranch Market, 420 Grand St, Jersey City, NJ 07302 (40.71882,-74.05225); 北伯根 centered on Bergenline Ave & 78th St, North Bergen, NJ 07047 (40.80093,-74.00731); addresses via web search + map.geocode 2026-12-23.
Update 2026-12-23 (later): 北伯根 renamed Fort Lee per user, centered on Gamja TangTang (408 Main St, Fort Lee, NJ 07024, coords 40.85359,-73.97489 via map.geocode 2026-12-23). 纽约「地标」category row removed per user (SPOT_GROUPS entry deleted; 地标-kind spots excluded from 其他 row; 纽约最受欢迎 row unchanged).
Update 2026-12-23 (later): 韩国 Spa row added to 纽约 page per user (SoJo-type jjimjilbang): SoJo Spa Club (660 River Rd, Edgewater NJ), King Spa & Sauna (321 Commercial Ave, Palisades Park NJ), Spa Castle (131-10 11th Ave, College Point), Island Spa & Sauna (1769 Lincoln Hwy, Edison NJ), New York Spa & Sauna (149-06 Northern Blvd, Flushing), The SPA Club (22 W 32nd St, Manhattan), Juvenex Spa (25 W 32nd St, Manhattan); addresses via web search, coords via map.geocode 2026-12-23.
Update 2026-12-23 (later): 唐人街 row's 八大道 renamed BK per user (tile name, inside-section title, and 贡茶（BK）; internal group key 八大道吃喝 and 8th Ave address unchanged).
Update 2026-12-23 (later): 唐人街 row adds 长岛 at the end (after Bayside) with 长岛有名的中餐馆 inside (御园 O Mandarin/南翔/JIA/Pearl East/New Fu Run/Kitchen Melody/Orient Garden/The Orient/Fortune Wheel/Royal Dim Sum/Spicy Home Tasty/Red Tiger; Newsday/takingthekids/foodieflashpacker lists, addresses via web search, coords via map.geocode). 曼哈顿唐人街 inside adds 中国超市 (金门/Dynasty原香港超市/纽约超市/宝荣行/Asia Market), 喝茶 (麒麟金阁/喜运来/天仁茗茶; 南华/金丰 already there), 福州餐馆 (味中味/New Arping/Yung Sun/Shui Mei/水饺福州). BK inside adds 喝茶 (百乐门 Pacificana/Park Asia; 东海/竹园 already there) and 福州餐馆 (美食林/来来/万达/合一/Lucky Zhang/Fat Chen/翁记/沙县). 法拉盛 inside adds many famous Chinese restaurants (川山甲/江南/Asian Jewels/Jade Asian/君豪/添好运/湖滨/翡翠名宴/鹿鸣春法拉盛/云吞妹/蜀巷/重庆老灶/白熊/老船长/Corner 28/手工饺子/湘水山庄/邓记/老克勒/福润/Sichuan Impression/闽都盛宴/Nurlan/新世界美食广场/黄金商场/东方自助/Prince Tea House; Daily Bao/Infatuation lists). 纽约最受欢迎 expanded from 12 to 27. 景点/公园 rows add ~36 five-borough parks/attractions. New 购物 category row (title 购物 per user, not shopping): Fifth Ave/SoHo/Macy's/Hudson Yards/Brookfield/Oculus/Columbus Circle/Madison Ave/钻石街/韩国城/坚尼街/Tangram/SkyView/Queens Center/Roosevelt Field/Americana/Woodbury/Empire Outlets/Kings Plaza/Atlantic Terminal/Fulton St/Bedford Ave + 跳蚤市场 (Brooklyn Flea/Chelsea Flea/Grand Bazaar/Artists & Fleas x2/Ludlow/BQ Flea). 游行活动 adds ~31 annual parades/events (复活节/希腊/日本日/五区骑行/Fleet Week/波多黎各/骄傲/博物馆一英里/夏至瑜伽/独立日烟花/皇后夜市/龙舟/多米尼加/印度/夏日街道/西印度嘉年华/圣热纳罗/德国/9-11灯光/哥伦布/韩国/退伍军人/气球充气/冬日集市/假日集市/SantaCon/冬泳/法拉盛+ BK 农历新年/半马/樱花节; 时代广场跨年 already there). 纽约页 floating button renamed 找搭子 (user went Urban→找小伙伴→找搭子→不要改→找小伙伴→找搭子; form title 发起城市活动 kept). All new addresses via web search 2026-12-23, coords via map.geocode.
Update 2026-12-23 (later): user poster 纽约25家必吃中餐厅 added by region; 10 already present (南翔/蜀巷/白熊/川山甲/湖滨 in 法拉盛, 东海 in BK, 纽约大酒家/鹿鸣春/和合/南华 in 唐人街), 15 added: 唐人街 华园/合记/Ping's/河南风味, 法拉盛 老成都, BK 开封府饺子/云南风味园, 网红打卡美食 row 樱桃 Yingtao/全聚德/鸳鸯/汉宫/Decoy/Wenwen/Aberdeen White Plains/Home Taste Buffalo. Addresses via web search, coords via map.geocode/search results 2026-12-23.
Update 2026-12-23 (later): per user, 法拉盛 inside adds 藤椒屋 Teng Jiao Wu (36-22 Union St), 西塔烤肉 Xi Top BBQ (40-30 149th Pl, Murray Hill), 皇椰鸡 Coco Hotpot 椰子鸡 (37-20 Prince St; old 59-14 Main St Coco Rooster location closed, not used), plus two more famous Flushing spots for the two names not heard clearly: 小龙坎火锅 Shoo Loong Kan (133-36 37th Ave) and 豆捞坊 The Dolar Shop (36-36 Prince St). 重庆老灶 was already present. Addresses via web search, coords via map.geocode 2026-12-23.
Update 2026-12-23 (later): per user, six Chinatown food areas greatly expanded (+107 entries):
法拉盛福州菜 （家有炖罐/家味/潭头王记/鱼掌柜；闽都盛宴 already present at 36-07 Prince St per web
search, description enriched with the Xiaohongshu 188/198 龙蟹套餐/满膏蟹/龙虾 from the user's
screenshots), the user's 法拉盛中餐厅合集 note （酒号炭烤/刘阿姨/许厨/耙耳朵/湘当有料/湖南嗦粉/
糖潮滋味馆/粥之家/一间小店·重庆红油现切辣卤 merged as one stall/二猴烧鸡/烫/表妹螺蛳粉/牛道粉面/
肥妹仔/羊东家/旺旺烧腊/Shakalaka/鲍师傅/茉莉奶白/状元茶事/茶百道/悸动）, hotpot-list image places
（蜀滋香/麻辣空间/京门铜锅/南山熊猫烫/Spring Shabu-Shabu/99 Favor Taste; closed 大龙燚/Hou excluded;
香天下+山城码头 placed in BK, 山城码头 also Edison), plus more famous spots in 法拉盛/BK/曼哈顿唐人街/
Edison/Bayside/长岛. 云南道's real address is 1 Great Neck Rd, Great Neck, so it sits inside 长岛.
Edison and Bayside now have inside food lists (Edison吃喝/Bayside吃喝). Addresses verified by web
search 2026-12-23 (Daily Bao Edison/Chinatown guides https://dailybaonews.com/news/best-chinese-restaurants-edison-nj-2026
and https://dailybaonews.com/news/best-chinese-restaurant-chinatown-nyc-2026, Infatuation Sunset Park
https://www.theinfatuation.com/new-york/guides/the-best-restaurants-sunset-park, ChinatownsNYC
https://chinatownsnyc.com/sunset-park-food-crawl/ and https://chinatownsnyc.com/chinese-chains-nyc/,
Long Island lists https://takingthekids.com/the-best-chinese-restaurants-on-long-island-new-york-that-locals-trust-and-adore-801b3141/
and https://www.foodieflashpacker.com/best-chinese-restaurants-on-long-island-new-york-that-locals-trust-and-adore/),
coordinates via map.geocode (Edison Route 27 retried as Lincoln Hwy after NJ-27 matched only city level).
唐人街 row/tiles icon changed from lantern to chef 👨‍🍳 per user. Restaurant reviews per user:
spot_reviews table (migration 0016), one review per person per restaurant (stars 1-5 + text,
editable/deletable), shown under each restaurant/drink spot detail with average + list, and
average shown in the inside-area lists.
Staten Island added 2026-12-23 per user as a 唐人街-row tile with 20 Chinese restaurants inside
（宝岛茶楼早茶/印象沙县/Empire East/港餐饱/小食堂上海菜 etc.; addresses via web search
https://eattheway.com/chinese-restaurants-in-staten-island-ny/ and restaurant listings,
coordinates via map.geocode/search exact locations).
Update 2026-12-23 (later): 唐人街 row's 曼哈顿 tile renamed 老唐人街 per user (tile name + insideByParent key/title; borough 曼哈顿 unchanged).
Update 2026-12-23 (later): per user — 唐人街 row 曼哈顿 renamed 老唐人街. New NY rows: 曼哈顿美食 (Midtown/Uptown/Downtown tiles with inside lists + 韩国街 Koreatown 32/33街 tile with 9 inside shops), 火锅 (all hotpot shops retagged kind 火锅 + 14 new: 唐人街 99 Favor/Hou Yi/大龙燚, 豆捞坊曼哈顿/蜀道山/厚火锅/小龙坎曼哈顿, 99 BK, 37 Xiang, Potasia 长岛, 小龙坎 JC, Shabu House Fort Lee, KPOT/Top Pot 史岛), 日料·Omakase, 韩餐, 牛排馆, 汉堡, 美式烧烤 — five boroughs each (Manhattan famous steak/Michelin/Omakase/Japanese/Korean/burger/BBQ; BK Shota/Enso/Peter Luger/Hometown/Ignazio's+Grimaldi's+Juliana's DUMBO pizza; Queens LIC/Flushing omakase, Mapo/Hahm Ji Bach/Meju, Christos, Pig Beach; Bronx Riverdale Japanese, Jake's, Piper's Kilt; SI Fushimi, Cast Iron Pot/Bonchon, Joyce's, Forest BBQ). Long Island BBQ parks +18 in 烧烤公园 row (Jones Beach/Robert Moses/Valley Stream/Hempstead Lake/Eisenhower/Cantiague/Cedar Creek/Christopher Morley/Wantagh/Nickerson/Wildwood/Hither Hills/Blydenburgh/Southaven/Smith Point/Indian Island/Cedar Beach/Crab Meadow; existing 4 LI parks borough corrected to 长岛). Spot detail: 简介 on top, 附近好吃的 list by distance (haversine, food kinds), 导航到这里 button, then 美食地图 MapViewer below it with spot + nearby food pins (tap pin opens restaurant) — e.g. 布鲁克林桥 shows Ignazio's. Addresses via web search 2026-12-23 (forwardpathway hotpot guide, corner.inc, top10nyc/perfect.live omakase, Michelin address lists, restaurantsforkings/newyorkcity.life Korean+BBQ, longislandguide/yourlocalkids/mommypoppins picnic-BBQ parks, besteatsnyc sushi), coordinates via map.geocode.
Update 2026-12-23 (later): 唐人街 row tiles each have their own hand-drawn SVG icon
（老唐人街牌楼/法拉盛7号线/Corona地球仪/Elmhurst高架地铁/BK八大道8号牌/86街路牌/
Kings Highway皇冠/Edison灯泡/Jersey City天际线/Fort Lee华盛顿大桥/Bayside帆船/
长岛灯塔/Staten Island橙色渡轮）. NY page floating 「找搭子」 button removed per user;
city activities （约饭/咖啡/逛博物馆/看游行…) stay, with a small ＋发起活动 button by the
城市活动 heading. Spot-detail food map heading is 「纽约美食地图」.
Update 2026-12-23 (later): NY page map has a dedicated 「🍽️ 纽约美食地图」 button overlay;
tapping toggles the map to all food spots (餐馆/饮品/火锅/日料/韩餐/牛排馆/汉堡/烧烤店,
following the borough filter, count shown), tapping a pin opens that restaurant.
Update 2026-12-23 (later): map pins are colored by category (NY_KIND_COLOR + spotMarker
custom marker): food kinds are red-family hues （餐馆红/火锅深红/日料橙/韩餐紫/牛排馆棕/
汉堡黄/烧烤店橙红/饮品粉）, other kinds their own colors （博物馆蓝/公园绿/沙滩青/交通灰…);
applied to NY page map and spot-detail 纽约美食地图 (spot itself blue 📍), with a color
legend under the map in food-map mode.
Update 2026-12-23 (later): Fort Lee famous Korean restaurants added (24, group Fort Lee吃喝,
inside the Fort Lee tile + 韩餐 row): Wooga/Gamja TangTang/So Moon Nan Jip/BCD/PyeongAnDong/
Busan Gukbap/Myung Dong/Hong Ban Jang/Sa Rit Gol/Ahjae Gookbap/ONGA/Obaltan/Dong Bang/
365 BBQ/Hanwoori/Yea Jip/Gopchang Story/Q Grill/Danji/Cho Dang/Soohtbul/Hanam/Tang Maru/
Paris Baguette. Addresses via web search 2026-12-23 (dailybaonews Fort Lee top 10
https://www.dailybaonews.com/news/best-korean-restaurants-fort-lee-nj-2026, aroundbergen
https://aroundbergen.com/articles/korean-food-fort-lee-palisades-park/, njkpop crawl),
coords via map.geocode. Fort Lee tile address corrected to Main St.
Update 2026-12-23 (later): map pins simplified per user to small dots only — red = food,
green = parks/beaches, blue = everything else (11px, 16px selected); legend is three
small dots in a 4-column grid. Replaces the per-category colored pin scheme.
Update 2026-12-23 (later): all maps in the app use the same small dots — Discover map
（我蓝/搭子绿/活动红， route trailheads green, peaks blue), profile city blue,
visited-countries globe red, activity meet point red.
Update 2026-12-23 (later): NY page spot cards shrunk to four per row (smaller icon/name/chip).
Update 2026-12-23 (later): NY spot tiles have no white card box — icon and text only.
Update 2026-12-23 (later): NY spot rows are compact with a divider stripe between rows.
Update 2026-12-23 (later): NY page order — five-borough filter chips at the very top,
map below them, then city activities （约饭/咖啡 kept per user), then spot rows.
Update 2026-12-23 (later): borough filter collapsed into one 「🗽 纽约五大区」 button at
the top; tapping expands the borough chips, choosing one collapses it again.
Update 2026-12-23 (later): NY page has a 「🍽️ 纽约美食地图」 section above 纽约最受欢迎
containing the 曼哈顿美食/火锅/日料·Omakase/韩餐/牛排馆/汉堡/美式烧烤 rows.
Update 2026-12-23 (later): every museum/attraction/park/state park/beach/fishing pier
has its own icon (NY_SPOT_EMOJI per-name entries; HAS_LANDMARK_ICON is now the explicit
hand-drawn-SVG name set). Food-map headings read just 「美食地图」 per user.
Update 2026-12-23 (later): chat 社群 starts with 留子群 (🎓, first in INTEREST_GROUPS).
Update 2026-12-23 (later): 美食地图 is a collapsed entry on the NY page — the seven food
rows （曼哈顿美食/火锅/日料·Omakase/韩餐/牛排馆/汉堡/美式烧烤） only show inside its sheet,
never on the NY page itself. Heading 纽约城市活动 renamed 城市活动.
Update 2026-12-23 (later): bottom tab 发现 renamed 探索； 户外达人 badge icon is now a
person with a backpack (BackpackerIcon, replaces shark silhouette).
Update 2026-12-23 (later): 环球旅行 badge renamed 旅行官； 户外达人 and 好评搭子 swapped
positions in the medal wall and name-side mini icons.
Update 2026-12-23 (later): 好评搭子 badge renamed 评价.
Update 2026-12-23 (later): personal five-star rating under the name (person_ratings,
migration 0017, ratePerson action): average shown like 4.7 分 with rater count, tap stars
to rate/change, own profile shows average only.
Update 2026-12-23 (later): 评价 badge renamed 赞， showing the like count (👍N next to
the name-side mini icon; medal wall goal 收到100个赞 with 👍 cur/100 个赞 progress,
count kept visible after earning). 美食地图 collapsed entry moved above 城市活动
(below the map) on the NY page; food category rows remain only inside its sheet.
Update 2026-12-23 (later): Umiya Sushi (user's "Umi") added to 美食地图 日料 row and
inside the new Long Island City tile: 22-22 Jackson Ave, Long Island City, NY 11101,
AYCE sushi, coords geocoded 40.7452,-73.94677. Sources:
https://www.opentable.com/r/umiya-sushi-queens-county
https://www.nyumiya.com/
Long Island City tile added to 唐人街 row before JC, with its own red-sign SVG icon.
Renames: 史坦顿岛/史岛 → Staten Island (borough label + names/descs), Bayside → 贝赛，
Jersey City → JC, Edison → 艾迪森 (tile names, icons, inside lists; street addresses kept).
Update 2026-12-23 (later): BK tile moved before Corona in 唐人街 row; Corona renamed
科罗娜. Museum tiles no longer show the small borough·kind label under the name.
Update 2026-12-23 (later): museum names shortened (大都会/自然历史/现代艺术/古根海姆/
惠特尼美国艺术/911 纪念/无畏号航母/布鲁克林/修道院); small borough·kind label removed
under 博物馆/景点/公园/州立公园 tiles; category rows use ‹ › arrow buttons instead of
左右滑 text. 拉面 added as its own 美食地图 category: 一兰 (existing) + 一风堂 Ippudo
65 4th Ave, Ivan Ramen 25 Clinton St, 大胜轩 Taishoken 92 2nd Ave, Nakamura
172 Delancey St, Tonchin 13 W 36th St, 一兰布鲁克林 374 Johnson Ave, Chuko
565 Vanderbilt Ave, Tamashii 29-05 Broadway Astoria; addresses web-checked
2026-12-23, coords geocoded. Sources:
https://newyorkcity.life/food-dining/best-ramen-in-new-york
http://www.tamashiiny.com/
寿司店 added as its own 美食地图 category (26 existing sushi/omakase entries);
曼哈顿美食 kept. Midtown/Uptown/Downtown and 韩国街 tiles removed from 曼哈顿美食
(their shops remain in 曼哈顿美食/韩餐 rows).
Update 2026-12-23 (later): small borough·kind label removed under all tiles
（曼哈顿餐馆/曼哈顿日料/曼哈顿牛排馆 etc.); tiles are icon + name only, shorter.
Update 2026-12-23 (later): Kinton Ramen inside Woodbury Common Premium Outlets added
to 拉面 category: 197 Niagara Lane, Central Valley, NY 10917, coords
41.31709,-74.12852, web-checked 2026-12-23. Source:
https://www.kintonramen.com/

- 2026-12-23 更新（游行/周边活动/宾州店/冰淇淋）：三个唐人街农历新年游行补地址路线（老唐人街 Mott & Canal 出发、法拉盛 37th Ave & Union St 出发、BK 八大道 8th Ave & 52nd St，网上核对）；游行活动下面新增「纽约周边活动」：新泽西 Warren County 热气球节（Washington 475 Route 57 / Phillipsburg 1350 Strykers Rd；Readington QuickChek 热气球节 2024 年起停办，未收）、宾州 Chester County 热气球节（1325 Pottstown Pike, Glenmoore）、Pocono Raceway 放天灯 Night Lights（1234 Long Pond Rd）、NYC Century 与 Escape New York 骑行，五区自行车骑行也收进该行。网红打卡美食改名网红打卡店并收进美食地图。美食地图新增「宾夕法尼亚店」11 家（Pat's/Geno's/John's Roast Pork/Reading Terminal/Sang Kee/Dim Sum Garden/EMei/Nan Zhou/Shady Maple/Hershey/Primanti Bros）和「冰淇淋店」15 家（纽约州 7、新泽西 4、宾州 4）。地址 2026-12-23 网上核对，坐标经地理编码。
- 2026-12-23 更新（羽毛球）：纽约页攀岩馆底下新增「羽毛球」一行，10 个场馆（法拉盛纽约羽毛球中心、Sunset Park 羽毛球中心、Brooklyn Badminton Center、Kotofit 法拉盛、Tiger Badminton、曼哈顿两处俱乐部、Brooklyn Badminton、艾迪森 IBC、JC 羽毛球俱乐部），地址网上核对、坐标经地理编码。
- 2026-12-23 更新（曼哈顿美食去掉）：按用户要求删除美食地图里的「曼哈顿美食」大类行（SPOT_GROUPS 条目、美食地图说明文字与内外名单同步移除）。该大类原 59 家店中，日料/韩餐/牛排馆/火锅/汉堡/美式烧烤店仍在各自大类里（kindMatch）；13 家米其林西餐（kind 餐馆，group Midtown/Uptown/Downtown 等）不再单独成行，仍出现在景点「附近好吃的」与美食地图红点中，并已加入 otherSpots 排除名单，避免漏到纽约页「其他」行。
- 2026-12-23 更新（数量去掉/最受欢迎/羽毛球补齐/Pizza/网红置顶）：所有分类行标题后面的数量（唐人街14个、最受欢迎27个、博物馆8个、景点22个等）全部去掉，美食地图按钮的家数也去掉；「纽约最受欢迎」改名「最受欢迎」。羽毛球补长岛（Long Island Badminton Center 260 Spagnoli Rd Melville、Long Island Sports Center 22 Lumber Rd Roslyn）、Stamford（Chelsea Piers 1 Blachley Rd、Racquet Club of Stamford 在 New Canaan Racquet Club 45 Grove St、Stamford YMCA 909 Washington Blvd）、布鲁克林（Bensonhurst Dragon 1400 Benson Ave），地址 2026-12-23 网上核对、坐标经地理编码。来源：
https://www.americanosports.com/sport-club/long-island-sports-center-roslyn/
https://www.instagram.com/p/DJ9nBPdxTcA/
https://www.hotels4teams.com/venues/chelsea-piers-badminton-stamford-ct-06902/
https://courtreserve.com/players/events/e-2017673
https://courtsapp.com/facilities/ct/counties/western-connecticut-planning-region
美食地图新增「Pizza」大类（已有 Joe's/Prince Street/Di Fara/Ignazio's/Grimaldi's/Juliana's + 新增 Lombardi's 32 Spring St、Lucali 575 Henry St、John's of Bleecker 278 Bleecker St、L&B Spumoni Gardens 2725 86th St，地址核对、坐标经地理编码）；「网红打卡店」移到美食地图最上面（火锅之前）。
- 2026-12-23 更新（探索加滑雪）：探索页羽毛球底下新增「滑雪」一类，28 个纽约周边滑雪场（新泽西 Big SNOW/Campgaw/Mountain Creek、纽约上州 Mount Peter/Thunder Ridge/Holiday Mountain、宾州 Poconos Camelback/Shawnee/Blue Mountain/Jack Frost·Big Boulder/Montage/Elk、Catskills Hunter/Windham/Belleayre/Plattekill、Catamount/Butternut、康州 Mohawk/Sundown/Southington/Powder Ridge、佛蒙特 Mount Snow/Stratton/Okemo/Killington、Adirondacks Gore/Whiteface），地址 2026-12-23 核对、坐标经地理编码，简介含离纽约约几小时。
- 2026-12-23 更新（探索攀岩/羽毛球/钓鱼 + 农场）：攀岩馆、羽毛球、钓鱼三行已在探索页（钓鱼→攀岩馆→羽毛球→滑雪相连）。纽约周边活动底下新增「农场」一类，16 个纽约周边农场（皇后区 Queens County Farm、Stone Barns、Fishkill Farms、Barton Orchards、Warwick 的 Ochs/Pennings、新泽西 Alstede/Ort/Wightman/Battleview、长岛 White Post/Schmitt's/Harbes/Lewin、康州 Silverman's/Lyman Orchards），地址 2026-12-23 核对、坐标经地理编码。
- 2026-12-23 更新（探索页滑雪/攀岩/羽毛球/钓鱼）：探索页顶部筛选直接露出滑雪、攀岩、羽毛球、钓鱼（不用点展开）；点开任一类，底下就是附近场馆列表（滑雪场/攀岩馆/羽毛球馆/钓鱼地点，数据与本地页同一份 NY_SPOTS），点场馆看介绍并可跳地图导航。本地页里这几行也保留。
- 2026-12-23 更新（留子群位置）：聊天社群里留子群从最前面移到租房群后面（INTEREST_GROUPS 顺序：…二手装备、租房、留子）。
- 2026-12-23 更新（图标/价格/停车/营地/经典路线）：烧烤公园36、韩国Spa7、购物29、游行41、周边活动6、农场16（按主打农产品）、交通9、滑雪28、攀岩馆14、羽毛球16每个地点自己的图标（NY_SPOT_EMOJI 逐项映射）。攀岩馆/羽毛球馆补单次价、营业时间、要不要会员；滑雪场补雪票价和时间；钓鱼补鱼种/季节/费用/执照并新增8个钓鱼点（Jones Beach、Point Lookout Super Hawk、City Island Island Current、Breezy Point/Fort Tilden、Inwood Dyckman、中央公园 Harlem Meer、展望公园湖、Kensico水库）；探索新增「露营」16个营地（Battle Row、Smith Point、Wildwood、Indian Island、Cedar Point、Hither Hills、Beaver Pond、Kenneth Wilson、Woodland Valley、North-South Lake、Cheesequake、Worthington、Stokes、Dingmans、Promised Land、Hickory Run）和「经典路线」10条（Breakneck、Anthony's Nose、熊山Major Welch、Giant Stairs、Kaaterskill Falls、Sam's Point冰洞、Lemon Squeezer、Storm King、Mount Tammany、Gertrude's Nose，在爬山前面）；州立公园23+熊山/哈里曼补停车点、停车费、园内路线。价格/费用2026-12-23网上核对（官网优先，动态价为典型价，介绍里标注2026-12查），坐标经地理编码。来源：
https://movementgyms.com/lic/
https://www.vitalclimbinggym.com/wh-ues
https://centralrockgym.com/manhattan/
https://qb.brooklynboulders.com/
https://bushwick.metrorock.com/bushwick-rates
https://boulderingproject.com/gowanus-pricing-membership/
https://www.gp-81.com/
https://hapik.us/your-center/industry-city-brooklyn-ny
https://www.newyorkcitybadminton.com/book-court-copy-2
https://www.sunsetparkbadminton.com/
https://www.kotofit.com/locations/club/new-york-nyc-flushing
https://ibcusa.org/
https://www.bigsnowamericandream.com/slope-access/
https://www.skicampgaw.com/ticket-rates
https://www.camelbackresort.com/lift-tickets-and-passes
https://shawneemt.com/tickets-rentals/lift-tickets/
https://www.skibluemt.com/lift-ticket-deals/
https://www.montagemountainresorts.com/dailyrates/
https://www.elkskier.com/rates-hours/
https://plattekill.com/tickets/
https://skibutternut.com/tickets-passes/lift-tickets
https://www.mohawkmtn.com/lift-passes/
https://skisundown.com/the-mountain/tickets-season-passes/lift-tickets/
https://killington.com/lift-tickets
https://dec.ny.gov/node/126561
https://parks.ny.gov/visit/state-parks/captree-state-park
https://parks.ny.gov/visit/state-parks/wildwood-state-park
https://parks.ny.gov/visit/state-parks/hither-hills-state-park
https://parks.ny.gov/visit/state-parks/beaver-pond-campgrounds-harriman-state-park
https://dep.nj.gov/parksandforests/state-park/cheesequake-state-park/
https://dingmanscampground.com:443/
https://parks.ny.gov/visit/state-parks/minnewaska-state-park-preserve
https://parks.ny.gov/visit/state-parks/sterling-forest-state-park
https://parks.ny.gov/visit/state-parks/bear-mountain-state-park
https://parks.ny.gov/visit/state-parks/harriman-state-park
https://parks.ny.gov/visit/state-parks/storm-king-state-park
https://parks.ny.gov/visit/state-parks/schunnemunk-state-park
- 2026-12-23 更新（攻略前十名/徽章/城市脚印/美食地图）：探索「攻略」改「攻略前十名」，按评分（ratings平均分）最高前十排第一排并显示名次和分数；「赞」徽章改为发布的攻略收到100个赞（服务端 guideLikeCount 统计动态收到的赞，不算自赞）；「攻略大师」改名「大师」；删掉示例名字（水煮鱼/水哥占位）和驯鹿/水哥说明文字；城市脚印收起只显示一排（展开看全部），每个图标下面写英文代号（机场代码）；美食地图底下加小字「火锅、日料、拉面、寿司、韩餐、烧烤」；去掉「宾夕法尼亚店」大类（店仍在附近好吃的/地图点）；「美式烧烤」改名「烧烤」；「网红打卡店」定为纽约最受欢迎十五家（Katz's、Joe's Pizza、Levain、Dominique Ansel、Magnolia、Carbone、Russ & Daughters、Prince Street Pizza、Shake Shack麦迪逊广场、Manhatta、Peak、Peter Luger、Di Fara、南华茶室、Le Bernardin），底下新增「米其林餐厅」一排（Per Se、Eleven Madison Park、Jungsik、Atomix、Jean-Georges、The Modern、Gabriel Kreuther、Saga、Atera）。
- 2026-12-23 更新（米其林排序/购物位置/徒步/Top 10）：米其林餐厅按星数从高到低排；购物挪到最底下（农场和交通中间）；探索爬山下面顺序为露营、徒步，新增「徒步」10条轻松步道（Walkway Over the Hudson、Old Croton Aqueduct、Rockefeller庄园、Teatown Lake、Ward Pound Ridge、Mianus River Gorge、South Mountain瀑布、Eagle Rock、Palisades河岸、Nyack Beach河边），含停车点/停车费/路线，2026-12-23网上核对、坐标经地理编码；「攻略前十名」改名「攻略 Top 10」。来源：
https://parks.ny.gov/visit/state-parks/walkway-over-hudson-state-historic-park
https://parks.ny.gov/parks/oldcrotonaqueduct/
https://parks.ny.gov/visit/state-parks/rockefeller-state-park-preserve
https://www.teatown.org/visitors/hike-teatown/
https://parks.westchestercountyny.gov/ward-pound-ridge-reservation
https://mianus.org/visit/
https://essexcountyparks.org/parks/south-mountain-reservation
https://essexcountyparks.org/parks/eagle-rock-reservation
https://njpalisades.org/trails/
- 2026-12-23 更新（经典路线加四条+图片）：750 Binnewater Rd Rosendale（Wallkill Valley Rail Trail的Binnewater石灰窑停车场，Rosendale高架桥+Williams Lake环线）、1700 Hawk Mountain Rd Kempton PA（Hawk Mountain Sanctuary看鹰环线，门票成人$10）、大蓝洞Peekamoose Blue Hole（用户给的A/B/C队、五星评分、装备原文）、丹顿峡谷Katrina Falls（用户给的6.2mi/上升50ft/评分/装备原文，GPS 41.58328,-74.62157）。四条都进经典路线行并生成路线攻略（ROUTE_GUIDES），封面为生成的水彩插图（client/src/assets/rosendale-trestle.jpg、hawk-mountain.jpg、peekamoose-blue-hole.jpg、katrina-falls.jpg，media.image_gen生成后转JPG）。来源：
https://www.bikeitorhikeit.org/wallkill_valley_rail_trail.htm
https://www.biketripper.net/new-york/wallkill-valley-rail-trail.htm
https://www.pa.gov/agencies/pgc/wildlife/wildlife-viewing/birding/raptor-migration
https://trailsthatrock.com/hawk-mountain-trails/
- 2026-12-23 更新（宾州瀑布群进经典路线）：用户给的Hackers Falls/Raymondskill Falls、Riverview/Minisink Overlook、6.5mi、上升800-950ft、评分与装备原文，与已有攻略pennsylvania-waterfalls一致；加经典路线地点条目+生成水彩封面图client/src/assets/raymondskill-falls.jpg。
- 2026-12-23 更新（经典路线再加两条+图片）：长岛徒步海岸线Fire Island（用户给的Ocean Beach/Robert Moses Boardwalk/Kismet/Lighthouse/大南湾、7.8mi、上升10ft、评分、装备原文，GPS 40.6284123,-73.2304722）、黑岩森林环湖徒步（用户给的6.7mi、上升800-1200ft、评分含爆发力3星、装备原文；集合地Black Rock Forest, Cornwall NY，坐标geocode 41.42281,-74.02934）。封面为生成水彩插图client/src/assets/fire-island.jpg、black-rock-forest.jpg。
- 2026-12-23 更新（经典路线加天空之城看花环线）：用户给的集合地Unnamed Road Ringwood NJ、GPS 41.1395726,-74.2530949、7.1mi、上升400-800ft、评分原文；未给装备，攻略里写"具体装备以活动通知为准"。封面生成水彩插图client/src/assets/skylands-garden.jpg。
- 2026-12-23 更新（经典路线加魔鬼谷双包胎A环线）：用户给的Devil's Path/Twin Mountain/Roaring Kill/Sugarloaf、集合地Elka Park Rd、GPS 42.1511076,-74.1310859、7.2mi、上升650-1160ft、二级/中等、评分原文；未给装备，写"以活动通知为准"。封面生成水彩插图client/src/assets/devils-path.jpg。
- 2026-12-23 更新（经典路线加NJ铜矿区看枫叶+Minnewaska看枫叶）：用户给的景点/集合地/GPS/里程/上升/评分原文（铜矿区含枫叶指数95%峰值；Minnewaska含"买票进入后左转去山顶"，坐标geocode Minnewaska State Park 41.735,-74.23904）。封面生成水彩插图client/src/assets/coppermine.jpg、minnewaska.jpg。
- 2026-12-23 更新（经典路线加天鹅堡一线天+冰洞穿越）：用户给的景点/集合地/里程/上升/评分原文（Mohonk坐标geocode 3213 US-44 Gardiner 41.73739,-74.18362；冰洞A/B点坐标原文）。封面生成水彩插图client/src/assets/mohonk.jpg、sams-point-ice-caves.jpg。
- 2026-12-23 更新（PA瀑布群最新版）：用户重发PA瀑布群环线+泡水（B队6.5mi、耐力3/风景5/探险1星），已更新原攻略pennsylvania-waterfalls评分与经典路线说明，封面图不变。
- 2026-12-23 更新（经典路线加牧羊小道看花环线）：用户给的集合地Shepherd Lake Rd Ringwood NJ、GPS 41.1385296,-74.2322389、7.2mi、上升400-800ft、评分原文。封面生成水彩插图client/src/assets/shepherd-lake.jpg。
- 2026-12-23 更新（经典路线加州立公园环十湖看枫叶）：用户给的Fahnestock State Park、GPS 41.4626130,-73.8285645、7.2mi、上升400-600ft、评分、装备原文。封面生成水彩插图client/src/assets/fahnestock.jpg。
- 2026-12-23 更新（断脖子山环线详情+图片）：用户给的集合地472 Bear Mountain-Beacon Hwy Cold Spring、7.6mi、上升100-1260ft、初级/新手入门、耐力3/体力3/风景5/探险5星，更新经典路线条目并新增攻略breakneck-ridge-loop；保留登山口关闭到2027警告。封面生成水彩插图client/src/assets/breakneck.jpg。
- 2026-12-23 更新（PA瀑布群拆成两条）：恢复"宾州最美瀑布群环线徒步"原评分（耐力2/风景4/探险2/清凉避暑5），另建"PA瀑布群环线徒步+泡水"（B队6.5mi、耐力3/风景5/探险1）经典路线+攻略，封面生成水彩插图client/src/assets/hackers-falls.jpg。
- 2026-12-23 更新（经典路线图片全部换真实照片+宾州3号瀑布+爬山加森林公园）：用户要求不要AI示意图、每个地方用真实实际照片。18张封面全部换成image-search找到的真实照片并下载到client/src/assets（同名覆盖生成图），来源页：
Rosendale https://wanderingsbywendy.substack.com/p/summer-rewind
Hawk Mountain https://mapcarta.com/N4868853376
Peekamoose Blue Hole https://familieslovetravel.com/summer-activities-in-the-catskills-with-kids/
Katrina Falls https://waterfallhikes.com/near/port_jervis-new_york
Raymondskill Falls https://poconosecrets.com/36-must-see-waterfalls-in-the-poconos/
Fire Island https://www.ralphjr.com/
Black Rock Forest https://hikethehudsonvalley.com/hikes/black-rock-forest/
Skylands https://visitnj.org/article/mansions-interest
Devil's Path https://pbase.com/pudgy_groundhog/devils_path_2017
Catfish Fire Tower https://thetrek.co/new-jersey-2/
Minnewaska https://takeahike.us/gertrudes-nose-millbrook-mountain-minnewaska-state-park-preserve/
Mohonk https://jessieonajourney.com/thanksgiving-getaways-from-nyc/
Sam's Point Ice Caves https://nycdbc.com/周边景点一日游/
Shepherd Lake https://beentheredonethattrips.com/shepherds-lake-ringwood-nj/
Fahnestock https://www.islands.com/2281098/fahnestock-state-park-one-best-spots-scenic-camping-nyc-trails-lake-fishing/
Breakneck https://www.explore.com/2029827/cold-spring-new-york-hudson-river-village-scenery-historic-castle/
Hackers Falls https://uncoveringpa.com/hiking-cliff-park-trails-delaware-water-gap
Tumbling Waters https://unearththevoyage.com/13-hidden-waterfalls-in-pennsylvania-youll-want-to-see-this-summer/
- 同日加"宾州3号瀑布环线+玩水"（用户给的Indian Falls/Tumbling Waters、538 Emery Rd Dingmans Ferry、GPS 41.17127,-74.91468、6.2mi、上升600-800ft、评分原文）；探索爬山行加森林公园类：森林公园Forest Park、因伍德山、范科特兰、佩勒姆湾、小巷池塘、特赖恩堡。
- 2026-12-23 更新（森林公园/露营地大全+城市徒步道）：深研报告~/workspace/research_notes/ny-nj-pa-forest-parks-campgrounds-20261223-2305（44森林公园、63营地，来源URL在报告Sources）。爬山行加入纽约周边+新泽西森林公园（新增30个kind=森林公园地点+已有公园）；露营新增52个（NY/NJ/PA州立公园、长岛县立、KOA 8个），费用/预订以官网为准处已标注；徒步加中央公园徒步环线（四条路线写清）+Caesars Bay等16条城市公园步道。
- 2026-12-23 更新（徒步加Father Capodanno海滨步道）：用户给的446-464 Father Capodanno Blvd Parking（史泰登岛South Beach木栈道）。
- 2026-12-23 更新（徒步加Verrazano Lookout步道）：Fort Wadsworth海边步道看Verrazzano大桥。
- 2026-12-23 更新（徒步加Kissena Lake、Turtle Pond、Alley Pond Park Trail三条步道）。
- 2026-12-23 更新（徒步加Hempstead Lake State Park Fishing Pier湖边步道）。
- 2026-12-23 更新（纽约景点加Scream Zone at Luna Park康尼岛游乐园）。
- 2026-12-23 更新（纽约页州立公园和沙滩中间加游乐园一排）：SPOT_GROUPS加游乐园，放入纽约州+新泽西20个游乐园（Luna Park/Scream Zone、Deno's、Adventureland、Splish Splash、Rye Playland、Six Flags大冒险+水上、Morey's Piers、Steel Pier、Casino Pier、Jenkinson's、Keansburg、Clementon、Land of Make Believe、Storybook Land、iPlay America、Nickelodeon Universe、DreamWorks水上、Great Escape、Sylvan Beach），每个自己的图标。
- 2026-12-23 更新（攻略Top 20+经典路线图文卡片）：攻略评分改为Top 20；经典路线行改成与攻略一模一样的图文卡片（方形真实照片+标题+地点），27条全有封面，新增真实照片来源：
Anthony's Nose https://triptins.com/anthonys-nose-trail/comment-page-1/
Bear Mountain https://qa.57hours.com/adventure/hike-bear-mountain/
Giant Stairs https://hikethehudsonvalley.com/hikes/giant-stairs-palisades/
Kaaterskill Falls https://www.intricateexplorer.com/adventures
Lemon Squeezer https://willhiteweb.com/appalachian_trail/harriman_state_park/new_york_180.htm
Storm King https://www.scenichudson.org/viewfinder/sh60-highlights-from-the-first-six-decades-of-scenic-hudson/
Mount Tammany https://peakvisor.com/adm/new-jersey.html
Gertrude's Nose https://takeahike.us/gertrudes-nose-millbrook-mountain-minnewaska-state-park-preserve/
Awosting Falls(Minnewaska封面) https://fineartamerica.com/featured/awosting-falls-minnewaska-state-park-perserve-new-york-gary-nedbal.html
- 2026-12-23 更新（朋友圈）：按用户微信朋友圈截图做样式（大封面/名字右下/头像压边/按日期排/九宫格多图最多9张），去掉“仅对朋友展示最近一个月的内容”和“私密发表”，只留“发表”；每条自己的朋友圈可置顶（posts.pinned），详情页含置顶说明+按钮、点赞者头像排、评论、菜单（置顶/修改可见范围/取消），可见范围 posts.visibility（公开/仅朋友可见/仅自己可见）服务端过滤；群聊天标题去掉括号数字。封面用已有真实照片 fahnestock.jpg。
- 2026-12-23 更新（国家公园脚印）：城市脚印下面加美国国家公园（只做美国，不加加拿大），模板与城市脚印一模一样（收起一排/展开/代号），50个公园各用自己的图标+NPS代号。

## 2026-12-23 探索国家公园/骑行/越野/全部行
- 国家公园一排（经典路线下面）：美国50个国家公园，中文名，图文卡片与经典路线一致，左右拉中间变大。每园一张真实照片（image-search 技能检索、跨域预检通过、字节存入 client/src/assets/parks/<nps-code>.jpg），来源页：
  - yell https://travlinphoto.com/wp-content/uploads/2024/01/TravLin_Yellowstone_OldFaithful_MorningView-800x534.jpg | https://travlinphoto.com/portfolios/yellowstone-national-park/
  - zion https://www.worldatlas.com/r/w768/upload/75/fb/66/shutterstock-764632408.jpg | https://www.worldatlas.com/national-parks/top-12-wonders-to-see-in-america-s-national-parks.html
  - grca https://www.islands.com/img/gallery/a-complete-list-of-every-national-park-in-america/l-intro-1729278534.jpg | https://www.Islands.com/1692407/list-every-national-park-america/
  - yose https://www.storiesfrommystool.com/wp-content/uploads/2016/04/yosemite-national-park-2.jpg | https://www.storiesfrommystool.com/?tag=forest
  - grte https://parkwayinn.com/wp-content/uploads/2022/08/Grand-Teton-National-Park-Wyoming.jpg | https://parkwayinn.com/adventures/jackson-hole-parkway-inn-national-parks/
  - brca https://overstuffedlife.com/wp-content/uploads/2017/03/Bryce2BCanyon2B-2BDS2B-2BThors2BHammer2B-2BKCOT-XL.jpg | https://www.overstuffedlife.com/what-to-do-in-kanab-utah/
  - glac https://images.tourscanner.com/wp-content/uploads/2023/09/Glacier-National-Park-Montana.jpg | https://tourscanner.com/most-beautiful-places-in-the-us
  - romo https://discoverparksandwildlife.com/wp-content/uploads/2024/07/rocky-mountain-NP-3.jpg | https://discoverparksandwildlife.com/hike-these-national-parks-for-the-ultimate-adventure/
  - arch https://utahguns.net/generated/10186f21767e1a3c3360d8591e359eae.png | https://utahguns.net/daily/national-park-service-lifts-firearms-restrictions-in-public-areas-of-park-buildi
  - olym https://parksmanager.com/park-covers/olympic.jpg | https://parksmanager.com/guides/parks/olympic
  - seki https://whereintheworldisnina.com/wp-content/uploads/2020/07/sequoia-national-park-southwest-itinerary-800x520.jpg | https://whereintheworldisnina.com/southwest-road-trip/
  - jotr https://runway-media-production.global.ssl.fastly.net/us/originals/2020/04/Joshua-Tree_frank1crayon.jpg | https://thepointsguy.com/travel/best-us-national-parks
  - deva https://nationalparksmom.com/wp-content/uploads/2024/05/Death-Valley-National-Park-badwater-basin-900x600.jpg | https://nationalparksmom.com/death-valley-national-park-things-to-do/
  - ever https://localadventurer.com/wp-content/uploads/2016/12/things-to-do-in-everglades-national-park.jpg | https://localadventurer.com/best-national-parks-to-visit-in-january/
  - mora https://d2r1gsa5d4zauq.cloudfront.net/images/article/85/11285_headPicture_3.jpg | https://www.explorow.com/places/mount-rainier-national-park/11285?t=1740623696680
  - sagu https://www.weather2travel.com/images_blog/saguaro-national-park-arizona.jpg | https://www.weather2travel.com/blog/natural-wonders-of-arizona/
  - acad https://d2vbr83hnyiux1.cloudfront.net/image/975050285728/image_afceu6dtu10rpafn6s2o7k7o55/-FWEBP | https://www.lonelyplanet.com/articles/best-fall-road-trips-to-national-parks
  - grsm https://traveldigg.com/wp-content/uploads/2016/09/Great-Smoky-Mountains-National-Park-Landscape.jpg | https://clank.tentlan.net/view/billboard-smooth-jazz-chart/
  - cany https://levoyageautrement-ec2.s3.eu-west-3.amazonaws.com/public/img/upload/tourstep/tour-4018/canyonlands-moab/img-2020-09-02-08-40-35-j5---utah---canyonlands-national-park%2C-island-in-the-sky-%C2%A9juritt---as_241869363.jpg | https://www.le-voyage-autrement.com/etats-unis/circuits/californie-et-grands-parcs
  - meve https://pineriverlodge.com/wp-content/uploads/2018/12/durango-activities-1.jpg | https://pineriverlodge.com/author/bpatrawtnsinc-com/
  - grsa https://thenatureseeker.com/wp-content/uploads/2025/05/Great-Sand-Dunes-National-Park.jpg | https://thenatureseeker.com/great-sand-dunes-national-park-colorado/
  - crla https://www.parkcation.com/wp-content/uploads/2016/12/craterlake-1024x689.jpg | https://www.parkcation.com/nationalparks/
  - care https://dinoanimals.com/wp-content/uploads/2023/11/Capitol-Reef-National-Park-8.jpg | https://dinoanimals.com/animals/capitol-reef-national-park/
  - noca https://www.worldatlas.com/r/w768/upload/12/f5/26/shutterstock-4206006971-s3cdn.jpg | https://www.worldatlas.com/national-parks/the-least-visited-mountain-park-in-the-lower-48.html
  - chis https://dani-the-explorer.com/wp-content/uploads/2023/11/channel-islands-national-park-california.jpg | https://dani-the-explorer.com/all-us-national-parks/
  - dena https://www.wanderluststorytellers.com/wp-content/uploads/2025/02/Denali-National-Park-Alaska-USA.jpg | https://www.wanderluststorytellers.com/most-beautiful-places-in-the-us-3/
  - redw https://deih43ym53wif.cloudfront.net/redwood-national-park-california-shutterstock_90284023.jpg_ad8567ff78.jpg | https://www.insightguides.com/destinations/north-america/united-states/the-west/california
  - whsa https://adventurefamilyvlog.com/wp-content/uploads/2026/08/White-Sands-7-1024x683.jpeg | https://adventurefamilyvlog.com/new-mexico-national-parks-road-trip/
  - havo https://geologyscience.com/wp-content/uploads/2023/09/Hawaii-Volcanoes-National-Park-1024x721.webp | https://geologyscience.com/gallery/geological-wonders/hawaii-volcanoes-national-park-usa/?amp
  - hale https://www.hawaiiactivities.com/travelguide/wp-content/uploads/Haleakala-National-Park-shutterstock_2445643625-uai-1012x675.jpg | https://www.hawaiiactivities.com/travelguide/maui/
  - kefj https://a9snblcgc5ejgeln.public.blob.vercel-storage.com/destinations/kenai-fjords.jpg | https://wishing.ai/kenai-fjords
  - wica https://freedomdestinations.co.uk/wp-content/uploads/Wind-Cave-NP-Sign.jpg | https://freedomdestinations.co.uk/blog/national-parks-monuments-great-american-west
  - badl https://summitborn.com/wp-content/uploads/20200621-AdobeStock_439182081-2048x832.jpg | https://summitborn.com/an-adventurers-guide-to-badlands-national-park-south-dakota/
  - cave https://www.travelingwith.us/assets/travel/2018/2018-11-30-new-mexico-08.jpg | https://www.travelingwith.us/post/carlsbad-caverns-and-white-sands
  - bibe https://www.summitborn.com/wp-content/uploads/AdobeStock_126278723-1024x641.jpeg | https://summitborn.com/explore-big-bend-country-ultimate-road-trip-through-texas-wilderness/
  - gumo https://morethanjustparks.com/wp-content/uploads/2024/02/Guadalupe-Mountains-John-Corso-768x512.jpg | https://morethanjustparks.com/category/national-parks/hikes/
  - maca https://twisttravelmag.com/wp-content/uploads/2024/09/Kentucky-Bowling-Green-Mammoth-Cave-National-Park-013-credit-Keryn-Means.png | https://twisttravelmag.com/bowling-green-ky-itinerary/
  - hosp https://www.worldatlas.com/r/w1300/upload/45/15/75/shutterstock-2003278523-s3cdn.jpg | https://www.worldatlas.com/national-parks/the-national-parks-with-hot-springs-you-can-actually-soak-in.html
  - shen https://tiogatours.nl/dynamic/img/amerika/virginia/shenandoah-skyline-drive-2.6.b958.jpg | https://tf20.thefoldline.com/six-flags-great-america-in-gurnee-opens-for-the-2025-season-this-958-51/
  - isro https://www.mappr.co/wp-content/uploads/2024/03/Isle-Royale-rock-harbor-lighthouse-isle-royale-national-576x384.jpeg | https://www.mappr.co/largest-national-parks-us/
  - voya https://expoglobaldestinations.com/wp-content/uploads/2026/01/10537F3.jpg | https://expoglobaldestinations.com/destination/explore-minneapolis-northwest/
  - indu https://d2vbr83hnyiux1.cloudfront.net/image/975050285728/image_unvm926tot4hb01bopqju7t25m/-FWEBP | https://www.lonelyplanet.com/articles/usa-national-parks-overview
  - thro https://loveincorporated.blob.core.windows.net/contentimages/largesize/7463ea3f-28c7-4168-900a-bb59f4e14b9c-theodoore-roosevelt-nat-park.jpg | https://www.loveexploring.com/galleryextended/586401/the-top-attraction-you-shouldnt-miss-in-every-us-state
  - pefo https://qualla.com/_p/9/w/1/z/petrified-forest-national-park-wp/hero.webp | https://qualla.com/petrified-forest-national-park/
  - grba https://alongforthetrip.com/wp-content/uploads/2021/04/Great-Basin-National-Park.jpg | https://alongforthetrip.com/things-to-do-in-great-basin-national-park/
  - lavo https://www.worldatlas.com/r/w960-q80/upload/74/97/d0/shutterstock-1171657858.jpg | https://www.worldatlas.com/articles/oldest-national-parks-in-the-united-states.html
  - drto https://travel-helper.b-cdn.net/wp-media-folder-travel-s-helper/wp-content/uploads/2024/08/Dry-Tortugas-Underwater-National-Park-3.jpg | https://travelshelper.com/magazine/unusual-places/dry-tortugas-underwater-national-park/
  - npsa https://d2vbr83hnyiux1.cloudfront.net/image/975050285728/image_fuaop4er891mr6qs12niotmm1h/-FWEBP | https://www.lonelyplanet.com/articles/underrated-us-national-parks
  - viis https://journeyjunket.com/wp-content/uploads/2026/10/virgin-islands-national-park-st-john-forest-trails-leading-3wzc4c.jpg | https://journeyjunket.com/visit-national-park-year-lesser-known-ones-without-crowds/
  - pinn https://admin.goldenstate.is/wp-content/uploads/2023/11/LeadImage-1340x627.png | https://admin.goldenstate.is/exploring-pinnacles-national-park-in-central-california/
- 滑雪单独一排拉上来，骑行、越野（汽车 off road）各加一排（纽约周边真实骑行道/越野地，各自不同图标，坐标为大致位置）；攀岩馆+羽毛球+钓鱼收进“全部”一行；徒步移到最后。顺序：Top 50→经典路线→国家公园→爬山→滑雪→骑行→越野→露营→全部→徒步。
- logo：脚印与英文 MILL US 再靠近「磨坊」书法字并整体下移一点（脚印 y+10，MILL US y 70→80、x 126→122）。
- logo 按用户截图排版：左「磨坊」书法字，中间脚印+MILL/US 两行英文紧靠字右，右灰色石磨；不要「必纯新」。“附近的搭子”改“搭子”。
- 纽约页：「＋ 发起活动」按钮移到地图底下（整行）；美食地图一节移到城市活动下面。logo 石磨再右移一点避免遮住 MILL。
- 唐人街一排里的「BK」改名为「八大道」（含图标键与（BK）后缀店名改（八大道））。
- 华人区图标：老唐人街→林则徐铜像 SVG；法拉盛→绿色街牌写「缅街」；86街→高架地铁桥下地铁 SVG。logo 石磨再右移。
- logo：脚印与 MILL US 做成一排（脚印在左、英文在右，同一行紧靠「磨坊」字上方）。
- logo 石磨再放低一点点。
- logo 中文版去掉脚印和英文，只留「磨坊」书法字+石磨；英文版（english prop）用脚印+MILL US 一排。交通一排底下加旅游观光巴士（双层敞篷，票价以官网为准）。

- 2026-12-23 更新（探索图文卡片+标签收起+五大区上地图）：探索页国家公园底下爬山/滑雪/骑行/越野/露营/全部（攀岩馆/羽毛球/钓鱼）/徒步七排全部改成和国家公园一样的图文卡片（照片+名字+英文/地址小字，左右拉中间变大），点开详情和筛选后的列表也带照片。239 个地点每个一张自己的真实照片（image-search 检索、跨域预检通过、字节存入 client/src/assets/spots/，映射在 client/src/spot-covers.ts，照片压缩到最宽 560px）。探索顶上只露全部/爬山/徒步/露营，滑雪/攀岩/羽毛球/钓鱼收进「展开」里；去掉「伙伴足迹/探索」标题，发起活动放第一个（原探索标题位置），发布攻略在右边。纽约页五大区不再排在地图上方：地图上五个区各自位置有地标小图标（曼哈顿帝国大厦、布鲁克林大桥、皇后区法拉盛、布朗克斯狮子、史泰登岛渡轮），地图底部五个小图标放成一排，点图标只看这个区、再点回全部。照片来源页：
  - 熊山州立公园 | s001.jpg | https://lh6.googleusercontent.com/iSedMT_2FOZsW3AfPXebG1cXnNtAumCHeLOw3TFJ8Y6Xy1NYeujf2CNj7zr2u1PGGW2Hzq_4UnCCMSsTV6Avii7PEG-853_jCD1PtDuQuED6r1Y6Vr2Eo_VISl-3C2rzQg9X9UTEyGqs4zP6zsjAQPtSxhCYy-AKcPNnyeemEfILulwKnVutfKipOtQljvhenG5DsQ | https://usainfolive.hashnode.dev/best-weekend-destination-in-new-york-reviews
  - 哈里曼州立公园 | s002.jpg | https://www.travellerselixir.com/wp-content/uploads/2025/01/harriman-state-park-1.jpg | https://www.travellerselixir.com/best-stargazing-new-york/
  - Minnewaska 州立公园 | s003.jpg | https://destinationlesstravel.com/wp-content/uploads/2024/05/Lake-Awosting-at-Minnewaska-State-Park-Preserve-New-York.jpg | https://destinationlesstravel.com/day-trips-from-manhattan-nyc/
  - Sterling Forest 州立公园 | s004.jpg | https://www.worldatlas.com/r/w768/upload/67/f7/6a/shutterstock-1264979020-s3cdn.jpg | https://www.worldatlas.com/state-parks/the-state-parks-with-the-most-timber-rattlesnakes.html
  - Hudson Highlands 州立公园 | s005.jpg | https://images.familydestinationsguide.com/wp-content/uploads/2026/07/1d.-One-Visit-To-This-Breathtaking-New-York-State-Park-And-Youll-Never-Want-To-Leave.jpg | https://familydestinationsguide.com/pristine-new-york-park/
  - Storm King 州立公园 | s006.jpg | https://media.mekomos.com/listings/storm-king-state-park-cornwall-on-hudson/003c8add65d9.jpg.w1600.webp | https://mekomos.com/places/storm-king-state-park-cornwall-on-hudson
  - Schunnemunk 州立公园 | s007.jpg | https://images.squarespace-cdn.com/content/v1/64b842d308be26387af0e99c/04a6e330-58f7-4538-8474-857db3a9eb25/Schunnemunk+Sunset+Puddle+Summit+AllTrails+by+j831999.jpg | https://www.palisadesparks.org/schunnemunk
  - Hook Mountain 州立公园 | s008.jpg | https://www.americasstateparks.org/wp-content/uploads/hook-mountain-commons-900x675.webp | https://www.americasstateparks.org/state/new-york/
  - Tallman Mountain 州立公园 | s009.jpg | https://i.pinimg.com/originals/f3/ed/7d/f3ed7dedf57de677b07bb13eea62ab97.jpg | https://www.artofit.org/ideas/rockland-roundabout
  - Ringwood 州立公园 | s010.jpg | https://images.alltrails.com/eyJidWNrZXQiOiJhc3NldHMuYWxsdHJhaWxzLmNvbSIsImtleSI6InVwbG9hZHMvcGhvdG8vaW1hZ2UvODU2MDQ5MTgvN2QzOGZmMzljMDBiNjE4NTMzZDgxMmRjZjhkZjE0NGYuanBnIiwiZWRpdHMiOnsidG9Gb3JtYXQiOiJqcGVnIiwicmVzaXplIjp7IndpZHRoIjo1MDAsImhlaWdodCI6NTAwLCJmaXQiOiJpbnNpZGUifSwicm90YXRlIjpudWxsLCJqcGVnIjp7InRyZWxsaXNRdWFudGlzYXRpb24iOnRydWUsIm92ZXJzaG9vdERlcmluZ2luZyI6dHJ1ZSwib3B0aW1pc2VTY2FucyI6dHJ1ZSwicXVhbnRpc2F0aW9uVGFibGUiOjN9fX0= | https://www.alltrails.com/pl-pl/us/new-jersey/state-parks
  - Fahnestock 州立公园 | s011.jpg | https://www.islands.com/img/gallery/one-of-the-best-spots-for-scenic-camping-outside-nyc-is-this-state-park-with-trails-and-a-lake-for-fishing/intro-1791469789.jpg | https://www.islands.com/2281098/fahnestock-state-park-one-best-spots-scenic-camping-nyc-trails-lake-fishing/
  - 森林公园 Forest Park | s012.jpg | https://naturlink.pt/wp-content/uploads/2025/12/1765640815_As-florestas-da-cidade-de-Nova-York-estao-em-dificuldades.jpg | https://naturlink.pt/as-florestas-da-cidade-de-nova-york-estao-em-dificuldades-novo-financiamento-pode-chegar-a-raiz-do-problema/
  - 因伍德山公园 | s013.jpg | https://www.travellerselixir.com/wp-content/uploads/2025/02/32-900-x-600-2025-02-15T191902.064-1.jpg | https://www.travellerselixir.com/forest-trails-new-york/
  - 范科特兰公园 | s014.jpg | https://thebronxjoint.com/wp-content/uploads/2026/09/iStock-2180058374.jpg | https://thebronxjoint.com/blog/thc-beverages-vs-alcohol-dry-january-nyc/
  - 佩勒姆湾公园 | s015.jpg | https://rentcharterbuses.com/images/newslink/news/pelham-bay-park-in-the-bronx-new-york-city.jpg | https://rentcharterbuses.com/pelham-bay-park-in-the-bronx-new-york-city.html
  - 小巷池塘公园 Alley Pond | s016.jpg | https://maidmarines.com/images/neighborhoods/douglaston/douglaston-queens-alley-pond-park-freshwater-wetland-autumn.jpg | https://maidmarines.com/queens/douglaston
  - 特赖恩堡公园 Fort Tryon | s017.jpg | https://www.thebrokebackpacker.com/wp-content/uploads/2022/04/Shutterstock-Fort-Tryon-Park-New-York.jpg | https://www.thebrokebackpacker.com/hidden-gems-in-nyc/
  - 展望公园 | s018.jpg | https://guianovayork.com/wp-content/uploads/sites/16/2015/01/j.png | https://guianovayork.com/nova-york/o-que-fazer-no-brooklyn-em-nova-york-pontos-turisticos/
  - 🌲 Blydenburgh County Park | s019.jpg | https://live.staticflickr.com/2807/10889981644_6d951964f6.jpg | https://elevation.maplogs.com/poi/hampshire_rd_bay_shore_ny_usa.70662.html
  - 🌲 Staten Island Greenbelt | s020.jpg | https://storage.ghost.io/c/3e/3b/3e3b259f-e5a2-4287-97e8-4888d22daaef/content/images/wp-content/uploads/2018/09/staten-island-greenbelt-park-nyc.jpg | https://www.untappedcities.com/10-unconventional-ways-to-celebrate-womens-history-month-2018-in-nyc/
  - 🌲 Ward Pound Ridge Reservation | s021.jpg | https://thezenhiker.com/wp-content/uploads/2017/08/8917015.jpg | http://thezenhiker.com/2017/08/09/ward-pound-ridge-reservation-19/
  - 🌲 Rockefeller State Park Preserve | s022.jpg | https://i.ytimg.com/vi/uuOUMUsBEIA/hq720.jpg?sqp=-oaymwEjCOgCEMoBSFryq4qpAxUIARUAAAAAGAElAADIQj0AgKJDeAE=\u0026rs=AOn4CLB_nFLp-IeLHzuomNMq2tednVVGtQ | https://www.healthy-useful.com/article/Bolghan
  - 🌲 Teatown Lake Reservation | s023.jpg | https://www.joyalexanderphoto.com/wp-content/uploads/2024/04/Teatown-Lake-Reservation-1024x682.jpg | https://www.joyalexanderphoto.com/westchester-county-parks/
  - 🌲 Mianus River Gorge Preserve | s024.jpg | https://img.travellens.co/wp-content/uploads/2024/01/bny-Mianus-River-Gorge-Preserve2.jpg | https://www.travellens.co/best-things-to-do-in-bedford-ny/
  - 🌲 Blue Mountain Reservation | s025.jpg | https://sundayruns.org/wp-content/uploads/2016/07/blue_mountain_BlueperBowl.jpg | https://sundayruns.org/july-11-12-2-2-2-2/
  - 🌲 Cranberry Lake Preserve | s026.jpg | https://assets.westchestermagazine.com/wp-content/uploads/2023/10/cranberry-2.jpg | https://westchestermagazine.com/things-to-do/cranberry-lake-preserve/
  - 🌲 Connetquot River State Park Preserve | s027.jpg | https://www.travelnewyorknow.com/wp-content/uploads/2022/01/Connetquot-River-State-Park-Preserve.jpg.webp | https://www.travelnewyorknow.com/best-hiking-trails-on-long-island/
  - Caumsett State Historic Park Preserve | s028.jpg | https://www.lihealthcollab.org/filesimages/News-Blog/Articles/2018%20Blog%20Posts/caumsett-state-historic-park.jpg | https://pasterinos.com/p/seek-refuge-another-word.html
  - Sunken Meadow 州立公园 | s029.jpg | https://www.islands.com/img/gallery/new-yorks-laid-back-long-island-hamlet-is-a-perfect-weekend-getaway-with-parks-and-bay-views/intro-1761320809.webp | https://www.islands.com/2006137/kings-park-new-york-long-island-hamlet-laid-back-weekend-getaway-breathtaking-parks-bay-views/
  - 🌲 Caleb Smith State Park Preserve | s030.jpg | https://parks.ny.gov/sites/default/files/styles/4x3_720/public/2025-10/Caleb%20Smith%20State%20Park%20Preserve.jpg.webp?h=d2be2b41&itok=eaKQDH0X | https://parks.ny.gov/visit/historic-sites/planting-fields-arboretum-state-historic-park
  - 🌲 Ramapo Mountain State Forest | s031.jpg | https://thetvtraveler.com/wp-content/uploads/2020/02/ramapo-sign.jpg | https://thetvtraveler.com/hiking-at-ramapo-mountain-state-forest/
  - 🌲 Norvin Green State Forest | s032.jpg | https://c0.wallpaperflare.com/preview/287/582/479/norvin-green-state-forest-united-states-bloomingdale-hike.jpg | https://www.wallpaperflare.com/search?wallpaper=bloomingdale+nj
  - 🌲 Wawayanda State Park | s033.jpg | https://takemetotn.com/wp-content/uploads/2026/06/Wawayanda-Lake-Wawayanda-State-Park.jpg | https://takemetotn.com/these-14-new-jersey-swimming-spots-are-made-for-a-perfect-summer-2026-dip/
  - 🌲 High Point State Park | s034.jpg | https://www.getawaycouple.com/wp-content/uploads/2018/08/high-point-state-park-new-jersey.jpeg | https://www.getawaycouple.com/top-10-things-to-do-in-new-jersey/
  - 🌲 Stokes State Forest | s035.jpg | https://unearththevoyage.com/wp-content/uploads/2026/05/Stokes-State-Forest-Branchville-New-Jersey-1.jpg | https://unearththevoyage.com/14-quiet-forest-escapes-in-new-jersey-for-a-screen-free-afternoon/
  - 🌲 Worthington State Forest | s036.jpg | https://img.travellens.co/wp-content/uploads/2024/01/wc-Worthington-State-Forest3.jpg | https://www.travellens.co/best-things-to-do-in-warren-county-nj/
  - 🌲 Cheesequake State Park | s037.jpg | https://images.familydestinationsguide.com/wp-content/uploads/2025/04/2b.-Cheesequake-State-Park-Matawan.jpg | https://familydestinationsguide.com/new-jersey-underrated-parks/
  - 🥾 South Mountain 瀑布步道 | s038.jpg | https://stavislost.com/images/photos/2019/5d03cc69bc8c6.jpg | https://stavislost.com/hikes/trail/hemlock-falls-via-lenape-trail-loop/map
  - 🌲 Eagle Rock Reservation | s039.jpg | https://raffcast.com/uploads/2025/124d56b6eaff4e15abf77adf3d322bc6.jpg | https://raffcast.com/
  - 🌲 Watchung Reservation | s040.jpg | https://sub.ireland724.info/s/assets/uploads2/e8637a76cbf14edaa124ae6c5a4d4168_-watchung-reservation-908-789-3670.jpg | https://sub.ireland724.info/s/explore/watchung-reservation-908-789-3670
  - 🌲 Great Swamp National Wildlife Refuge | s041.jpg | https://friendsofgreatswamp.org/site/wp-content/uploads/2017/10/Sunset-Walk-2016-BellJane-1024x707.jpg | https://friendsofgreatswamp.org/oct-14-20-is-national-wildlife-refuge-week/
  - 🌲 Pyramid Mountain Natural Historic Area | s042.jpg | https://townsquare.media/site/385/files/2025/02/attachment-Pyramid-morrisparks.net_.jpg?w=980&q=75 | https://wfpg.com/ixp/385/p/best-hiking-trails-new-jersey/
  - 🌲 Tourne County Park | s043.jpg | https://www.monmouthcyber.com/wp-content/uploads/2026/12/denville-nj-rockaway-river-tourne-county-park-denville.webp | https://www.monmouthcyber.com/areas-we-serve/denville-nj/
  - 🌲 Hacklebarney State Park | s044.jpg | https://www.worldatlas.com/r/w768/upload/a2/7e/11/shutterstock-789113116-s3cdn.jpg | https://www.worldatlas.com/places/7-autumn-ready-new-jersey-towns-for-a-weekend-retreat.html
  - 🌲 Allamuchy Mountain State Park | s045.jpg | https://takemetotn.com/wp-content/uploads/2026/05/Allamuchy-Mountain-State-Park.jpg | https://takemetotn.com/21-new-jersey-state-parks-that-make-you-forget-youre-in-the-most-densely-populated-state/
  - 🌲 Kittatinny Valley State Park | s046.jpg | https://img3.digsty.com/cIwkKyhKRJRcOEMXQIGkuSNlxegmxXcwNkck2lSVCrI/rs:fill:540:540:1/g:fp:0.5:0.5/czM6Ly9hcm91bmR1cy8xNC8xNjQ5MzIzMjEtOTdjYWNjOTYuanBn.jpg | https://es.aroundus.com/p/164932321-kittatinny-valley-state-park
  - 🎿 Big SNOW 室内滑雪 | s047.jpg | https://originnjbiz.wpenginepowered.com/files/2025/08/peterfinal-96.jpg | https://njbiz.com/mountain-creek-ski-season-snow-partners-vernon/
  - 🎿 Campgaw Mountain | s048.jpg | https://jerseydigs.com/wp-content/uploads/2024/01/campgaw-mountain-slope.jpg | https://jerseydigs.com/new-jersey-winter-activities/
  - 🎿 Mountain Creek | s049.jpg | https://shopsussexcounty.com/wp-content/uploads/2026/12/mountain-creek-vernon-nj-winter-aerial.webp | https://shopsussexcounty.com/mountain-creek-new-years-eve-2026/
  - 🎿 Mount Peter | s050.jpg | https://lakelodgingny.com/wp-content/uploads/2022/12/mt-peter.jpg | https://lakelodgingny.com/
  - 🎿 Thunder Ridge | s051.jpg | https://localfreshies.com/wp-content/uploads/2024/10/ThunderRidge-IMG_9312-scaled.jpg | https://localfreshies.com/choo-choo-slopes/
  - 🎿 Holiday Mountain | s052.jpg | https://sullivancatskills.com/wp-content/uploads/2025/12/holiday-mountain-kid-skiers-1024x534.jpg | https://sullivancatskills.com/travel-blog/how-holiday-mountain-found-its-way-home/
  - 🎿 Camelback Mountain | s053.jpg | https://www.dcski.com/images/resort_photos/1602911708_stldzzijvtoh.jpg | https://www.dcski.com/resorts/camelback
  - 🎿 Shawnee Mountain | s054.jpg | https://www.dcski.com/images/resort_photos/1602994794_royddgftrlgz.jpg | https://www.dcski.com/resorts/shawneemountain
  - 🎿 Blue Mountain | s055.jpg | https://www.dcski.com/images/article_photos/2026/1789002569_tforouxsxlct.jpg | https://www.dcski.com/articles/1869
  - 🎿 Jack Frost / Big Boulder | s056.jpg | https://img.bestycdn.com/cdn-cgi/image/width=2048,quality=75,format=auto/https://assets.guesty.com/image/upload/listing_images_s3/production/property-photos/37f08482546dd7c49e1226d404b2348561d095d900c58ec7/69b5770c988b2c001419c1b4/389a6a77-0596-44-Fvjvt | https://staylivefree.com/listings/lake-harmony-getaway-hot-tub-minutes-to-skiing-239304?meta_ad_id=120247241587060680&meta_adset_id=120247241587030680&meta_campaign_id=120247241587040680&meta_placement=Instagram_Feed&utm_cta=ad
  - 🎿 Montage Mountain | s057.jpg | https://www.montagemountainresorts.com/wp-content/uploads/2019/10/MM19_Aerial_JesseFaatzPhoto.jpg | https://www.montagemountainresorts.com/live-cams/
  - 🎿 Elk Mountain | s058.jpg | https://discovernepa.com/wp-content/uploads/2025/01/DN-TTD-SUS-ElkMountain-03.jpg | https://discovernepa.com/outdoors/winter-sports/elk-mountain-hit-the-slopes-in-nepa/
  - 🎿 Hunter Mountain | s059.jpg | https://assets.hvmag.com/2025/11/hunter-mountain-1068x712.jpg | https://hvmag.com/things-to-do/hunter-mountain-ski-season/
  - 🎿 Windham Mountain | s060.jpg | https://www.windhammountainclub.com/wp-content/uploads/2023/12/BaseArea-Desktop.jpg | https://www.windhammountainclub.com/maps/
  - 🎿 Belleayre Mountain | s061.jpg | https://www.vacationer.travel/wp-content/uploads/2024/01/nys-pride-ski-weekend-belleayre-mountain-2-1000x563.jpg | https://www.vacationer.travel/new-york-state-pride-ski-weekend/
  - 🎿 Plattekill Mountain | s062.jpg | https://plattekill.com/wp-content/uploads/2026/11/plattekill-homepage-edit-2.webp | https://plattekill.com/
  - 🎿 Catamount Mountain | s063.jpg | https://catamountski.com/images/Main%20Menu%20Photos/DJI_0218_cropped.jpg | https://catamountski.com/winter/lessons-teams/snow-sports-school/learn-to-ski-or-ride-package?view=article&id=86:privacy-policy&catid=11
  - 🎿 Ski Butternut | s064.jpg | https://skibutternut.com/uploads/images/butternut-drone-veiw.webp | https://skibutternut.com/newsfeed
  - 🎿 Mohawk Mountain | s065.jpg | https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/5c10f2a4-bbb5-43e4-861f-9b34bed3aa54 | https://mcgrathrealty.com/blog/mohawk-mountains-best-priced-saturday-starts-at-4-pm
  - 🎿 Ski Sundown | s066.jpg | https://candlewoodlakeluxuryrental.com/wp-content/uploads/2023/12/Connecticut-Ski-Sundown-001.jpg | https://candlewoodlakeluxuryrental.com/winter-wonders-near-candlewood-isle/
  - 🎿 Mount Southington | s067.jpg | https://cdn.findaskischool.com/2b/f1/2bf1756272d7d9399f6e5563eb2c781295d5ffd1528e055e50a78f34d8cf317d.webp | https://findaskischool.com/resorts/mt-southington/skiing
  - 🎿 Powder Ridge | s068.jpg | https://www.newenglandskihistory.com/Connecticut/powderridgeprofile5.jpg | https://www.newenglandskihistory.com/Connecticut/powderridge.php
  - 🎿 Mount Snow | s069.jpg | https://www.deerfieldvalleynews.org/sites/default/files/field/image/mount_snow_wide_shot.jpg | https://www.deerfieldvalleynews.org/node/12095
  - 🎿 Stratton Mountain | s070.jpg | https://blog.stratton.com/wp-content/uploads/2026/11/2025_12_12_morning-drone-for-social-4-2-1-1280x853.jpg | https://blog.stratton.com/category/seasonal-programs/
  - 🎿 Okemo Mountain | s071.jpg | https://www.mensjournal.com/.image/w_1920,q_auto:good,c_limit/MjA0ODYyODIzNzk1MjcxMjYy/8-okemo_courtesy-okemo-mountain-resort.jpg | https://www.mensjournal.com/travel/best-ski-resorts-us
  - 🎿 Killington Resort | s072.jpg | https://cdn.travelusa.co.nz/wp-content/uploads/2025/05/Killngton-Godwin-Phote-Credit-Killington-Resort_Vermont-Department-of-Tourism.jpg | https://travelusa.co.nz/destination/vermont-2/
  - 🎿 Gore Mountain | s073.jpg | https://unofficialnetworks.com/wp-content/uploads/2025/05/Screenshot-2025-05-29-at-9.40.12-PM-1200x814.jpg | https://unofficialnetworks.com/2025/05/30/gore-mountain-offseason-projects/
  - 🎿 Whiteface Mountain | s074.jpg | https://images.fineartamerica.com/images/artworkimages/medium/3/11-whiteface-mountain-adirondacks-new-york-gary-nedbal.jpg | https://pixelsmerch.com/featured/11-whiteface-mountain-adirondacks-new-york-gary-nedbal.html?product=yoga-mat
  - 中央公园环线 | s075.jpg | https://d5vl3wtxb1n77.cloudfront.net/assets/images/velosurance/landings/new-york/central-park.webp | https://velosurance.com/usa/new-york/
  - 哈德逊河绿道 | s076.jpg | https://static.apartmentadvisor.com/i/67171a0c2c30d37dc0ebc9d8bb36abfa_652_416.jpeg | https://www.apartmentadvisor.com/details/600-washington-st-manhattan-ny-10014
  - 布鲁克林大桥骑行 | s077.jpg | https://vaabrowse.virginatlantic.com/content/dam/vhols/hp/destinations/usa/new-york-brooklyn-bridge-bikes.jpg | https://travelwith.virginholidays.co.uk/en/holidays-from-leeds-to-delhi
  - 展望公园环线 | s078.jpg | https://ridewithgps.com/trips/88182097/card.jpg | 
  - 法拉盛草原骑行 | s079.jpg | https://metsmerizedonline.com/wp-content/uploads/2023/05/Queens-Flushing-Meadows.jpg | https://metsmerizedonline.com/the-outrage-of-it-all-another-violation-of-public-trust/
  - 海岸大道绿道 | s080.jpg | https://nycdotprojects.info/sites/default/files/content-images/project-update/DOT%20160728%20Verrazzano%20Narrows%20Bridge%20003%20%281%29_crop.jpg | https://nycdotprojects.info/project-updates/destination-greenways
  - 牙买加湾环线 | s081.jpg | https://www.brooklyngreenway.org/wp-content/uploads/BGI_3343-1024x683.jpg | https://www.brooklyngreenway.org/2020-greenway-ride-update/
  - 布朗克斯河绿道 | s082.jpg | https://bronxriver.org/wp-content/uploads/2020/04/BUBXR_10_7-63.jpg | https://bronxriver.org/resource/bicycling-guide
  - 老克罗顿水道 | s083.jpg | https://mcquad.org/wp-content/uploads/2023/11/640px-OldCrotonAqueduct_HastingsOnHudson.jpg | https://greatruns.com/westchester-county-ny-old-croton-aqueduct-trail/
  - 南县步道 | s084.jpg | https://upload.wikimedia.org/wikipedia/commons/1/16/South_County_Trailway_Yonkers_NY_USA.jpg | https://apteka-store.ru/south-county
  - 琼斯海滩自行车道 | s085.jpg | https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,h_523,q_75,w_700/v1/clients/longisland/Jones_Beach_Bike_Path_Credit_State_of_New_York_1__0dee20d5-327d-42cc-bdb3-25f5438c166b.png | https://picmasa.com/post/EA8E992D2B5AD5B8CA946765ACCBD62451AD0AB8/Jones-Beach-Bike-Path
  - 贝斯佩奇自行车道 | s086.jpg | https://velosurance.com/assets/images/velosurance/landings/new-york/bethpage-bikeway.webp | https://velosurance.com/usa/new-york/
  - Rausch Creek越野公园 | s087.jpg | https://images-prod.trailsoffroad.com/trails/7686/highlights/1668192852060_rausch_creek_off_road_park%3A_11-800.jpg | https://www.trailsoffroad.com/US/pennsylvania/orv-parks/rausch-creek-off-road-park
  - AOAA越野区 | s088.jpg | https://www.rockstarperformancegarage.com/wp-content/uploads/2023/10/DSC01767-Enhanced-NR-768x512.jpg | https://www.rockstarperformancegarage.com/events/the-great-american-crawl-aoaa-coal-township-pa/
  - Reading越野区 | s089.jpg | https://discovernepa.com/wp-content/uploads/2026/05/DN_GW_Hero_Famous-Reading-Outdoors_Video.jpg | 
  - 沃顿州立森林 | s090.jpg | https://images-prod.trailsoffroad.com/scout_routes/878/hero_file_name/1691523283762_washington_turnpike-800.jpg | https://www.trailsoffroad.com/US/new-jersey
  - 巴斯河州立森林 | s091.jpg | https://worldcrosser.com/wp-content/uploads/2017/03/Brian-pic-768x1024.jpg | https://mavink.com/explore/The-Last-Overland-Route-Map
  - 布伦丹伯恩森林 | s092.jpg | https://cdn.bsky.app/img/feed_thumbnail/plain/did:plc:tayxbq4s3wy5gexgdirxorib/bafkreiewx4hxetf6b2msg5p3rkdlf7jeoqscjbi2vlhbgxndhh6n5qlw6a | https://bsky.app/profile/coywolfclub.bsky.social
  - Mettowee越野公园 | s093.jpg | https://trail4runner.com/wp-content/uploads/2024/04/trail_feature_new_york_5-1024x682.png | https://trail4runner.com/2024/05/14/off-road-trails-areas-to-explore-new-york/
  - Tall Pines越野 | s094.jpg | https://www.emanualonline.com/blog/wp-content/uploads/2020/09/Tall-Pines-ATV-Park-New-York.jpg | https://www.emanualonline.com/blog/10-best-dirt-bike-atv-utv-trails-in-the-us
  - 斯托克斯州立森林 | s095.jpg | https://images-prod.trailsoffroad.com/scout_routes/1652/hero_file_name/1691523542044_stokes_road-800.jpg | https://www.trailsoffroad.com/US/new-jersey
  - 沃辛顿州立森林 | s096.jpg | https://i.ytimg.com/vi/-ScRrBXXIFc/maxresdefault.jpg | https://www.rideapart.com/news/743094/new-jersey-dep-wharton-state-forest-closures-ohv/
  - 哈里曼土路 | s097.jpg | https://scenesfromthetrail.com/wp-content/uploads/2017/05/dsc06937_hdr_marked.jpg?w=637 | http://scenesfromthetrail.com/2017/05/20/boston-mine-and-island-pond-harriman-state-park/
  - 卡茨基尔山路 | s098.jpg | https://i.pinimg.com/originals/09/ed/94/09ed94457bcc3bb601bf59da974916c9.jpg | http://careaboutcats.blogspot.com/2021/05/facts-about-catskill-mountains.html
  - 🏕️ Battle Row 营地 | s099.jpg | https://atlas-assets.roadtrippers.com/uploads/place_image/image/1063558207/place_image-image-0bcf0809-82e3-43c9-8d27-a7dea8e723ed.jpg | https://www.campendium.com/battle-row
  - 🏕️ Smith Point 县公园营地 | s100.jpg | https://atlas-assets.roadtrippers.com/uploads/place_image/image/1031884561/-strip_-quality_60_-interlace_Plane_-resize_664x498/place_image-image-3844d657-380f-46da-99ed-d39cd36a83fb.jpg | https://maps.campendium.com/places/21720347/photos/1031884561
  - 🏕️ Wildwood 州立公园营地 | s101.jpg | https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh0TfyIlYvprubCVnhPYXsAf1jRGTBxgzlvSjnGm6Azdvk8WunN-o6clig5sVHab90W1ISTNHe7HvrlXaMhJSAuYDrbGIXt2T4Pt6mztIqKLwGsr7CFflebAVT-NasHia-7usMugV29BZP1o7EHs9WLCrQAOlfh0v6xBopTsOX_-NEESkUML1tCSEwvuw/s16000/25BF5BA0-5503-4BE5-992C-7EB300A5A3C0.heic | http://www.tallandpreppy.com/2022/08/tent-camping-on-long-island-at-wildwood.html
  - 🏕️ Indian Island 县公园营地 | s102.jpg | https://atlas-assets.roadtrippers.com/uploads/place_image/image/1031732564/-strip_-quality_60_-interlace_Plane_-resize_664x498/place_image-image-f4c38215-ebb5-4e73-bc8c-2791a2a74e24.jpg | https://dishcuss.com/explore/indian-island-state-park
  - 🏕️ Cedar Point 县公园营地 | s103.jpg | https://atlas-assets.roadtrippers.com/uploads/place_image/image/1031728063/place_image-image-26476bb8-a6d6-4498-bccc-deb0dbc13aab.jpg | https://www.campendium.com/cedar-point-county-park
  - 🏕️ Hither Hills 州立公园营地 | s104.jpg | https://img.travellens.co/wp-content/uploads/2024/01/Hither-Hills-State-Park.jpg | https://www.travellens.co/best-things-to-do-in-montauk/
  - 🏕️ Beaver Pond 营地（哈里曼） | s105.jpg | https://campgrounds-images.rvezy.com/Campground/c97d2a2b-b20d-40b7-b9ae-b73ff2a19bf3/735c94e0.jpeg?format=webp&quality=80&width=800&height=600 | https://staging.rvezy.com/campgrounds/destination/united-states/new-york/tappan
  - 🏕️ Kenneth L. Wilson 营地 | s106.jpg | https://newyorkstateparks-pl.static.reserveamerica.com/webphotos/originals/NY/pid117/sid245426/%7Bpht%7D245426_20240730-095654%7Bpht%7D1740663186113.jpg | https://newyorkstateparks.reserveamerica.com/campsiteDetails.do?findavail=next&arvdate=08%2F21%2F2025&contractCode=NY&parkId=117&siteId=245426
  - 🏕️ Woodland Valley 营地 | s107.jpg | https://newyorkstateparks-pl.static.reserveamerica.com/webphotos/originals/NY/pid489/sid253474/%7Bpht%7D253474_20210830-101740%7Bpht%7D1755013840048.jpg | https://newyorkstateparks.reserveamerica.com/campsiteDetails.do?findavail=next&arvdate=11/02/2025&contractCode=NY&parkId=489&siteId=253474
  - 🏕️ North-South Lake 营地 | s108.jpg | https://www.lotsofnature.com/uploads/1/3/7/3/137388963/img-8747_orig.jpg | https://www.lotsofnature.com/northsouth-lake.html
  - 🏕️ Cheesequake 州立公园营地 | s109.jpg | https://images.familydestinationsguide.com/wp-content/uploads/2026/07/4.-Cheesequake-State-Park-campsite.jpg | https://familydestinationsguide.com/idea-park-new-jersey/
  - 🏕️ Worthington 州立森林营地 | s110.jpg | https://www.lavidanomad.com/wp-content/uploads/2023/04/worthington-state-forest-new-jersey-camping.jpg | https://www.lavidanomad.com/new-jersey-camping/
  - 🏕️ Stokes 州立森林营地 | s111.jpg | https://www.lavidanomad.com/wp-content/uploads/2023/04/stokes-state-forest-new-jersey-camping.jpg | https://www.lavidanomad.com/new-jersey-camping/
  - 🏕️ Dingmans 营地 | s112.jpg | https://hipcamp-res.cloudinary.com/image/upload/c_limit,f_auto,h_1200,q_60,w_1920/v1747323511/land-photos/dl77edspsk8e3y425uwl.webp | http://ssr-app-zpimxgrglq-uc.a.run.app/listings/campgrounds/dingmans-campground-dingmans-ferry-pa-us/details?action=photos
  - 🏕️ Promised Land 州立公园营地 | s113.jpg | https://img.barkparkfinder.com/2025/10/greentown-pennsylvania-promised-land-state-park-beechwood-camping-area-4-800x450.jpg | https://www.barkparkfinder.com/dog-friendly-places/greentown-pennsylvania-promised-land-state-park-beechwood-camping-area/
  - 🏕️ Hickory Run 州立公园营地 | s114.jpg | https://backroadramblers.com/wp-content/uploads/2022/01/hickory-run-state-park-campground.jpeg | https://backroadramblers.com/hickory-run-state-park-pa/
  - 🏕️ Wildwood State Park | s115.jpg | https://atlas-assets.roadtrippers.com/uploads/place_image/image/1031754756/place_image-image-e3d3742f-909f-4ed8-a11b-81f285a21223.jpg | https://maps.roadtrippers.com/us/wading-river-ny/camping-rv/wildwood-state-park-campground
  - 🏕️ Nickerson Beach Campground | s116.jpg | https://cdn.localguideworld.com/places/179897/photos/us/medium/nickerson-beach-campground-1b38abd9-4243541.jpg | https://localguideworld.com/places/179897/nickerson-beach-campground/reviews
  - 🏕️ Blydenburgh County Park | s117.jpg | https://images.familydestinationsguide.com/wp-content/uploads/2026/09/3.-Blydenburgh-County-Park-Campsite.jpg | https://familydestinationsguide.com/remarkable-new-york-trail/
  - 🏕️ Cathedral Pines County Park | s118.jpg | https://img.barkparkfinder.com/2025/12/middle-island-new-york-cathedral-pines-county-park-4-800x450.jpg | https://www.barkparkfinder.com/dog-friendly-places/middle-island-new-york-cathedral-pines-county-park/
  - 🏕️ Southaven County Park | s119.jpg | https://tse1.mm.bing.net/th/id/OIP.WBLOiO3pVMTqgXh_VDQk1QHaE7?pid=Api | https://ahtest.presonus.com/southaven-park-ny
  - 🏕️ Sears Bellows County Park | s120.jpg | https://photos.thedyrt.com/photo/418650/media/sears-bellows_d5b4ed25b4eac90e57ffe91be66edd29.jpg?width=1200&height=630&fit=crop&format=auto | 
  - 🏕️ Cupsogue Beach County Park | s121.jpg | https://newyorkstateparks-pl.static.reserveamerica.com/webphotos/originals/NY/pid297/sid249551/%7Bpht%7DH11%7Bpht%7D1793030360969.jpg | https://newyorkstateparks.reserveamerica.com/campsiteDetails.do?findavail=next&arvdate=10/21/2025&contractCode=NY&parkId=297&siteId=249551
  - 🏕️ Clarence Fahnestock State Park | s122.jpg | https://newyorkstateparks-pl.static.reserveamerica.com/webphotos/originals/NY/pid409/sid269466/{pht}75d{pht}1692026154582.jpg | https://newyorkstateparks.reserveamerica.com/campsiteDetails.do?findavail=next&arvdate=08/12/2025&contractCode=NY&parkId=409&siteId=269466
  - 🏕️ Taconic State Park – Copake Falls | s123.jpg | https://www.worldatlas.com/r/w768/upload/ce/b7/d0/shutterstock-2175193383.jpg | https://www.worldatlas.com/places/13-top-places-to-visit-in-new-york-in-fall.html
  - 🏕️ Taconic State Park – Rudd Pond | s124.jpg | https://www.campadk.com/campsitephotos/images/taconicruddpond-ogimage.jpg | https://www.campadk.com/campsitephotos/campgrounds/Taconic+Rudd+Pond/davestips
  - 🏕️ Lake Taghkanic State Park | s125.jpg | https://nystateparks.blog/wp-content/uploads/2023/06/lake-taghkanic-platform-site-edited.jpg | http://nystateparks.blog/tag/chenango-valley-state-park/page/2/
  - 🏕️ Mills Norrie State Park | s126.jpg | https://photos.thedyrt.com/photo/95540/media/new-york-mills-norrie-state-park_0fa6c82496a73dc7a4dc5d3109e074c6.jpg?ixlib=rb-3.1.1&auto=webp | 
  - 🏕️ Croton Point Park | s127.jpg | https://atlas-assets.roadtrippers.com/uploads/place_image/image/1031759495/place_image-image-7989339e-b637-4395-935a-071be1026eca.jpg | https://www.campendium.com/croton-point-park
  - 🏕️ Ward Pound Ridge Reservation | s128.jpg | https://hipcamp-res.cloudinary.com/f_auto,c_limit,w_3840,q_auto:best:sensitive/v1746745671/land-photos/ercdsjwm3stbvlvxwthk.webp | https://www.hipcamp.com/en-US/d/united-states/new-york/sayville/camping/pets
  - 🏕️ Mongaup Pond Campground | s129.jpg | https://www.campadk.com/ogphotos/mongauppond/20240514/S1_02672.jpg | https://www.campadk.com/campsitephotos/campgrounds/Mongaup+Pond/site/112?length=40
  - 🏕️ Little Pond Campground | s130.jpg | https://img.barkparkfinder.com/2025/09/andes-new-york-little-pond-campground.jpg-800x450.jpg | https://www.barkparkfinder.com/dog-friendly-places/andes-new-york-little-pond-campground/
  - 🏕️ Bear Spring Mountain Campground | s131.jpg | https://cdn.camping.com/0zglPdQiY69Q3hkoac5tdMxgZabAV7MdN7z-gF9B/3840x0/https://www.reserveamerica.com/webphotos/originals/NY/pid13/%7Bpht%7Dbearspringsign%7Bpht%7D1374780531699.jpg | https://www.camping.com/de/campgrounds/united-states/new-york/hankins
  - 🏕️ Beaverkill Campground | s132.jpg | https://www.campadk.com/campsiteguide1/beaverkill/20240516/S1_02090.jpg | https://www.campadk.com/campsitephotos/campgrounds/Beaverkill/site/18
  - 🏕️ Devil's Tombstone Campground | s133.jpg | https://blog-assets.thedyrt.com/uploads/2019/04/devils-tombstone-campground_8215f570c3136be06c08c74b7d25690f-1.jpg | https://thedyrt.com/magazine/local/primitive-camping-catskills/
  - 🏕️ Cheesequake State Park | s109.jpg | https://images.familydestinationsguide.com/wp-content/uploads/2026/07/4.-Cheesequake-State-Park-campsite.jpg | https://familydestinationsguide.com/idea-park-new-jersey/
  - 🏕️ Worthington State Forest | s135.jpg | https://dep.nj.gov/wp-content/uploads/parksandforests//wo4.jpg | https://njparksandforests.org/parks/worthington.html
  - 🏕️ Stokes State Forest | s111.jpg | https://www.lavidanomad.com/wp-content/uploads/2023/04/stokes-state-forest-new-jersey-camping.jpg | https://www.lavidanomad.com/new-jersey-camping/
  - 🏕️ High Point State Park | s137.jpg | https://lh3.googleusercontent.com/p/AF1QipMsR7JlC7isFHPoBdBI_HEVz_DMpDcDZV5Uk_K0 | https://destimap.com/index.php?act=attraction&a=High-Point-State-Park%2C-Sussex%2C-New-Jersey%2C-United-States&accel=1
  - 🏕️ Wawayanda State Park | s138.jpg | https://getoutsidenj.com/pb-mfiles/j/js/Jsv_4102_WmVRC6sX_12306_2442_RTn/o0x0m1000x2000c600x400gCenterbl0br0.webp | https://getoutsidenj.com/galleries/4095/Hiking-Wawayanda-State-Park-2009/
  - 🏕️ Jenny Jump State Forest | s139.jpg | https://cdn.businessyab.com/assets/uploads/b04eff80460c09d5279eb6a5b0deb4a8__united_states_new_jersey_warren_county_frelinghuysen_blairstown_state_park_road_289_jenny_jump_state_park_campinghtml.jpg | https://top21.businessyab.com/page/608560/
  - 🏕️ Voorhees State Park | s140.jpg | https://sub.ireland724.info/s/assets/uploads2/4cf31bb7c0ef90649ba1231be10bdb1b_-voorhees-state-park-campground-908-638-8572.jpg | https://sub.ireland724.info/s/explore/voorhees-state-park-campground-908-638-8572
  - 🏕️ Spruce Run Recreation Area | s141.jpg | https://blog.kakaocdn.net/dn/bhPjNK/btrHum1hh7s/4sDUaMLbIK3b0xJ2dmauGk/img.jpg | https://keyzard.cc/views/tt/LzM-KTplZWls
  - 🏕️ Round Valley Recreation Area | s142.jpg | https://getoutsidenj.com/pb-mfiles/s/sy/SYm_1421_7PZ3DfNX_4263_469_Yag/o0x0m2000x1000c1800x1000gCenterbl0br0.webp | https://getoutsidenj.com/galleries/1418/Photos-of-Round-Valley-Recreation-Area--Camping/
  - 🏕️ Bass River State Forest | s143.jpg | https://photos.thedyrt.com/photo/150016/media/new-jersey-bass-river-state-forest_882deaa72787513795ac7253be8524a9.jpg?width=600&height=400&fit=crop&crop=smart&format=auto | https://thedyrt.com/camping/new-jersey/new-jersey-bass-river-state-forest
  - 🏕️ Belleplain State Forest | s144.jpg | https://www.lavidanomad.com/wp-content/uploads/2023/04/belleplain-state-forest-new-jersey-camping.jpg | https://www.lavidanomad.com/new-jersey-camping/
  - 🏕️ Parvin State Park | s145.jpg | https://www.lavidanomad.com/wp-content/uploads/2023/04/parvin-state-park-new-jersey-camping.jpg | https://www.lavidanomad.com/new-jersey-camping/
  - 🏕️ Wharton State Forest (Atsion) | s146.jpg | https://hipcamp-res.cloudinary.com/f_auto,c_limit,w_3840,q_auto:best:sensitive/v1776360856/land-photos/kj8456ccxhkumyyg7x07.jpg | https://Www.Hipcamp.com/en-US/campground/united-states/new-jersey/atsion-campground-9orvc820
  - 🏕️ Allaire State Park | s147.jpg | https://photos.thedyrt.com/photo/708531/media/new-jersey-allaire-state-park_9024a1e4-1052-4752-954d-1be1500342b7.jpg?crop=1:1,smart&auto=webp&width=1972 | https://thedyrt.com/member/dan-w-151
  - 🏕️ Brendan T. Byrne State Forest | s148.jpg | https://atlas-assets.roadtrippers.com/uploads/place_image/image/1048136763/place_image-image-26d1a4f4-3c10-4e57-a43e-177b702d1e04.jpg | https://maps.campendium.com/us/new-lisbon-nj/nature/brendan-t-byrne-state-forest-campground
  - 🏕️ Stephens State Park | s149.jpg | https://outdoorz.life/wp-content/uploads/2023/06/IMG_7546-1024x576.jpeg | https://outdoorz.life/stephens-state-park-nj/
  - 🏕️ Swartswood State Park | s150.jpg | https://sub.ireland724.info/s/assets/uploads2/43de46aa75e3655e456c5ad658db448c_-swartswood-state-park-973-383-5230.jpg | https://sub.ireland724.info/s/explore/swartswood-state-park-973-383-5230
  - 🏕️ Tobyhanna State Park | s151.jpg | https://images.familydestinationsguide.com/wp-content/uploads/2025/07/15.-Signage-87.jpg | https://familydestinationsguide.com/pennsylvania-peaceful-nature-escape/
  - 🏕️ Lackawanna State Park | s152.jpg | https://img.mycampingspot.com/d5/2506/204837493908222.webp | https://mycampingspot.com/camping-near-me/lackawanna-state-park-campground/
  - 🏕️ Frances Slocum State Park | s153.jpg | https://discovernepa.com/wp-content/uploads/2025/05/DN-TTD-LUZ-FrancesSlocumStatePark-CampingGuide-02-768x512.jpg | https://discovernepa.com/outdoors/parks-and-lakes/things-to-see-do-at-frances-slocum-state-park/
  - 🏕️ Ricketts Glen State Park | s154.jpg | https://www.lavidanomad.com/wp-content/uploads/2023/01/ricketts-glen-state-park-big-loop-campground-benton-pa-1536x1152.jpg | https://mungart.com/search/Camping%20in%20Northeastern%20PA
  - 🏕️ Worlds End State Park | s155.jpg | https://photos.thedyrt.com/photo/855763/media/pennsylvania-worlds-end-state-park_56ace32d-ef9e-4ef3-8d7a-9392bbafe312.jpg | http://cdaarthritis.com/?c=131553113
  - 🏕️ French Creek State Park | s156.jpg | https://familydestinationsguide.com/wp-content/uploads/2025/10/5.-Camping-22.jpg | https://familydestinationsguide.com/state-park-pennsylvania-stunning/
  - 🏕️ Locust Lake State Park | s157.jpg | https://img.barkparkfinder.com/2025/10/barnesville-pennsylvania-locust-lake-state-park-campground-4-800x450.jpg | https://www.barkparkfinder.com/dog-friendly-places/barnesville-pennsylvania-locust-lake-state-park-campground/
  - 🏕️ Dingmans Campground | s112.jpg | https://hipcamp-res.cloudinary.com/image/upload/c_limit,f_auto,h_1200,q_60,w_1920/v1747323511/land-photos/dl77edspsk8e3y425uwl.webp | http://ssr-app-zpimxgrglq-uc.a.run.app/listings/campgrounds/dingmans-campground-dingmans-ferry-pa-us/details?action=photos
  - 🏕️ New York City North / Newburgh KOA Holiday | s159.jpg | https://sub.ireland724.info/s/assets/uploads2/9631505ee6faca29c66550e2ed4a08d9_-new-york-city-north-newburgh-koa-holiday-845-564-2836.jpg | https://sub.ireland724.info/s/explore/new-york-city-north-newburgh-koa-holiday-845-564-2836
  - 🏕️ Delaware Water Gap / Pocono Mountain KOA Holiday | s160.jpg | https://koa.com/content/campgrounds/delaware-water-gap/photos/0c42b1cf-c5c5-4b99-9e99-50953017dbeephoto6a130dcd-ec20-4b57-b7b5-5c25dba274d3.jpg.axd?width=1000&crop=auto&cache=yes | https://koa.com/campgrounds/delaware-water-gap/photos/1690bce6-682a-4526-aba3-a00b6544d4ca/
  - 🏕️ Allentown KOA Journey | s161.jpg | https://koa.com/content/campgrounds/allentown/photos/217f72de-bb78-406f-a082-f0c18fc22025photoe72dc762-d108-478c-80d1-f37b9b328ef9.jpg | https://www.campusa.com/resort/allentown/
  - 🏕️ Honesdale / Pocono KOA Holiday | s162.jpg | https://koa.com/content/campgrounds/honesdale-pocono/media/38184media1108fd21-ed81-40d0-960e-d6011bcd023b.jpg?cache=yes&mode=crop&scale=both&width=1100&maxheight=500 | https://koa.com/campgrounds/honesdale-pocono/site-type-photos/?sitetypeid=00ad676f-8e0e-4124-b0f7-769a87e2a017
  - 🏕️ Philadelphia South / Clarksboro KOA Holiday | s163.jpg | https://koa.com/content/campgrounds/philadelphia-south/photos/30148photosd8cecab1-3923-4d1d-ad5c-67e413451baf.jpg | https://www.campusa.com/resort/philadelphia-south
  - 🏕️ Philadelphia / West Chester KOA Holiday | s164.jpg | https://koa.com/content/campgrounds/philadelphia/sectionheaders/38104sectionheadersd461671f-9552-47f6-93cc-4d68d878437c.jpg | https://koa.com/campgrounds/philadelphia/recreation/?utm_id=120217506409270420_v2_s11_e6972
  - 🏕️ Jonestown / Hershey NE KOA Journey | s165.jpg | https://koa.com/content/campgrounds/jonestown/photos/38186photosfe4f98af-0f04-426d-b3f3-56283a58ca33.jpg | https://campusa.com/resort/jonestown/
  - 🏕️ Catskill Mountains / Gilboa KOA Holiday | s166.jpg | https://workampershow.com/wp-content/uploads/2025/10/Catskill-Mountain-Gilboa-KOA-overview.jpg | https://workampershow.com/cathy-reinard-describes-working-at-catskill-mountains-gilboa-koa-in-episode-353/
  - 🧗 Movement LIC | s167.jpg | https://climblocal.localzen.org/gyms/new-york/queens/movement-lic/03-7594b31d6542.webp | https://www.climblocal.org/new-york/queens/movement-lic
  - 🧗 VITAL Brooklyn | s168.jpg | https://climbingbusinessjournal.com/wp-content/uploads/2024/03/Commercial-Lease-Considerations-Image-2.jpg | https://climbingbusinessjournal.com/commercial-leases-a-climbing-gym-owners-guide-to-negotiation-tactics-common-pitfalls-legal-issues/
  - 🧗 Movement Gowanus | s169.jpg | https://movementgyms.com/_next/image/?url=https%3A%2F%2Fmovement.getbynder.com%2Fasset%2Fc843ba1a-ad51-4c51-bfcc-77d06643556a%2FLarge%2FArchitecture_Gowanus_MVMT_2026_MHecker-16.jpg&w=3840&q=75 | https://movementgyms.com/gowanus/
  - 🧗 Central Rock Gym Manhattan | s170.jpg | https://a.mktgcdn.com/p/7FG0JHU3m55i4PAyW8Zqz0UH2pg378N9hTQ_rHHG-tk/1024x683.jpg | https://www.showmelocal.com/26194311-central-rock-gym-manhattan-new-york
  - 🧗 Brooklyn Boulders Queensbridge | s171.jpg | https://cdn.arrowstreet.com/wp-content/uploads/2015/11/19221414/Brookyln-Boulders-7361-Edit-1400x1183.jpg | https://www.arrowstreet.com/portfolio/brooklyn-boulders-queensbridge/
  - 🧗 MetroRock Bushwick | s172.jpg | https://localadventurer.com/wp-content/uploads/2022/12/metrorock-bushwick.jpg | https://localadventurer.com/best-rock-climbing-gyms-in-nyc/
  - 🧗 Bouldering Project Brooklyn | s173.jpg | https://imagedelivery.net/30w5yBIpyStlylYnmfR-rw/b13de144fa56479e/1050sq | https://www.outgoing.world/activity/db77408a-19c7-4c9d-8790-2c87ad48e2dc
  - 🧗 Movement Harlem | s174.jpg | https://api.steps.me/v1/imagedashboard/GOOGLE_ChIJPa5t1iX3wokRveehOHpxaws__4VrJZZvTfE?width=1200&height=630&reason=location_og&app_platform=top_ten&app_version=1.0.0.0P&q=75 | https://www.atly.com/location/MovementHarlem
  - 🧗 VITAL Lower East Side | s175.jpg | https://vsclimbinggyms.com/gallery/vital-les/vital-les-verticalsolutions-15.webp | https://vsclimbinggyms.com/galleries/vital-les
  - 🧗 VITAL Upper East | s176.jpg | https://imagedelivery.net/30w5yBIpyStlylYnmfR-rw/8d2b02d0934e1c02/1050sq | https://www.outgoing.world/activity/vital-climbing-gym-upper-east-14c8edde0239
  - 🧗 VITAL West Harlem | s177.jpg | https://cdn7.localdatacdn.com/ny/new-york/8333768/original/nucM9tcQMB.jpg | https://www.loc8nearme.com/new-york/new-york/vital-climbing-gym-west-harlem/8333768/
  - 🧗 Central Rock Gym Chelsea | s170.jpg | https://a.mktgcdn.com/p/7FG0JHU3m55i4PAyW8Zqz0UH2pg378N9hTQ_rHHG-tk/1024x683.jpg | https://www.showmelocal.com/26194311-central-rock-gym-manhattan-new-york
  - 🧗 GP81 | s179.jpg | https://localadventurer.com/wp-content/uploads/2022/12/gp81-brooklyn-rock-climbing.jpg | https://localadventurer.com/best-rock-climbing-gyms-in-nyc/
  - 🧗 HAPIK Industry City | s180.jpg | https://hapik.us/files/img/album/2400cb0e87e22/w/000abd7726_480x720a.webp | https://hapik.us/your-center/industry-city-brooklyn-ny
  - 🏸 纽约羽毛球中心（法拉盛） | s181.jpg | https://cdn5.localdatacdn.com/ny/flushing/5706275/original/aszNmC66jr.jpg | https://www.loc8nearme.com/new-york/flushing/new-york-badminton-center/5706275/
  - 🏸 Sunset Park 羽毛球中心 | s182.jpg | https://secure.meetupstatic.com/photos/event/4/8/7/2/600_524058546.jpeg | https://www.meetup.com/nyc-outdoor-badminton/events/303997605/
  - 🏸 Brooklyn Badminton Center | s183.jpg | https://media.vewez.com/facilities/c1036dc0-5759-4e7f-a0ff-08040adc7f36/5db4910b-24eb-482c-8aa4-a525d94b53c3.webp | https://vewez.com/facility/badminking-badminton-club-bkdny-2189364b
  - 🏸 Kotofit 法拉盛 | s184.jpg | https://www.kotofit.com/api/public/club-image/new-york-nyc-flushing/efd139af-4d4e-4377-bf33-5d4edb4dadd5.png | https://www.kotofit.com/locations
  - 🏸 Tiger Badminton | s185.jpg | https://lh3.ggpht.com/p/AF1QipNTbwsKkug3s3gS_T_yJrKODgjgyoDYfYGQ2gFJ=s1024 | https://tenniscourtsusa.com/new-york/tiger-badminton-training-center/
  - 🏸 曼哈顿羽毛球俱乐部（18街） | s186.jpg | https://lh5.googleusercontent.com/p/AF1QipNWrTwY4_JA2_0gyGHblf8Muxj-pTvSQ8rj1JZj=w650-h415-k-no | https://www.manhattan-nyc.com/businesses/manhattan-badminton-club--g-1tg5vzmf/
  - 🏸 曼哈顿羽毛球俱乐部（上东76街） | s186.jpg | https://lh5.googleusercontent.com/p/AF1QipNWrTwY4_JA2_0gyGHblf8Muxj-pTvSQ8rj1JZj=w650-h415-k-no | https://www.manhattan-nyc.com/businesses/manhattan-badminton-club--g-1tg5vzmf/
  - 🏸 Brooklyn Badminton | s188.jpg | https://www.kotofit.com/api/public/club-image/new-york-nyc-brooklyn/0385c857-976b-4b8e-9568-84366de3b3d7.jpg | https://www.kotofit.com/locations
  - 🏸 International Badminton Center（艾迪森） | s189.jpg | https://cdn.businessyab.com/assets/uploads2/0912ad7d82e58a61e1a0888067da8e5d_-united-states-new-jersey-morris-county-montville-pine-brook-new-maple-avenue-10-international-badminton-973-521-9696.jpg | https://old.businessyab.com/explore/united_states/new_jersey/morris_county/montville/pine_brook/new_maple_avenue/10/international-badminton-973-521-9696.html
  - 🏸 Jersey City 羽毛球俱乐部 | s190.jpg | https://www.kotofit.com/api/public/club-image/new-jersey-jersey-city-summit-ave/e69738dc-b0a9-4965-b62a-65ca4493bab4.jpg | https://www.kotofit.com/locations/new-jersey
  - 🏸 Long Island Badminton Center（长岛） | s191.jpg | https://s3-media0.fl.yelpcdn.com/bphoto/ROWV3TsiRRKIt-Lf5nT1Rg/o.jpg | https://maps.roadtrippers.com/us/westbury-ny/shopping/long-island-badminton-center
  - 🏸 Long Island Sports Center（长岛 Roslyn） | s192.jpg | https://cdn.businessyab.com/assets/uploads2/e1e4ec9cc2b989d0e63b24b11abf8696_-united-states-new-york-nassau-county-north-hempstead-roslyn-lumber-road-22-long-island-sports-center-516-621-1402.jpg | https://top11.businessyab.com/page/2913502/
  - 🏸 Chelsea Piers 羽毛球（Stamford） | s193.jpg | https://rm-arch.com/wp-content/uploads/2014/04/DSC_27321.jpg | https://rm-arch.com/project/chelsea-piers-ct/
  - 🏸 Racquet Club of Stamford 羽毛球 | s194.jpg | https://itin-dev.wanderlogstatic.com/freeImageMedium/MIo4EhBT8LreJgRGNOkpj8jSCpdc9koN | 
  - 🏸 Stamford YMCA 羽毛球 | s195.jpg | https://s3-media4.fl.yelpcdn.com/bphoto/wfOl47rK85aSqwzyJMUWcQ/o.jpg | https://emergencyfind.com/business/aiqxdw6gblv4t3c
  - 🏸 Bensonhurst Dragon 羽毛球俱乐部（布鲁克林） | s196.jpg | https://cdn.bookmyspot.us/listings/1524/image_01.webp | https://bookmyspot.us/indoor-badminton-in-new-york-ny
  - 🎣 Canarsie Pier 钓鱼码头 | s197.jpg | https://maidmarines.com/images/neighborhoods/canarsie/canarsie-brooklyn-pier-jamaica-bay-fishing.jpg | https://maidmarines.com/brooklyn/canarsie
  - 🎣 69街钓鱼码头 | s198.jpg | https://images.ctfassets.net/1aemqu6a6t65/2d4aU4mf7X8EpJoJMZUECu/eccff14eddea3278d6e7a80c18e05e29/american-veterans-memorial-pier-kathleen-fox-0732 | https://www.business.nyctourism.com/places/american-veterans-memorial-pier
  - 🎣 Sheepshead Bay 钓鱼船 | s199.jpg | https://u.realgeeks.media/sellrealestatebrooklyn/Sheepshead_Bay.jpg | 
  - 🎣 Captree State Park 钓鱼 | s200.jpg | https://sub.ireland724.info/s/assets/uploads2/0641fc09986dcd0277741b5337f696c6_-captain-gillen-at-captree-state-park-631-586-5511.jpg | https://sub.ireland724.info/s/explore/captain-gillen-at-captree-state-park-631-586-5511
  - 🎣 Jones Beach 钓鱼码头 | s201.jpg | https://www.notboredny.com/wp-content/uploads/2015/12/jones-beach-2015-wr-0539.jpg | https://www.notboredny.com/tag/featured/
  - 🎣 Point Lookout 钓鱼船 Super Hawk | s202.jpg | https://websites.ap-south-1.linodeobjects.com/fishing-boat-ny/assets/images/gallery/point-lookout-fishing-exterior-10.jpg | https://lcs-websites.s3.eu-west-3.wasabisys.com/family-fishing-long-island/party-boat-vs-private-charter.html
  - 🎣 City Island 钓鱼船 Island Current | s203.jpg | https://itin-dev.wanderlogstatic.com/freeImageSmall/yenKxCTfqG2UoFyZsDaLlvPf1xpa9THW | https://wanderlog.com/geoInMonth/147391/9/city-island-in-september
  - 🎣 Breezy Point / Fort Tilden 岸钓 | s204.jpg | https://www.brickunderground.com/sites/default/files/1321123131_8b7c971968_o.jpg | https://www.brickunderground.com/buy/breezy-point-real-estate
  - 🎣 Inwood Hill / Dyckman 码头钓鱼 | s205.jpg | https://www.washington-heights.us/wp-content/uploads/2026/07/dyckman-street-boat-basin-hudson-river-golden-hour.jpg | https://www.washington-heights.us/dyckman-street-boat-basin/
  - 🎣 中央公园 Harlem Meer 钓鱼 | s206.jpg | https://pbs.twimg.com/media/CjyQMAoWUAA_9qP.jpg | https://xstalk.com/profile/OffDutyRanger
  - 🎣 展望公园湖钓鱼 | s207.jpg | https://www.outdoorpromise.org/wp-content/uploads/2019/10/UNADJUSTEDNONRAW_thumb_72de.jpg | https://www.outdoorpromise.org/fishing-in-prospect-park/
  - 🎣 Kensico 水库钓鱼 | s208.jpg | https://ohny.org/uploads/2025/03/Kensico-Dam_credit-NYC-DEP-scaled.jpg | https://ohny.org/activity/kensico
  - 🥾 中央公园徒步环线 | s209.jpg | https://cdn3.cdnme.se/cdn/7-1/2869408/images/2012/central-park_199843432.jpg | https://elisabethemelie.blogg.se/2012/april/
  - 🥾 Caesars Bay 海湾步道 | s210.jpg | https://miro.medium.com/v2/resize:fit:1200/1*81OvxFc0VxsM7PUZepTWOg.jpeg | https://medium.com/realtynerd/bay-ridge-brooklyn-7de4ee44f9d6
  - 🥾 展望公园森林步道 | s211.jpg | https://lovetovisitnewyork.com/wp-content/uploads/2026/07/library-1878299176.jpg | https://lovetovisitnewyork.com/prospect-park-brooklyn-your-complete-2026-visitors-guide/
  - 🥾 森林公园林间步道 | s212.jpg | https://naturalareasnyc.org/wp-content/uploads/2024/01/Forest-Park-Queens-scaled.jpg | http://naturalareasnyc.org/events/urban-forest-plan-community-walkshop-forest-park-queens/
  - 🥾 因伍德山森林步道 | s213.jpg | https://www.teesche.com/img/blog/new_york_city_manhattan_perimeter_ultramarathon/2000/17_inwood_hill_park.jpg | https://www.teesche.com/manhattan
  - 🥾 范科特兰公园步道 | s214.jpg | https://pxl-fordhamedu.terminalfour.net/fit-in/1000x500/prod01/channel_2/media/home/admin-use-only/brand-stories/Voyage-into-greenest-borough.jpg | https://www.fordham.edu/info/20527/choose_your_campus
  - 🥾 佩勒姆湾猎人岛步道 | s215.jpg | https://zeta.creativecirclecdn.com/chief/original/20240821-094257-f75-phpkufpi1.jpg | https://thechiefleader.com/stories/urban-forest-program-gutted-by-budget-cuts-vacancies,52936
  - 🥾 小巷池塘森林步道 | s216.jpg | https://storage.ghost.io/c/3e/3b/3e3b259f-e5a2-4287-97e8-4888d22daaef/content/images/wp-content/uploads/2021/07/alley-pond-park-trail-queens-nyc.jpg | https://www.untappedcities.com/walking-tour-alley-pond-park/
  - 🥾 法拉盛草原湖边步道 | s217.jpg | https://fastly.4sqi.net/img/general/600x600/60802371_THcbeZEKtlGioEIzAC1DiYlzPIgLaEWWKNxUXkyxOc8.jpg | https://th.foursquare.com/v/flushing-meadows-corona-park/4a3d30adf964a520f0a11fe3/photos
  - 🥾 河滨公园河岸步道 | s218.jpg | https://swacdn.s3.amazonaws.com/wp-content/uploads/2019/01/16003344/Riverside-Park-South_N217_cropped_1920x1080.jpg | https://www.swagroup.com/stories/riverside-park-south-is-complete/
  - 🥾 特赖恩堡公园步道 | s219.jpg | https://thumbnails.production.thenounproject.com/K92YJA2GgiAqFaAJqT7buArLITE=/fit-in/0x450/photos.production.thenounproject.com/photos/6827ee53-b7dd-46bc-99a5-9d45fa865642.jpg | https://thenounproject.com/browse/photos/term/lander/?page=5
  - 🥾 吻公园湖边步道 | s220.jpg | https://maidmarines.com/images/neighborhoods/east-flushing/east-flushing-queens-kissena-park-lake-aerial-view.jpg | https://maidmarines.com/queens/east-flushing
  - 🥾 银湖公园步道 | s221.jpg | https://i.ibb.co/k2h0bJ3Z/Estados-Unidos-Nueva-York-Staten-Island-Silver-Lake-Park.jpg | https://radiotvturistica.com/nueva-york-parques-iconicos-para-vivir-la-ciudad-al-aire-libre/
  - 🥾 丁香湖公园步道 | s222.jpg | https://rentcharterbuses.com/images/newslink/news/clove-lakes-park-in-staten-island-new-york-city.jpg | https://rentcharterbuses.com/clove-lakes-park-in-staten-island-new-york-city.html
  - 🥾 史泰登岛绿带步道 | s223.jpg | https://www.islands.com/img/gallery/situated-on-staten-island-is-an-underrated-wildlife-site-with-woodland-hiking-trails-and-interactive-exhibits/intro-1781544540.jpg | https://www.islands.com/2194492/greenbelt-nature-center-underrated-wildlife-site-staten-island-new-york-woodland-hiking-trails-interactive-exhibits/
  - 🥾 高线公园空中步道 | s224.jpg | https://www.agora-verkehrswende.de/fileadmin/Projekte/2017/Verkehr_und_Klima_in_den_G20_Laendern/iStock-503660946_pidjoe_web.jpg | https://www.agora-verkehrswende.de/ueber-uns/partner/ndc-tia
  - 🥾 Father Capodanno 海滨步道 | s225.jpg | https://cdn.trailymap.com/tours/us/new-dorp-beach/ba14afb4-9771-447d-94c6-66fd9c2ea621/father-capodanno-boulevard-coastal-path-hiking-trail-near-new-dorp-beach-united-states-59513d_small.webp | https://trailymap.com/de/geo/united-states/new-dorp-beach/family/
  - 🥾 Verrazano Lookout 步道 | s226.jpg | https://cdn.getyourguide.com/image/format=avif,fit=cover,gravity=auto,quality=60/dam/iStock-2167545869-HEADER-MOBILE-3B8VBgMn.jpg | https://www.getyourguide.com/it-it/explorer/new-york-city-ttd59/spend-a-day-on-staten-island/
  - 🥾 Kissena Lake 环湖步道 | s227.jpg | https://images.guide-goyav.com/2023/05/kissenna-park-queens.jpg | https://guide-goyav.com/quartier-loger-new-york/
  - 🥾 Turtle Pond 步道 | s228.jpg | https://cdn.localguideworld.com/places/231/photos/us/medium/the-central-park-turtle-pond-54ccb906-25110.jpg | https://localguideworld.com/places/231/the-central-park-turtle-pond
  - 🥾 Alley Pond Park Trail | s229.jpg | https://storage.ghost.io/c/3e/3b/3e3b259f-e5a2-4287-97e8-4888d22daaef/content/images/wp-content/uploads/2021/07/alley-pond-park_trail-5-2.jpg | https://www.untappedcities.com/walking-tour-alley-pond-park/
  - 🥾 Hempstead Lake Fishing Pier | s230.jpg | https://newyorkstateparks-pl.static.reserveamerica.com/webphotos/originals/NY/pid2110/%7Bpht%7D_2JW0285%7Bpht%7D1701887831413.jpg | https://newyorkstateparks.reserveamerica.com/camping/hempstead-lake-state-park/r/campgroundDetails.do?contractCode=NY&parkId=2110
  - 🥾 Walkway Over the Hudson 空中步道 | s231.jpg | https://d2vbr83hnyiux1.cloudfront.net/image/975050285728/image_4uo1hc9fht4fp74u1fct6m433q/-FWEBP | https://www.lonelyplanet.com/articles/best-hikes-in-the-hudson-valley
  - 🥾 Old Croton Aqueduct 引水渠步道 | s232.jpg | https://photos.wikimapia.org/p/00/06/44/46/75_full.jpg | https://mavink.com/explore/Aqueduct-Weedsport-NY
  - 🥾 Rockefeller 庄园步道 | s233.jpg | https://parks.ny.gov/sites/default/files/styles/scale_width_1440/public/2025-10/Rockefeller%20SP%20Preserve%20-%20NZD_4377-HDR-14.jpg.webp?itok=sIK-b3lZ | http://parks.ny.gov/parks/59
  - 🥾 Teatown Lake 湖边步道 | s234.jpg | https://sub.ireland724.info/s/assets/uploads2/ea5630864d78f1e89c44c82f2bfb60a8_-teatown-lake-reservation-914-762-2912.jpg | https://sub.ireland724.info/s/explore/teatown-lake-reservation-914-762-2912
  - 🥾 Ward Pound Ridge 步道 | s235.jpg | https://ridewithgps.com/trips/6026684/full.png | https://ridewithgps.com/trips/6026684?lang=nl
  - 🥾 Mianus River Gorge 峡谷步道 | s024.jpg | https://img.travellens.co/wp-content/uploads/2024/01/bny-Mianus-River-Gorge-Preserve2.jpg | https://www.travellens.co/best-things-to-do-in-bedford-ny/
  - 🥾 Eagle Rock 眺望步道 | s237.jpg | https://images.alltrails.com/eyJidWNrZXQiOiJhc3NldHMuYWxsdHJhaWxzLmNvbSIsImtleSI6InVwbG9hZHMvcGhvdG8vaW1hZ2UvOTM3MTQzMTcvYzc0ZmRhN2RjOTFjOGJlNjk5NmIzNDU1NjZkY2RlMTguanBnIiwiZWRpdHMiOnsidG9Gb3JtYXQiOiJqcGVnIiwicmVzaXplIjp7IndpZHRoIjo1MDAsImhlaWdodCI6NTAwLCJmaXQiOiJpbnNpZGUifSwicm90YXRlIjpudWxsLCJqcGVnIjp7InRyZWxsaXNRdWFudGlzYXRpb24iOnRydWUsIm92ZXJzaG9vdERlcmluZ2luZyI6dHJ1ZSwib3B0aW1pc2VTY2FucyI6dHJ1ZSwicXVhbnRpc2F0aW9uVGFibGUiOjN9fX0= | 
  - 🥾 Palisades 河岸步道 | s238.jpg | https://takemetotn.com/wp-content/uploads/2026/07/Long-Path-and-Shore-Trail-Loop-%E2%80%94-Palisades-Interstate-Park.jpg | https://myfamilytravels.com/the-rugged-new-jersey-hike-thats-more-stunning-than-youd-ever-expect/
  - 🥾 Nyack Beach 河边步道 | s239.jpg | https://takeahike.us/wp/wp-content/uploads/2019/10/hook-mountain-2.jpg | https://takeahike.us/hook-mountain-and-nyack-beach/
- 2026-12-23 更新（我页收紧）：名字底下空白收紧，图标几排往上靠紧贴名字（-mt-9，头像72px旁），卡片内边距 p-5→p-4，空标签行不占位。
- 2026-12-23 更新（赞红心）：「赞」徽章从金色奖牌星星改成像抖音点赞的大红心（#fe2c55），名字旁数量 ⭐ 改 ❤️，个人主页点赞数同改红心。
- 2026-12-23 更新（越野加营地路线）：越野一排新增 Brendan T. Byrne State Forest Campground（New Lisbon, NJ，营地出发松林沙路轻越野+Whitesbog，坐标/营位/价格沿用露营条目已核对数据），封面用该营地真实照片 s148.jpg。
- 2026-12-23 更新（越野加 Penn State Forest）：越野一排新增 Penn State Forest（Jenkins Neck, NJ），把林中越野路线写进介绍：Oswego Lake→Jenkins Rd→Cabin Rd→Sooy Rd→Bear Swamp Hill→Chatsworth Rd→Stave Rd（Pine Plains 侏儒松）→Lost Lane 约8.7迈环线，Sooy Rd 支线3.5迈到 West Penn Pygmy Forest，CCC营地遗址，深软糖沙要四驱。来源：https://www.njhiking.com/nj-hikes-penn-state-forest-oswego-lake/ 、https://njaudubon.org/wp-content/wildlife/PineBarrensTrails/Sites/tabid/1698/Scope/site/Guide/PINEBARREN/Site/270/Default.html 、https://en.wikipedia.org/wiki/Penn_State_Forest 。封面 Oswego Lake 真实照片 s240.jpg，图源 https://njaudubon.org/wp-content/wildlife/Portals/9/SiteImages/PINEBARREN/Photos/Oswego-Lake--Tony-Geiger.jpg 。
- 2026-12-23 更新（越野加宾州公园+长岛越野沙滩）：越野一排新增宾州 Rock Run Recreation Area（6000英亩140迈）、Mountain Ridge ATV Park（3000英亩150迈）、Mines & Meadows ATV Resort（877英亩85迈+矿洞骑行）；长岛需申请的越野沙滩 Smith Point/Cupsogue/Shinnecock East/Montauk County Park（Suffolk County Outer Beach 4x4 Permit：材料、装备清单、办理方式写清）、Democrat Point/Sore Thumb、Gilgo Beach、Napeague（纽约州 Fishing 4WD Permit：$80/$125、办理窗口、DEC钓鱼登记、装备与放气要求写清）。来源：https://www.visitpa.com/blog/post/pennsylvania-atv-trails/ 、https://suffolkcountyny.gov/Departments/Parks/Activities-and-Attractions/Outer-Beach-Access 、https://suffolkcountyny.gov/Departments/Parks/Rules-and-Regulations/Outer-Beach-Rules 、https://parks.ny.gov/sites/default/files/2026-11/Long_Island_Regional_Permit_Guide.pdf 。每处一张真实照片 s241-s250.jpg（image-search，来源页见下）。
  - Mountain Ridge ATV Park | s242.jpg | https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,h_800,q_75,w_1200/v1/clients/laurel/Mountain_Ridge_ATV_Park_16479a88-3f8e-4f75-a658-9b45661117a4.jpg | https://www.golaurelhighlands.com/blog/stories/post/10-terrific-summer-fun-spots-in-the-laurel-highlands/
  - Mines & Meadows ATV Resort | s243.jpg | https://minesandmeadows.com/wp-content/uploads/2025/08/95aef333f9ab18828d4cc6fa9085ca55.jpg | https://minesandmeadows.com/underground-riding/
  - Rock Run Recreation Area | s241.jpg | https://photos.production.onxmaps.com/production-onxmaps/image/upload/s--N6u3sjGZ--/c_fill,f_auto,h_900,q_auto,w_1200/v1/public/15b9b814-b6b1-4594-8825-f3235e1711dd.jpg | https://www.onxmaps.com/offroad/trails/us/pennsylvania/trail-4-rock-run-recreation-area
  - Smith Point Outer Beach 越野沙滩 | s244.jpg | https://cdn.top-rated.online/places/ChIJy8lRxGVR6IkRrwnwCLdfTU8/c7f0cb8adcbe86254ea043627fafaf0b3b7a5f20530db1bafabfe3c674c0447b.webp | https://www.top-rated.online/countries/United+States/cities/Center+Moriches/all/hidden-gems
  - Montauk County Park 越野沙滩 | s247.jpg | https://lh5.googleusercontent.com/p/AF1QipOba3clO_ASk2d9HfzEFDy8qFoovYdAA3bGFt-o=s1600 | https://beachsearcher.com/it/beach/840261102/montauk-county-park
  - Shinnecock East 越野沙滩 | s246.jpg | https://pub-d0cd0a3335584cdfb1d943a15fa855c0.r2.dev/venue-photos/shinnecock-east-county-park-southampton/0.jpg | https://grandkidsguide.com/nassau-ny/southampton-ny/park/
  - Cupsogue Beach 越野沙滩 | s245.jpg | https://i.pinimg.com/originals/95/5d/a3/955da3ab621a4e0b429353e4ed809d48.jpg | https://throughwithchew.com/en/cupsogue-beach-parking-hours.html
  - Democrat Point / Sore Thumb 越野沙滩 | s248.jpg | https://we3travel.com/wp-content/uploads/2025/08/Set-Up-Camp-with-Scenic-River-Views.jpg | https://we3travel.com/new-york-robert-moses-state-park-scenic-gateway-st-lawrence/
  - Gilgo Beach 越野沙滩 | s249.jpg | https://www.grunge.com/img/gallery/what-is-gilgo-beach-really-like-since-the-lisk-murders/l-intro-1691179598.jpg | https://tf20.thefoldline.com/dylan-sprouse-and-cole-sprouse-net-worth/
  - Napeague 越野沙滩 | s250.jpg | https://horseyhooves.com/wp-content/uploads/2023/07/Napeague-State-Park-Amagansett.jpg | https://horseyhooves.com/best-new-york-horseback-riding-trails-beaches-centers/
- 2026-12-23 更新（长岛越野沙滩补全）：再加 Cedar Point、Shinnecock West（Charles F. Altenkirch）、Orient Point（Suffolk县证，县里7个外滩齐了）、Hither Hills、Montauk Point（州立公园钓鱼四驱证，5个州立公园齐了）、Fire Island Wilderness（NPS休闲驾驶证季节开放；社区ORV证只限全年常住居民/商家）。来源：https://www.nps.gov/fiis/planyourvisit/oversand-vehicle-operation.htm 、https://www.nps.gov/fiis/planyourvisit/off-road-vehicle-permit-faqs.htm 及上一条县/州来源。照片 s251-s256.jpg（image-search）。
  - Shinnecock West 越野沙滩 | s252.jpg | https://hamptiki.com/wp-content/uploads/2026/12/shinnecock-inlet-sandbar-hamptiki.jpg | https://hamptiki.com/the-shinnecock-inlet-sandbar-a-tropical-paradise-in-the-middle-of-long-island/
  - Hither Hills 越野沙滩 | s254.jpg | https://img.travellens.co/wp-content/uploads/2024/01/mny-Hither-Hills-State-Park.jpg | https://www.travellens.co/best-things-to-do-in-montauk/
  - Montauk Point 越野沙滩 | s255.jpg | https://cdn1.matadornetwork.com/blogs/1/2018/12/Montauk-Lighthouse-and-beach-in-Long-Island-New-York-1200x844.jpg | https://matadornetwork.com/read/long-island-hiking-trails/
  - Cedar Point County Park 越野沙滩 | s251.jpg | https://images.zenvoya.ai/a/best-time-to-visit-the-hamptons/cedar-point-county-park-2/1600.jpeg | https://itineraries.zenvoya.ai/best-time-to-visit-the-hamptons
  - Fire Island Wilderness 越野沙滩 | s256.jpg | https://npplan.com/wp-content/uploads/2017/11/Fire-Island-035-775x436.jpg | https://npplan.com/parks-by-state/new-york-national-parks/fire-island-national-seashore-park-at-a-glance/fire-island-national-seashore-otis-pike-wilderness/fire-island-national-seashore-otis-pike-wilderness-beaches/
  - Orient Point 越野沙滩 | s253.jpg | https://luxurybeachgetaway.com/wp-content/uploads/2026/12/orient-long-beach-bar-lighthouse-aerial-north-fork-ny.jpg | https://luxurybeachgetaway.com/blog/where-to-stay-on-the-north-fork/

### 更新（2026-12-23 晚，游乐园/沙滩/羽毛球排）
- 游乐园排补：乐高乐园 LEGOLAND New York（Goshen, NY）；宾州 Hersheypark、Dorney Park、Knoebels、Sesame Place、Dutch Wonderland、Kennywood；新泽西补 Big Kahuna's、Sahara Sam's（American Dream 的 Nickelodeon Universe 与 DreamWorks Water Park 及其他新泽西游乐园此前已在游乐园排，未重复加）。
- 越野沙滩只放越野排：沙滩排删除 Gilgo/Cedar/Smith Point 三条越野沙滩条目，罗伯特·摩西沙滩与火岛描述去掉越野字样。
- 探索页原「全部」一排（攀岩馆+羽毛球+钓鱼）拆成攀岩、羽毛球、钓鱼三排各自标题，羽毛球排标题写「羽毛球」。

### 更新（2026-12-23 夜，越野详情/漂流/划艇/钓鱼/攀岩/骑行/滑雪/国家公园/州立公园）
- 越野公园收费时段会员路线分级：Rausch Creek、AOAA、Famous Reading Outdoors、Rock Run、Mountain Ridge、Mines & Meadows、Tall Pines、Mettowee（已关闭）及 NJ 州立森林规矩，来源为 deep research 报告 ~/workspace/research_notes/offroad-parks-fees-trails-20261224-0013（官方站 rc4x4.org、aoaatrails.com、readingoutdoors.com、rockrunrecreation.com、mountainridgeatvtrails.com、minesandmeadows.com、tallpinesatvpark.com、dep.nj.gov 等）。
- 长岛越野沙滩：Suffolk 县证价/时段/夜间钓鱼、州立公园 Fishing 4WD、DEC 海洋钓鱼登记（免费）、Fire Island NPS $50 证；类型标签冲浪/钓鱼/夜间/露营过夜可筛选。长岛 Permit 指南整理自 https://parks.ny.gov/visit/regions/long-island （2027 Dashboard Permits 类型、12/1 开卖、ReserveAmerica/电话、材料、Caumsett 限量）。
- 探索新增漂流排（东部16条）、划艇排（NY/PA/NJ 18个湖河）、钓鱼补钓鱼沙滩海钓游艇码头12个、攀岩补 Minnewaska/Gunks 野外攀岩5个、骑行补 Empire State Trail 纽约骑到加拿大 + 长岛/NJ/PA/CT/NY 山地骑行公园24个、滑雪补美国著名滑雪场24个；露营和滑雪按纽约出发距离排序并标约几小时。
- 国家公园补齐63个（新增比斯坎、黑峡谷、康加里、凯霍加谷、北极之门、冰川湾、大拱门、卡特迈、国王峡谷、科伯克谷、克拉克湖、新河峡谷、兰格尔圣伊利亚斯），每个写景点观景点/徒步路线/营地/住宿/交通（PARK_GUIDE）。
- 州立公园：纽约页那排删除合并到探索国家公园下面；新增 Letchworth、Watkins Glen、Niagara、Treman、Taughannock、Chimney Bluffs、Ricketts Glen、Worlds End、Hickory Run、Ohiopyle、Presque Isle、Cook Forest、Island Beach、Kent Falls、Sleeping Giant 等，每个写路线/观景点/营地/住宿/规划；原有州立公园补营地住宿观景点。
- 经典路线：Gertrude's Nose（已有）、Awosting Falls、Millbrook Mountain、Ice Caves Trail 新增；Shingle Gully 做成经典路线+攻略 Top 2（评分4.6），停车场 Berme Road Park，要许可跟授权导览，资料来源 parks.ny.gov Sam's Point 页与地图、showcaves.com Ellenville 页。
- Top 50 排名改 Top 1、Top 2 写法；首页地图加号改摇一摇；纽约五大区纯名字放地图上方顶端点开分类；徒步排在爬山上面；探索标签删摄影汉服约饭烧烤萌宠咖啡瑜伽；羽毛球排标题写羽毛球；越野沙滩只在越野不在沙滩；游乐园补乐高/American Dream/宾州新泽西。
- 新增地点照片 s257-s389 均为 image-search 真实照片，跨域预检后下载压缩存 assets/spots/，来源页见各批次检索记录（/tmp/photo_results.json 及终端输出）。
- 攀岩补 West Trapps Trailhead 周边攀岩区（West Trapps、The Nears、Millbrook Ridge Trail 沿线、Lost City、Bonticou Crag、Giant's Workshop 抱石）归类到攀岩；春天牧场与 Spring Farm Trailhead 合并为经典路线「春天牧场 Spring Farm 环线」（停车场旁牧场、Bonticou Crag、Table Rocks），照片 s390-s396 image-search 真实照片。

### 2026-12-23 夜更新（Reeves Meadow 爬山路线）
- 新增「⛰️ Reeves Meadow 游客中心爬山路线」到探索爬山排（哈里曼州立公园 Seven Lakes Drive，Pine Meadow Lake / Ramapo Torne / Seven Hills 路线，停车免费）。
- 照片 s397：Reeves Meadow Visitor Center 实拍，来源页 https://apd-somaliland.org/?a=79951928 （image-search 检索，media_url https://kelleighwelch.com/wp-content/uploads/2023/03/dsc_0313.jpg ，跨域 referer 预检通过后下载压缩 560px 存本地）。
- Storm King State Park 此前已是经典路线（⛰️ Storm King 山环线），未重复添加。

### 2026-12-23 夜更新（Elk Pen 爬山路线）
- 新增「⛰️ Elk Pen 停车场爬山路线」到探索爬山排（哈里曼州立公园 Arden Valley Road，AT Lemon Squeezer / Island Pond / West Mountain 路线，停车免费）。
- 照片 s398：Lemon Squeezer 实拍，来源页 https://hiking.photos/2020/10/03/harriman-state-park-elk-pen-island-pond-lemon-squeezer-bald-rocks-appalachian-trail/ （image-search 检索，跨域 referer 预检通过后下载压缩 560px 存本地）。

### 2026-12-23 夜更新（Slide Mountain 登山环线）
- 新增「⛰️ Slide Mountain 登山环线」到探索爬山排：Slide Mountain Parking Area, Shandaken, 1991 Oliverea Road, Big Indian, NY, USA；红色环线约16迈、海拔1,375-4,178英尺、经 Cornell Mountain 3,857 / Friday Mountain 3,692 / Panther Mountain 3,724，另写短线版 Burroughs Range Trail 往返约5.4迈。
- 路线导航图 s399：用户提供的截图（workspace/user/files/4D587C3D-A32D-4C44-8705-17255E6B4A85-photo-47D520FC-290E-40E7-8FC3-B5D8DBE2240C.jpg）裁出地图红色环线部分存本地，卡片和详情里显示。

### 2026-12-23 夜更新（State Line Lookout 经典路线）
- 新增「⛰️ State Line Lookout 州界瞭望台」到探索经典路线排（Palisades Interstate Park Commission, Alpine, NJ）：Point Lookout 海拔520英尺、州界以南0.5迈；三条官方路线 Women's Federation Monument 2迈易 / Peanut Leap Cascade Loop 2.5迈中 / Giant Stairs 4迈难（2026年1月落石曾关闭，出发前查官网）；停车全年计时周末$2.50/小时平日$1.50/小时、公园时段、State Line Cafe 201-750-0465、GPS 40.989108,-73.906678。来源：https://njpalisades.org/stateline/ 、https://njpalisades.org/trails/ 、https://njpalisades.org/regulations/ （2026-12-23 查）。
- 照片 state-line-lookout.jpg：State Line Lookout 悬崖看哈德逊河实拍，image-search 检索，media_url https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/2024-10-07_12_13_13_View_north-northeast_up_the_Hudson_River_from_State_Line_Lookout_within_Palisades_Interstate_Park_in_Alpine%2C_Bergen_County%2C_New_Jersey.jpg/960px-2024-10-07_12_13_13_View_north-northeast_up_the_Hudson_River_from_State_Line_Lookout_within_Palisades_Interstate_Park_in_Alpine%2C_Bergen_County%2C_New_Jersey.jpg ，来源页 https://weekendnynj.com/explore?g=nature ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（Schunnemunk 徒步环线）
- 用户提供的路线帖原样加入：Schunnemunk 徒步环线（Schunemunk State Park），集合9:30、340-400 Otterkill Rd, New Windsor, NY 12553、GPS 41.4257776,-74.1018820、8.9迈、PM4点前结束、上升400-1663ft、三级/中等、耐力4/体力3/风景5/探险5/灵活平衡2、装备清单照录。加入探索经典路线排 + Top 50 攻略（key schunnemunk-loop）。
- 照片 schunnemunk.jpg：Schunemunk 山脊巨石实拍，image-search 检索，media_url https://takeahike.us/wp/wp-content/uploads/2019/10/Schunemunk13.jpg ，来源页 https://takeahike.us/schunemunk-mountain-megaliths/ ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（Giant Stairs Palisades 经典路线）
- 「⛰️ Giant Stairs 巨石阵（Palisades）」补成完整经典路线并排到经典路线排第一张，同时加入 Top 50 攻略（key giant-stairs-palisades）：State Line Lookout 停车场出发环线约4.3迈（官方约4迈/3小时）、上升约1290ft、难，Long Path（蓝绿）→Forest View（蓝/白）→Shore Trail（白）往北→约1迈巨石阵→Peanut Leap Cascade→Long Path 陡石阶回崖顶；停车计时周末$2.50/小时平日$1.50/小时、公园时段、装备与警告；2026年1月9日落石关闭、2026年11月底已重开。来源：https://njpalisades.org/trails/ 、https://www.njhiking.com/giant-stairs/ 、https://takeahike.us/giant-stairs-palisades-interstate-park/ （2026-12-23 查）。
- 照片 giant-stairs.jpg 换新：巨石阵贴哈德逊河实拍（无水印），image-search 检索，media_url https://takeahike.us/wp/wp-content/uploads/2019/10/Giant-Stairs31-rotated.jpeg ，来源页 https://takeahike.us/giant-stairs-palisades-interstate-park/ ，跨域 referer 预检通过后下载压缩 800px 存本地（旧图带 hikethehudsonvalley.com 水印已弃用）。

### 2026-12-23 夜更新（州立斯特林湖环线徒步）
- 用户提供的路线帖原样加入：州立斯特林湖环线徒步（Sterling Forest State Park），集合10:00、115 Old Forge Rd, Tuxedo Park, NY 10987、6.3 miles、上升800-1000ft、初级/适合所有人、灵活平衡1/耐力2/体力2/风景4/探险2、装备与车上备用照录。加入探索经典路线排 + Top 50 攻略（key sterling-lake-loop），坐标 41.19902,-74.25694（地址地理编码）。
- 照片 sterling-lake.jpg：Sterling Forest 湖景秋色实拍，image-search 检索，media_url https://img.barkparkfinder.com/2025/10/tuxedo-park-new-york-sterling-forest-state-park-1-800x450.jpg ，来源页 https://www.barkparkfinder.com/dog-friendly-places/tuxedo-park-new-york-sterling-forest-state-park/ ，跨域 referer 预检通过后存本地。

### 2026-12-23 夜更新（丛林密溪环线徒步）
- 用户提供的路线帖原样加入：丛林密溪环线徒步（Raymondskill Falls），集合10:00、集合地点GPS 41.29027,-74.84014（原帖集合地点未写地址，只给了GPS）、8.2 mile、上升10ft、中级/适合新手、耐力3/体力3/灵活平衡2/风景5/探险5。加入探索经典路线排 + Top 50 攻略（key raymondskill-creek-loop）。
- 照片 raymondskill-creek.jpg：Raymondskill Falls 木栈道观瀑实拍，image-search 检索，media_url https://place.com-photos.com/22549/raymondskill-falls-AF1QipNcQgmLRd6sigMtoN0hO8ul_QUkGvcR8zIb1qam.jpg ，跨域 referer 预检通过后下载转 JPEG 800px 存本地。

### 2026-12-23 夜更新（Mohonk Preserve Coxing Trailhead 路线）
- 用户提供：Mohonk Preserve Coxing Trailhead，集合10:00、GPS 41.74485,-74.19735、对讲机462.700 MHz、拼车费30，照录。补官方信息：800 Clove Rd, Gardiner, NY 12525，Preserve最小停车场旺季早满、日出到日落、会员或日票约$15/人、Split Rock溪潭/Valley View Loop/Overcliff。来源：https://www.mohonkpreserve.org/visit/trailheads/ （2026-12-23 查）。加入探索经典路线排 + Top 50 攻略（key mohonk-coxing-trailhead）。
- 照片 coxing-trailhead.jpg：Split Rock 溪潭实拍，image-search 检索，media_url https://seeswim.com/wp-content/uploads/cc_resize/Split-Rock-Coxing-Kill-0579-600x600.jpg ，来源页 https://seeswim.com/location/split-rock-coxing-kill/ ，跨域 referer 预检通过后存本地。

### 2026-12-23 夜更新（康州鹅卵石环线）
- 用户提供的路线帖原样加入：康州鹅卵石环线（Macedonia Brook State Park, Kent, CT），集合10:00、集合地点Macedonia Brook Rd, Kent, CT 06757、GPS 41.7846000,-73.4920600、6.8 mile、上升1424ft、初级/中等、耐力3/体力3/风景4/探险4。加入探索经典路线排 + Top 50 攻略（key macedonia-brook-cobble-loop）。
- 照片 macedonia-brook.jpg：Macedonia Brook State Park 山顶岩台看秋色山谷实拍，image-search 检索，media_url https://www.connecticutvisitorguide.com/wp-content/uploads/2025/01/Macedonia-Brook-State-Park.jpeg ，来源页 https://www.connecticutvisitorguide.com/nature/rivers/ ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（蓝湖环线）
- 用户提供：蓝湖环线（Sterling Lake Corp），集合10:00、集合地点未写地址只给GPS 41.1869908,-74.3079581，照录。加入探索经典路线排 + Top 50 攻略（key blue-lake-loop）。
- 照片 blue-lake-sterling.jpg：Sterling Lake 湖面松林岩石岸实拍，image-search 检索，media_url https://images.familydestinationsguide.com/wp-content/uploads/2026/04/1.-The-Most-Underrated-State-Park-In-New-York-Is-An-Absolute-Hidden-Gem.jpg ，来源页 https://familydestinationsguide.com/new-york-park-hiding/ ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（七星湖东南环线拼车表）
- 用户提供：七星湖东南环线拼车表，集合10:00、集合地点Ramapo, NY 10970、GPS 41.1851211,-74.0741587，照录。加入探索经典路线排 + Top 50 攻略（key seven-lakes-southeast-loop）。
- 照片 seven-lakes-southeast.jpg：Seven Lakes Drive 沿 Lake Askoti 秋色湖岸实拍，image-search 检索，media_url https://bearfoottheory.com/wp-content/uploads/2018/06/Seven_Lakes_Drive_along_Lake_Askoti_3.jpg ，来源页 https://bearfoottheory.com/the-ultimate-guide-to-harriman-state-park-new-york/ ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（七星中部大环线）
- 用户提供的路线帖原样加入（只加一次）：七星中部大环线，集合10:00、集合地点Southfields, NY 10975、GPS 41.2334654,-74.1170039、7.2 mile、上升400-800、初级/入门、耐力2/体力2/风景3/探险3。加入探索经典路线排 + Top 50 攻略（key seven-lakes-central-loop）。
- 照片 seven-lakes-central.jpg：Harriman Lake Tiorati 黄昏湖面实拍，image-search 检索，media_url https://www.americasstateparks.org/wp-content/uploads/harriman-new-york-commons-1012x675.jpg ，来源页 https://www.americasstateparks.org/state-parks/ ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（七星湖红色草甸环线）
- 用户提供：七星湖红色草甸环线，集合10:00、集合地点7 Seven Lakes Dr, Southfields, NY 10975，照录；坐标 41.23224,-74.11341（地址地理编码）。加入探索经典路线排 + Top 50 攻略（key seven-lakes-red-meadow-loop）。
- 照片 seven-lakes-red-meadow.jpg：Harriman 湖边红色灌木草甸秋色实拍，image-search 检索，media_url https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgRVwd0eQPylyVtinQswoN-x5Y7NxiWiDZxO7Q_t_YZRh-K8IbL6eWTg_chyCCcTnWvIAh5ZNz3aPDP4ru6k5wYDP9h7nUsfXbqBbm_l7WxE-upVgKQSOf4AMgJ9iLt0z5n1mtnUyhEv-jwwMeEPsWnJm9cvazj_n9juVjhJ4BcIEGNnxaxYamM11n3wgU/w640-h426/hogencamp-mine-hogencamp-mountain-harriman-rbbn-hike10.jpg ，来源页 https://www.harrimanhiker.com/2025/10/harriman-state-park-orange-co-ny-hiking.html ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（滨州最美瀑布群看枫叶）
- 用户提供的路线帖原样加入：滨州最美瀑布群看枫叶，集合9:30（逾时不候）、集合地点Dingmans Ferry, PA 18328、GPS 41.3106466,-74.7966019、8.2 mile、上升600-800、初级/中等、耐力3/体力3/风景5/探险5。加入探索经典路线排 + Top 50 攻略（key pa-waterfalls-maple）。
- 照片 pa-waterfalls-maple.jpg：Dingmans Falls 秋色瀑布实拍，image-search 检索，media_url https://michalmk.com/_data/i/upload/2016/10/31/20161031181011-57d01cba-la.jpg ，来源页 https://michalmk.com/index.php?/category/98/posted-monthly-list-2016-10&display=large ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（特拉华瀑布群环线徒步-后半段）
- 用户提供的路线帖原样加入：特拉华瀑布群环线徒步-后半段，集合9:30（逾时不候）、Dingmans Ferry, PA 18328、GPS 41.18725,-74.88490、9.2 mile、上升600-800、2级/中等、耐力4/体力3/风景5/探险5。加入探索经典路线排 + Top 50 攻略（key delaware-waterfalls-2）。
- 照片 delaware-waterfalls-2.jpg：Tumbling Waters Falls 实拍，image-search 检索，media_url https://uncoveringpa.com/wp-content/uploads/2016/09/Tumbling-Waters-Delaware-Water-Gap-IMG_2556.jpg ，来源页 https://uncoveringpa.com/hiking-tumbling-waters-trail-delaware-water-gap ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（NJ日出岩AT环线徒步）
- 用户提供的路线帖原样加入：NJ日出岩AT环线徒步（参考 Sunrise Mountain），集合9:30（逾时不候）、Sandyston NJ 07826、GPS 41.2035445,-74.7725466、8.6 mile、上升高度1000ft-1400ft、二级/中等、体力3/耐力4/风景5。加入探索经典路线排 + Top 50 攻略（key nj-sunrise-mountain-at）。
- 照片 sunrise-mountain-nj.jpg：Sunrise Mountain 石亭日出实拍，image-search 检索，media_url https://myfamilytravels.com/wp-content/uploads/2026/02/The-New-Jersey-Mountain-Locals-Dont-Want-You-To-Find-1.jpg ，来源页 https://myfamilytravels.com/the-new-jersey-mountain-locals-dont-want-you-to-find/ ，跨域 referer 预检通过后下载压缩裁 800x600 存本地。

### 2026-12-23 夜更新（鹰嘴岩徒步探险）
- 用户提供的路线帖原样加入：鹰嘴岩徒步探险（参考 Bonticou Crag），集合10:00（逾时不候）、Spring Farm Trailhead parking、GPS 41.7956574,-74.1274369、6.5 mile、上升400-1233ft、初级/中等、耐力3/体力3/风景5/探险5。加入探索经典路线排 + Top 50 攻略（key bonticou-crag-eagle）。
- 照片 bonticou-crag.jpg：Bonticou Crag 岩顶看山谷实拍，image-search 检索，media_url https://mountain-hiking.com/wp-content/uploads/2025/09/bonticou-crag-trail-1342.jpg ，来源页 https://mountain-hiking.com/?p=53746 ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（水门溪环线徒步+泡水）
- 用户提供的路线帖原样加入：水门溪环线徒步+泡水（参考 Watergate Recreation），集合10:00（逾时不候）、Old Mine Rd, Hardwick Township, NJ 07825、GPS：见拼车表（原帖未给坐标，卡片坐标用 Watergate Recreation Site 地理编码 41.07356,-74.96371）、6.8 mile、上升400-800、初级/中等、耐力3/体力3/风景5/探险4。加入探索经典路线排 + Top 50 攻略（key watergate-creek-loop）。
- 照片 watergate-creek.jpg：Van Campens Glen 瀑布溪潭实拍，image-search 检索，media_url https://legacy.freerangestock.com/sample/48124/van_campens_glen_waterfall.jpg ，来源页 https://freerangestock.com/photos/48536/van-campens-glen-waterfall-and-stream.html ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（788 Wolcott Ave, Beacon 路线）
- 用户提供地址做成路线：788 Wolcott Ave, Beacon, NY 12508，照录；坐标 41.49286,-73.95871（地址地理编码）。加入探索经典路线排 + Top 50 攻略（key wolcott-ave-beacon）。
- 照片 wolcott-beacon.jpg：Mount Beacon 火塔看哈德逊河实拍，image-search 检索，media_url https://www.scenichudson.org/wp-content/uploads/2019/10/OA_Mt-Beacon-Fire-Tower02_Robert-Guilbault.jpeg ，来源页 https://www.scenichudson.org/explore-the-valley/outdoor-adventures/adventure/south-mount-beacon-fire-tower/ ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（永浮谷溯溪）
- 用户提供（截图拼车表，拼车人名不入 app）：永浮谷溯溪，参考 Neversink Gorge Trails，集合10:00（逾时不候）、754 Katrina Falls Rd, Rock Hill, NY 12775、GPS 41.5835444,-74.6217504、拼车费30，照录。加入探索经典路线排 + Top 50 攻略（key neversink-gorge-creek）。
- 照片 neversink-gorge.jpg：Neversink Gorge 瀑布实拍，image-search 检索，media_url https://kegerreis.com/wp-content/uploads/2025/02/Milky-Waterfall-In-Neversink-Gorge-Near-Rock-Hill-New-York-sullivan-county.jpg ，来源页 https://kegerreis.com/sullivan-county-ny/ ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（谷溯溪探险徒步）
- 用户提供的路线帖原样加入：谷溯溪探险徒步（参考 Neversink Gorge Trails），集合10:00（逾时不候）、754 Katrina Falls Rd, Rock Hill, NY 12775、GPS 41.5835444,-74.6217504、路线介绍7.2mile/1400ft、可选路程3mile、初级溯溪4.2mile、二级/中等、耐力3/体力3/攀爬溯溪3/风景4/探险5。加入探索经典路线排 + Top 50 攻略（key neversink-gorge-adventure）。
- 照片 neversink-gorge-2.jpg：Neversink Gorge Trails 急流瀑布实拍，image-search 检索，media_url https://cdn.businessyab.com/assets/uploads/5176356c6e8c5b4abafd02dcb509e33c__united_states_new_york_sullivan_county_thompson_rock_hill_katrina_falls_road_754_neversink_gorge_trails_15484.jpg ，来源页 https://top11.businessyab.com/page/169805/ ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（最难魔鬼谷第二环 Twin Mountain and Iadain Head Mountain）
- 用户提供的路线帖原样加入：最难魔鬼谷第二环Twin Mountain and Iadain Head Mountain，集合AM10:00-逾时不候、Prediger Trail Head Road, Elka Park, NY 12427、GPS 42.1342838,-74.1041129、路线等级四级/高一、上升高度2346ft、长度7.9mile、高度3739ft、风景5/耐力4/难度4/体能挑战4。加入探索经典路线排 + Top 50 攻略（key devils-path-twin-indian-head）。
- 照片 devils-path-2.jpg：Twin Mountain 山脊实拍，image-search 检索，media_url https://rooftopaccess.net/wp-content/uploads/2023/07/overlook.png ，来源页 https://rooftopaccess.net/twin-mountain-and-indian-head-mountain-via-devils-path/ ，跨域 referer 预检通过后下载转 JPEG 压缩 800px 存本地。

### 2026-12-23 夜更新（杰纳西大峡谷赏枫叶）
- 用户提供的路线帖原样加入：杰纳西大峡谷赏枫叶（Letchworth State Park、Inspiration Point、Eddy's Overlook、Watkins Glen Gorge Trail、Rainbow Falls、Cavern Cascade），活动时间周六周日周一、活动区域Letchworth State Park、费用AA、9mile、上升250-350ft、初级/中等、灵活平衡2/耐力3/爆发力3/风景5/探险2；坐标 42.58431,-78.04508（Inspiration Point 地理编码，原帖未给GPS）。加入探索经典路线排 + Top 50 攻略（key letchworth-genesee-maple）。
- 照片 letchworth-gorge.jpg：Letchworth Middle Falls 秋色峡谷实拍，image-search 检索，media_url https://images.squarespace-cdn.com/content/v1/5ff4db49ac90f173fd2a36d5/1609896765694-S5LRZFSU20DQ5PUBWZEY/101720Letchworth20x307B1C4083-Edit.jpg?format=2500w ，来源页 https://edwelchphotography.com/letchworth-state-park ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（最难魔鬼谷第二环 Twin Mountain and Iadain Head Mountain）
- 用户提供的路线帖原样加入：最难魔鬼谷第二环Twin Mountain and Iadain Head Mountain，集合AM10:00-逾时不候、Prediger Trail Head Road, Elka Park, NY 12427、GPS 42.1342838,-74.1041129、路线等级四级/高一、上升高度2346ft、长度7.9mile、高度3739ft、风景5/耐力4/难度4/体能挑战4。加入探索经典路线排 + Top 50 攻略（key devils-path-twin-indian-head）。
- 照片 devils-path-2.jpg：Twin Mountain 山脊实拍，image-search 检索，media_url https://rooftopaccess.net/wp-content/uploads/2023/07/overlook.png ，来源页 https://rooftopaccess.net/twin-mountain-and-indian-head-mountain-via-devils-path/ ，跨域 referer 预检通过后下载转 JPEG 压缩 800px 存本地。

### 2026-12-23 夜更新（杰纳西大峡谷赏枫叶）
- 用户提供的路线帖原样加入：杰纳西大峡谷赏枫叶（Letchworth State Park、Inspiration Point、Eddy's Overlook、Watkins Glen Gorge Trail、Rainbow Falls、Cavern Cascade），活动时间周六周日周一、活动区域Letchworth State Park、费用AA、9mile、上升250-350ft、初级/中等、灵活平衡2/耐力3/爆发力3/风景5/探险2；坐标 42.58431,-78.04508（Inspiration Point 地理编码，原帖未给GPS）。加入探索经典路线排 + Top 50 攻略（key letchworth-genesee-maple）。
- 照片 letchworth-gorge.jpg：Letchworth Middle Falls 秋色峡谷实拍，image-search 检索，media_url https://images.squarespace-cdn.com/content/v1/5ff4db49ac90f173fd2a36d5/1609896765694-S5LRZFSU20DQ5PUBWZEY/101720Letchworth20x307B1C4083-Edit.jpg?format=2500w ，来源页 https://edwelchphotography.com/letchworth-state-park ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（灯塔观景台环线徒步）
- 用户提供的路线帖原样加入：灯塔观景台环线徒步（Beacon Overlook、Mount Beacon Fire Tower），集合9:30、788 Wolcott Ave, Beacon, NY 12508、7.1mi、上升400-1200ft、初级休闲/适合所有人、灵活平衡1/耐力3/体力3/风景4/探险1；坐标 41.49286,-73.95871（集合地址地理编码）。同时把该信息合并进「788 Wolcott Ave, Beacon 路线」详情。加入探索经典路线排 + Top 50 攻略（key beacon-overlook-loop）。
- 照片 beacon-overlook.jpg：Mount Beacon 火塔航拍实拍，image-search 检索，media_url https://static.seeker.io/media/img/1/ae13b103-df12-42e5-80ac-ed3dc736d258-1024.jpg ，来源页 https://seeker.io/mustangdmv/8-great-hikes-in-the-hudson-valley ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（熊山西北大环线拉练）
- 用户提供的路线帖原样加入：熊山西北大环线拉练（Timp-Torne/AT Trails Junction Lookout、The Timp, NYC View），集合10:00【逾时不候】、Anthony Wayne Loop Trailhead、GPS原帖未写（卡片坐标 Anthony Wayne Recreation Area 地理编码 41.23333,-74.02176）、超过10mi、PM4点前结束、上升600-1253ft、二级/中等、耐力4/体力4/风景4/探险3/灵活平衡2。加入探索经典路线排 + Top 50 攻略（key bear-mountain-northwest-loop）。
- 照片 bear-mountain-northwest.jpg：The Timp 一带看哈德逊河与熊山大桥实拍，image-search 检索，media_url https://takeahike.us/wp/wp-content/uploads/2019/10/west-mountain-timp-33.jpg ，来源页 https://takeahike.us/west-mountain-the-timp-bald-mountain-doodletown-harriman-state-park/ ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（Hawk老鹰涧-石头河环线）
- 用户提供的路线帖原样加入：Hawk老鹰涧-石头河环线（Hawk Mountain Sanctuary、River of Rocks），集合10:00（遇时不候）、1700 Hawk Mountain Rd, Kempton, PA 19529、GPS 40.6339114,-75.9878461、7.2miles、上升600-800ft、初级/中等、耐力3/体力3/风景5/探险5。加入探索经典路线排 + Top 50 攻略（key hawk-river-of-rocks-loop）。
- 照片 hawk-river-of-rocks.jpg：River of Rocks 石头河实拍，image-search 检索，media_url https://takeahike.us/wp/wp-content/uploads/2019/10/hawk-mountain7.jpg ，来源页 https://takeahike.us/hawk-mountain-loop/ ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（灯塔观景台环线徒步）
- 用户提供的路线帖原样加入：灯塔观景台环线徒步（Beacon Overlook、Mount Beacon Fire Tower），集合9:30、788 Wolcott Ave, Beacon, NY 12508、7.1mi、上升400-1200ft、初级休闲/适合所有人、灵活平衡1/耐力3/体力3/风景4/探险1；坐标 41.49286,-73.95871（集合地址地理编码）。同时把该信息合并进「788 Wolcott Ave, Beacon 路线」详情。加入探索经典路线排 + Top 50 攻略（key beacon-overlook-loop）。
- 照片 beacon-overlook.jpg：Mount Beacon 火塔航拍实拍，image-search 检索，media_url https://static.seeker.io/media/img/1/ae13b103-df12-42e5-80ac-ed3dc736d258-1024.jpg ，来源页 https://seeker.io/mustangdmv/8-great-hikes-in-the-hudson-valley ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（熊山西北大环线拉练）
- 用户提供的路线帖原样加入：熊山西北大环线拉练（Timp-Torne/AT Trails Junction Lookout、The Timp, NYC View），集合10:00【逾时不候】、Anthony Wayne Loop Trailhead、GPS原帖未写（卡片坐标 Anthony Wayne Recreation Area 地理编码 41.23333,-74.02176）、超过10mi、PM4点前结束、上升600-1253ft、二级/中等、耐力4/体力4/风景4/探险3/灵活平衡2。加入探索经典路线排 + Top 50 攻略（key bear-mountain-northwest-loop）。
- 照片 bear-mountain-northwest.jpg：The Timp 一带看哈德逊河与熊山大桥实拍，image-search 检索，media_url https://takeahike.us/wp/wp-content/uploads/2019/10/west-mountain-timp-33.jpg ，来源页 https://takeahike.us/west-mountain-the-timp-bald-mountain-doodletown-harriman-state-park/ ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（Hawk老鹰涧-石头河环线）
- 用户提供的路线帖原样加入：Hawk老鹰涧-石头河环线（Hawk Mountain Sanctuary、River of Rocks），集合10:00（遇时不候）、1700 Hawk Mountain Rd, Kempton, PA 19529、GPS 40.6339114,-75.9878461、7.2miles、上升600-800ft、初级/中等、耐力3/体力3/风景5/探险5。加入探索经典路线排 + Top 50 攻略（key hawk-river-of-rocks-loop）。
- 照片 hawk-river-of-rocks.jpg：River of Rocks 石头河实拍，image-search 检索，media_url https://takeahike.us/wp/wp-content/uploads/2019/10/hawk-mountain7.jpg ，来源页 https://takeahike.us/hawk-mountain-loop/ ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（灯塔观景台环线徒步）
- 用户提供的路线帖原样加入：灯塔观景台环线徒步（Beacon Overlook、Mount Beacon Fire Tower），集合9:30、788 Wolcott Ave, Beacon, NY 12508、7.1mi、上升400-1200ft、初级休闲/适合所有人、灵活平衡1/耐力3/体力3/风景4/探险1；坐标 41.49286,-73.95871（集合地址地理编码）。同时把该信息合并进「788 Wolcott Ave, Beacon 路线」详情。加入探索经典路线排 + Top 50 攻略（key beacon-overlook-loop）。
- 照片 beacon-overlook.jpg：Mount Beacon 火塔航拍实拍，image-search 检索，media_url https://static.seeker.io/media/img/1/ae13b103-df12-42e5-80ac-ed3dc736d258-1024.jpg ，来源页 https://seeker.io/mustangdmv/8-great-hikes-in-the-hudson-valley ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（熊山西北大环线拉练）
- 用户提供的路线帖原样加入：熊山西北大环线拉练（Timp-Torne/AT Trails Junction Lookout、The Timp, NYC View），集合10:00【逾时不候】、Anthony Wayne Loop Trailhead、GPS原帖未写（卡片坐标 Anthony Wayne Recreation Area 地理编码 41.23333,-74.02176）、超过10mi、PM4点前结束、上升600-1253ft、二级/中等、耐力4/体力4/风景4/探险3/灵活平衡2。加入探索经典路线排 + Top 50 攻略（key bear-mountain-northwest-loop）。
- 照片 bear-mountain-northwest.jpg：The Timp 一带看哈德逊河与熊山大桥实拍，image-search 检索，media_url https://takeahike.us/wp/wp-content/uploads/2019/10/west-mountain-timp-33.jpg ，来源页 https://takeahike.us/west-mountain-the-timp-bald-mountain-doodletown-harriman-state-park/ ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（Hawk老鹰涧-石头河环线）
- 用户提供的路线帖原样加入：Hawk老鹰涧-石头河环线（Hawk Mountain Sanctuary、River of Rocks），集合10:00（遇时不候）、1700 Hawk Mountain Rd, Kempton, PA 19529、GPS 40.6339114,-75.9878461、7.2miles、上升600-800ft、初级/中等、耐力3/体力3/风景5/探险5。加入探索经典路线排 + Top 50 攻略（key hawk-river-of-rocks-loop）。
- 照片 hawk-river-of-rocks.jpg：River of Rocks 石头河实拍，image-search 检索，media_url https://takeahike.us/wp/wp-content/uploads/2019/10/hawk-mountain7.jpg ，来源页 https://takeahike.us/hawk-mountain-loop/ ，跨域 referer 预检通过后下载压缩 800px 存本地。

### 2026-12-23 夜更新（删永浮谷溯溪）
- 用户说「把那个远福谷删掉很多地址都是重复的」：删掉「永浮谷溯溪」整条——探索经典路线卡、Top 50 攻略（key neversink-gorge-creek）、封面/图标映射一并移除。它与「谷溯溪探险徒步」同为 Neversink Gorge Trails、同集合地址 754 Katrina Falls Rd, Rock Hill, NY 12775、同 GPS，属重复；保留信息更全的「谷溯溪探险徒步」（7.2mile/1400ft 等星级数据）。「丹顿峡谷 Katrina Falls」同集合点但为另一条路线，未动。

## 2026-12-23 晚大批量编辑（去重/州立公园/国家公园/经典路线/山峰）

- 永浮谷溯溪删除（此前已提交）；Sam's Point 冰洞三条合并为一条；同一集合地址重复路线删除合并（经典路线卡片54→43、攻略43→38，Dingmans Ferry两条GPS不同保留）。
- 春天牧场 Spring Farm 封面换成当地岩石实拍：https://lh5.googleusercontent.com/p/AF1QipPEKufh1qs8XtD3393vrz98gWKd9Rkoxl5mekmh=w1200-h630-k-n-rw 来源页 https://www.top-rated.online/cities/Marbletown/place/p/11887688/Mohonk+Preserve+Spring+Farm+Trailhead+parking
- 圣路易斯大拱门 Gateway Arch 按用户要求从国家公园删除（62个指定国家公园+22个东部NPS自然单位并入国家公园排，蓝岭道等）。Acadia/Shenandoah/夏威夷两园/Arches确认在列；NPSA坐标修正为美属萨摩亚。
- Top 50改名东部爬山Top 50，经典路线全部补进攻略（44条）；全美经典路线新排56条（波浪谷Top1、Havasupai Trailhead Top2，含Rim to Rim/光明天使/Narrows/天使降临/半圆顶/酋长岩/羚羊谷/马蹄湾/Alstrom Point/Glen Canyon/四角纪念碑/Moonscape/Green River/Fifth Water/Manby/龙嘴泉/Granite/Sunbeam/Telluride登山口等），经典路线同时并入爬山排。
- 州立公园：13个缺图补实拍（s400-s412），新增全美最美州立公园35个并按Top1-39排名排序（Letchworth Top1、Watkins Glen Top2），共73个全部有图。注：全美州立公园上万个，收录的是最美排名+纽约周边已有公园，非全部。
- 国家森林单独模块30个，放在州立公园下面；北美最高可爬山峰Top30按高度排；美国50州最高峰单独模块50个。
- 探索页顶上爬山/徒步/露营重复标签去掉，只留全部+展开。
- 以下图片均经image-search检索、跨域Referer预检后字节存入client/src/assets/spots/，逐张目检：

- s400.jpg Rockland Lake 州立公园 | query: Rockland Lake State Park New York lake | media: https://sub.ireland724.info/s/assets/uploads2/bd2e5a94d23ef2ba645a8f3804d64f26_-rockland-lake-state-park-845-268-3020.jpg | page: https://sub.ireland724.info/s/explore/rockland-lake-state-park-845-268-3020
- s401.jpg Nyack Beach 州立公园 | query: Nyack Beach State Park Hudson River | media: https://s3.amazonaws.com/mlsphotos.idxbroker.com/photos/d8bd/db8d100125e1364db8012c87c456cf45/c056 | page: https://idx.safarirealtyonline.com/idx/photogallery/c056/963297
- s402.jpg Bethpage 州立公园 | query: Bethpage State Park New York golf course | media: https://eefe8f96cfb609fd482c677d72b04cca.cdn.bubble.io/f1753216617842x795536370419413900/Bethpage%20State%20Park%20Golf%20Course%20.jpg | page: https://www.coursevaults.com/top-public-courses/farmingdale-new-york
- s403.jpg Belmont Lake 州立公园 | query: Belmont Lake State Park New York | media: https://letsgoplayoutside.com/uploads/location/00000000-0000-f492-0000-000000000000/00000000-0000-f492-0000-000000000000.jpg | page: https://letsgoplayoutside.com/en/hiking/locations/usa/new-york/long-island/explore/belmont-lake-state-park
- s404.jpg Valley Stream 州立公园 | query: Valley Stream State Park New York | media: https://newyorkstateparks-pl.static.reserveamerica.com/webphotos/originals/NY/pid2113/%7Bpht%7DFeb2023%7Bpht%7D1701889286122.jpg | page: https://newyorkstateparks.reserveamerica.com/camping/valley-stream-state-park/r/campgroundDetails.do?contractCode=NY&parkId=2113
- s405.jpg Hempstead Lake 州立公园 | query: Hempstead Lake State Park New York | media: https://s7d6.scene7.com/is/image/DSGAEMSites/Nov_Batch4_Article12_HUNT+-+fish+beaches+-+draft_1:ImageList | page: https://www.publiclands.com/blog/t/activities/all
- s406.jpg Wildwood 州立公园 | query: Wildwood State Park Long Island beach | media: https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,h_348,q_75,w_618/v1/clients/newyorkstate/_airwick_Instagram_2829_ig_18222255442078341_0ccaa25e-611a-4463-b559-e90224f96890.jpg | page: https://www.iloveny.com/blog/post/camping-trips-to-take-in-new-york-this-summer/
- s407.jpg Orient Beach 州立公园 | query: Orient Beach State Park Long Island | media: https://takingthekids.com/wp-content/uploads/2026/03/The-Place-Your-Group-Chat-Has-Never-Mentioned.jpg | page: https://takingthekids.com/the-secluded-but-beautiful-new-york-coastal-village-travelers-keep-missing/
- s408.jpg Hither Hills 州立公园 | query: Hither Hills State Park Montauk beach dunes | media: https://img.travellens.co/wp-content/uploads/2024/01/mny-Hither-Hills-State-Park.jpg | page: https://www.travellens.co/best-things-to-do-in-montauk/
- s409.jpg Montauk Point 州立公园 | query: Montauk Point State Park lighthouse | media: https://shestrippy.com/wp-content/uploads/2021/07/Montauk-Point-Light-Lighthouse-Long-Island-New-York-Su-1.jpg | page: https://shestrippy.com/best-things-to-do-in-long-island-ny/
- s410.jpg Clay Pit Ponds 州立公园 | query: Clay Pit Ponds State Park Preserve Staten Island | media: https://www.statenislandnewyorkhotel.us/blog/posts_images/blog_img/clay-pit-ponds-state-park-preserve-lg-739bd746e6.webp | page: https://www.statenislandnewyorkhotel.us/blog.ar.html
- s411.jpg Gantry Plaza 州立公园 | query: Gantry Plaza State Park Long Island City Manhattan skyline | media: https://lovingnewyork.es/wp-content/uploads/2016/01/Gantry-Plaza-State-Park-1600x960-1600x800.jpg | page: https://lovingnewyork.es/amor-en-nueva-york-sitios-mas-romanticos/
- s412.jpg Riverbank 州立公园 | query: Riverbank State Park Harlem Hudson River | media: https://www.dattner.com/wp-content/uploads/2021/10/Riverbank-final.jpg | page: https://www.dattner.com/projects/view/riverbank-state-park/
- s413.jpg 🌲 Valley of Fire 州立公园 | query: Valley of Fire State Park Nevada red rocks | media: https://daytripnomad.com/wp-content/uploads/2025/05/Nevada-A-road-runs-through-it-in-the-Valley-of-Fire-State-Park.jpg | page: https://daytripnomad.com/perfect-road-trips-usa-1/
- s414.jpg 🌲 Dead Horse Point 州立公园 | query: Dead Horse Point State Park Utah overlook | media: https://media.visionaryhomes.com/280/2021/8/16/dead-horse-point-1920.1000x750.jpeg | page: https://visionaryhomes.com/blog/utahs-most-photogenic-spots-for-destination-getaways/
- s415.jpg 🌲 Goblin Valley 州立公园 | query: Goblin Valley State Park Utah hoodoos | media: https://images.imagerenderer.com/images/artworkimages/medium/3/valley-of-the-goblins-goblin-valley-anthony-sacco.jpg | page: https://photocatphoto.com/featured/valley-of-the-goblins-goblin-valley-anthony-sacco.html?product=womens-vneck-tshirt
- s416.jpg 🌲 Snow Canyon 州立公园 | query: Snow Canyon State Park Utah red cliffs | media: https://www.explorumentary.com/uploads/1/0/4/5/104551261/snow-canyon-entrance-2_orig.jpg | page: https://www.explorumentary.com/adventure-blog/category/all/8
- s417.jpg 🌲 Smith Rock 州立公园 | query: Smith Rock State Park Oregon Crooked River | media: https://wallpapersok.com/images/high/oregon-smith-rock-river-rqg7f7p70roc1sre.jpg | page: https://wallpapersok.com/wallpapers/oregon-smith-rock-river-rqg7f7p70roc1sre.html
- s418.jpg 🌲 Silver Falls 州立公园 | query: Silver Falls State Park Oregon waterfall | media: https://www.traveloffpath.com/wp-content/uploads/2023/12/water-fall-and-pool-at-silver-falls-state-park.jpg | page: https://www.traveloffpath.com/these-are-the-top-7-state-parks-in-the-u-s-according-to-new-report/
- s419.jpg 🌲 Julia Pfeiffer Burns 州立公园 | query: Julia Pfeiffer Burns State Park McWay Falls Big Sur | media: https://wallpapercrafter.com/th8003/963443-nature-landscape-Mc-Way-Falls-California-beach.jpg | page: None
- s420.jpg 🌲 Point Lobos 州立公园 | query: Point Lobos State Natural Reserve California coast | media: https://daytripnomad.com/wp-content/uploads/2024/11/California-Point-Lobos-State-Nature-Reserve-1024x576.jpg | page: https://daytripnomad.com/day-trips-from-san-francisco/
- s421.jpg 🌲 Emerald Bay 州立公园 | query: Emerald Bay State Park Lake Tahoe | media: https://kidsareatrip.com/wp-content/uploads/2026/06/Emerald-Bay-State-Park-1-1024x683.jpg | page: https://kidsareatrip.com/lake-tahoe-attractions-for-families/
- s422.jpg 🌲 Anza-Borrego 州立公园 | query: Anza-Borrego Desert State Park California badlands | media: https://www.tosomeplacenew.com/wp-content/uploads/2022/08/Fonts-Point-Anza-Borrego-State-Park.jpg | page: https://www.tosomeplacenew.com/famous-landmarks-in-california-bucket-list/
- s423.jpg 🌲 Jedediah Smith 红杉州立公园 | query: Jedediah Smith Redwoods State Park California | media: https://d3f9k0n15ckvhe.cloudfront.net/wp-content/uploads/2016/06/Jedediah-Smith-State-Park-Max-Forster.jpg | page: https://www.americanforests.org/article/discover-5-of-americas-old-growth-forests/
- s424.jpg 🌲 Deception Pass 州立公园 | query: Deception Pass State Park Washington bridge | media: https://images.fineartamerica.com/images/artworkimages/medium/3/deception-pass-bridge-greg-yahr.jpg | page: https://fineartamerica.com/featured/deception-pass-bridge-greg-yahr.html?product=tote-bag
- s425.jpg 🌲 Palouse Falls 州立公园 | query: Palouse Falls State Park Washington | media: https://thepassportkitchen.com/wp-content/uploads/2025/04/Shutterstock_125987624.jpg | page: https://thepassportkitchen.com/awesome-state-parks-you-have-to-visit/
- s426.jpg 🌲 Custer 州立公园 | query: Custer State Park South Dakota Needles Highway | media: https://images.canusa.de/img/regionen/usa/rocky-mountain-staaten/southdakota/black-hills-custer-state-park-2.cr5272x3515-0x42.jpg | page: https://tinyurl.com/south-dakota-usa
- s427.jpg 🌲 Garden of the Gods 州立公园 | query: Garden of the Gods Colorado red rocks Pikes Peak | media: https://lirp.cdn-website.com/9bb6b40b/dms3rep/multi/opt/For+KV-1920w.jpg | page: https://www.airphotographyco.com/
- s428.jpg 🌲 Hocking Hills 州立公园 | query: Hocking Hills State Park Ohio Old Man's Cave | media: https://hikingwithhykes.com/wp-content/uploads/2024/03/Old-Mans-Cave-3-1024x683.jpg | page: https://hikingwithhykes.com/the-best-5-views-in-hocking-hills-state-park/
- s429.jpg 🌲 Starved Rock 州立公园 | query: Starved Rock State Park Illinois waterfall canyon | media: https://www.wapititravel.com/wp-content/uploads/2021/03/LaSalle_Canyon_Falls_Starved_Rock_State_Park_Illinois_USA_2.jpg | page: https://www.wapititravel.com/en/starved-rock/
- s430.jpg 🌲 Tahquamenon Falls 州立公园 | query: Tahquamenon Falls State Park Michigan Upper Falls | media: https://www.travelmag.com/wp-content/uploads/2026/12/Tahquamenon-Falls.jpg | page: https://www.travelmag.com/these-michigan-vacation-spots-look-better-on-instagram-than-they-do-in-real-life/
- s431.jpg 🌲 Devil's Lake 州立公园 | query: Devils Lake State Park Wisconsin bluffs | media: https://images.familydestinationsguide.com/wp-content/uploads/2025/11/5.-Devils-Lake-State-Park.jpg | page: https://familydestinationsguide.com/dreamy-town-wisconsin-inviting/
- s432.jpg 🌲 Gooseberry Falls 州立公园 | query: Gooseberry Falls State Park Minnesota | media: https://www.girlwiththepassport.com/wp-content/uploads/2025/11/Gooseberry-Falls-State-Park.jpg | page: https://www.girlwiththepassport.com/most-beautiful-places-in-minnesota/
- s433.jpg 🌲 Chimney Rock 州立公园 | query: Chimney Rock State Park North Carolina | media: https://www.prousa.info/images/states/north_carolina/north_carolina_summary/chimney_rock_state_park.webp | page: https://www.prousa.info/north_carolina
- s434.jpg 🌲 Grandfather Mountain 州立公园 | query: Grandfather Mountain State Park North Carolina Mile High Swinging Bridge | media: https://familytraveller.com/wp-content/uploads/2018/03/Mile-High-Swinging-Bridge-at-Grandfather-Mountain-in-Linville-2-1.jpg | page: https://familytraveller.com/holiday-destinations/north-america/north-carolina/
- s435.jpg 🌲 Fall Creek Falls 州立公园 | query: Fall Creek Falls State Park Tennessee waterfall | media: https://travelreveal.com/wp-content/uploads/2025/03/AdobeStock_444207300-scaled.jpg | page: https://travelreveal.com/adventure/state-parks-all-travelers-should-experience/?pos=72&darkMode=light&r=1#section-2
- s436.jpg 🌲 Cloudland Canyon 州立公园 | query: Cloudland Canyon State Park Georgia | media: https://images.familydestinationsguide.com/wp-content/uploads/2025/11/1.-This-Scenic-State-Park-In-Georgia-Is-The-Perfect-Place-To-Retreat-From-It-All.jpg | page: https://familydestinationsguide.com/state-park-georgia-trips/
- s437.jpg 🌲 Palo Duro Canyon 州立公园 | query: Palo Duro Canyon State Park Texas Lighthouse | media: https://outdoors.com/wp-content/uploads/2023/10/texas-road-trip-2.png | page: https://outdoors.com/5-epic-texas-road-trip-destinations-to-beat-the-crowds/
- s438.jpg 🌲 Enchanted Rock 州立公园 | query: Enchanted Rock State Natural Area Texas granite dome | media: https://images.familydestinationsguide.com/wp-content/uploads/2026/03/7b.-Enchanted-Rock-State-Natural-Area-Fredericksburg.jpg | page: https://familydestinationsguide.com/cheap-texas-road-trips/
- s439.jpg 🌲 Bahia Honda 州立公园 | query: Bahia Honda State Park Florida Keys beach bridge | media: https://transform-cf1.nws.ai/https%3A%2F%2Fcdn.thenewsroom.io%2Fplatform%2Fstory_media%2F1288797882%2FshutterstockRF_363691229.jpg/w_1200,c_limit/ | page: https://www.lonelyplanet.com/stories/floridas-12-best-beaches-for-escaping-crowds/
- s440.jpg 🌲 Grayson Highlands 州立公园 | query: Grayson Highlands State Park Virginia wild ponies | media: https://visitsmythcountyva.com/wp-content/uploads/2021/03/Optimized-GH-Wild-Pony-Sunset-1024x683.jpg | page: https://designsfurnish.com/?d=261422023
- s441.jpg 🌲 Blackwater Falls 州立公园 | query: Blackwater Falls State Park West Virginia | media: https://www.claudialungauer.com/images/xl/Silent-Sparkles-5106.jpg | page: https://www.claudialungauer.com/gallery/around-blackwater-falls-and-shenandoah-national-park/
- s442.jpg 🌲 Cumberland Falls 州立公园 | query: Cumberland Falls State Resort Park Kentucky | media: https://loveincorporated.blob.core.windows.net/contentimages/largesize/c409ed71-7c09-4e7a-bf05-346d7ca0d5b0-6%20Cumberland_Falls_State_Resort_Park_Kentucky.jpg | page: https://www.loveexploring.com/galleryextended/588142/the-uss-beautiful-state-parks-ranked
- s443.jpg 🌲 Baxter 州立公园 | query: Baxter State Park Maine Mount Katahdin lake | media: https://www.national-park.com/wp-content/uploads/2021/09/Baxter-State-Park-image-3.jpg | page: https://www.national-park.com/welcome-baxter-state-park/
- s444.jpg 🌲 Franconia Notch 州立公园 | query: Franconia Notch State Park New Hampshire Flume Gorge | media: https://loveincorporated.blob.core.windows.net/contentimages/largesize/6da2624c-c775-4fa1-a140-93905225fd9a-flume-gorge-franconia-notch.jpg | page: https://www.loveexploring.com/galleryextended/109717/your-states-best-outdoor-attraction
- s445.jpg 🌲 Denali 州立公园 | query: Denali State Park Alaska Denali mountain lake | media: https://assets-hp.hotelplan.com/image/xhRx9IOvSA8hyNtAH5rNsBWnf6sMgzBlUs5k3kmAHBc/rs:fill-down:1734:1240/g:fp:0.5:0.5/aHR0cHM6Ly9hc3NldHMuaG90ZWxwbGFuLmNvbS9teWFzc2V0cy93ZWJpbWFnZXMvMDAzLzAwMzg0MS5qcGc | page: None
- s446.jpg 🌲 Koke'e 州立公园 | query: Kokee State Park Waimea Canyon Hawaii | media: https://cdn.hawaiiguide.io/images/jcogs_img/cache/kokee-and-waimea-state-park-2019_-_abcdef_-_9ea3d77a96a3122630f4fe3f146531fba2674d7b_-_abcdef_-_8248f1068f6d9024007a57bba11dc829fbfe4e87.jpg | page: https://www.hawaii-guide.com/kauai/hiking-trails/kokee-waimea-state-park-hiking-trails
- s447.jpg 🌲 Na Pali Coast 州立公园 | query: Na Pali Coast State Wilderness Park Hawaii cliffs | media: https://loveincorporated.blob.core.windows.net/contentimages/largesize/8a1f5c41-e8de-4b40-a7e1-965979b6bada-Hawaii-Napali-Coast.jpg | page: https://www.loveexploring.com/galleryextended/587954/north-americas-spectacular-sights-ranked
- s448.jpg 🏞️ 蓝岭道 Blue Ridge Parkway | query: Blue Ridge Parkway North Carolina Linn Cove Viaduct mountains | media: https://cdn.wallpapersafari.com/71/83/3RMCXw.jpg | page: https://wallpapersafari.com/w/TLSjup
- s449.jpg 🏞️ 纳奇兹小道 Natchez Trace Parkway | query: Natchez Trace Parkway bridge Tennessee | media: https://images.musement.com/cover/0166/35/thumb_16534947_cover_header.png | page: https://www.tuimusement.com/br/estados-unidos-da-america/memphis/visita-guiada-por-audio-para-condutores-na-natchez-trace-parkway/e_z3zdwr-d_4936-c_184/
- s450.jpg 🏞️ 阿巴拉契亚步道 Appalachian Trail | query: Appalachian Trail McAfee Knob Virginia | media: https://www.inspiremyholiday.com/wp-content/uploads/2023/03/mcafee-knob-appalachian-trail-virginia-tourism-corporation-katie-yarborough-1200x800-1.jpg | page: https://www.inspiremyholiday.com/holidays/virginia/
- s451.jpg 🏞️ 特拉华水峡 Delaware Water Gap | query: Delaware Water Gap National Recreation Area river mountains | media: https://discovernepa.com/wp-content/uploads/2018/01/DN-TTD-MON-DelawareWaterGap-01.jpg | page: https://discovernepa.com/outdoors/things-to-see-do-at-delaware-water-gap-national-recreation-area/
- s452.jpg 🏞️ 火岛国家海岸 Fire Island | query: Fire Island National Seashore lighthouse beach | media: https://www.nps.gov/fiis/planyourvisit/images/Peters_LH_View-from-beach_2016.jpg | page: https://www.nps.gov/fiis/planyourvisit/directions-to-fire-island-lighthouse.htm
- s453.jpg 🏞️ 科德角国家海岸 Cape Cod | query: Cape Cod National Seashore beach dunes | media: https://a.travel-assets.com/findyours-php/viewfinder/images/res70/105000/105884-Cape-Cod-National-Seashore.jpg | page: https://tf20.thefoldline.com/cost-of-living-in-new-jersey-whats-in-your-budget-2026/
- s454.jpg 🏞️ 阿萨蒂格岛 Assateague Island | query: Assateague Island National Seashore wild horses beach | media: https://www.cmlf.com/wp-content/uploads/2025/08/Assateague_Island_Horses.jpg | page: https://www.cmlf.com/blog/ocean-city-maryland-things-to-do/
- s455.jpg 🏞️ 坎伯兰岛 Cumberland Island | query: Cumberland Island National Seashore wild horses beach Georgia | media: https://www.fodors.com/assets/destinations/613/horses-cumberland-island-the-coastal-isles-and-the-okefenokee-georgia-usa.jpg | page: https://www.fodors.com/world/north-america/usa/georgia/the-coastal-isles-and-the-okefenokee
- s456.jpg 🏞️ 卡纳维拉尔海岸 Canaveral | query: Canaveral National Seashore Florida beach | media: https://floridatodo.com/wp-content/uploads/2026/08/venue-photo-1-8.jpg | page: https://floridatodo.com/canaveral-national-seashore-a-complete-guide-for-orlando-visitors/
- s457.jpg 🏞️ 海湾群岛 Gulf Islands | query: Gulf Islands National Seashore Florida white sand beach | media: https://tripmemos.com/wp-content/uploads/2024/06/Peaceful-View-At-The-Gulf-Islands-National-Seashore-Florida.jpg | page: https://tripmemos.com/gulf-islands-national-seashore/
- s458.jpg 🏞️ 睡熊沙丘 Sleeping Bear Dunes | query: Sleeping Bear Dunes National Lakeshore Michigan | media: https://www.americasstateparks.org/wp-content/uploads/sleeping-bear-header.webp | page: https://www.americasstateparks.org/category/state-park-info/
- s459.jpg 🏞️ 彩岩湖岸 Pictured Rocks | query: Pictured Rocks National Lakeshore Michigan cliffs | media: https://roadtripowl.com/wp-content/uploads/2024/12/1089px-Pictured_Rocks_National_Lakeshore_Michigan4.jpg | page: https://roadtripowl.com/listing/pictured-rocks-national-lakeshore/
- s460.jpg 🏞️ 使徒群岛 Apostle Islands | query: Apostle Islands National Lakeshore sea caves Wisconsin | media: https://bayfieldkayak.com/wp-content/uploads/2024/04/DSC2963.jpg | page: https://bayfieldkayak.com/
- s461.jpg 🏞️ 大南叉 Big South Fork | query: Big South Fork National River Recreation Area Kentucky arch | media: https://www.nps.gov/biso/learn/news/images/TNL2.jpg | page: https://www.nps.gov/biso/learn/news/big-south-fork-nrra-to-celebrate-great-american-outdoors-act.htm
- s462.jpg 🏞️ 上特拉华河 Upper Delaware | query: Upper Delaware Scenic Recreational River New York | media: https://npplan.com/wp-content/uploads/2023/07/Upper-Delaware-River-031-820x300.jpg | page: https://npplan.com/upper-delaware-scenic-and-recreational-river/
- s463.jpg 🏞️ 圣克罗伊河 Saint Croix | query: Saint Croix National Scenic Riverway Minnesota | media: https://a-z-animals.com/media/2022/04/saint-croix-national-scenic-riverway-picture-id586204348-1024x614.jpg | page: https://a-z-animals.com/blog/discover-the-6-best-national-parks-in-minnesota/
- s464.jpg 🏞️ 高利河 Gauley River | query: Gauley River National Recreation Area West Virginia rafting | media: https://assets.milestoneinternet.com/cdn-cgi/image/f=auto/aramark-parent/adventures-on-the-gorge/site-images/whitewater-rafting/lower-gauley-8.jpg?width=1000&height=667 | page: https://www.adventuresonthegorge.com/gauley-river-rafting-package-x-wv-tourism
- s465.jpg 🏞️ 新门户 Gateway 国家游憩区 | query: Gateway National Recreation Area Sandy Hook lighthouse | media: https://www.explore.com/img/gallery/new-jerseys-former-army-base-is-now-part-of-a-vast-recreation-area-with-a-scenic-lighthouse/experiencing-history-at-fort-hancock-1791413805.webp | page: https://Www.Explore.com/2280760/fort-hancock-gateway-national-recreation-area-new-jersey-former-army-base-scenic-lighthouse/
- s466.jpg 🏞️ 查塔胡奇河 Chattahoochee River | query: Chattahoochee River National Recreation Area Georgia | media: https://www.encoreparkamphitheatre.com/wp-content/uploads/2024/11/ChattahoocheeRiverNationalRecreationArea.webp | page: https://www.encoreparkamphitheatre.com/plan-your-trip/
- s467.jpg 🏞️ 波士顿港群岛 Boston Harbor Islands | query: Boston Harbor Islands National Recreation Area | media: https://d6qyz3em3b312.cloudfront.net/upload/images/media/2019/12/18/shutterstock_1210615045.2048x1024.jpg | page: https://tripbucket.com/dreams/dream/adopt-beignet/
- s468.jpg 🏞️ 奥贝德河 Obed River | query: Obed Wild Scenic River Tennessee bluffs | media: https://www.islands.com/img/gallery/this-wild-scenic-river-running-through-tennessee-is-an-outdoor-haven-to-paddle-fish-and-camp/intro-1753460545.jpg | page: https://www.islands.com/1925371/obed-wild-scenic-river-tennessee-haven-paddling-fishing-camping/
- s469.jpg 🏞️ 蓝石河 Bluestone River | query: Bluestone National Scenic River West Virginia | media: https://wvtourism.com/wp-content/uploads/2020/06/BluestoneWMA-0866-1-1.jpg | page: https://wvtourism.com/bluestone-national-scenic-river/
- s470.jpg 🏜️ 波浪谷 The Wave | query: The Wave Arizona Coyote Buttes sandstone | media: https://travelawaits.com/wp-content/uploads/2021/04/the-wave-in-coyote-buttes-ar656da4.jpg | page: https://www.travelawaits.com/2559924/how-to-visit-the-wave-arizona/
- s471.jpg 🏜️ 大峡谷 Rim to Rim 穿越 | query: Grand Canyon Rim to Rim North Kaibab Trail | media: https://lirp.cdn-website.com/187bdbcb/dms3rep/multi/opt/north_kaibab_rim_to_rim_1%282%29-1920w.jpg | page: https://www.fsguides.com/training-for-a-grand-canyon-hike
- s472.jpg 🏜️ 纳罗斯水道 The Narrows | query: The Narrows Zion National Park Virgin River | media: https://www.dirtinmyshoes.com/wp-content/uploads/2019/12/Zion-2019-The-Narrows-23.jpg | page: https://www.dirtinmyshoes.com/hiking-the-narrows-in-zion-national-park/4/
- s473.jpg 🏜️ 天使降临 Angels Landing | query: Angels Landing Zion National Park chains | media: https://www.visitutah.com/azure/cmsroot/visitutah/media/site-assets/three-season-photography/mighty-5/zion-2/zion_coop_jay_dash_photography-2.jpg | page: https://www.visitutah.com/places-to-go/southwestern
- s474.jpg 🏜️ 半圆顶 Half Dome | query: Half Dome Yosemite cables | media: https://theworldtravelguy.com/wp-content/uploads/2023/08/DSCF9488.jpg | page: https://theworldtravelguy.com/half-dome-deaths/
- s475.jpg 🏜️ 惠特尼峰 Mount Whitney | query: Mount Whitney Trail California summit | media: https://deshikesthru.com/wp-content/uploads/2022/06/img_20220608_200936_780.webp | page: https://deshikesthru.com/2022/06/19/pct-day-46-sierra-day-4-mount-whitney/
- s476.jpg 🏜️ 哈瓦苏瀑布 Havasu Falls | query: Havasu Falls Arizona turquoise waterfall | media: https://images.fineartamerica.com/images/artworkimages/medium/1/havasu-falls-2-alex-mironyuk.jpg | page: https://fineartamerica.com:443/featured/havasu-falls-2-alex-mironyuk.html?product=greeting-card
- s477.jpg 🏜️ 羚羊谷 Antelope Canyon | query: Antelope Canyon Arizona light beam | media: https://www.uponarriving.com/wp-content/uploads/2021/08/Upper-Antelope-Canyon-Light-Beam.jpg | page: https://www.uponarriving.com/antelope-canyon/
- s478.jpg 🏜️ 马蹄湾 Horseshoe Bend | query: Horseshoe Bend Arizona Colorado River | media: https://www.josephfiler.com/images/xl/Arizona-Horseshoe-Bend-2697.jpg | page: https://www.josephfiler.com/gallery/navajo-nation-landscape-photography/
- s479.jpg 🏜️ 精致拱门 Delicate Arch | query: Delicate Arch Arches National Park sunset | media: https://ohtheplaceswesee.com/wp-content/uploads/2025/11/Delicate-Arch-at-Sunset.jpg | page: https://lustsnap.com/look/daytime-fairlight-arch
- s480.jpg 🏜️ 火炉迷宫 Fiery Furnace | query: Fiery Furnace Arches National Park | media: https://images.fineartamerica.com/images/artworkimages/medium/3/fiery-furnace-formation-arches-nat-pk-ut-craig-daugherty.jpg | page: https://fineartamerica.com/featured/fiery-furnace-formation-arches-nat-pk-ut-craig-daugherty.html?product=adult-tshirt
- s481.jpg 🏜️ 鹿皮峡谷 Buckskin Gulch | query: Buckskin Gulch slot canyon Utah | media: https://images.squarespace-cdn.com/content/v1/5346a846e4b0101b157468cf/1508189395438-3XYHVGR8BHT6CIYRAWYP/ke17ZwdGBToddI8pDm48kFWxnDtCdRm2WA9rXcwtIYR7gQa3H78H3Y0txjaiv_0fDoOvxcdMmMKkDsyUqMSsMWxHk725yiiHCCLfrh8O1z5QPOohDIaIeljMHgDF5CVlOqpeNLcJ80NK65_fV7S1UcTSrQkGwCGRqSxozz07hWZrYGYYH8sg4qn8Lpf9k1pYMHPsat2_S1jaQY3SwdyaXg/DSC01985.jpg | page: https://kinderbilder.download/buckskin-gulch/
- s482.jpg 🏜️ 白口袋 White Pocket | query: White Pocket Arizona Vermilion Cliffs | media: https://traveladdicts.net/wp-content/uploads/2018/10/Vermilion-Cliffs-National-Monument-White-Pocket-Arizona-16.jpg | page: https://traveladdicts.net/arizona-white-pocket-vermilion-cliffs-national-monument/
- s483.jpg 🏜️ 布莱斯女王花园环线 | query: Bryce Canyon Queens Garden Navajo Loop hoodoos | media: https://travelingfoundlove.com/wp-content/uploads/2021/01/Best-Hikes-2.jpg | page: https://www.travelingfoundlove.com/bryce-canyon-hikes/
- s484.jpg 🏔️ 大提顿瀑布峡谷 Cascade Canyon | query: Cascade Canyon Grand Teton National Park | media: https://www.islands.com/img/gallery/unwritten-rules-you-should-know-before-visiting-jackson-hole/avoid-famous-places-during-peak-times-1790938012.jpg | page: https://www.islands.com/2277222/unwritten-rules-know-before-visiting-jackson-hole/
- s485.jpg 🏔️ 冰川公园 Highline Trail | query: Highline Trail Glacier National Park Garden Wall | media: https://www.earthtrekkers.com/wp-content/uploads/2019/08/Highline-Trail-in-August.jpg.webp | page: https://www.earthtrekkers.com/highline-trail-hike-logan-pass-to-the-loop-glacier/
- s486.jpg 🏔️ 格林内尔冰川 Grinnell Glacier | query: Grinnell Glacier Trail Glacier National Park lake | media: https://www.travelcaffeine.com/wp-content/uploads/2017/08/grinnell-glacier-trail-glacier-national-park-montana-fisheye-water.jpg | page: https://www.travelcaffeine.com/hiking-grinnell-glacier-trail-in-glacier-national-park/
- s487.jpg 🏔️ 马龙铃铛四山口环线 Four Pass Loop | query: Maroon Bells Four Pass Loop Colorado | media: https://thenextsummit.org/wp-content/uploads/elementor/thumbs/four-pass-loop-trail-maroon-bells-snowmass-wilderness-rxrkgx743t0vzesbeutcznv6tdh6apr3amejcu3d68.webp | page: https://thenextsummit.org/colorado-public-lands-human-waste/
- s488.jpg 🏔️ 朗斯峰 Longs Peak | query: Longs Peak Keyhole Route Colorado | media: https://summitborn.com/wp-content/uploads/20200808-AdobeStock_423868923-1024x576.jpg | page: https://summitborn.com/longs-peak-keyhole-route-scrambling-guide/
- s489.jpg 🏔️ 天空池 Sky Pond | query: Sky Pond Rocky Mountain National Park | media: https://uprootedtraveler.com/wp-content/uploads/sky-pond-hike-sky-pond-trail-sky-pond-rocky-mountain-national-park-177324.jpg | page: https://uprootedtraveler.com/sky-pond-hike/
- s490.jpg 🌲 优胜美地 Mist Trail | query: Mist Trail Vernal Fall Yosemite | media: https://cdn.myyosemitepark.com/wp-content/uploads/2015/05/yt-mist-trail-vernal-fall_dollar_680.jpg?width=3840&auto=webp&quality=75&fit=cover | page: https://www.myyosemitepark.com/things-to-do/hiking-trails/mist-trail?scope=anon
- s491.jpg 🌲 云之巅 Clouds Rest | query: Clouds Rest Yosemite Half Dome view | media: https://www.yosemite.com/wp-content/uploads/2023/07/hiker-on-clouds-rest-1035x930-shutterstock_1051324172-768x690.jpg | page: https://www.yosemite.com/itineraries/thrill-quest-five-days-of-outdoor-adventure-travel-in-yosemite-mariposa/
- s492.jpg 🌲 霍河雨林 Hoh Rain Forest | query: Hoh Rain Forest Olympic National Park moss | media: https://images.fineartamerica.com/images/artworkimages/medium/2/hall-of-mosses-hoh-rainforest-olympic-national-park-washington-usa-konrad-wothe.jpg | page: http://artshop.imageprofessionals.com/featured/hall-of-mosses-hoh-rainforest-olympic-national-park-washington-usa-konrad-wothe.html?product=puzzle
- s493.jpg 🏔️ 雷尼尔 Skyline Trail | query: Skyline Trail Mount Rainier Paradise wildflowers | media: https://www.dangtravelers.com/wp-content/uploads/2016/08/Skyline-Loop-Trail-12.jpg | page: https://www.dangtravelers.com/mount-rainier-national-park-skyline-trail/
- s494.jpg 🏔️ 瀑布山口 Cascade Pass | query: Cascade Pass North Cascades National Park | media: https://scottmundo.com/img/entries/1261/Usa-North-Cascades-National-Park-Cascade-Pass-Sahale-Arm-Trail-Sahale-Arm-Clearing.jpg | page: https://scottmundo.com/photos/Usa-North-Cascades-National-Park-Cascade-Pass-Sahale-Arm-Trail-Sahale-Arm-Clearing/7351
- s495.jpg 🌊 阿卡迪亚蜂巢岩 Beehive Trail | query: Beehive Trail Acadia National Park Sand Beach | media: https://img1.wsimg.com/isteam/ip/f4eb9445-0545-4a49-8c8e-4d4c0dbff85d/IMG_4653.jpg/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=w:1280 | page: https://hubbellhikes.com/blog/f/beehive-trail-loop-%7C-acadia-national-park-me
- s496.jpg ⛰️ 老拉格山 Old Rag | query: Old Rag Mountain Shenandoah rock scramble | media: https://meadowfolk.top/images/guides/oldrag-scramble.webp | page: https://meadowfolk.top/us-mountain-getaways/old-rag-mountain/
- s497.jpg ⛰️ 明矾洞 Alum Cave | query: Alum Cave Trail Great Smoky Mountains | media: https://hikinginthesmokymountains.com/media/669b440ae4c0aee819d452cd/original.webp | page: https://hikinginthesmokymountains.com/blog/short-smoky-mountain-hikes-for-couples/
- s498.jpg 🌺 卡拉劳步道 Kalalau Trail | query: Kalalau Trail Na Pali Coast Kauai | media: https://hawaiibulletin.com/wp-content/uploads/2026/12/kalalau-00-featured.webp | page: https://hawaiibulletin.com/kalalau-trail-permit/
- s499.jpg 🌺 哈雷阿卡拉滑沙道 Sliding Sands | query: Sliding Sands Trail Haleakala crater | media: https://cdn.shortpixel.ai/client/q_lossy,ret_img,w_1280/https://www.travel-experience-live.com/wp-content/uploads/2019/11/Hiker-on-Sliding-Sands-Trail-in-Haleakala-Crater-Maui-Hawaii.jpg | page: https://campusvirtual.u-sanjose.com/fuckboy731/haleakala-images/
- s500.jpg 🌺 基拉韦厄火山口 Kilauea Iki | query: Kilauea Iki Trail Hawaii Volcanoes crater | media: https://myalohatrip.com/wp-content/uploads/2025/05/Crater-Floor-on-Kilauea-Iki-Trail-in-Hawaii-Volcanoes-National-Park-Big-Island-4.jpg | page: https://tf20.thefoldline.com/900-everyday-prayers-ideas-in-2025-everyday-prayers-prayers/
- s501.jpg 🧊 哈丁冰原 Harding Icefield | query: Harding Icefield Trail Exit Glacier Alaska | media: https://vacationgetawaysus.com/images/exit-glacier-and-harding-icefield-trail-guide-featured.webp | page: https://vacationgetawaysus.com/exit-glacier-and-harding-icefield-trail-guide/
- s502.jpg 💦 马特诺玛瀑布 Multnomah Falls | query: Multnomah Falls Oregon bridge | media: https://engpostnow.com/wp-content/uploads/2026/11/multnomah-falls-oregon-hidden-gem-guide.jpg | page: https://engpostnow.com/multnomah-falls-oregon-hidden-gem-guide/
- s503.jpg 💦 优胜美地瀑布 Yosemite Falls | query: Yosemite Falls waterfall valley | media: https://madera.objects.liquidweb.services/photos/20359-yosemite-may-yosemite-falls-waterfalls-cooks-meadow-spring-2023-1200x800.jpg | page: https://www.yosemitethisyear.com/yosemite-national-park
- s504.jpg 💦 肖肖尼瀑布 Shoshone Falls | query: Shoshone Falls Idaho Snake River | media: https://exhaustnotes.us/blog/wp-content/uploads/2024/06/20240623_5030-600-1.jpg | page: https://exhaustnotes.us/blog/index.php/2024/08/
- s505.jpg 💦 伯尼瀑布 Burney Falls | query: Burney Falls California McArthur | media: https://images.fineartamerica.com/images/artworkimages/medium/2/2-waterfall-mcarthur-burney-falls-memorial-state-park-california-tim-fitzharris.jpg | page: https://pixelsmerch.com/featured/2-waterfall-mcarthur-burney-falls-memorial-state-park-california-tim-fitzharris.html?product=adult-tshirt
- s506.jpg 💦 悬湖 Hanging Lake | query: Hanging Lake Colorado Glenwood turquoise | media: https://stavislost.com/images/photos/2016/57b66e43569c4.jpg | page: https://stavislost.com/region/grand-mesa-area/
- s507.jpg 💦 阿米卡洛拉瀑布 Amicalola Falls | query: Amicalola Falls Georgia waterfall | media: https://mainstreamadventures.com/wp-content/uploads/2023/10/Amicalola-Falls-Adventure-Lodge-Packages-Things-To-Do.jpg | page: https://mainstreamadventures.com/this-stunning-north-georgia-state-park-is-everything-you-could-imagine/
- s508.jpg 💦 卡明斯瀑布 Cummins Falls | query: Cummins Falls Tennessee waterfall swimming | media: https://pub-914f467f2aa4493eb491250fcc951590.r2.dev/waterfalls/5580/1.jpg | page: https://waterfallhikes.com/waterfalls/cummins-falls-near-dodson-branch-in-tn
- s509.jpg 💦 尼亚加拉瀑布 Niagara Falls | query: Niagara Falls American Falls Horseshoe | media: https://inspiration.triptogo.com/wp-content/uploads/2026/08/niagara-falls-hero-4-scaled.jpg | page: https://inspiration.triptogo.com/us/things-to-do-in-niagara-falls/
- s510.jpg 💦 大瀑布 Great Falls | query: Great Falls Park Potomac River Virginia | media: https://lets-see-america.com/wp-content/uploads/2018/07/Great-Falls-1-Web.jpg | page: https://lets-see-america.com/great-falls-park/
- s511.jpg 🏜️ 阿尔斯特罗姆角 Alstrom Point | query: Alstrom Point Lake Powell Utah overlook | media: https://images.imagerenderer.com/images/artworkimages/medium/3/alstrom-point-edgars-erglis.jpg | page: https://fineartamerica.com/featured/alstrom-point-edgars-erglis.html?product=pouch
- s512.jpg 🏜️ 格伦峡谷 Glen Canyon | query: Glen Canyon National Recreation Area Lake Powell Wahweap | media: https://www.roadtrippin.fr/image/album/800/arizona/lake-powell-039.jpg | page: https://www.roadtrippin.fr/photo/lake-powell-039
- s513.jpg 🏜️ 四角纪念碑 Four Corners Monument | query: Four Corners Monument Arizona Utah Colorado New Mexico | media: https://i1.wp.com/cameraandacanvas.com/wp-content/uploads/FourCorners36.jpg | page: https://cac.edu.ge/en/four-corners-locations.html
- s514.jpg 🏜️ 月亮观景点 Moonscape Overlook | query: Moonscape Overlook Hanksville Utah badlands | media: https://mindyonthemove.com/wp-content/uploads/2022/06/Moonscape-Overlook.jpg | page: https://www.google.cdn.bulkreefsupply.com/imgres?imgurl=https%3A%2F%2Fmindyonthemove.com%2Fwp-content%2Fuploads%2F2022%2F06%2FMoonscape-Overlook.jpg&imgrefurl=https%3A%2F%2Fmindyonthemove.com%2F2022%2F06%2F12%2Ftop-places-to-see-near-hanksville-utah%2F&h=5600&w=4480&tbnid=l6becEG0BxEOcM&q=Hanksville%2C+Utah&tbnh=150&tbnw=120&usg=AI4_-kTdAGG5e1Wds53EKcpw0hcBAug-2Q&vet=1&docid=3Cm9wq3AGiDXCM&hl=en&sa=X&ved=2ahUKEwitpr6AqY6KAxVx4MkDHQUJHRsQ9QF6BAgMEAg
- s515.jpg 🏜️ 绿河观景点 Green River Overlook | query: Green River Overlook Canyonlands Island in the Sky | media: https://kabshx6sz8c9hlny.caingram.com/Colorado/Arches_pix/Green_River_Overlook_3w.jpg | page: https://kabshx6sz8c9hlny.caingram.com/Colorado/Arches_htm/green_river_pc.htm
- s516.jpg ♨️ 第五水温泉 Fifth Water Hot Springs | query: Fifth Water Hot Springs Diamond Fork Utah | media: https://utahcountyhomes.blog/wp-content/uploads/2021/11/dsc_7592.jpg | page: http://utahcountyhomes.blog/2022/01/28/fifth-water-hot-springs-trail-hike/
- s517.jpg 🏜️ 光明天使 Bright Angel Trail | query: Bright Angel Trail Grand Canyon switchbacks | media: https://getgooutdoors.com/wp-content/uploads/2016/03/grand-canyon-07-1-1024x576.jpg | page: https://getgooutdoors.com/grand-canyon-rim-to-rim/
- s518.jpg 🏜️ 哈瓦苏派 Havasupai Trailhead | query: Havasupai Trailhead Hualapai Hilltop Arizona | media: https://www.readysetpto.com/wp-content/uploads/2021/01/d2e1db_730f73cca6c143339fa0eda7a6f9849d_mv2_d_4032_3024_s_4_2.jpg | page: https://www.readysetpto.com/your-complete-guide-to-havasupai-and-the-havasu-falls-hike/
- s519.jpg 🧗 酋长岩 El Capitan | query: El Capitan Yosemite Valley granite wall | media: https://www.mensjournal.com/.image/w_640,q_auto:good,c_fill,ar_16:9/MTk2MTM2NDMwMzExODQyOTYx/elcap1.jpg | page: https://www.mensjournal.com/travel/climber-emily-harrington-el-capitan-fall
- s520.jpg 🧊 冰川公园冰山湖 Iceberg Lake | query: Iceberg Lake Trail Glacier National Park | media: https://explorewithalec.com/wp-content/uploads/2024/02/iceberg-lake-hike861A1842-scaled.jpg | page: https://explorewithalec.com/iceberg-lake-hike/
- s521.jpg ♨️ Manby 温泉 Hot Springs | query: Manby Hot Springs Taos Rio Grande New Mexico | media: https://img.atlasobscura.com/ODbT3vIvkjHWYVDGjMx_3HHb0RSbRjynAxQoQe-ncQ4/rt:fit/w:1200/q:80/sm:1/scp:1/ar:1/aHR0cHM6Ly9hdGxh/cy1kZXYuczMuYW1h/em9uYXdzLmNvbS91/cGxvYWRzL3BsYWNl/X2ltYWdlcy9jZmRi/ZDI1Ny1lNzUyLTRl/MGQtODc1My02MjQ2/ZjM2ODk3NDdmYTFj/YjYyY2Q1OTk2YTkx/NzhfSU1HXzE3MzEu/anBn.jpg | page: https://www.atlasobscura.com/places/manby-hot-springs-new-mexico
- s522.jpg 🐉 龙嘴泉 Dragons Mouth Spring | query: Dragons Mouth Spring Yellowstone National Park | media: https://ghosty-production.s3.amazonaws.com/fotospot_spots/Dragons-Mouth-Spring-Fotospot_b9efca128063b45b6c4d148ca2da8755/large.jpg | page: https://fotospot.com/attractions/wyoming/dragons-mouth-spring
- s523.jpg ♨️ Granite 温泉池 Hot Springs Pool | query: Granite Hot Springs Pool Wyoming Bridger Teton | media: https://hotspringsmapped.com/ph/granite-hot-springs-wyoming-wy-l.webp | page: https://hotspringsmapped.com/spring/granite-hot-springs-wyoming-wy/
- s524.jpg ♨️ Sunbeam 温泉 Hot Springs | query: Sunbeam Hot Springs Stanley Idaho Salmon River | media: https://uprootedtraveler.com/wp-content/uploads/sunbeam-hot-springs-sunbeam-hot-spring-stanley-hot-springs-in-stanley-8.jpeg | page: https://uprootedtraveler.com/sunbeam-hot-springs/
- s525.jpg 🌲 白山国家森林 White Mountain | query: White Mountain National Forest New Hampshire Kancamagus | media: https://cdn11.bigcommerce.com/s-dv52c4a6iz/product_images/uploaded_images/kancamagus-highway.jpg | page: https://randpublishing.com/blog/kancamagus-highway-new-hampshire-guide/
- s526.jpg 🌲 绿山国家森林 Green Mountain | query: Green Mountain National Forest Vermont | media: https://listverse.com/wp-content/uploads/2022/02/green-mountain-national-forest-vermont.jpg | page: https://listverse.com/leisure-travel/travel/page/8/
- s527.jpg 🌲 阿勒格尼国家森林 Allegheny | query: Allegheny National Forest Pennsylvania Kinzua | media: https://whereandwhen.com/wp-content/uploads/2024/04/KinzuaBridge-sun-horizon-scaled.jpg | page: http://whereandwhen.com/preferred-destinations/allegheny-national-forest-region-kinzua-sky-walk/
- s528.jpg 🌲 乔治华盛顿国家森林 | query: George Washington National Forest Virginia Shenandoah | media: https://peakvisor.com/img/news/George-Washington-National-Forest2.jpg | page: https://peakvisor.com/park/george-washington-national-forest.html
- s529.jpg 🌲 杰斐逊国家森林 Jefferson | query: Jefferson National Forest Virginia McAfee Knob | media: https://stavislost.com/images/photos/2017/5914d526a708b.jpg | page: https://stavislost.com/hikes/trail/mcafee-knob-loop/
- s530.jpg 🌲 皮斯加国家森林 Pisgah | query: Pisgah National Forest North Carolina Looking Glass Falls | media: https://d36tnp772eyphs.cloudfront.net/blogs/1/2019/01/The-Looking-Glass-Falls-in-the-Pisgah-National-Forest-in-North-Carolina.jpg | page: https://www.postcard.inc/@cntraveler/p/gv2eXYcYZNv/pisgah-national-forest
- s531.jpg 🌲 南塔哈拉国家森林 Nantahala | query: Nantahala National Forest North Carolina gorge | media: https://i.pinimg.com/originals/e0/92/e5/e092e50408e91b82c46f96a0718c85fa.jpg | page: https://picmasa.com/explore/nantahala-waterfall
- s532.jpg 🌲 切罗基国家森林 Cherokee | query: Cherokee National Forest Tennessee Watauga Lake | media: https://www.worldatlas.com/r/w768/upload/17/a6/1a/shutterstock-212502445.jpg | page: https://www.worldatlas.com/forests/the-best-national-forests-in-the-southern-appalachians.html
- s533.jpg 🌲 丹尼尔布恩国家森林 | query: Daniel Boone National Forest Kentucky Red River Gorge | media: https://thenatureseeker.com/wp-content/uploads/2019/04/red-river-gorge-daniel-boone-national-forest-new-05.jpg | page: https://thenatureseeker.com/5-things-you-need-to-do-in-daniel-boone-national-forest/
- s534.jpg 🌲 奥扎克国家森林 Ozark | query: Ozark National Forest Arkansas Hawksbill Crag | media: https://travlinphoto.com/wp-content/uploads/2021/11/TravLinPhoto_Ponca_HawksbillCragAutumnView-1400x934.jpg | page: https://travlinphoto.com/tag/ponca/
- s535.jpg 🌲 怀特河国家森林 White River | query: White River National Forest Colorado Maroon Bells | media: https://www.worldatlas.com/r/w768/upload/e7/e6/d1/shutterstock-1819475864.jpg | page: https://www.worldatlas.com/forests/the-national-forests-with-the-most-hunters.html
- s536.jpg 🌲 派克国家森林 Pike | query: Pike National Forest Colorado Pikes Peak | media: https://www.visitcos.com/imager/cmsimages/790306/pikes_peak-summer_91852798b59be8b28fc00edfe4aec23a.jpg | page: https://www.visitcos.com/blog/pike-national-forest/
- s537.jpg 🌲 圣胡安国家森林 San Juan | query: San Juan National Forest Colorado Durango | media: https://www.theworldwasherefirst.com/wp-content/uploads/2021/09/Views-in-San-Juan-National-Forest.jpg | page: https://www.theworldwasherefirst.com/denver-to-durango-drive/
- s538.jpg 🌲 迪克西国家森林 Dixie | query: Dixie National Forest Utah Red Canyon | media: https://www.danitadelimontprints.com/p/467/red-canyon-area-dixie-national-forest-utah-39860432.jpg.webp | page: https://www.danitadelimontprints.com/new-images-october-2024/red-canyon-area-dixie-national-forest-utah-39860432.html
- s539.jpg 🌲 曼蒂国家森林 Manti-La Sal | query: Manti La Sal National Forest Utah | media: https://travel.com/wp-content/uploads/2026/06/Manti-La-Sal-National-Forest-mountain-peaks-rising-above-alpine-forests-in-southeastern-Utah.webp | page: https://travel.com/regions/north-america/united-states/utah/manti-la-sal-national-forest-utah-best-things-to-do-top-picks/
- s540.jpg 🌲 科科尼诺国家森林 Coconino | query: Coconino National Forest Arizona Sedona Oak Creek | media: https://cdn.lazytrips.com/photos/4b/9c/4b9c4519e9c8a1c3517e6b99340964a4-kb.webp | page: https://amordemascotas.online/jaunt/usa-road-trip-la-to-new-york
- s541.jpg 🌲 汤托国家森林 Tonto | query: Tonto National Forest Arizona Saguaro Lake | media: https://www.myglobalviewpoint.com/wp-content/uploads/2023/09/Saguaro-Lake.jpg | page: https://www.myglobalviewpoint.com/best-lakes-in-arizona/
- s542.jpg 🌲 吉拉国家森林 Gila | query: Gila National Forest New Mexico cliff dwellings | media: https://discoverparksandwildlife.com/wp-content/uploads/2025/03/Gila-Cliff-Dwellings-National-Monument-_s_.jpg | page: https://discoverparksandwildlife.com/national-treasures-in-new-mexico/
- s543.jpg 🌲 卡森国家森林 Carson | query: Wheeler Peak Taos New Mexico mountain lake | media: https://img.myloview.com/murals/mountains-and-reflection-at-wheeler-lake-in-taos-700-85778110.jpg | page: https://myloview.com/wall-mural-mountains-and-reflection-at-wheeler-lake-in-taos-no-51CDEBE
- s544.jpg 🌲 布里杰提顿国家森林 | query: Bridger Teton National Forest Wyoming Granite Hot Springs | media: https://assets.benable.com/rec_object_photos/21620749/full_size/1f896ad274b8dae38820.jpeg | page: https://o.benable.com/KYMRECCOMENDS/grand-teton-national-park-must-see
- s545.jpg 🌲 肖肖尼国家森林 Shoshone | query: Shoshone National Forest Wyoming Beartooth | media: https://assets.simpleviewinc.com/simpleview/image/upload/c_fit,w_800,h_600/crm/parkcountywy/2022_BeartoothHWY_Landscapes0004_Sukle_67F81C64-5056-A36A-0B14C9EC77A30AD1-67f803135056a36_67f823bb-5056-a36a-0b1ea7c20aae5ead.jpg | page: https://www.codyyellowstone.org/activities/shoshone-national-forest/
- s546.jpg 🌲 弗拉特黑德国家森林 Flathead | query: Flathead National Forest Montana Jewel Basin | media: https://tourlandmarks.com/photos/d033ba48c3814a86f8a7802562f2bcd5.jpg | page: https://tourlandmarks.com/landmarks-flathead-national-forest_kalispell
- s547.jpg 🌲 吉福德平肖国家森林 | query: Gifford Pinchot National Forest Washington Mount St Helens | media: https://pbs.twimg.com/media/F0sf9kyakAAzOr0.jpg | page: https://xstalk.com/search/%23GiffordPinchotNationalForest
- s548.jpg 🌲 威拉米特国家森林 Willamette | query: Willamette National Forest Oregon McKenzie River | media: https://cdn11.bigcommerce.com/s-yzgoj/images/stencil/1280x1280/products/2682368/5696133/apii44u5a__90137.1625561916.jpg?c=2 | page: https://www.posterazzi.com/usa-oregon-willamette-national-forest-south-fork-of-the-mckenzie-river-with-coltsfoot-in-spring-poster-print-by-john-barger-item-varpddus38jba0231/
- s549.jpg 🌲 德舒特国家森林 Deschutes | query: Deschutes National Forest Oregon Bend Smith Rock | media: https://www.thewanderingqueen.com/wp-content/uploads/2024/05/Where-to-Stay-in-Bend-Oregon-2.jpg | page: https://www.thewanderingqueen.com/where-to-stay-in-bend-oregon/
- s550.jpg 🌲 因约国家森林 Inyo | query: Inyo National Forest California Bishop bristlecone | media: https://sierrarecmagazine.com/wp-content/uploads/2023/12/ancient-bristle-come-tree-1-1490x839.png | page: https://sierrarecmagazine.com/discover-the-eastern-sierra/californias-ancient-bristlecone-pine-forest/
- s551.jpg 🌲 塞拉国家森林 Sierra | query: Bass Lake California Sierra National Forest | media: https://www.solitudevacationproperties.com/uploads/6/6/0/4/66044695/bass-lake_orig.jpg | page: https://www.solitudevacationproperties.com/yosemite-a-frame.html
- s552.jpg 🌲 斯坦尼斯劳斯国家森林 | query: Stanislaus National Forest California Pinecrest Lake | media: https://indigobuzz.fr/wp-content/uploads/2025/04/1744053295_203_La-foret-nationale-de-Stanislaus-en-Californie-abrite-ce-lac.jpg | page: https://indigobuzz.fr/2025/04/la-foret-nationale-de-stanislaus-en-californie-abrite-ce-lac-sous-estime-qui-rivalise-avec-tahoe.html
- s553.jpg 🌲 汤加斯国家森林 Tongass | query: Tongass National Forest Alaska Mendenhall Glacier | media: https://d3f9k0n15ckvhe.cloudfront.net/wp-content/uploads/2012/07/Mendenhall-Glacier-in-Tongass.jpg | page: https://www.americanforests.org/article/transition-for-tongass/
- s554.jpg 🌲 楚加奇国家森林 Chugach | query: Chugach National Forest Alaska Kenai | media: https://p4.wallpaperbetter.com/wallpaper/288/873/66/kenai-mountains-trees-thick-snow-chugach-national-forest-alaska-usa-wallpaper-preview.jpg | page: https://www.wallpaperbetter.com/de/hd-wallpaper-pexyg
- s555.jpg 🏔️ 特柳赖德登山口 Telluride Trailhead | query: Bridal Veil Falls Telluride Colorado | media: https://ryderwalker.com/wp-content/uploads/2025/06/bridal-veil-falls.jpg | page: https://ryderwalker.com/blog/why-we-love-hiking-in-telluride/
- s556.jpg 🏔️ 德纳里峰 Denali | query: Denali Alaska mountain | media: https://images.imagerenderer.com/images/artworkimages/medium/2/1-mount-mckinley-denali-np-alaska-bernd-rommelt.jpg | page: https://wonderlandpuzzles.com/featured/1-mount-mckinley-denali-np-alaska-bernd-rommelt.html?product=puzzle
- s557.jpg 🏔️ 洛根峰 Mount Logan | query: Mount Logan Canada Yukon | media: https://upload.wikimedia.org/wikipedia/commons/4/4a/Mount_Logan.jpg | page: https://www.wikidata.org/wiki/Q120306
- s558.jpg 🏔️ 奥里萨巴峰 Pico de Orizaba | query: Pico de Orizaba Mexico volcano | media: https://www.recorri2.com/wp-content/uploads/2019/11/Veracruz_Orizaba_Pico-de-Orizaba-web.jpg | page: https://www.recorri2.com/sin-categoria/visita-orizaba-veracruz
- s559.jpg 🏔️ 圣埃利亚斯峰 Mount Saint Elias | query: Mount Saint Elias Alaska | media: https://www.earthtrekkers.com/wp-content/uploads/2021/08/Mount-St-Elias.jpg.optimal.jpg | page: https://www.earthtrekkers.com/bagley-icefield-mount-st-elias-flightseeing-wrangell-st-elias/
- s560.jpg 🏔️ 波波卡特佩特峰 Popocatepetl | query: Popocatepetl volcano Mexico | media: https://www.mexicodesconocido.com.mx/sites/default/files/styles/adaptive/public/fichas-destino/izta-popo.jpg | page: https://Seonegativo.com/el-popocatepetl-y-el-iztaccihuatl.html
- s561.jpg 🏔️ 福拉克峰 Mount Foraker | query: Mount Foraker Alaska Denali | media: https://m.media-amazon.com/images/I/71jefYc89mL.jpg | page: https://www.desertcart.in/brand/foraker
- s562.jpg 🏔️ 伊斯塔西瓦特尔 Iztaccihuatl | query: Iztaccihuatl volcano Mexico | media: https://portaldelnorte.mx/wp-content/uploads/2024/01/Rescatan-a-excursionista-extraviado-en-el-volcan-Iztaccihuatl.jpg | page: https://portaldelnorte.mx/rescatan-a-excursionista-extraviado-en-el-volcan-iztaccihuatl/
- s563.jpg 🏔️ 卢卡尼亚峰 Mount Lucania | query: Mount Lucania Yukon Canada | media: https://summitborn.com/wp-content/uploads/mount-lucania-saint-elias-mountains.jpg | page: https://summitborn.com/mount-lucania-mountain-guide/
- s564.jpg 🏔️ 金峰 King Peak | query: King Peak Yukon Canada Saint Elias | media: https://img.goodfon.ru/wallpaper/big/5/58/badfon-mount-st-elias-kluane.webp | page: https://www.goodfon.ru/tags/kanada/index-64.html
- s565.jpg 🏔️ 博纳峰 Mount Bona | query: Mount Bona Alaska Saint Elias | media: https://www.inalto.org/storage/massimo/pois/2124/conversions/mount_bona_by-nc-nd2012_richard_droker-preview.webp | page: https://ipv6.inalto.org/tag/punti-di-interesse/alaska
- s566.jpg 🏔️ 布莱克本峰 Mount Blackburn | query: Mount Blackburn Alaska Wrangell | media: https://www.darkskyas.com/img/mount-blackburn/foto-3.webp | page: https://www.darkskyas.com/fr/place/mount-blackburn/
- s567.jpg 🏔️ 桑福德峰 Mount Sanford | query: Mount Sanford Alaska Wrangell | media: https://www.skolaiimages.com/images/xl/11_sep8315.jpg | page: https://www.skolaiimages.com/photo/mount-sanford-picture/
- s568.jpg 🏔️ 伍德峰 Mount Wood | query: Mount Wood Yukon Canada | media: https://images-sp.summitpost.org/tr:e-sharpen,e-contrast-1,fit-max,q-60,w-500/980504.JPG | page: https://www.summitpost.org/mount-wood/152108
- s569.jpg 🏔️ 温哥华峰 Mount Vancouver | query: Mount Vancouver Yukon Alaska | media: https://mountainfieldguide.com/wp-content/uploads/2024/01/Mount-Vancouver-in-Kluane-National-Park-Yukon-Canada.jpg | page: https://mountainfieldguide.com/mount-vancouver/
- s570.jpg 🏔️ 丘吉尔峰 Mount Churchill | query: Mount Churchill Alaska Saint Elias | media: https://summitborn.com/wp-content/uploads/20050926-1430261620-1024x685.jpg | page: https://summitborn.com/mount-churchill-mountain-guide/
- s571.jpg 🏔️ 费尔韦瑟峰 Mount Fairweather | query: Mount Fairweather Alaska Glacier Bay | media: https://images.fineartamerica.com/images/artworkimages/medium/3/margerie-glacier-with-mount-fairweather-kelley-king.jpg | page: https://fineartamerica.com/featured/margerie-glacier-with-mount-fairweather-kelley-king.html?product=bath-towel
- s572.jpg 🏔️ 哈伯德峰 Mount Hubbard | query: Mount Hubbard Alaska Yukon | media: https://www.montagna.tv/wp-content/uploads/2022/01/Monte-Hubbard-4.557-mt-1024x682.jpg | page: https://www.montagna.tv/194084/lost-in-america-lincredibile-avventura-di-luigino-airoldi-dallalaska-allantartide/
- s573.jpg 🏔️ 熊峰 Mount Bear | query: Mount Bear Alaska Saint Elias | media: https://alaska.guide/media_library/imgs/med/Mount-Bear-Alaska-hbaqt39qll.jpg | page: https://alaska.guide/Mountain/Mount-Bear
- s574.jpg 🏔️ 亨特峰 Mount Hunter | query: Mount Hunter Alaska Denali | media: https://images.imagerenderer.com/images/artworkimages/medium/1/1m1325-mt-hunter-and-mt-denali-ed-cooper-photography.jpg | page: https://3-ed-cooper.pixels.com/featured/1m1325-mt-hunter-and-mt-denali-ed-cooper-photography.html?product=duvet-cover
- s575.jpg 🏔️ 惠特尼峰 Mount Whitney | query: Mount Whitney California Sierra Nevada | media: https://globalsummitguide.com/wp-content/uploads/2026/05/AdobeStock_303984589-scaled.jpeg | page: https://globalsummitguide.com/2027-us-trail-permit-lotteries-pct-whitney-enchantments/
- s576.jpg 🏔️ 埃尔伯特峰 Mount Elbert | query: Mount Elbert Colorado highest | media: https://www.14ers.com/images/peaks/10001.jpg?date=202610201548 | page: https://www.14ers.com/peaks/10001/mount-elbert
- s577.jpg 🏔️ 马西夫峰 Mount Massive | query: Mount Massive Colorado Leadville | media: https://www.uncovercolorado.com/wp-content/uploads/2021/05/Mount-Massive-Co.jpg | page: https://www.uncovercolorado.com/activities/mount-massive/
- s578.jpg 🏔️ 哈佛峰 Mount Harvard | query: Mount Harvard Colorado Collegiate Peaks | media: https://summitborn.com/wp-content/uploads/20170715-AdobeStock_1746158759.jpg | page: https://summitborn.com/mount-harvard-mountain-guide/
- s579.jpg 🏔️ 雷尼尔峰 Mount Rainier | query: Mount Rainier Washington | media: https://www.rcquinn.com/wp-content/uploads/2023/08/xDSC_6268-Mount-Rainier%C2%A9rcquinn.jpg | page: https://www.rcquinn.com/photographers-assignment-mount-rainier/
- s580.jpg 🏔️ 布兰卡峰 Blanca Peak | query: Blanca Peak Colorado Sangre de Cristo | media: https://www.mountainphotography.com/images/xl/20140623-Blanca-Peak-Dawn-2.jpg | page: https://www.mountainphotography.com/photo/blanca-peak-dawn-2/?search=june%2Ccolorado
- s581.jpg 🏔️ 拉普拉塔峰 La Plata Peak | query: La Plata Peak Colorado | media: https://adventr.co/wp-content/uploads/2017/08/36277507181_81c284d55e_b.jpg | page: https://adventr.co/2017/08/la-plata-peak/
- s582.jpg 🏔️ 昂康帕格里峰 Uncompahgre Peak | query: Uncompahgre Peak Colorado San Juan | media: https://lozrorwdtzvkyfywxnkv.supabase.co/storage/v1/object/public/mountain-images/r/1600x900/uncompahgre-peak-c87ff32425.jpg | page: https://yakapp.co/mountain/uncompahgre-peak
- s583.jpg 🏔️ 克雷斯通峰 Crestone Peak | query: Crestone Peak Colorado Sangre | media: https://globalsummitguide.com/wp-content/uploads/2026/04/AdobeStock_262299540-scaled.jpeg | page: https://globalsummitguide.com/mountains-crestone-peak-colorado-usa
- s584.jpg 🏔️ 林肯峰 Mount Lincoln | query: Mount Lincoln Colorado Mosquito Range | media: https://wikimedia-commons.fra1.cdn.digitaloceanspaces.com/SD/Mount_Lincoln_Colorado_July_2016.jpg | page: https://peakvisor.com/peak/mount-lincoln-asf41frc.html?yaw=0.00&
- s585.jpg 🏔️ 城堡峰 Castle Peak | query: Castle Peak Colorado Elk Mountains | media: https://www.thevirtualsherpa.com/wp-content/uploads/2017/07/castle-peak-conundrum-peak-drone-snowy-summit.jpg | page: https://www.thevirtualsherpa.com/castle-peak-conundrum-peak-14er-guide/
- s586.jpg 🏔️ 阿拉巴马最高峰 Cheaha Mountain | query: Cheaha Mountain Alabama highest point | media: https://davefaitlemonde.com/wp-content/uploads/2023/02/dsc01015.jpg | page: http://davefaitlemonde.com/2023/02/20/cheaha-mountain-part-1-alabama/
- s587.jpg 🏔️ 阿拉斯加最高峰 Denali | query: Denali Alaska | media: https://alaskatours.com/wp-content/uploads/2025/11/Denali-images-IStock-for-block-887x591.jpg | page: https://alaskatours.com/alaska-stories/denali-national-parks-many-hot-spots/
- s588.jpg 🏔️ 亚利桑那最高峰 Humphreys Peak | query: Humphreys Peak Arizona Flagstaff | media: https://www.islands.com/img/gallery/just-outside-flagstaff-is-a-high-altitude-forest-with-lava-fields-icy-trails-and-stunning-summit-views/high-altitudes-and-volcanic-remnants-on-the-kachina-peaks-trails-1754650394.webp | page: https://www.islands.com/1934551/kachina-peaks-arizona-outside-flagstaff-high-altitude-forest-lava-fields-trails-stunning-views/
- s589.jpg 🏔️ 阿肯色最高峰 Magazine Mountain | query: Mount Magazine Arkansas | media: https://travel2next.com/wp-content/uploads/arkansas-landmarks-Mount-Magazine.jpg | page: https://travel2next.com/arkansas-monuments-landmarks/
- s590.jpg 🏔️ 加州最高峰 Mount Whitney | query: Mount Whitney California | media: https://globalsummitguide.com/wp-content/uploads/2026/05/AdobeStock_303984589-scaled.jpeg | page: https://globalsummitguide.com/2027-us-trail-permit-lotteries-pct-whitney-enchantments/
- s591.jpg 🏔️ 科罗拉多最高峰 Mount Elbert | query: Mount Elbert Colorado | media: https://www.14ers.com/images/peaks/10001.jpg?date=202610201548 | page: https://www.14ers.com/peaks/10001/mount-elbert
- s592.jpg 🏔️ 康涅狄格最高点 Mount Frissell | query: Mount Frissell Connecticut Massachusetts | media: https://d38bejsg13n3c9.cloudfront.net/images/trail-route-maps/26777/182424bda84027fb2c3d93ffea235961.webp | page: https://theoutdoorsapp.com/trails/mount-frissell-via-mount-frissell-trail
- s593.jpg 🏔️ 特拉华最高点 Ebright Azimuth | query: Ebright Azimuth Delaware highest point | media: https://quincykoetz.com/wp-content/uploads/2014/09/P91603711-1-1024x768.jpg | page: http://quincykoetz.com/2014/09/hiking-elbright-azimuth-delaware-state/
- s594.jpg 🏔️ 佛罗里达最高点 Britton Hill | query: Britton Hill Florida highest point | media: https://peakvisor.com/photo/SD/britton-hill-1.jpg | page: https://peakvisor.com/peak/britton-hill.html
- s595.jpg 🏔️ 佐治亚最高峰 Brasstown Bald | query: Brasstown Bald Georgia | media: https://u.realgeeks.media/callrickandrews/articles/DJI_0928-HDR.jpg | page: https://www.callrickandrews.com/blog/brasstown-bald-highest-point-georgia/
- s596.jpg 🏔️ 夏威夷最高峰 Mauna Kea | query: Mauna Kea Hawaii summit | media: https://hawaiibulletin.com/wp-content/uploads/2026/12/mauna-kea-00-featured.webp | page: https://hawaiibulletin.com/mauna-kea-summit-stargazing/
- s597.jpg 🏔️ 爱达荷最高峰 Borah Peak | query: Borah Peak Idaho | media: https://images.fineartamerica.com/images-medium-5/borah-peak-ed-cooper-photography.jpg | page: https://3-ed-cooper.pixels.com/featured/borah-peak-ed-cooper-photography.html?product=adult-tshirt
- s598.jpg 🏔️ 伊利诺伊最高点 Charles Mound | query: Charles Mound Illinois highest point | media: https://outdoorpilgrim.com/wp-content/uploads/2021/06/IMG_9431.jpeg | page: https://outdoorpilgrim.com/high-point-illinois/
- s599.jpg 🏔️ 印第安纳最高点 Hoosier Hill | query: Hoosier Hill Indiana highest point | media: https://res.cloudinary.com/simpleview/image/upload/v1651859588/clients/indiana/indianas_highpoint_elevation_1257_600x450_d1afa569-fe19-43cc-812e-fd05652b3517.jpg | page: https://visitindiana.in.gov/blog/post/hoosier-hill-indianas-highest-point/
- s600.jpg 🏔️ 艾奥瓦最高点 Hawkeye Point | query: Hawkeye Point Iowa highest point | media: https://wordpress-1562454-6114675.cloudwaysapps.com/wp-content/uploads/2023/06/Hawkeye-Point-Iowa-High-Point.jpg | page: http://quincykoetz.com/2023/06/hawkeye-point-1670ft-highest-point-in-iowa/
- s601.jpg 🏔️ 堪萨斯最高点 Mount Sunflower | query: Mount Sunflower Kansas highest point | media: https://s3-us-west-1.amazonaws.com/peakery-media/images/items/users/cache/9c9d69a8-9474-4949-a6f6-7558c6e159ab.jpeg.910x680_q95.jpg | page: https://peakery.com/mount-sunflower-kansas/
- s602.jpg 🏔️ 肯塔基最高峰 Black Mountain | query: Black Mountain Kentucky highest | media: https://umcimh.weebly.com/uploads/8/7/3/9/8739859/img-e1133.jpg | page: https://umcimh.weebly.com/ride-blog
- s603.jpg 🏔️ 路易斯安那最高点 Driskill Mountain | query: Driskill Mountain Louisiana highest | media: https://images.alltrails.com/eyJidWNrZXQiOiJhc3NldHMuYWxsdHJhaWxzLmNvbSIsImtleSI6InVwbG9hZHMvcGhvdG8vaW1hZ2UvMTM3NDQ1NjgzLzdjZWQ1YzRhNWE3MDRlMTI3MzZmYzNiYjc1ZDE5Mzg3LmpwZyIsImVkaXRzIjp7InRvRm9ybWF0IjoianBlZyIsInJlc2l6ZSI6eyJ3aWR0aCI6NTAwLCJoZWlnaHQiOjUwMCwiZml0IjoiaW5zaWRlIn0sInJvdGF0ZSI6bnVsbCwianBlZyI6eyJ0cmVsbGlzUXVhbnRpc2F0aW9uIjp0cnVlLCJvdmVyc2hvb3REZXJpbmdpbmciOnRydWUsIm9wdGltaXNlU2NhbnMiOnRydWUsInF1YW50aXNhdGlvblRhYmxlIjozfX19 | page: None
- s604.jpg 🏔️ 缅因最高峰 Katahdin | query: Mount Katahdin Maine Baxter | media: https://pinecoasthiking.com/wp-content/uploads/2023/04/Mount-Katahdin-1024x768.jpg | page: https://pinecoasthiking.com/best-hikes-at-baxter-state-park/
- s605.jpg 🏔️ 马里兰最高峰 Backbone Mountain | query: Backbone Mountain Maryland Hoye Crest | media: https://images-sp.summitpost.org/tr:e-sharpen,e-contrast-1,fit-max,q-60,w-1024/957254.jpg | page: https://www.summitpost.org/hp-hoye-crest-3360-ft/957254
- s606.jpg 🏔️ 马萨诸塞最高峰 Mount Greylock | query: Mount Greylock Massachusetts | media: https://silverlight.store/images/blog/best-hikes-in-massachusetts-a-journey-through-new-england-s-stunning-landscapes/mount-greylock-unsplash.jpg | page: https://silverlight.store/best-hikes-in-massachusetts-a-journey-through-new-england-s-stunning-landscapes
- s607.jpg 🏔️ 密歇根最高峰 Mount Arvon | query: Mount Arvon Michigan highest | media: https://s3-us-west-1.amazonaws.com/peakery-media/images/items/users/cache/cfe46d5d-61ae-4703-9ce6-86057e117914.jpeg.910x680_q95.jpg | page: https://peakery.com/mount-arvon-michigan/
- s608.jpg 🏔️ 明尼苏达最高峰 Eagle Mountain | query: Eagle Mountain Minnesota Boundary Waters | media: https://www.willhiteweb.com/state_highpoint/minnesota/eagle-mountain-map.jpg | page: http://www.willhiteweb.com/state_highpoint/minnesota/eagle_mountain_153.htm
- s609.jpg 🏔️ 密西西比最高点 Woodall Mountain | query: Woodall Mountain Mississippi highest | media: https://thetroverts.org/wp-content/uploads/2021/08/290CD3A7-EF26-4DFD-910A-0BAED5A2A1E1_1_105_c.jpeg | page: https://thetroverts.org/shp-ms-woodall-mountain/
- s610.jpg 🏔️ 密苏里最高峰 Taum Sauk Mountain | query: Taum Sauk Mountain Missouri | media: https://www.islands.com/img/gallery/forget-florida-retire-to-this-midwestern-escape-with-affordable-living-mountain-views-and-outdoor-fun/intro-1795083281.jpg | page: https://www.islands.com/2321487/iron-county-missouri-forget-florida-retire-midwestern-escape-affordable-living-mountain-views-outdoor-fun/
- s611.jpg 🏔️ 蒙大拿最高峰 Granite Peak | query: Granite Peak Montana Beartooth | media: https://roamingmontana.com/wp-content/uploads/2026/06/Golden-hour-over-alpine-mountains-1024x684.webp | page: https://roamingmontana.com/beartooth-mountains/
- s612.jpg 🏔️ 内布拉斯加最高点 Panorama Point | query: Panorama Point Nebraska highest | media: https://outdoorpilgrim.com/wp-content/uploads/2020/08/IMG_6336-scaled.jpg | page: https://outdoorpilgrim.com/high-point-nebraska/
- s613.jpg 🏔️ 内华达最高峰 Boundary Peak | query: Boundary Peak Nevada | media: https://www.reduxtraveler.com/resources/images/nevada/boundary-peak/2015-05-03_11_30_54_View_of_Boundary_Peak,_Nevada_from_about_12820_feet_on_the_ridgeline_to_the_northeast-1515.jpg | page: https://www.reduxtraveler.com/regions/southwest/nevada/boundary-peak
- s614.jpg 🏔️ 新罕布什尔最高峰 Mount Washington | query: Mount Washington New Hampshire summit | media: https://a-z-animals.com/media/2023/11/shutterstock-231671365-huge-licensed-scaled.jpg | page: https://a-z-animals.com/articles/how-tall-is-mount-washington-in-new-hampshire/
- s615.jpg 🏔️ 新泽西最高点 High Point | query: High Point New Jersey monument | media: https://thedigestonline.com/wp-content/uploads/2024/09/new-jerseys-highest-peak.jpg | page: https://thedigestonline.com/?e-page-2eb374f5=62&e-page-70ccd251=3&s=day+trip
- s616.jpg 🏔️ 新墨西哥最高峰 Wheeler Peak | query: Wheeler Peak New Mexico Taos | media: https://www.travelthewholeworld.com/wp-content/uploads/2026/09/New-Mexico-Wheeler-Peak-Summit-View.jpg | page: https://www.travelthewholeworld.com/traveling-new-mexico/wheeler-peak/
- s617.jpg 🏔️ 纽约最高峰 Mount Marcy | query: Mount Marcy New York Adirondacks | media: https://s39023.pcdn.co/wp-content/uploads/2023/01/Man-at-Mt-Marcy-summit.jpg.webp | page: https://wherearethosemorgans.com/hiking-mount-marcy-ny/
- s618.jpg 🏔️ 北卡最高峰 Mount Mitchell | query: Mount Mitchell North Carolina | media: https://i.pinimg.com/originals/55/c4/96/55c4965d17afeddfc2444253bdbc2a59.jpg | page: https://cutecamping.netlify.app/camping-in-nc-mountains/
- s619.jpg 🏔️ 北达科他最高点 White Butte | query: White Butte North Dakota highest | media: https://img.atlasobscura.com/vJIJRxri4h8XnrhID-r27hwUI0b0wHumA3Vn8qm3aNI/rt:fit/w:1200/q:80/sm:1/scp:1/ar:1/aHR0cHM6Ly9hdGxh/cy1kZXYuczMuYW1h/em9uYXdzLmNvbS91/cGxvYWRzL3BsYWNl/X2ltYWdlcy85ZjFh/MTY3YjE2NWE2ZDMw/NTJfMTAyNHB4LVdo/aXRlX2J1dHRlXygx/KS5KUEc.webp | page: https://www.atlasobscura.com/places/white-butte
- s620.jpg 🏔️ 俄亥俄最高点 Campbell Hill | query: Campbell Hill Ohio highest point | media: https://lh5.googleusercontent.com/p/AF1QipOFtHYJGx4FJpcf3tdxMTHcLaVpw4kR19Gjebp9 | page: https://shkolakyjan.info/p/highest-point-in-ohio-bellefontaine-43311
- s621.jpg 🏔️ 俄克拉荷马最高点 Black Mesa | query: Black Mesa Oklahoma highest point | media: https://lovecookadventure.com/wp-content/uploads/2025/12/img_0214-768x1024.jpg | page: https://lovecookadventure.com/black-mesa-oklahoma-37/
- s622.jpg 🏔️ 俄勒冈最高峰 Mount Hood | query: Mount Hood Oregon | media: https://qa.57hours.com/wp-content/uploads/2021/10/Mount-Hood-Oregon-Panorama-768x432.jpg | page: https://qa.57hours.com/review/backcountry-skiing-mt-hood/
- s623.jpg 🏔️ 宾州最高峰 Mount Davis | query: Mount Davis Pennsylvania highest | media: https://pabucketlist.com/wp-content/uploads/2023/06/Exploring-Mount-Davis-the-Highest-Point-in-Pennsylvania-Somerset-County.jpg | page: https://pabucketlist.com/exploring-mount-davis-the-highest-point-in-pennsylvania/
- s624.jpg 🏔️ 罗得岛最高点 Jerimoth Hill | query: Jerimoth Hill Rhode Island highest | media: https://www.ctmq.org/wordpress/wp-content/uploads/2007/07/IMG_5170.jpg | page: https://www.ctmq.org/1-we-begin/comment-page-1/
- s625.jpg 🏔️ 南卡最高峰 Sassafras Mountain | query: Sassafras Mountain South Carolina | media: https://dnr.sc.gov/assets/newsphotos/sassafrasmountain.jpg | page: https://www.dnr.sc.gov/spanish/news/2020/may/sassafras.php
- s626.jpg 🏔️ 南达科他最高峰 Black Elk Peak | query: Black Elk Peak South Dakota Harney | media: https://peakvisor.com/photo/Black-Elk-Peak-South-Dakota.jpg | page: https://peakvisor.com/en/news/national-summit-day.html
- s627.jpg 🏔️ 田纳西最高峰 Kuwohi | query: Kuwohi Clingmans Dome Tennessee Smoky | media: https://cdn.shopify.com/s/files/1/0583/2880/9623/files/66_b213935b-8811-4e08-af8e-e772608ef002_1024x1024.png?v=1737745080 | page: https://becausetees.com/blogs/articles/why-clingmans-dome-is-now-kuwohi
- s628.jpg 🏔️ 德州最高峰 Guadalupe Peak | query: Guadalupe Peak Texas | media: https://images.alltrails.com/eyJidWNrZXQiOiJhc3NldHMuYWxsdHJhaWxzLmNvbSIsImtleSI6InVwbG9hZHMvcGhvdG8vaW1hZ2UvMTM1NjAyNzU2LzYxYjczNmU2Yjc1NjVjZTliZjM3MmU3NTFkOGU4N2M2LmpwZyIsImVkaXRzIjp7InRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6IjEwODAiLCJoZWlnaHQiOiI3MDAiLCJmaXQiOiJjb3ZlciJ9LCJyb3RhdGUiOm51bGwsImpwZWciOnsidHJlbGxpc1F1YW50aXNhdGlvbiI6dHJ1ZSwib3ZlcnNob290RGVyaW5naW5nIjp0cnVlLCJvcHRpbWlzZVNjYW5zIjp0cnVlLCJxdWFudGlzYXRpb25UYWJsZSI6M319fQ== | page: None
- s629.jpg 🏔️ 犹他最高峰 Kings Peak | query: Kings Peak Utah Uinta | media: https://render.fineartamerica.com/images/images-profile-flow/400/images/artworkimages/mediumlarge/1/morning-light-on-kings-peak-james-zebrack.jpg | page: https://fineartamerica.com/profiles/james-zebrack/collections/utah+uinta+mountains
- s630.jpg 🏔️ 佛蒙特最高峰 Mount Mansfield | query: Mount Mansfield Vermont | media: https://www.adventuresportsnetwork.com/.image/w_3840,q_auto:good,c_limit/MjExNTQyNTIzMzYzOTkzNTc2/shutterstock_1883052385.jpg | page: https://www.adventuresportsnetwork.com/ski/vermonts-highest-peak-first-snow-season
- s631.jpg 🏔️ 弗吉尼亚最高峰 Mount Rogers | query: Mount Rogers Virginia Grayson Highlands | media: https://assets.benable.com/rec_object_photos/76829830/full_size/1a000350554ba86a4858.jpeg | page: https://benable.com/DarcyTroutmanPhotography/mt-rogers-backpack
- s632.jpg 🏔️ 华盛顿最高峰 Mount Rainier | query: Mount Rainier Washington | media: https://www.rcquinn.com/wp-content/uploads/2023/08/xDSC_6268-Mount-Rainier%C2%A9rcquinn.jpg | page: https://www.rcquinn.com/photographers-assignment-mount-rainier/
- s633.jpg 🏔️ 西弗吉尼亚最高峰 Spruce Knob | query: Spruce Knob West Virginia | media: https://images.fineartamerica.com/images/artworkimages/medium/3/snow-covered-spruce-knob-brandon-rexrode.jpg | page: https://pxpuzzles.com/featured/snow-covered-spruce-knob-brandon-rexrode.html?product=puzzle
- s634.jpg 🏔️ 威斯康星最高点 Timms Hill | query: Timms Hill Wisconsin highest point | media: https://summitchicks.com/wp-content/uploads/2016/08/WI3.jpg | page: http://summitchicks.com/wisconsin/
- s635.jpg 🏔️ 怀俄明最高峰 Gannett Peak | query: Gannett Peak Wyoming Wind River | media: https://www.travelthewholeworld.com/wp-content/uploads/2025/08/Wyoming-Gannett-Summit-View2-HDR.jpg | page: https://www.travelthewholeworld.com/traveling-wyoming/gannett-peak/

## 店招牌 logo（2026-12-23）
所有吃的店图标换成店自己的招牌 logo：image-search 按店名检索 logo/招牌，跨域预检后字节存入 client/src/assets/logos/（192px PNG），shop-logos.ts 映射店名。联系表逐批核对，错图用店名+storefront 重抓。来源逐条：
- l001.png Katz's 熟食店 | query: Katz's Delicatessen NYC logo | media: https://cdn.knoji.com/images/logo/katzsdelicatess.jpg?aspect=center&trim=true&flatten=true&width=500&height=250 | page: https://katzsdelicatess.knoji.com/promo-codes/
- l002.png Joe's Pizza | query: Joe's Pizza NYC logo | media: https://d28f3w0x9i80nq.cloudfront.net/restaurantImages/ce426268-1b90-4cc9-ad67-58cc7e7683c3/Joes_Pizza_Logo_LARGE.png | page: https://order.toasttab.com/online/joes-pizza-hollywood-6504-hollywood-boulevard
- l003.png Levain Bakery 网红曲奇 | query: Levain Bakery logo | media: https://www.sevenrooms.com/.h/download/encoded_gs_file:c3ItZGVmYXVsdC82NjliMDk2MTRkYWU0YTBhYTFmZmEyYTMwNDM3OGNjZS0yMDI2LTA5LTE3IDExOjM2OjQwLjI0OTU3MA== | page: None
- l004.png Dominique Ansel 可颂甜甜圈 | query: Dominique Ansel Bakery logo | media: https://cdn.tasteatlas.com/images/productmakers/180d7011-631b-4dad-8813-5a762227e5b9.png?m=facebook | page: None
- l005.png Magnolia Bakery | query: Magnolia Bakery restaurant logo | media: https://logowik.com/content/uploads/images/t_magnolia-bakery-new3460.jpg | page: https://logowik.com/most-search/bakery
- l006.png Carbone 意大利餐馆 | query: Carbone restaurant NYC logo | media: https://logopoppin.com/wp-content/uploads/2024/05/Carbone-Logo.webp | page: https://logopoppin.com/blog/restaurant-logos/
- l007.png Russ & Daughters | query: Russ & Daughters restaurant logo | media: https://d28f3w0x9i80nq.cloudfront.net/restaurantImages/9b086399-6277-4a05-8b13-5823ba0f0580/Toasttab%20Russ%20and%20Daughters%20Fish%20R%20logo%20mark%20-%20crop.png | page: https://order.toasttab.com/online/russanddaughters/item-water_1dc93b12-bcea-4649-b5b2-32be2f5e5831
- l008.png Prince Street Pizza | query: Prince Street Pizza restaurant logo | media: https://media.lafoodbank.org/wp-content/uploads/2023/04/27132101/prince-street-pizza.png | page: https://www.lafoodbank.org/events/a-million-reasons-2023/
- l009.png Shake Shack 麦迪逊广场店 | query: Shake Shack logo | media: https://www.samcofm.com/wp-content/themes/samco-fm-origin/assets/images/logos/logo-shake-shack.png | page: https://www.samcofm.com/
- l010.png 🌃 Manhatta 空中餐厅 | query: Manhatta restaurant NYC logo | media: https://images.getbento.com/accounts/1cf2b7830837af2c4dafd105dc16b240/media/images/2218497721HighResBlue.png | page: https://fwdgame.link/p9s0nm
- l011.png 🌃 Peak 空中餐厅 | query: Peak restaurant Hudson Yards logo | media: https://pcdil.com/assets/peak-logo-white-B6-py5CN.png | page: https://pcdil.com/
- l012.png Peter Luger 牛排馆 | query: Peter Luger Steak House logo | media: https://thumbnail.kolr.ai/3e9c163f-29cc-4814-8657-be7c23956092 | page: https://www.kolr.ai/influencer/eb31d154-5921-4be5-b47e-ba5dca80aaf6?lang=ja
- l013.png Di Fara 披萨 | query: Di Fara Pizza logo | media: https://www.maskay.com/logoscia/2026-11-15/difarapizzany-com.jpg | page: https://maskay.com/en/category/pizzerias/united-states?page=3
- l014.png 南华茶室 Nom Wah | query: Nom Wah Tea Parlor logo | media: https://zerocater.com/wp-content/uploads/2026/01/cdjen4sxvm8bejxe1yke.png | page: https://zerocater.com/catering/new-york/new-york-city/nom-wah/
- l015.png Le Bernardin | query: Le Bernardin restaurant logo | media: https://jobseekers.ph/assets/front/img/user/portfolios/1709692622.png | page: https://myprofile.ph/jarleneannalpajora/portfolio/business/46112
- l016.png ⭐⭐⭐ Per Se | query: Per Se restaurant logo | media: https://holasofia.net/img/logos/perse.webp | page: https://holasofia.net
- l017.png ⭐⭐⭐ Eleven Madison Park | query: Eleven Madison Park restaurant logo | media: https://cdn.prod.website-files.com/65bb0d838b57c5aa2c4a2b9d/65bba7b65a8c477e43c97e2e_5f9699dfe3964bddb4ff8a5d_QbAMbodpvKsv-PGoN89M52FxyEpk-9MJKj5igIiQuEdB2R2wKxIoCj19poI_1hOPtsjxErwr6TqkU9LalOwvc1pRN6K5n0UkHyPolakDkEDGQrOSRphnvvMw--WpntHXbGhM_eKs.png | page: https://blog.giftya.com/article/feeling-fancy-try-out-these-seven-michelin-star-restaurants-in-new-york-city-today
- l018.png ⭐⭐⭐ Jungsik 韩餐 | query: Jungsik restaurant logo | media: https://files.weble.net/campaign/data/1376703/thumb200_07b80155ffba8c5a5d80533501b2d19d.webp | page: https://www.moaspick.com/index.php/explore?tags=%EB%8F%84%EB%B4%89&sort=end
- l019.png ⭐⭐ Atomix 韩餐 | query: Atomix restaurant logo | media: https://atomixzurich.com/wp-content/themes/enfold-child/images/footer/ATOMIX-footer-logo-black.png | page: https://atomixzurich.com/
- l2020.png ⭐⭐ Jean-Georges | query: Jean-Georges restaurant logo | media: https://blog.looktour.net/bk/wp-content/uploads/2019/02/jean_g_10.jpg | page: https://blog.looktour.net/2012-2/
- l021.png ⭐⭐ The Modern | query: The Modern restaurant NYC logo | media: https://images.squarespace-cdn.com/content/v1/6a23f472cd2b024dde900d7a/8755512a-1930-45c6-8c3b-baf728485400/LOGO+FINAL-20.png | page: https://www.themodernreference.com
- l022.png ⭐⭐ Gabriel Kreuther | query: Gabriel Kreuther restaurant logo | media: https://images.squarespace-cdn.com/content/v1/5b81a4e59f8770d7938eeefb/1535230839463-FEZODVIF76I5EH8IELUW/iPaFaojETOqsZEhsNlig_gblogo.png?format=1500w | page: https://www.gknyc.com/cart
- l023.png ⭐⭐ Saga | query: Saga restaurant NYC logo | media: https://riserviprod.s3.amazonaws.com/restaurants/480/logo/logo-saga-final.png | page: https://widget.riservi.com/allies/restaurant-widget/saga-restaurant-cigar-club-R79
- l024.png ⭐⭐ Atera | query: Atera restaurant NYC logo | media: https://xsystemla.com/logos/products-logos/Atera-500x200.png | page: https://xsystemla.com/products
- l025.png 🍣 Sushi Nakazawa 寿司 | query: Sushi Nakazawa restaurant logo | media: https://mattsmenus-photos.tableup.com/assets/groups/e62f87d7-7b91-4da5-adbd-3a57ea1706a5/IMAGEURL/1768427716600_Sushi-Nakazawa-Logo-960-Black.png | page: https://www.sushinakazawa.com/los-angeles/gift-cards
- l026.png 🍣 Sugarfish 寿司 | query: Sugarfish restaurant logo | media: https://sugarfishsushi.com/wp-content/uploads/2019/09/2c_SFlogo_Ver_flushed.png | page: https://lumitra.io/company-intelligence/sugarfishsushi.com
- l027.png 🍣 Masa Omakase | query: Masa restaurant NYC logo | media: https://fnagzunksobyseolfaoi.supabase.co/storage/v1/object/public/company-avatars/MASA-LOGO-.png | page: https://eventcage.com/venue/masa-restaurant-518
- l028.png 🍣 Sushi Sho Omakase | query: Sushi Sho restaurant logo | media: https://d28f3w0x9i80nq.cloudfront.net/restaurantImages/ac0565f3-73a8-42d0-a691-1582a3eb8a4f/34fc3da0-ed01-4c30-92ce-33d18e2fdb5c.png | page: https://order.toasttab.com/online/sho-sushi-izakaya-6828-old-dominion-dr-unit-d
- l029.png 🍣 Sushi Noz Omakase | query: Sushi Noz restaurant logo | media: https://portalzumm.com.br/wp-content/uploads/2025/06/Sushi-Noz-_-Coluna-Neto-Costa-_-14-768x1024.jpg | page: https://portalzumm.com.br/sushi-noz-e-a-arte-do-omakase-de-nozomu-abe-no-coracao-de-manhattan/
- l030.png 🍣 Yoshino Omakase | query: Yoshino restaurant logo | media: https://img.lottehotel.com/cms/asset/2025/04/16/26515/img-logo-yoshino.png | page: https://www.lottehotel.com/saigon-hotel/vi/dining/restaurant-yoshino
- l031.png 🍣 Sushi Yasuda | query: Sushi Yasuda restaurant logo | media: https://yasuda.kz/assets/yasuda-logo.png | page: https://yasuda.kz/
- l032.png 🍣 Sushi Seki | query: Sushi Seki restaurant logo | media: https://worldsake.com/wp-content/uploads/2025/05/logo-restaurant-ny-mn-sushi-seki-01.jpg | page: https://worldsake.com/restaurants/
- l033.png 🍣 Kosaka Omakase | query: Kosaka restaurant logo | media: https://worldsake.com/wp-content/uploads/2025/05/logo-restaurant-ny-mn-maki-kosaka-01.jpg | page: https://worldsake.com/restaurants/
- l034.png 🍣 Shota Omakase | query: Shota restaurant logo | media: https://img-verda.wongnai.com/p/400x0/2019/12/16/f6468dfc30a14d479663356469b5a463.jpg | page: https://staging.wongnai.com/restaurants/473137SA-shota-japanese-restaurant-%E0%B8%AB%E0%B8%B2%E0%B8%94%E0%B9%83%E0%B8%AB%E0%B8%8D%E0%B9%88/photos/f6468dfc30a14d479663356469b5a463
- l035.png 🍣 Enso Omakase | query: Enso restaurant logo | media: https://glovo.dhmedia.io/image/customer-assets-glovo/store_logos/e4be2f5f170ad12c5839a3b4c96e60de2df969b6de70a5660a397e4d01307b58 | page: https://Glovoapp.com/it/es/roma/comida_1/sushi_34702/
- l036.png 🍣 Nami Nori 手卷 | query: Nami Nori logo | media: https://d28f3w0x9i80nq.cloudfront.net/restaurantImages/12bc429f-52e3-4863-b463-a51bdace0ab8/0bd5126d-0f91-4202-9534-46552ad89b45.png | page: https://order.toasttab.com/online/naminoridesigndistrict
- l037.png 🍣 Sushi On Me | query: Sushi On Me restaurant logo | media: https://files.logotournament.com/entries/9aF255905992__.jpg | page: https://logotournament.com/contests/sushi-on-m/by/faz
- l2038.png 🍣 Mido Omakase Room | query: Mido  Room restaurant logo | media: https://itin-dev.wanderlogstatic.com/freeImage/GQ0Ilxpn1macXDDKFk7c0DT5eVYDRtzi | page: https://wanderlog.com/place/details/12032860/mido-omakase-room
- l2039.png 🍣 Fushimi Bay Ridge | query: Fushimi restaurant logo | media: https://cdn.stayhappening.com/events10/banners/fdf06cd0-36d9-11ef-98ca-235efe0c20b1-rimg-w720-h960-dcd7d8d6-gmir.jpg | page: https://stayhappening.com/e/summer-tuesdays-afterwork-happy-hour-E3LV5JC9MDY2
- l040.png 🍣 Hibino LIC | query: Hibino restaurant logo | media: https://evertz.com/img/contact/partners/hibino.png | page: https://evertz.com/contact/partners/
- l2041.png 🍣 Umiya Sushi 自助寿司 | query: Umiya Sushi restaurant logo | media: https://d2s742iet3d3t1.cloudfront.net/restaurant_service/restaurants/bcdd01ca-dc8b-433b-b5f3-7c7215ea4130/Restaurant/3ea7d9a6-27ca-4c82-8566-5a1b80c9b840.png | page: https://www.toasttab.com/local/order/kowloon-w-kitchen-110-meek-st/r-9de6830e-5fb2-4f23-841e-ee6e1947e696
- l042.png 🍣 Sapps LIC | query: Sapps restaurant logo | media: https://queensborodancefestival.org/wp-content/uploads/2026/05/SAPPS-Logo.jpg | page: https://queensborodancefestival.org/gala/
- l043.png 🍣 Ooi Sushi & Bar | query: Ooi Sushi & Bar restaurant logo | media: https://pixel.menusifu.com/2f4b555249764273555546612b47566a7969544c42773d3d/logo.png | page: https://order.mealkeyway.com/customer/release/index?mid=2f4b555249764273555546612b47566a7969544c42773d3d
- l2044.png 🍣 Omakase OSUKAA LIC | query: OSUKAA restaurant logo | media: https://lh5.googleusercontent.com/p/AF1QipMoKPIDcDYVUBf9o36A4TmEXwPatEpTQpAF610P=w790-h369-k-no | page: https://www.postcard.inc/places/osakana-midtown-new-york-51ZZkaa_tjj
- l045.png 🍣 Kakurega Sushi Omakase | query: Kakurega Sushi restaurant logo | media: https://kakuregasushi.com/wp-content/uploads/2018/01/logo.png | page: https://kakuregasushi.com/
- l046.png 🍣 Omi Omakase | query: Omi restaurant logo | media: https://image.resy.com/3/003/2/90837/0ea110772c569822905f1c6c4f44aa15c053901a/jpg/1:1/800 | page: https://resy.com/cities/new-york-ny/venues/omi-omakase
- l2047.png 🍣 Palace of Japan | query: Palace of Japan restaurant logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/04802e68-0dc8-4bf7-9ce7-cbeab04c9843.png | page: https://doordash.com/store/341174?src=yp&pickup=true&utm_source_id=a06fe420-184b-4c3a-bcce-ac6fcc7631dc
- l2048.png 🍣 Aoyu Sushi Omakase | query: Aoyu Sushi restaurant logo | media: https://d3e4stmyc67dae.cloudfront.net/venues/new-york-city/aoyu-sushi/aoyu-sushi-10.jpg | page: https://blipped.ai/venue/aoyu-sushi
- l049.png 🍣 Tokyo House | query: Tokyo House restaurant logo | media: https://tokyohouse.tokyo/wp-content/uploads/2025/10/4-768x768.png | page: https://tokyohouse.tokyo/category/news/
- l050.png 🍜 一兰拉面 Ichiran | query: Ichiran restaurant logo | media: https://japon-secreto.com/wp-content/uploads/2026/01/ichiran_logo.png | page: https://japon-secreto.com/comida-rapida-en-japon-las-cadenas-de-restaurantes-mas-importantes/
- l051.png 🍜 一风堂 Ippudo NY | query: Ippudo restaurant logo | media: https://mryum.com/cdn-cgi/image/width=1920,quality=75,format=auto/https://cdn.mryum.com/prod/e4b9810d-dce6-4b9a-9c3d-7e1e9c20e2bf | page: https://www.meandu.app/ippudo-ch/dine-in
- l052.png 🍜 Ivan Ramen | query: Ivan Ramen restaurant logo | media: https://cdn.prod.website-files.com/6659b4e0fdfc816751dfb306/66cc6716b7acf30091779389_output-onlinepngtools%20(2).png | page: https://www.franchisepayback.com/franchise/ivan-ramen
- l053.png 🍜 大胜轩 Taishoken | query: Taishoken restaurant logo | media: https://d2s742iet3d3t1.cloudfront.net/restaurants/restaurant-30631000000000000/restaurant_1586724416.png | page: https://www.toasttab.com/taishoken/giftcards?utm_source=undefined&utm_content=online--taishoken&utm_medium=toast_sites&utm_campaign=giftcards
- l2054.png 🍜 Nakamura 拉面 | query: Nakamura restaurant logo | media: https://offloadmedia.feverup.com/secretnyc.co/wp-content/uploads/2023/06/25073223/fi-japanese-restaurants-nyc-1024x683.png | page: https://secretnyc.co/best-japanese-restaurants-nyc/
- l2055.png 🍜 Tonchin 拉面 | query: Tonchin restaurant logo | media: https://greenpointers.com/wp-content/uploads/2022/07/Tonchin_Exterior9_AshleyRandall.jpg | page: https://greenpointers.com/2022/07/18/new-japanese-restaurant-tonchin-pairs-unique-dishes-and-natural-wine-in-williamsburg/
- l056.png 🍜 Chuko 拉面 | query: Chuko restaurant logo | media: https://www.sukaichi.com/images/shop_s/581_1.jpg?1784962227 | page: https://www.sukaichi.com/shop.php?s=2&MEIBUTSU_DRINK%5B0%5D=%E3%83%9B%E3%83%83%E3%83%94%E3%83%BC
- l057.png 🍜 Tamashii 拉面 | query: Tamashii restaurant logo | media: https://d28f3w0x9i80nq.cloudfront.net/restaurantImages/b02452dc-5f8e-4b41-9215-b0ec0307716e/Tamashii_Logo_Square_Transparent.png | page: https://order.toasttab.com/online/tamashii-ramen-west-loop/item-ramune_5984fedd-63b6-4551-b0a3-b80e23e7273d
- l058.png 🍜 Kinton Ramen 奥特莱斯店 | query: Kinton Ramen restaurant logo | media: https://static.rmnt.cloud/var/site/storage/images/6/7/2/2/562276-2-fre-FR/a6605de0e478-07537916d_2025_08_KR_LOGO_square_Type1-Yellow.png | page: https://www.quartierdix30.com/dining-fr/
- l059.png 重庆老灶火锅 | query: 重庆老灶火锅 logo | media: https://poi-pic.cdn.bcebos.com/swd/54cb8a6d-5812-3f26-b91f-1df61428aba3.jpg | page: https://www.sgpabj.com/bendi/211106.html
- l2060.png 皇椰鸡 Coco Hotpot | query: Coco Hotpot restaurant logo | media: https://cdn.top-rated.online/places/ChIJdyZGVD1hwokRsoq0OzmkTNM/30c86524facf41105a0ff9f03f3a647455e36e0a5d2639b487f02200bf21b2cd.webp | page: https://www.top-rated.online/countries/United+States/cities/c-New+York+County/@thai_restaurant/recently-added
- l061.png 小龙坎火锅 Shoo Loong Kan | query: Shoo Loong Kan restaurant logo | media: https://amssc.aeonmallcambodia.com/wp-content/uploads/sites/3/2024/01/SHOO-LOONG-KAN-Logo-1024x1024.jpg | page: https://amssc.aeonmallcambodia.com/event/shoo-loong-kan/
- l062.png 豆捞坊 The Dolar Shop | query: The Dolar Shop restaurant logo | media: https://foodandwinewithlove.com.au/uploads/listings/logo-1736770579.webp | page: https://foodandwinewithlove.com.au/listing/restaurants/loc-sydney-nsw-australia?page=7
- l063.png 海底捞火锅 | query: 海底捞火锅 logo | media: https://www.miko3c.com/upload/about_b/%E7%B1%B3%E5%8F%AF%E7%89%B9%E7%B4%84%E5%BB%A0%E5%95%86LOGO_%E6%B5%B7%E5%BA%95%E6%92%88__24D21hsFGC.webp | page: https://www.miko3c.com/about/special-contract-shops/
- l2064.png 快乐小羊火锅 | query: 快乐小羊火锅 logo | media: https://poi-pic.cdn.bcebos.com/swd/9d75b8f6-2470-3155-8255-b5aecd03bf15.jpg | page: https://www.sgpabj.com/bendi/9958341.html
- l065.png 每味鱼 Fish with You | query: Fish with You restaurant logo | media: https://koreatownladirectory.com/wp-content/uploads/2024/12/fish-with-you-la.jpg | page: https://koreatownladirectory.com/listing/fish-with-you/
- l066.png 蜀滋香鲜鱼美蛙火锅 | query: 蜀滋香火锅 logo | media: https://poi-pic.cdn.bcebos.com/swd/d9270d3d-73c7-3d88-a7b5-96a626ca46c7.jpg | page: https://m.sgpabj.com/bendi/2239330.html
- l067.png 京门铜锅 Beijing Hot Pot | query: Beijing Hot Pot restaurant logo | media: https://jobpanda-public.s3.ap-southeast-1.amazonaws.com/17819457732femusje.png | page: https://www.jobpd.com/en/job_shfw999_cy999_fwy1999
- l2068.png 南山 · 熊猫烫火锅 | query: 熊猫烫火锅 logo | media: https://pub-15fb1f5e314b4a63a11ac433853710ba.r2.dev/photos/c078658e-a699-4f93-ac64-4aefe7bb93f6/ec39444249e4.webp | page: https://businessesmap.com/us/ny/flushing/cafes/sing-choi-kee
- l069.png Spring Shabu-Shabu | query: Spring Shabu-Shabu restaurant logo | media: https://images.happycow.net/venues/1024/46/73/hcmp467311_3481004.jpeg | page: https://www.happycow.net/reviews/spring-shabu-shabu-new-york-467311
- l070.png 99 Favor Taste 法拉盛 | query: 99 Favor Taste restaurant logo | media: https://dimg04.c-ctrip.com/images/02Y5512000aitcsl1833D_R_1080_808_Q90.jpg | page: https://api-global.tripadvisor.cn/Restaurant_Review-g60978-d827010-Reviews-99_Restaurants-Newport_Rhode_Island.html
- l071.png 刘一手火锅 Liuyishou | query: Liuyishou restaurant logo | media: https://restoenligne.com/images/restaurantlogo/79936/640x360 | page: https://restoenligne.com/restaurants/list/region/montreal/mealkind/canard/onlineservice/commandes-en-ligne
- l2072.png 香天下火锅 Xiang Hotpot | query: Xiang Hotpot restaurant logo | media: https://images.sirved.com/ChIJqcSd5xFgwokRTIhsd-jUSjE/jOC2git4FS.png | page: https://www.sirved.com/city/lido_beach-new_york-usa/all/vegan/186
- l073.png 山城码头（八大道） | query: 山城码头火锅 logo | media: https://poi-pic.cdn.bcebos.com/swd/2a6d3ba8-a16e-3f2c-ad61-9b9f1aa31b7e.jpg | page: https://www.sgpabj.com/bendi/1303155.html
- l2074.png 喜粤汇海鲜火锅 Xi Yue Hui | query: 喜粤汇火锅 logo | media: https://takingthekids.com/wp-content/uploads/2026/03/This-Secret-Lobster-Buffet-Style-Spot-In-New-York-Feels-Like-A-Seafood-Lovers-Dream-1.jpg | page: https://takingthekids.com/this-secret-lobster-buffet-style-spot-in-new-york-feels-like-a-seafood-lovers-dream/
- l075.png 老街火锅 LaoJie Hotpot | query: 老街火锅 logo | media: https://s1-cdn.znzmoimg.com/1744350502951_2606.png | page: https://tietu.znzmo.com/tietu/1191568042.html
- l076.png 蜀世冒菜 S&Y Mini HotPot | query: 蜀世冒菜 logo | media: https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e1/8e/81/e18e816c-dd67-cddc-71c7-feba8f91627f/AppIcon-0-0-1x_U007ephone-0-11-0-85-220.png/460x0w.webp | page: None
- l2077.png Hou Yi 后羿火锅 | query: Hou Yi restaurant logo | media: https://www.iprg.com/wp-content/uploads/2026/10/92Hester-Strefront-Clean-520x347.png | page: https://www.iprg.com/team-member/ben-biberaj/
- l078.png 大龙燚火锅 Da Long Yi | query: Da Long Yi restaurant logo | media: https://tiermaker.com/images/media/template_images/2024/18889240/hotpot-tier-list-18889240/merchant.png | page: https://tiermaker.com/list/food-and-drink/hotpot-tier-list-18889240/5696084
- l079.png 蜀道山火锅 Mt. ShooTao | query: 蜀道山火锅 logo | media: https://static.wixstatic.com/media/21354f_534d6533279e4cc7bf8a2a8aa92b0cf4%7Emv2.png/v1/fit/w_2500,h_1330,al_c/21354f_534d6533279e4cc7bf8a2a8aa92b0cf4%7Emv2.png | page: https://www.mtshootao.com/
- l2080.png 厚火锅 Hou Hot Pot | query: 厚火锅 logo | media: https://www.iprg.com/wp-content/uploads/2026/10/92Hester-Strefront-Clean-520x347.png | page: https://www.iprg.com/team-member/ben-biberaj/
- l2081.png 37 Xiang 海鲜火锅 | query: 37 Xiang hot pot logo | media: https://dimg04.c-ctrip.com/images/0105r120008xcpy4hA60F_R_800_10000_Q90.jpg?proc=autoorient | page: https://www.chujiong.com/77534.html
- l082.png Potasia Hotpot | query: Potasia Hotpot restaurant logo | media: https://lh5.googleusercontent.com/p/AF1QipOS100F-46qqWHNp0zboiQTWRN1ZMPMvo0gHkTG=w300-k-no | page: None
- l083.png Shabu House Fort Lee | query: Shabu House restaurant logo | media: https://www.thebestbrisbane.com/wp-content/uploads/2025/11/shabu-house-logo-1024x576.png | page: https://www.thebestbrisbane.com/top-dinner-buffet-brisbane/
- l084.png KPOT 韩式烤肉火锅（Staten Island） | query: KPOT （） restaurant logo | media: https://thekpot.com/wp-content/uploads/2025/07/cropped-Kpot-Favicon-1.png | page: http://thekpot.com/
- l2085.png Top Pot K BBQ & Hot Pot（Staten Island） | query: Top Pot K BBQ & Hot Pot（） restaurant logo | media: https://drinksj.com/wp-content/uploads/2025/12/top_pot__korean_bbq_8.jpg | page: None
- l086.png 🍢 Torien 烧鸟 | query: Torien restaurant logo | media: https://images.hungryhub.com/uploads/restaurant/logo/7686/Screenshot_2026-06-10_121210.png | page: https://hh-web.pages.dev/en/restaurants/torien-rooftop-and-bar-at-pattaya-marriott-resort-and-spa-pattaya/package/63032
- l087.png 🍣 Tsukimi 怀石 | query: Tsukimi restaurant logo | media: https://worldsake.com/wp-content/uploads/2025/05/logo-restaurant-ny-mn-tsukimi-01.jpg | page: https://worldsake.com/restaurants/
- l088.png 🍜 Raku 乌冬面 | query: Raku restaurant NYC logo | media: https://res.cloudinary.com/perkchops/image/upload/q_40,fl_lossy,/v1685459175/vendor/2023430/mrf5qk1kunxosftptd5z.png | page: https://perkchops.com/product/raku-it-s-japanese-212-e-52nd-st-new-york-ny-10022/main-menu/desserts/mochi-ice-cream
- l089.png 🍜 Sobaya 荞麦面 | query: Sobaya NYC logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/f914e86f-f536-489e-94fc-12ef352a3cf7.png | page: https://www.doordash.com/en-AU/store/sobaya-new-york-1106088/
- l090.png 🍶 EN Japanese Brasserie | query: EN Japanese Brasserie restaurant logo | media: https://cdn.prod.website-files.com/631f2b82180bd0dec7372192/63fca692a1e14fe1b78ae1bd_nAfTjpDo3hisXAOi71oRlLSS6EMtvfyNExd_xVagVo8.webp | page: https://www.workwise.care/locations/en-japanese-brasserie-greenwich-village-435-hudson-street-new-york-city
- l091.png 🍶 Sakagura 居酒屋 | query: Sakagura NYC logo | media: https://itin-dev.wanderlogstatic.com/freeImage/Tza9Ap5vLUZf7OF3sofafMCOTfdOQn2n | page: https://Wanderlog.com/es/list/geoCategory/428995/la-mejor-comida-y-restaurantes-japoneses-en-hoboken
- l092.png 🍢 Aburiya Kinnosuke | query: Aburiya Kinnosuke restaurant logo | media: https://aburiya.1dining.co.jp/wp-content/themes/1dining/assets/images/common/footer_logo_vietnam.png | page: https://aburiya.1dining.co.jp/menu_catergory/high_course06/
- l2093.png 🍣 Ariyoshi 居酒屋 | query: Ariyoshi Sunnyside logo | media: https://images.squarespace-cdn.com/content/v1/64d8e92b944b8f367e6923fe/df56b911-ec12-49df-9dae-6be2104e514e/Screenshot+2023-08-13+at+10.53.14+AM.png?format=1500w | page: https://www.ariyoshinyc.com/menu
- l2094.png 🍢 Izakaya Nana 居酒屋 | query: Izakaya Nana Flushing logo | media: https://cdn.top-rated.online/places/ChIJN3_05ZZhwokREYnnAOsOKhs/3f41bba4900364cae03a6cc66e2cb6da09bf0578d3c032f2008191442f311043.webp | page: https://www.top-rated.online/countries/United+States/cities/New+York/@japanese_restaurant/top-rated
- l2095.png Udon West 乌冬面 | query: Udon West 乌冬面 logo | media: https://livedoor.blogimg.jp/madoatnewyork/imgs/3/a/3a5f4f75f335fc13d901-L.jpg | page: http://blog.livedoor.jp/madoatnewyork/tag/%E5%8D%9A%E5%A4%9A
- l2096.png 🍕 Ignazio's Pizza | query: Ignazio's Pizza restaurant logo | media: https://itin-dev.wanderlogstatic.com/freeImageMedium/27a0Oc8YiOXkSW4gRoezZV0IEzgg9fWD | page: None
- l096.png 🍕 Grimaldi's Pizzeria | query: Grimaldi's Pizzeria restaurant logo | media: https://d3vsguwj4bxh9r.cloudfront.net/uploads/auction/item/image/243000/image_Grimaldis_Downtown_at_the_Gardens_Palm_Beach_Gardens_FL.jpg | page: https://app.charityauctionstoday.com/auctions/resurrectionrun-7045
- l097.png 🍕 Juliana's Pizza | query: Juliana's Pizza restaurant logo | media: https://guideinua.b-cdn.net/images/logo_new/832/28837172/logo.webp | page: https://guide.in.ua/business/28837172/juliana%E2%80%99s-pizza-new-york
- l098.png 🍕 Lombardi's Pizza | query: Lombardi's Pizza restaurant logo | media: https://www.firstpizza.com/assets/lombardis-logo-horizontal-v2-logo.png | page: https://www.firstpizza.com/all-day-menu
- l099.png 🍕 Lucali Pizza | query: Lucali Pizza restaurant logo | media: https://upload.wikimedia.org/wikipedia/commons/f/f2/Lucali_logo.png | page: https://sponsors.directory/entry/lucalis
- l100.png 🍕 John's of Bleecker Pizza | query: John's of Bleecker Pizza restaurant logo | media: https://media.onebite.app/97/ab/63/38/97ab6338-f619-4870-bd69-a90705632d4b.jpg | page: https://onebite.app/restaurant/johns-of-bleecker-street-new-york-ny-bfdeea60/review/9b39f09f-1a03-4894-8840-597aff2df93e
- l101.png 🍕 L&B Spumoni Gardens Pizza | query: L&B Spumoni Gardens Pizza restaurant logo | media: https://www.chowhound.com/img/gallery/the-restaurants-andrew-zimmern-thinks-serve-the-best-pizza-in-america/zimmerns-favorite-pizza-is-also-well-regarded-by-critics-1731458213.jpg | page: https://www.chowhound.com/1712986/andrew-zimmern-favorite-pizza-restaurants/
- l102.png 🥩 Keens 牛排馆 | query: Keens restaurant logo | media: https://cdn.freebiesupply.com/logos/large/2x/keens-logo-black-and-white.png | page: https://freebiesupply.com/logos/keens-logo/
- l103.png 🍦 Chinatown Ice Cream Factory 唐人街冰淇淋 | query: Chinatown Ice Cream Factory restaurant logo | media: https://media.bestinhood.com/wp-content/uploads/2026/07/the-original-chinatown-ice-cream-factory-logo.png | page: https://www.bestinhood.com/new-york/bakeries-and-desserts/best-ice-cream-shops-in-new-york/
- l104.png 🍦 Van Leeuwen | query: Van Leeuwen restaurant logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/fa85728b-43b1-4887-acde-94286f3122c6.png | page: https://www.doordash.com/en/store/van-leeuwen-ice-cream-31660587/
- l105.png 🍦 Morgenstern's | query: Morgenstern's restaurant logo | media: https://www.creol.net/web/image/48346-1ac8fd27/InShot_20251024_201109004.png | page: https://www.creol.net/store
- l106.png 🍦 Big Gay Ice Cream | query: Big Gay Ice Cream restaurant logo | media: https://images.getbento.com/accounts/d4cd66d840886e6de4a6faa22b8e06eb/media/images/36263Logo.png?w=1200&fit=fill&auto=compress,format&h=600&bg=EDEDF1&pad=100 | page: https://www.findabusinessthat.com/811218/big-gay-ice-cream-shop-new-york-ny-10009
- l107.png 🍦 Taiyaki NYC 鲷鱼烧冰淇淋 | query: Taiyaki restaurant logo | media: https://cdn.sanity.io/images/pzyaatrc/production/20f0a1f4d7c7cdd81b28fbfd66fad77902c00326-651x651.jpg | page: https://www.flaverose.com/en/cold-drink/category
- l108.png 🍦 Eddie's Sweet Shop | query: Eddie's Sweet Shop restaurant logo | media: https://cdn.bopple.me/images/venues/venue_header_15523_0661f84c-5cd4-401b-a6df-c57ef6e41b85.webp | page: https://bopple.app/eddies
- l109.png 🍧 Ralph's Famous Italian Ices | query: Ralph's Famous Italian Ices restaurant logo | media: https://logodix.com/logo/796578.png | page: https://logodix.com/vector-downloaded/795149
- l110.png 🍦 Holsten's | query: Holsten's restaurant logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/14391e5b-ee2d-43bd-ba5d-185c6e9b146c.png | page: https://www.doordash.com/store/145919/
- l111.png 🍦 The Bent Spoon | query: The Bent Spoon restaurant logo | media: https://images.squarespace-cdn.com/content/v1/620dab3143e0224f1c0b9b56/1664836078868-0XKKZRIIJNDFIFA9MGKX/tumbnailehkjrge.png?format=1000w | page: https://www.helenajordan.design/
- l112.png 🍦 Thomas Sweet | query: Thomas Sweet restaurant logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/7d6ea921-b3e3-43a3-98a7-21be8e2bcedc.png | page: https://www.doordash.com/sdl/store/Thomas-Sweet-Ice-Cream-New-Brunswick-589302/
- l113.png 🍦 Milk Sugar Love | query: Milk Sugar Love restaurant logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/a4c35c56-3db8-4313-81c8-b83cbe27f9f8.jpg | page: https://www.doordash.com/store/milk-sugar-love-asbury-park-asbury-park-36478218/
- l114.png 🍦 Franklin Fountain | query: Franklin Fountain restaurant logo | media: https://shop-phinf.pstatic.net/20240116_203/1705380407000KfoCI_JPEG/106516190715955134_1894576555.jpg | page: None
- l115.png 🍦 Bassetts Ice Cream | query: Bassetts Ice Cream restaurant logo | media: https://pbs.twimg.com/profile_images/1593306728627593220/GPbV4U7F.jpg | page: https://twstalker.com/SueSerioFox29
- l116.png 🍦 Penn State Berkey Creamery | query: Penn State Berkey Creamery restaurant logo | media: https://www.spokin.com/wp-content/uploads/2022/09/penn.png | page: https://www.spokin.com/51-allergy-friendly-milk-shake-spots
- l2118.png 🍦 Dave & Andy's | query: Dave & Andy's restaurant logo | media: https://www.pittsburghmagazine.com/content/uploads/2021/08/f/w/img-2128.jpg | page: https://www.pittsburghmagazine.com/around-town-rick-sebak-says-it-was-love-at-first-lick/
- l2119.png Wooga 韩式烤肉 | query: Wooga restaurant logo | media: https://cdn.corner.inc/resize/place-photo/480/f5d241d01a2d5f6c4d9f7be46b60438a-2048.jpeg | page: https://www.corner.inc/place/pmv3AwxhCMcr
- l119.png Gamja TangTang 土豆脊骨汤 | query: Gamja TangTang restaurant logo | media: https://www.xn--439am3k1vrqxb65e58m.com/images/logo.png | page: https://www.xn--439am3k1vrqxb65e58m.com/
- l2121.png So Moon Nan Jip 炭火烤肉 | query: So Moon Nan Jip restaurant logo | media: https://lh5.googleusercontent.com/p/AF1QipODBuK1ASlJsBxSai8qm-xqF8gRUCwONXnerALM=w800-h500-k-no | page: https://help.restaurant.com/restaurants-near-ridgefield-nj-us?address=Ridgefield%2C%20NJ%2C%20USA&lat=40.8342669&lng=-74.0087505&page=2
- l121.png BCD Tofu House 北仓洞嫩豆腐 | query: BCD Tofu House restaurant logo | media: https://images.squarespace-cdn.com/content/v1/5cc8bc4f93a632622cd1616d/1556661176719-YXUVAKNBN35JY9O395OS/BCD_Website_Logo.jpg | page: https://www.bcdtofuhouse.com/search
- l122.png PyeongAnDong 平安洞 | query: PyeongAnDong restaurant logo | media: https://jetsoeatplaybuy.com/logos/pyeongchang-bbq.webp | page: https://jetsoeatplaybuy.com/birthday/dining
- l2124.png Busan Gukbap 釜山汤饭 | query: Busan Gukbap restaurant logo | media: https://s3-media0.fl.yelpcdn.com/bphoto/9cXXbJA9dyGoTN5Nw43-Yg/l.jpg | page: https://www.yelp.cl/biz/yoon-busan-gukbap-garden-grove
- l124.png Myung Dong Noodle House 明洞面馆 | query: Myung Dong Noodle House restaurant logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/84f587ac-10c3-4739-ba0f-7cc60e7a157d.png | page: https://www.doordash.com/store/myungdong-noodle-house-little-neck-31473035/
- l2126.png Hong Ban Jang 红饭庄 | query: Hong Ban Jang restaurant logo | media: https://vip-db.net/wp-content/uploads/Hong_Ban_Jang_Korean_Rest/1_MAIN_PIC_Building_Pic.jpg | page: https://vip-db.net/projects/
- l126.png Sa Rit Gol | query: Sa Rit Gol restaurant logo | media: https://foodgps.com/wp-content/uploads/2007/11/Sa-Rit-Gol-Sign-1.jpg | page: https://foodgps.com/sa-rit-gol-los-angeles/
- l127.png Ahjae Gookbap | query: Ahjae Gookbap restaurant logo | media: https://ahjaegookbapusa.com/wp-content/uploads/2025/04/cow.png | page: https://ahjaegookbapusa.com/30-2/
- l2129.png ONGA 韩餐馆 | query: ONGA restaurant logo | media: https://lh5.googleusercontent.com/p/AF1QipPrXlQ9o_hgbsjtQlQCImEpl-_BokOuWGkawa4H=w1304-h943-p-k-no | page: None
- l2130.png Obaltan 烤肉海鲜 | query: Obaltan restaurant logo | media: https://s3-media0.fl.yelpcdn.com/bphoto/DWPSqQ5LZGLjUrY4nTpjWA/348s.jpg | page: https://m.yelp.at/biz/obaltan-fort-lee-3
- l130.png Dong Bang Grill 东方烤肉 | query: Dong Bang Grill restaurant logo | media: https://piximus.net/media/20711/wtf-signs-33-27.jpg | page: https://piximus.net/fun/wtf-signs-33/m:amp
- l2132.png 365 BBQ 自助烤肉 | query: 365 BBQ restaurant logo | media: https://crispylist.com/_next/image?url=https%3A%2F%2F6qisbaktgaziijrd.public.blob.vercel-storage.com%2Frestaurants%2F365-bbq-korean-bbq-all-you-can-eat-fort-lee%2Fphoto-0-v2.jpg&w=640&q=75 | page: https://crispylist.com/restaurants/orlando
- l132.png Hanwoori 炭烤 | query: Hanwoori restaurant logo | media: https://hanwooarea.jalib.site/data/home/logo/home_logo17325498086.jpg | page: https://hanwooarea.jalib.site/
- l133.png Yea Jip BBQ | query: Yea Jip BBQ restaurant logo | media: https://www.jbbqrestaurant.com/commack/images/logo.png | page: https://jbbqrestaurant.com/commack/contact.html
- l134.png Gopchang Story 烤牛肠 | query: Gopchang Story restaurant logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/5034f0b3-66d1-4648-b83d-e3bcbdc9c952.png | page: https://www.doordash.com/store/Gopchang-Story-RI-Warwick-33065627
- l135.png Q Grill | query: Q Grill restaurant logo | media: https://www.qqlounge.com/wp-content/uploads/2024/12/logo.webp | page: http://www.qqlounge.com/
- l136.png Danji 韩餐 | query: Danji restaurant logo | media: https://d2s742iet3d3t1.cloudfront.net/restaurants/restaurant-244446000000000000/restaurant_1737494710.png | page: https://www.toasttab.com/danji-nyc-346-west-52nd-street/giftcards
- l137.png Cho Dang House 手工豆腐 | query: Cho Dang House restaurant logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/01913c9e-ef26-4b95-ae0c-8c08fdea897c.png | page: https://doordash.com/store/chodang-tofu-cerritos-550061/
- l2139.png Soohtbul Garden 炭火烤肉 | query: Soohtbul Garden restaurant logo | media: https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgcfVNRjIBg9zeZlTnqfs3bZtmZFR_xSDlMHokiwtFZaurff0XFwxavshjqUHj42GYmfvmZqOGVjxfEFF0mQYyLGhIqdVNKbMcD-H6ly6kb1RDowXqHZYaNGM-8wteiqE1VjwwWOggf/w1200-h630-p-k-no-nu/Seoul+Garden+2.JPG | page: https://www.isaactan.net/search/label/Steamboat?m=0
- l139.png Hanam BBQ | query: Hanam BBQ restaurant logo | media: https://benefitshare.s3.ap-southeast-5.amazonaws.com/MP/1253645_profile_1_L_20260702170505470.jpg | page: https://benefitshare.com.my/business/foca-foca
- l140.png Tang Maru 汤屋 | query: Tang Maru restaurant logo | media: https://cdn.prod.website-files.com/678f9e7649afb5b37be84988/68ca97077e4afc1e463764cb_Logo.webp | page: https://www.citywalk.ae/en/dine
- l141.png Jongro BBQ 钟路烤肉 | query: Jongro BBQ restaurant logo | media: https://www.jongrobbqflushing.com/wp-content/uploads/2024/01/jongro_new_logo.png | page: https://www.jongrobbqflushing.com/%ec%82%bc%ea%b2%b9%ec%82%b4-samgyeopsal-bbq-savory-pork-delight/
- l142.png Gaonnuri 高空韩餐 | query: Gaonnuri restaurant logo | media: https://clogo.saramin.co.kr/company/logo/202006/19/qc5phq_b0oc-1crzjpr_logo.JPG | page: https://www.saramin.co.kr/zf_user/company-info/view-job-report/csn/RVo3Q0srZnNKaHhxZStLY1FkekFqZz09/company_nm/%EA%B0%80%EC%98%A8%EB%88%84%EB%A6%AC%28%EC%A3%BC%29
- l143.png The Kunjip 韩餐 | query: The Kunjip restaurant logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/11a30e01-bb99-4a0c-b26b-1b08d6105f5b.png | page: https://www.doordash.com/store/the-kunjip-new-york-49627/
- l144.png Cho Dang Gol 豆腐韩餐 | query: Cho Dang Gol restaurant logo | media: https://www.cusmore.com/imgfile/withpick/images/gift/1054/withpick_logo_1054_20250214153325754.png | page: https://chonjanggol01.withpick.com/landing.do
- l2146.png Don's Bogam 韩式烤肉 | query: Don's Bogam restaurant logo | media: https://lh3.googleusercontent.com/p/AF1QipObXTeiAU7NtJsFzP8NJXgdbz7kx6m_Vrj1A6CG=s1600-w640 | page: https://mapstr.com/place/2esgXMVEfNg
- l146.png HanGawi 素食韩餐 | query: HanGawi restaurant logo | media: https://www.desetak.si/si/wp-content/uploads/sites/8/2022/11/Han_logo_2.jpg | page: https://www.desetak.si/
- l147.png Woorijip 韩式快餐 | query: Woorijip restaurant logo | media: https://woorijip.com/wp-content/uploads/2023/09/woori-house-white-square-1000.png | page: https://woorijip32.com/home/
- l148.png Nubiani 韩式烤肉 | query: Nubiani restaurant logo | media: https://worldsake.com/wp-content/uploads/2025/05/logo-restaurant-ny-mn-nubiani-01.jpg | page: https://worldsake.com/restaurants/
- l149.png 🥩 Wolfgang's Steakhouse | query: Wolfgang's Steakhouse restaurant logo | media: https://delivery.wolfgangssteakhouse.ph/wp-content/uploads/2020/04/Wolfgangs-Steakhouse-Logo-Colored.png | page: https://delivery.wolfgangssteakhouse.ph/
- l150.png 🥩 Smith & Wollensky | query: Smith & Wollensky restaurant logo | media: https://www.pricelisto.com/storage/logos/smith-wollensky.jpg | page: https://www.pricelisto.com/items/smith-wollensky-filet-oscar-10-oz-price
- l151.png 🥩 Gallaghers Steakhouse | query: Gallaghers Steakhouse restaurant logo | media: https://images.getbento.com/accounts/7c910cf13273a97e19cdecd9233e3e5e/media/images/32769gallaghers_logo_1Cgold_nocity.png | page: https://www.gallaghersnysteakhouse.com/
- l152.png 🥩 Del Frisco's Double Eagle | query: Del Frisco's Double Eagle restaurant logo | media: https://assets.simon.com/tenantlogos/27847.png | page: https://www.simon.com/mall/the-galleria/stores?type=brands&id=799
- l153.png 🥩 Minetta Tavern | query: Minetta Tavern restaurant logo | media: https://mealpal.com/images/restaurants-logos/nycDinner/logo_minetta.png | page: https://mealpal.com/dinner/
- l154.png 🥩 Hawksmoor NYC | query: Hawksmoor restaurant logo | media: https://cdn.squaremeal.co.uk/list/445/images/logo-hawksmoor.png | page: https://www.squaremeal.co.uk/restaurant-gift-vouchers/
- l155.png 🇰🇷 COTE 韩式牛排馆 | query: COTE restaurant logo | media: https://images.unidays.world/i/self-serve/customer/pf3zqVI4IUG3N0oP-pbgYVh0sK8Co6pIqFZmtuMUoL4=/logo/png/cd4901fa-2059-4ac3-ac06-ad78632705ea?w=3840&format=webp | page: https://www.myunidays.com/GB/en-GB/categories/food-drink
- l2157.png 🇰🇷 Jua 韩餐 | query: Jua restaurant logo | media: https://pics.gourmandsyndrome.com/jua%2F0_front.webp | page: https://www.gourmandsyndrome.com/nyc/korean/jua/
- l2158.png 🇰🇷 Her Name Is Han | query: Her Name Is Han restaurant logo | media: https://foodle.pro/meals-images/2019-10-09-18-00-19-289a0c2f49a59e8b2181cadc94df35f9.jpg | page: https://foodle.pro/post/14164
- l158.png 🍔 J.G. Melon 汉堡 | query: J.G. Melon restaurant logo | media: https://images.squarespace-cdn.com/content/v1/5984a08e414fb5bec62a1680/1503533431256-DFOR01D00QYG0DMIL300/JG.Melon.est.1972.jpg | page: https://jgmelon-nyc.com/search
- l2160.png 🍔 Corner Bistro 汉堡 | query: Corner Bistro restaurant logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/photosV2/7d267747-090a-43d5-974a-7a94c8a6a03b-retina-large.png | page: https://order.online/store/corner-bistro-new-york-23083522
- l2161.png 🍔 Burger Joint 汉堡 | query: Burger Joint restaurant logo | media: https://s2.zimgs.cn/ims?kt=url&at=smstruct&key=aHR0cHM6Ly9xMS5pdGMuY24vcV83MC9pbWFnZXMwMS8yMDI2MDEzMC81M2Y4MDgyNTkwOTI0OWNmOTFjMDM0ZjgyNmJkZTVhOC5wbmc=&sign=yx:kDFC0PyFqoI7eSgCVg-_o8PQueM=&tv=0_0 | page: https://www.remen.cc/top/hot_5b!F6IOc5a6i5L2N572u
- l161.png 🍖 Mighty Quinn's 美式烧烤 | query: Mighty Quinn's restaurant logo | media: https://www.paperchase.ac/wp-content/uploads/2025/11/29.png | page: https://www.paperchase.ac/hospitality-accounting-services/
- l162.png 🍖 Dinosaur Bar-B-Que | query: Dinosaur Bar-B-Que restaurant logo | media: https://www.pngkey.com/png/detail/91-911540_bbq-png.png | page: https://www.pngkey.com/download/u2q8t4u2t4a9i1w7_dino-bbq-dinosaur-bbq-logo/
- l163.png 🍖 Hill Country Barbecue | query: Hill Country Barbecue restaurant logo | media: https://mcusercontent.com/e7319fbad20a0ad8aac291b23/images/d79f1ee5-dbb2-54c1-1bd2-ea9b099f7c21.png | page: https://Deal.town/hill-country-barbecue-market/gobble-up-this-thanksgiving-PKLP6HXJE
- l164.png 🇰🇷 Insa 韩式烤肉 | query: Insa restaurant logo | media: https://images.squarespace-cdn.com/content/v1/5787da2d29687fd4e14fad72/1470689112118-LV13K4EPOY5R0YGIV3Z8/The-Loupe-Blog-Cover-Photos_Insa.png | page: http://www.theloupe.info/home/tag/Insa
- l165.png 🥩 Gage & Tollner | query: Gage & Tollner restaurant logo | media: https://logos-world.net/wp-content/uploads/2021/11/Gage-Tollner-New-Logo-700x394.png | page: https://logos-world.net/gage-tollner-a-new-image-of-the-restaurant/
- l2167.png 🍔 Emily 汉堡披萨 | query: Emily restaurant logo | media: https://iamafoodblog.b-cdn.net/wp-content/uploads/2019/11/emily-0696.jpg | page: https://iamafoodblog.com/3-days-non-stop-eating-nyc-best-pizza-pasta-sushi/
- l167.png 🍖 Hometown Bar-B-Que | query: Hometown Bar-B-Que restaurant logo | media: https://www.arukikata.co.jp/wp-content/uploads/20221212-102515-856a8dc3-1024x983.jpg | page: https://www.arukikata.co.jp/spot/224276/
- l168.png 🍖 Morgan's Brooklyn Barbecue | query: Morgan's Brooklyn Barbecue restaurant logo | media: https://morgans.com.mx/wp-content/uploads/2026/02/Morgans-2.jpg | page: https://morgans.com.mx/reservaciones/
- l169.png 🇰🇷 Mapo Korean BBQ | query: Mapo Korean BBQ restaurant logo | media: https://Daum.ca/Photo/mapo.PNG | page: https://Daum.ca/WebPage.aspx?pageid=67&page=2
- l170.png 🇰🇷 Hahm Ji Bach 韩餐 | query: Hahm Ji Bach restaurant logo | media: https://www.hahmjibach.com/wp-content/uploads/2023/01/hahmjibach_logo.png | page: https://www.hahmjibach.com/
- l2172.png 🇰🇷 Kal 韩餐 | query: Kal restaurant logo | media: https://www.connect.media/wp-content/uploads/2026/02/kal.png | page: https://www.connect.media/about
- l2173.png 🇰🇷 Meju 韩餐 | query: Meju restaurant logo | media: https://mejunyc.com/wp-content/uploads/2022/10/MEJU_onlylogo.png | page: http://mejunyc.com/
- l173.png 🥩 Christos Steak House | query: Christos Steak House restaurant logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/e1d34ae0-4bad-427b-a539-9792501f6af0.png | page: https://www.doordash.com/store/christos-steak-house-astoria-139892
- l2175.png 🍔 Donovan's Pub 汉堡 | query: Donovan's Pub restaurant logo | media: https://static.spotapps.co/spots/d9/4f4137afa341a59b630a3ac5b4b5dd/full | page: https://donovansny.com/
- l175.png 🍔 Bareburger Astoria | query: Bareburger Astoria restaurant logo | media: https://cdn.trulycodes.com/s/bareburger.com.webp | page: https://trulycodes.com/store/bareburger.com
- l176.png 🍖 Pig Beach BBQ Queens | query: Pig Beach BBQ Queens restaurant logo | media: https://storage.ghost.io/c/39/03/390317e7-4a61-4870-9e1e-33fe5d9f83d3/content/images/2026/06/pig-beach-bbq-logo.png | page: https://blog.pigbeachnyc.com/queens/corporate-catering-queens-pig-beach-bbq/
- l177.png 🍖 Butcher Bar 烧烤 | query: Butcher Bar restaurant logo | media: https://www.conservationhalton.ca/campaign/wp-content/uploads/sites/3/2024/04/Butcher-Bar-Logo.jpg | page: http://www.conservationhalton.ca/campaign/good-nature
- l178.png 🍖 John Brown BBQ | query: John Brown BBQ restaurant logo | media: https://cash-f.squarecdn.com/local/brands/CALB_CAESDU1MSFQ1NEE1UVFLU0U/brand-cards/v2/landscape/5150c5ee16ab6360145e4fb889668fa3258697b020be5ddf63471c5ac57c8fb5/2048x1384/6b9840dfce193e79e35d6ba32b9eed736273189b08bfd594dcb5c3e9dc3d96e5.png | page: https://cash.app/$johnbrownbbq/l/CALL_CAESDUxBN1daWkpRWFBSUjA/pickup
- l2180.png 🥩 Jake's Steakhouse | query: Jake's Steakhouse restaurant logo | media: https://images.sirved.com/ChIJMdt9na_zwokR8EhXPxHLA1g/ISCLuwKovp.png | page: https://www.sirved.com/city/ocean_bay_park-new_york-usa/all/vegetarian/116
- l2181.png 🍔 Piper's Kilt 汉堡 | query: Piper's Kilt restaurant logo | media: https://cdn.checkle.com/photos/-NEp3nmxh2k6u-hwQjJ-/ae7cc33c-9e37-44a6-a1e6-f1e5e7f17127_550x550 | page: https://www.checkle.com/search/category=Restaurant/location=Eastchester, NY/sortby=review_count
- l181.png 🍖 The Barbecue Pit | query: The Barbecue Pit restaurant logo | media: https://d1w7312wesee68.cloudfront.net/5pwgPOZ7a2-D7v7Fc496wPvvFBUDAwrtARGYonoO6J4/ext:webp/quality:85/preset:xxl/plain/s3://toast-sites-resources-prod/restaurantImages/c099d526-b3a9-4d11-a302-05ba5fe24f9c/BBQ_PIT_LogoExplore4(1).png | page: https://order.thebarbequepit.com/order/bbq-pit-1349-blossom-hill-road
- l182.png 🇰🇷 Bibimbap House 韩餐 | query: Bibimbap House restaurant logo | media: https://www.capitaland.com/sg/malls/bedokmall/en/stores/mendon/_jcr_content.coreimg.85.600.png/content/dam/capitaland-tenants/Bibimbap%20Dosirak%20logo.png | page: https://capitaland.com/sg/malls/bedokmall/en/stores/mendon.html
- l183.png 🇰🇷 Cast Iron Pot 韩式烤肉 | query: Cast Iron Pot restaurant logo | media: https://castironpotbbq.com/cdn/shop/files/CastIronPot_Logo_wt.png?v=1708468455&width=500 | page: https://lumitra.io/company-intelligence/castironpotbbq.com
- l184.png 🍗 Bonchon 炸鸡（Staten Island） | query: Bonchon （） restaurant logo | media: https://static.mycareersfuture.gov.sg/images/company/logos/c99f7bf928620b6009e5903af64f2b94/bonchon-singapore.png | page: https://www.mycareersfuture.gov.sg/companies/bonchon-singapore-201129708Z
- l185.png 🍔 Joyce's Tavern 汉堡 | query: Joyce's Tavern restaurant logo | media: https://cdn.myguestdiary.com/uploads/1634/_webicons_637297336195368307_joyce_s-bar-_-lounge-large-png-just-name.png?width=0&height=0&upscale=false | page: https://www.joycesinishowen.com/?lang=el
- l186.png 🍖 Forest BBQ | query: Forest BBQ restaurant logo | media: https://forest.rs/wp-content/uploads/2023/06/logo-forest-final.png | page: https://forest.rs
- l2188.png 金刚山 Kum Gang San | query: 金刚山 Kum Gang San logo | media: https://www.newyorkyimby.com/wp-content/uploads/2024/08/138-30-Northern-Boulevard-in-Flushing-Queens.png | page: https://www.newyorkyimby.com/2024/08/permits-filed-for-138-30-northern-boulevard-in-flushing-queens.html
- l187.png Umi Hotpot Sushi & Seafood Buffet | query: Umi Hotpot Sushi & Seafood Buffet restaurant logo | media: https://renaudconsulting.net/wp-content/uploads/2024/02/Umi-logo.png | page: https://renaudconsulting.net/tenant/umi-buffet/
- l188.png Hibachi Grill & Supreme Buffet 布朗克斯店 | query: Hibachi Grill & Supreme Buffet restaurant logo | media: https://cdn-assets.saveon.com/images/1396021635-logo | page: https://www.homepros.com/merchants/hibachi-grill-supreme-buffet-in-spring-lake-park/5817
- l189.png Flaming Grill & Modern Buffet East Hanover店 | query: Flaming Grill & Modern Buffet East Hanover restaurant logo | media: https://cdn.shopify.com/s/files/1/0963/1730/files/logo-icon.png?v=1596508516 | page: None
- l190.png Eat Well Modern Buffet | query: Eat Well Modern Buffet restaurant logo | media: https://swipebystorageaccount.blob.core.windows.net/images/Website/menuBarLogoImage657_639177330477188434.png | page: https://www.eatwellmodernbuffetnj.com/
- l191.png Dynasty Buffet | query: Dynasty Buffet restaurant logo | media: https://dynasty.nu/wp-content/uploads/2023/06/1.jpeg | page: https://dynasty.nu/vare/a31-vegetar-big-futomaki-5-stk/
- l192.png Royal Hibachi Buffet | query: Royal Hibachi Buffet restaurant logo | media: https://s3.ezordernow.com/RE1588713808/logo.png | page: https://www.royalbuffetberlin.com/
- l193.png Sakura Japanese Buffet | query: Sakura Japanese Buffet restaurant logo | media: https://cdn-assets.saveon.com/images/1451924224-logo.jpg | page: https://www.homepros.com/merchants/sakura/354939
- l194.png Ocean Super Buffet | query: Ocean Super Buffet restaurant logo | media: https://irp.cdn-website.com/d31a43fa/dms3rep/multi/opt/Ocean_Buffet_logo-removebg-preview-531w.png | page: http://www.oceansuperbuffet.com
- l195.png Gen Korean BBQ House | query: Gen Korean BBQ House restaurant logo | media: https://cdn.prod.website-files.com/69309d7ecaf713d3affd0037/69319dae89b385d052374893_nav-logo-1.png | page: https://www.genkoreanbbq.com/
- l196.png Shady Maple Smorgasbord | query: Shady Maple Smorgasbord restaurant logo | media: https://www.hennypenny.com/wp-content/uploads/2024/09/Blogs-720x448-2024-09-18T100344.097-min.png | page: https://www.hennypenny.com/articles/case-study/shady-maple-fried-chicken-henny-penny/
- l197.png 川山甲 | query: 川山甲 logo | media: https://955qw.com/zb_users/upload/2026/01/202601291769695850494824.png | page: http://955qw.com/post/228.html
- l198.png 江南 Jiang Nan | query: 江南 Jiang Nan logo | media: https://ny.nychinaren.com/images/company/logo4/6__49491__56127.png | page: https://www.nychinaren.com/company/task_image/id_49491/%E6%B1%9F%E5%8D%97%E9%A3%9F%E5%BA%9C.html
- l2201.png Asian Jewels 海鲜酒楼 | query: Asian Jewels 海鲜酒楼 logo | media: https://www.bloggang.com/data/illstandbyyou/picture/1424319552.jpg | page: https://www.bloggang.com/mainblog.php?id=illstandbyyou&month=19-02-2015&group=8&gblog=32
- l200.png Jade Asian 酒楼 | query: Jade Asian 酒楼 logo | media: https://menu.restaurant-jade.com/assets/logo.png | page: https://menu.restaurant-jade.com/
- l201.png 君豪大酒楼 Royal Queen | query: 君豪大酒楼 Royal Queen logo | media: https://blueskycreativestudio.com/zh-cn/images/misc/pic5.jpg | page: https://blueskycreativestudio.com/zh-cn/index.html
- l202.png 添好运 Tim Ho Wan | query: 添好运 Tim Ho Wan logo | media: https://www.terminal21.co.th/pattaya/wp-content/uploads/2016/11/tim-ho-wan.png | page: https://www.terminal21.co.th/pattaya/%e0%b8%a3%e0%b9%89%e0%b8%b2%e0%b8%99%e0%b8%97%e0%b8%ad%e0%b8%87-%e0%b8%ad%e0%b8%b6%e0%b9%89%e0%b8%87-%e0%b9%80%e0%b8%ae%e0%b8%87-%e0%b8%ab%e0%b8%a5%e0%b8%b5/
- l203.png 湖滨大酒楼 Golden Lake Pavilion | query: 湖滨大酒楼 Golden Lake Pavilion logo | media: https://img.bosszhipin.com/beijin/upload/com/logo/20250522/7b5b554d84f9729c32cea69d919126e7d6d61e2195722220c4c08916d6f9b6e01eb0797ed1ac1b70.png.webp | page: https://www.zhipin.com/zhaopin/fcf5ab071e1258f30n1_29u1Eg~~/
- l204.png 翡翠名宴 Grand Jade | query: 翡翠名宴 Grand Jade logo | media: https://speiso.com/static/img/logo-jade-garden.webp | page: https://speiso.com/
- l205.png 鹿鸣春（法拉盛） | query: 鹿鸣春（法拉盛） logo | media: https://play-lh.googleusercontent.com/dPSE87yeS5YeA2uhpxTF8VCWjKNt-_vHDR3ixw4uYdI3_EslXhFCfLDyjWHEv3t-HSq4=s512 | page: None
- l208.png 云吞妹 Maxi's Noodle | query: 云吞妹 Maxi's Noodle logo | media: https://itin-dev.wanderlogstatic.com/freeImage/aMXMODXMQxV0bsAO2IJIWQv3eGFd0V1w | page: https://Wanderlog.com/place/details/981791
- l207.png 蜀巷 Alley 41 | query: 蜀巷 Alley 41 logo | media: https://img.1shop.tw/w549EmdOjNK69JER7GyZQeKY/1LPZao453vWdLy02lQAR86mM/original.jpg | page: https://alleys8118.my1shop.com/
- l2210.png 藤椒屋 Teng Jiao Wu | query: Teng Jiao Wu Flushing restaurant | media: https://img-novel.daysneo.com/talk_02/thumb_ceeca97ec9f9c551418348b8e291281f.jpeg | page: https://novel.daysneo.com/works/episode/e98896cc40c86c2f48c0b3b8440c540c.html
- l209.png 西塔烤肉 Xi Top BBQ | query: 西塔烤肉 Xi Top BBQ logo | media: https://image01.fantuan.ca/image/default/2065909181319335936@2400@fantuan.api@@@webp.jpg | page: https://wwwbeta.fantuanorder.com/fr-FR/store/Restaurant/ca-4811635
- l210.png 白熊 White Bear | query: 白熊 White Bear logo | media: https://coaris.co.jp/img/whitebear_logo.png | page: https://www.coaris.co.jp/
- l211.png 老船长饺子 | query: 老船长饺子 logo | media: https://img.bosszhipin.com/beijin/upload/com/logo/20250823/7b5b554d84f9729c744540776b9b618928cee816ead73ba87fe5bf0aba1a45bfa712dcef47647eaf.png.webp | page: https://m.zhipin.com/zhaopin/5cbda873ac504ab90nVy2tS_Fw~~/
- l2214.png Corner 28 烧腊 | query: Corner 28 烧腊 logo | media: https://s3-media0.fl.yelpcdn.com/bphoto/kyevd7aQZGhmaaCiX_8fPw/1000s.jpg | page: https://fi.m.yelp.fi/biz/corner-28-flushing-3
- l213.png 手工饺子 Handmade Dumpling | query: 手工饺子 Handmade Dumpling logo | media: https://lirp.cdn-website.com/8e0bc394/dms3rep/multi/opt/logo+PDF-1920w.png | page: https://www.handmadedumplingsnoodles.com/
- l214.png 湘水山庄 Hunan Cafe | query: 湘水山庄 Hunan Cafe logo | media: https://irp.cdn-website.com/6c6a83a1/dms3rep/multi/opt/hunan+logo-473w.png | page: https://www.hunancafefood.com/
- l217.png 邓记云南米线 Deng Ji | query: 邓记云南米线 Deng Ji logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/38d3a1ac-b092-4539-9cc1-404213a7cccc.cover_DENG%20JI%20VI | page: https://www.doordash.com/store/deng-ji-vi-restaurant-in-levittown-26195100/height=100
- l216.png 老克勒上海菜 | query: 老克勒上海菜 logo | media: https://img.bosszhipin.com/beijin/upload/com/logo/20250720/7b5b554d84f9729c66198f270fe0068457e96d4e75ad5f3711ecc3eb2f7b5c7c7b263c0380277a31.png.webp | page: https://www.zhipin.com/zhaopin/89ffb3f8b6b5841a0XV539m5GA~~/
- l2219.png 福润 Fu Run | query: Fu Run Flushing restaurant logo | media: https://i.pinimg.com/474x/a6/6d/da/a66dda08cb68d0dd605eb46ca674136c.jpg | page: None
- l2220.png Sichuan Impression 川菜 | query: Sichuan Impression 川菜 logo | media: https://itin-dev.wanderlogstatic.com/freeImage/KQ6VMFT8r6SkDXgPtwPdeWfmgfsM64dE | page: https://Wanderlog.com/place/details/377971
- l219.png 闽都盛宴 | query: 闽都盛宴 logo | media: https://www.mindushengyan3607.com/wp-content/uploads/mindushengyan3607.com/2026/06/ChatGPT-Image-Jun-20-2026-02_19_48-PM-980x343.png | page: https://www.mindushengyan3607.com/
- l220.png Nurlan 新疆菜 | query: Nurlan 新疆菜 logo | media: https://cdn.gameram.com/pictures/89db520a-c3a0-42df-a273-107e2ace20f7 | page: None
- l221.png 新世界美食广场 | query: 新世界美食广场 logo | media: https://static.spotapps.co/website_images/ab_websites/287440_website_v1/contact_image_deco.png | page: https://mekongpalace.com/
- l2224.png 黄金商场 Golden Mall | query: 黄金商场 Golden Mall logo | media: https://cdn.vox-cdn.com/thumbor/QbTzqlvBYZjpQsWimb9M9cxfAbw=/0x0:2048x1360/1200x675/filters:focal(859x438:1185x764)/cdn.vox-cdn.com/uploads/chorus_image/image/73290207/GMExterior.0.jpg | page: https://mavink.com/explore/Golden-Tower-Mall
- l223.png 东方自助 East Buffet | query: 东方自助 East Buffet logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/f7f7f7b6-8e9a-4602-94b2-f87a8a4ad77e.png | page: https://www.doordash.com/en-CA/en-NZ/store/east-buffet-austin-459186/
- l224.png 🍵 Prince Tea House | query: Prince Tea House restaurant logo | media: https://website-cdn.menusifu.com/wp-content/uploads/princeteahousenola.com/2025/06/Prince-Tea-House-Brunch-Restaurant-LOGOL-Metaurie.png | page: https://www.princeteahousenola.com/
- l225.png 老成都 Lao Chengdu | query: 老成都 Lao Chengdu logo | media: https://img.xiangmu.com/logo/202502/1740559533COLRBAT.png | page: https://www.xiangmu.com/xm/yjxy/
- l226.png 杨国福麻辣烫 | query: 杨国福麻辣烫 logo | media: https://poi-pic.cdn.bcebos.com/swd/30dc912c-519c-3166-afac-befe8438a140.jpg | page: https://www.sgpabj.com/bendi/qujing/meishi/xiaochikuaicandian/53.html
- l227.png 张亮麻辣烫 | query: 张亮麻辣烫 logo | media: https://www.jem.sg/contentassets/9d35814a024940e7afb3a94d3902aa91/7logo-380x275px.jpg?width=300&height=400&upscale=false&format=webp&mode=max&quality=80 | page: https://www.jem.sg/store-directory/zhang-liang-mala-tang/
- l228.png 夸父炸串 | query: 夸父炸串 logo | media: https://pic.597.com/logo/2024/03/21/2403211019315656Z.png | page: https://chaoyang.597.com/com-2cd9db6639843/
- l229.png 喜茶 HEYTEA | query: 喜茶 HEYTEA logo | media: https://www.worthyland.com/uploads/2019/08/021455044844.jpg | page: https://www.worthyland.com/index.php?c=article&a=type&tid=10
- l230.png 一芳台湾水果茶 | query: 一芳台湾水果茶 logo | media: https://pic.mksucai.com/00/05/66/10bcef0bc1852bce.webp | page: https://www.mksucai.com/png/ynwlwezq.html
- l231.png 贡茶 Gong cha | query: 贡茶 Gong cha logo | media: https://wdyuanyang.oss-cn-hongkong.aliyuncs.com/uploads/20260319/357a43289080d9343f26237f8966442c.png | page: https://www.gd-yuanyang.com/
- l232.png 南翔小笼包 | query: 南翔小笼包 logo | media: https://assets.simon.com/tenantlogos/36081.png | page: https://www.simon.com/mall/mall-of-georgia/stores/nan-xiang-xiao-long-bao
- l233.png 上海豫园 Shanghai You Garden | query: 上海豫园 Shanghai You Garden logo | media: https://shanghaiyougardennyc.com/images/logo.png | page: https://www.shanghaiyougardennyc.com/
- l2236.png 家有炖罐 | query: 家有炖罐 logo | media: https://pic.0598777.com/Fnjs1tWL3kpzyK-bRC3mzJgBW2q4 | page: http://www.0598777.cn/detail.php?infoid=436922
- l235.png 家味 | query: 家味 logo | media: https://unitotem.com/public/images/tmkoo/73051962.jpg | page: http://unitotem.com/trademark/3070
- l236.png 潭头王记福州鱼丸 | query: 潭头王记福州鱼丸 logo | media: https://ny.nychinaren.com/images/company/logo4/6__53573__70016.jpg | page: https://www.nychinaren.com/restaurant/task_view/id_53573.html
- l237.png 鱼掌柜 | query: 鱼掌柜 logo | media: https://img.bosszhipin.com/beijin/upload/com/logo/20240507/7b5b554d84f9729c0e95c2c095e4ea887a054273c0a7c7d8f64311e061c7e4d93e1fc41651170bff.jpg.webp | page: https://m.zhipin.com/zhaopin/d7fbf0d24ba4c4ee1HV839y1EA~~/
- l240.png 酒号炭烤烧烤 Jiuhao BBQ | query: 酒号炭烤烧烤 Jiuhao BBQ logo | media: https://mms.img.susercontent.com/tw-11134216-820l8-mr0xhjczf9c579_tn | page: https://shopee.tw/loveshare01
- l239.png 刘阿姨私房菜 | query: 刘阿姨私房菜 logo | media: https://tradetm.zbjimg.com/904/d7e298e390df9552a254360f7d2390d7.jpg | page: None
- l1242.png 许厨 Xu Chu | query: Xu Chu Flushing restaurant | media: https://xusichuan.com/assets/hero-photo.jpg | page: https://xusichuan.com/es/about/
- l241.png 耙耳朵 · 四川毛血旺 | query: 耙耳朵 · 四川毛血旺 logo | media: https://epweike-storage.obs.cn-east-2.myhuaweicloud.com/kubeijie/png/5d319544552da937e062b35c.png | page: https://www.kubeijie.com/39_6894.html
- l2244.png 湘当有料 Young and Rich | query: 湘当有料 Young and Rich logo | media: https://s3-media0.fl.yelpcdn.com/bphoto/YHxseNZpZ1VnTd92iNKjuQ/348s.jpg | page: https://m.yelp.se/biz/young-and-rich-flushing-5
- l243.png 湖南嗦粉 Hunan Noodle | query: 湖南嗦粉 Hunan Noodle logo | media: https://images.cdn-files-a.com/uploads/9097210/2000_636b5342ed945.jpg | page: https://www.998visa.net/%E6%8E%A8%E8%8D%90%E5%95%86%E5%AE%B6/%E9%A9%AC%E5%B0%BC%E6%8B%89%E6%B9%96%E5%8D%97%E9%A4%90%E5%8E%85%E6%B9%96%E5%8D%97%E7%B1%B3%E7%B2%89%E6%B9%96%E5%8D%97%E9%BA%BB%E8%BE%A3%E7%83%AB%E6%B9%96%E5%8D%97%E6%B9%98%E8%8F%9C%E6%8E%A8%E8%8D%90manila-pasay-makati-bgc
- l244.png 糖潮滋味馆 Golden Wonton King | query: 糖潮滋味馆 Golden Wonton King logo | media: https://huawei-food-cms.grab.com/compressed_webp/merchants/1-C4M1SBLHAENVGX/hero/0746e0d3a80b4db28360d5b1ef31e61e_1697954127624906537.webp | page: None
- l2247.png 粥之家 Congee Village | query: 粥之家 Congee Village logo | media: https://whereyoueat.com/r_gallery_images/rgallery-29494/202409100613501083.jpg | page: https://whereyoueat.com/The-Pickle-Guys-27640.html
- l2248.png 一间小店 · 重庆红油现切辣卤 | query: 一间小店 · 重庆红油现切辣卤 logo | media: https://static7.orstatic.com/userphoto3/photo/2P/24XS/0F74AM20B69760CA3A25D3lv.jpg | page: None
- l247.png 二猴烧鸡 | query: 二猴烧鸡 logo | media: https://img.bosszhipin.com/beijin/upload/com/logo/20220524/7b5b554d84f9729c3c763d2ccbb2746b8279163c671f4fcac1d5ad0e1d8abf1691340edf8db91c17.png | page: https://m.zhipin.com/zhaopin/cf9b641680c9543303Z-2ty-Eg~~/
- l2250.png 烫麻辣烫 | query: 烫麻辣烫 logo | media: https://img-us.didaudo.net/us-locations/US/000/000/76/zhang-liang-spicy-hot-pot.jpg?output=webp&fit=cover&w=800&h=600 | page: https://monaghansrvc.com/post/the-23-most-popular-hot-pot-restaurants-in-new-york-city.p352
- l249.png 表妹螺蛳粉 | query: 表妹螺蛳粉 logo | media: https://tradetm.zbjimg.com/tm/c0/da/97/70310056.jpg | page: None
- l252.png 牛道粉面 Niuddo | query: 牛道粉面 Niuddo logo | media: https://img.bosszhipin.com/beijin/upload/com/logo/20260403/7b5b554d84f9729c651f7259e81deb2b7466feb72a8beaec68b7e12c8cf1e1b342e87d0a5787d679.jpeg.webp | page: https://m.zhipin.com/zhaopin/9af5b53911ed5a781XJ739y-Fw~~/
- l251.png 肥妹仔 Kitchen 999 | query: 肥妹仔 Kitchen 999 logo | media: https://play-lh.googleusercontent.com/Wv7rR-CMuzw59_DE8Ul5yCpAUDEkNjIfLtvW2nyLUNtLRxsDww1DgbmSvLLqCcdSMUk | page: https://chrome-stats.com/d/net.kitchen99.kitchen99/reviews
- l1254.png 羊东家 Yang Dong Jia | query: Yang Dong Jia Flushing restaurant | media: https://cdn.corner.inc/place-photo/google-gallery/1420991/823a067a38d084ef0552d60d21d90619.jpeg | page: https://www.corner.inc/place/ppuU1HFN9C6K
- l2255.png 旺旺烧腊饭 Wang Wang | query: 旺旺烧腊饭 Wang Wang logo | media: https://app.karpo.ai/_next/image?url=https%3A%2F%2Fasset-media.machine-pulse.net%2Fcdn-cgi%2Fimage%2Ffit%3Dscale-down%2Cformat%3Dauto%2Cmetadata%3Dnone%2Conerror%3Dredirect%2Cquality%3D82%2Cwidth%3D1280%2Fuploads%2Fsha256%2F091e9d5b4fc5e833bfd06266b0ec3bb8396fcb82d4925db70fa39f7f03f5fc7c.jpg&w=1920&q=75 | page: https://app.karpo.ai/explore/experience/wang-wang-queens
- l254.png Shakalaka Bakery | query: Shakalaka Bakery restaurant logo | media: https://d2s742iet3d3t1.cloudfront.net/restaurant_service/restaurants/a5c70470-f4df-49ed-b651-e54f7fd4c300/Restaurant/e0af564d-3f57-4dd7-9932-c5fb6e226c46.png | page: https://order.toasttab.com/online/shakalaka-bakery-136-76-roosevelt-avenue/item-taro-pork-floss-cake8inch_ad2aad18-9ca0-479c-a71e-0bd54446aa2a
- l255.png 鲍师傅糕点 Bao's Pastry | query: 鲍师傅糕点 Bao's Pastry logo | media: https://cdn-official.baosfpastry.com/cn/images/logo_footer.png | page: https://www.baosfpastry.com/
- l256.png 茉莉奶白 Molly Tea | query: 茉莉奶白 Molly Tea logo | media: https://static.hungrypanda.co/crm/17791647214984a673efd3f5845ca88686f08862c5cb6.jpg | page: https://usa.hungrypanda.co/shop?shopId=78606571&brand=hungrypanda&channel_source=linkout&delivery_method=2&is_gfo=1&isRedirect=1&rwg_token=AFd1xnGlcGcbvZbOdW2rxAjH3F7YQGNqjp3qHJU7ROEua3DtraUQ57oI0iQDQUytRWkF9hz7Njg7GeVyCXG2mcAbwrNaScdt6Q%3D%3D
- l257.png 状元茶事 Tea Scholar | query: 状元茶事 Tea Scholar logo | media: https://img.bosszhipin.com/beijin/upload/com/logo/20211027/7b5b554d84f9729cdfd58e1a0c8fb8e79362e74127d41d158af21b60ba85cf88a41edc95cd5a65d8.png | page: https://www.zhipin.com/zhaopin/8af3c4e6121313ec0nFy3t2_Eg~~/
- l258.png 茶百道 TeaByDo | query: 茶百道 TeaByDo logo | media: https://www.33cy.cn/uploadfile/202305/ab4fdd53c2fd4.jpg | page: https://www.33cy.cn/zixun/290054.html
- l259.png 悸动 TEAPULSE | query: 悸动 TEAPULSE logo | media: https://d2s742iet3d3t1.cloudfront.net/restaurants/restaurant-336623000000000000/restaurant_1789678315.png | page: https://www.toasttab.com/teapulse-flushing-37-17-prince-st/giftcards
- l2262.png 麻辣空间 Hot Space | query: 麻辣空间 Hot Space logo | media: https://pub-15fb1f5e314b4a63a11ac433853710ba.r2.dev/photos/5f9e0661-1a2a-446d-ab7a-556e8882c873/fb3193565d9a.webp | page: https://businessesmap.com/us/ny/brooklyn/italian-restaurants/mama-raos/menu
- l261.png 太二酸菜鱼 Tai Er | query: 太二酸菜鱼 Tai Er logo | media: https://www.ysbeat.com/images/brands/%E5%A4%AA%E4%BA%8C%E9%85%B8%E8%8F%9C%E9%B1%BC.png | page: https://ysbeat.com
- l262.png 农耕记湖南菜 Nong Geng Ji | query: 农耕记湖南菜 Nong Geng Ji logo | media: https://pic.offertodayhk.com/server/avatar/20250901/8950ff42b41a4f0aa26cea6104aa7f31_s.png.webp | page: https://www.offertoday.com/en/job/yJBzCLaA-SHIJzhVKRak8w==
- l263.png 十八梯邓凳面 | query: 十八梯邓凳面 logo | media: https://img08.zuizhifu.com/uploads/picture/20240522/3LuiyTEoQm2pB8M90EXiWI4OFYKYv02s96VVLQlv.jpg | page: https://m.zuizhifu.com/xiangmu/61557
- l264.png 敦煌兰州牛肉面（法拉盛） | query: 敦煌兰州牛肉面（法拉盛） logo | media: https://img.bamboodeal.com/uploads/20250901/a267885018ca998f6162ebaf964bdb27.png | page: https://en.bamboodeal.com/case.html
- l265.png 奈雪的茶 NaiSnow | query: 奈雪的茶 NaiSnow logo | media: https://www.ninamall.com.hk/uploads/2026/08/NAISNOW.png | page: https://www.ninamall.com.hk/floor_directory/%E5%A5%88%E9%9B%AA/?lang=zh-hans
- l266.png 库迪咖啡 Cotti Coffee | query: 库迪咖啡 Cotti Coffee logo | media: https://img01.10101111cdn.com/download/ucarcdnstore/ucar/img/new/brands/public/04.png | page: https://www.10101111.com/
- l269.png 法大面包 Fay Da Bakery | query: 法大面包 Fay Da Bakery logo | media: https://www.mocanyc.org/wp-content/uploads/2026/07/Fay-Da-Bakery-new-Logo.png | page: https://www.mocanyc.org/event/save-the-date-mid-autumn-family-festival-3/
- l270.png 大班面包 Tai Pan Bakery | query: 大班面包 Tai Pan Bakery logo | media: https://media.karousell.com/media/photos/products/2025/6/24/__1750727154_dc05cc3a_progressive.jpg | page: https://carousell.com.hk/p/徵收-大班西餅物品-1376626199/
- l2271.png Chill Tavern BBQ | query: Chill Tavern BBQ restaurant logo | media: https://images.biterapp.com/5dc2b494-2875-4f2a-9fc0-da8de3cebd0c.jpg | page: https://biterapp.com/restaurants/chill-tavern-bbq-flushing
- l2272.png 天府捞 | query: 天府捞 logo | media: https://ts4.mm.bing.net/th?id=OIP.1fj3uljW2HVilhb0bPAajwHaHa&pid=15.1 | page: None
- l273.png 避风塘 Hong Kong Gourmet | query: 避风塘 Hong Kong Gourmet logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/b528b188-6659-409d-89bf-28f4463d3f09.png | page: https://page-service.doordash.com/store/hong-kong-gourmet-vineland-23034149/
- l274.png 飘香源小馆 | query: 飘香源小馆 logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/42fb21fc-881b-4297-9f03-1d3d9d9e85d5.jpg | page: https://www.doordash.com/en-GB/store/Piao-Xiang-Yuan-Flushing-32759255/
- l2275.png 广州酒家 Golden Hot Pot King | query: 广州酒家 Golden Hot Pot King logo | media: https://img.bigmouthblog.tw/2018/03/1521989065-f0068386dab09388c83a939fd62a3b74.jpg | page: https://bigmouthblog.tw/blog/post/180225
- l276.png 福临门 Chef Wong | query: 福临门 Chef Wong logo | media: https://bin.pocketscan.co.uk/uploads/wong_s_esmjek.png | page: https://nyarlathoteprecordsmailorder.blogspot.com/2022/10/wongs-chinese-restaurant-bristol.html
- l277.png 松来香 Northern Song Lai Xiang | query: 松来香 Northern Song Lai Xiang logo | media: https://tradenf.zbjimg.com/758/8e7884bf72998bfd27fc8586d38bbb89.jpg | page: None
- l278.png 正新鸡排 Zhengxin Chicken Steak | query: 正新鸡排 Zhengxin Chicken Steak logo | media: https://s.gqmg.com/https://wx.qlogo.cn/mmhead/Q3auHgzwzM5UKMMBxdCRrrzQLJeo7xWq2XY7RP4shTXhWicX14mAtGQ/0 | page: http://appid.gqmg.com/mp/TkS-AanDTbab
- l279.png Arthur Avenue 小意大利 | query: Arthur Avenue 小意大利 logo | media: https://stat.ameba.jp/user_images/20200526/23/wearbear/47/d2/j/o1024076814764774421.jpg | page: https://ameblo.jp/wearbear/entry-12599720928.html
- l2280.png 御园 O Mandarin | query: 御园 O Mandarin logo | media: https://www.thechinesequest.com/wp-content/uploads/2026/09/O-Mandarin-Hartsdale-NY-Sign.png | page: https://www.thechinesequest.com/2026/09/review-o-mandarin-hartsdale-ny/
- l281.png 南翔小笼包（长岛） | query: 南翔小笼包（长岛） logo | media: https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/8d/ab/f3/8dabf3fc-13c8-8872-3624-5628c5267ca7/AppIcon-0-0-1x_U007ephone-0-11-0-85-220.png/640x0w.webp | page: None
- l282.png JIA Dim Sum | query: JIA Dim Sum restaurant logo | media: https://d2ncjxd2rk2vpl.cloudfront.net/yingjiaseafooddimsum/online-store/appearance/image/og/beep-logo/logo_8c592906-3d36-480f-e69c-b856224bc1f3 | page: https://yingjiaseafooddimsum.beepit.com/ordering/?type=pickup&h=U2FsdGVkX1%2Bj2ehyp5FdSXzN01itUh3c%2BAmXJA%2FIneGeWrSxby4KmEEzsSWRwuzo
- l2283.png Pearl East | query: Pearl East restaurant logo | media: https://lh5.googleusercontent.com/p/AF1QipN7Q28xP4WzXxUKlKPB9JANyni_kLbWNrXfHdhX | page: https://restaurants-cafes.com/New_York/Manhasset/Pearl_East
- l284.png New Fu Run | query: New Fu Run restaurant logo | media: https://img.bosszhipin.com/beijin/upload/com/logo/20240531/7b5b554d84f9729cacb0892703faddc0ee909e6c274ac8e2bf524b59a104d35294ba8825db5e48fe.jpg.webp | page: https://m.zhipin.com/zhaopin/0c71e135131870010Xx-3t-5Eg~~/
- l2285.png Kitchen Melody | query: Kitchen Melody restaurant logo | media: https://www.eatkey.com/icons/melodys/images/melodys.jpg | page: https://www.eatkey.com/apps/EatRetrieve/?franco=1&rids=1002263
- l286.png Orient Garden | query: Orient Garden restaurant logo | media: https://orientalgarden.no/orient_logo.jpg | page: https://www.orientalgarden.no/index.html
- l287.png The Orient | query: The Orient restaurant logo | media: https://img4.nbstatic.in/tr:w-500/61c5572e1e2731000ba429c1.jpg | page: https://www.nearbuy.com/haora/the-orient-bidhan-nagar?merchantId=123005
- l288.png Fortune Wheel | query: Fortune Wheel restaurant logo | media: https://onlinebestellen-asiarestaurant-fortune.at/cf-cgi/families/24309/resource-types/web-logo.png?ts=2025-11-21T07:36:39 | page: https://onlinebestellen-asiarestaurant-fortune.at/
- l289.png Royal Dim Sum | query: Royal Dim Sum restaurant logo | media: https://down-id.img.susercontent.com/file/id-11134233-8224x-mkn8jrxhni1015 | page: https://shopee.co.id/CHICKEN-KATSU-i.59744852.44559977764
- l290.png Spicy Home Tasty | query: Spicy Home Tasty restaurant logo | media: https://www.spicyhometastylongisland.com/images/logo.png | page: https://www.spicyhometastylongisland.com/
- l291.png Red Tiger Dumpling House | query: Red Tiger Dumpling House restaurant logo | media: https://www.redtigerdumplinghouse.com/images/logo.png | page: https://www.redtigerdumplinghouse.com/
- l292.png 🍵 麒麟金阁 Golden Unicorn | query: 麒麟金阁 Golden Unicorn logo | media: https://thegoldenunicorns.com/assets/images/unicorn-filled.png | page: https://thegoldenunicorns.com/about/
- l293.png 🍵 喜运来大酒楼 House of Joy | query: 喜运来大酒楼 House of Joy logo | media: https://d3vl4j18hk5aoy.cloudfront.net/production/v2/media_items/attachments/000/004/429/small/House_of_Joy--1706213262.png | page: https://www.aaartsalliance.org/lny24
- l294.png 🍵 天仁茗茶 Ten Ren | query: 天仁茗茶 Ten Ren logo | media: https://hamipoint.cht.com.tw/uploads/LOGO/17Life/v2/%E5%A4%A9%E4%BB%81%E8%8C%97%E8%8C%B6.png | page: https://hamipoint.cht.com.tw/store/brand
- l295.png 福州味中味家乡风味 | query: 福州味中味家乡风味 logo | media: https://tradetm.zbjimg.com/826/77be39b488737f990503eab166c490c2.jpg | page: None
- l2296.png New Arping 福州小吃 | query: New Arping 福州小吃 logo | media: https://img.chinarestaurant-luckypalace.com/d38/2509/2166505921425360.webp | page: https://chinarestaurant-luckypalace.com/chinese-restaurants-near-me/new-arping
- l297.png Yung Sun 福州食堂 | query: Yung Sun 福州食堂 logo | media: https://images.glints.com/unsafe/1200x0/glints-dashboard.oss-ap-southeast-1-internal.aliyuncs.com/company-logo/d1a550c48922f70134bd3ef9ec94caea.png | page: https://glints.com/id/opportunities/jobs/kasir/b2ae7c01-df22-4de1-8088-68895edec0cd
- l298.png Shui Mei Cafe 福州汤店 | query: Shui Mei Cafe 福州汤店 logo | media: https://tradetm.zbjimg.com/tm/e3/4a/c1/15035643.jpg | page: None
- l299.png 水饺福州 Shu Jiao Fu Zhou | query: 水饺福州 Shu Jiao Fu Zhou logo | media: https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/8d/ab/f3/8dabf3fc-13c8-8872-3624-5628c5267ca7/AppIcon-0-0-1x_U007ephone-0-11-0-85-220.png/640x0w.webp | page: None
- l2300.png 🍵 百乐门 Pacificana | query: 百乐门 Pacificana logo | media: https://crownsigns.com/wp-content/uploads/2023/01/tinBldg11-1024x680.png | page: https://crownsigns.com/project/tin-building/tinbldg11/
- l2301.png 🍵 Park Asia | query: Park Asia restaurant logo | media: https://res.cloudinary.com/the-infatuation/image/upload/c_fill,w_640,ar_4:3,g_auto,f_auto/cms/reviews/park-asia/banners/1580477312.03 | page: None
- l2302.png 美食林鱼丸 Maylin Garden | query: 美食林鱼丸 Maylin Garden logo | media: https://cdn.prod.website-files.com/6175ee4649b194356a833ab7/68354e4118651e9415b586e5_2025-05-26%20May%20Garden.webp | page: https://www.offtheeatenpath.ca/event/taste-asia-2025
- l2303.png 福州来来小吃 Lai Lai | query: 福州来来小吃 Lai Lai logo | media: https://img.bosszhipin.com/beijin/upload/com/logo/20250501/7b5b554d84f9729c5f134870753a47c6bea0d0c40d7c17e57b73fe4d15590e259013968f09645cf9.jpg.webp | page: https://m.zhipin.com/zhaopin/5b99602e9bce99400nx72Nq4Eg~~/
- l2304.png 万达福州菜 Wan Da | query: 万达福州菜 Wan Da logo | media: https://tmpic.tmkoo.com/712bc706dd643f88 | page: None
- l2305.png 合一小吃 He Yi | query: 合一小吃 He Yi logo | media: https://play-lh.googleusercontent.com/UbuuTXDOOCQI5tCU4a4JfkY7Y-CTrH69-YnT3laIpIJ9BrTFl_G97LL-3gss85DWGh8v=h500 | page: None
- l306.png Lucky Zhang 福州菜 | query: Lucky Zhang 福州菜 logo | media: https://lh3.googleusercontent.com/AIT8MiyF2klsOxhDHn0Cx3hFBqmsBefUh6iTGa8Gj8xF07NqBZfEhwKNSIkiwYxyCe4s | page: None
- l307.png Fat Chen 福州菜 | query: Fat Chen 福州菜 logo | media: https://pbs.twimg.com/media/EJitEq4UYAEhkaY.jpg | page: http://coioed.pk/90565273080.htm
- l308.png 翁记 WengJi | query: 翁记 WengJi logo | media: https://daq.dongdonghao.com/storage/data/brandlogo/1746914565061869804.png | page: https://daq.dongdonghao.com/category.php?id=619&display=list&page=39&sort=comments_number&order=ASC
- l309.png 沙县小吃 Shaxian | query: 沙县小吃 Shaxian logo | media: https://cdn.gtn9.com/02-12-2024/4A38868D4F1D468C8BA102EEEE0C.png?x-oss-process=image/resize,w_1088 | page: https://ecywang.com/pic/%e6%b2%99%e5%8e%bf%e5%b0%8f%e5%90%83%e5%9b%be%e6%a1%88%e6%95%88%e6%9e%9c%e5%9b%be/
- l310.png 🥩 Pat's King of Steaks | query: Pat's King of Steaks restaurant logo | media: https://www.eatlife.net/images/pats-king-of-steaks-logo.png | page: https://www.eatlife.net/pats-king-of-steaks.php
- l311.png 🥩 Geno's Steaks | query: Geno's Steaks restaurant logo | media: https://weareem.com/wp-content/uploads/2021/03/Genos-01.png | page: https://www.weareem.com/
- l312.png 🍖 John's Roast Pork | query: John's Roast Pork restaurant logo | media: https://bridgewave.io/objects/merchant-logos/f532fa10-a7eb-43bf-af22-0c29e0ad4669.png | page: https://bridgewave.io/
- l2313.png 🏪 Reading Terminal Market | query: Reading Terminal Market restaurant logo | media: https://pixelfed.fr/storage/m/_v2/699558101754311662/0e43b1202-69768b/pXvT1qHiqjgo/rtbfRK4XkE9x4DJbmpMkOmbOw0FFbam48ZME63Ro.jpg | page: None
- l314.png 🦆 Sang Kee Peking Duck House | query: Sang Kee Peking Duck House restaurant logo | media: https://d1w7312wesee68.cloudfront.net/BCgHN97sFNqMzcS5TmVb7Q_NFfqIH4VAwvUM9icLDRA/resize:fit:720:720/plain/s3://toasttab/restaurants/restaurant-148787000000000000/menu/items/6/item-800000005903669976_1759699581.jpg | page: https://order.toasttab.com/online/sangkeechinatown
- l315.png 🥟 Dim Sum Garden | query: Dim Sum Garden restaurant logo | media: https://www.dimsumgarden.pl/assets/img/logo-bl.png | page: https://www.dimsumgarden.pl/
- l316.png 🌶️ EMei 峨嵋 | query: EMei 峨嵋 logo | media: https://img.qianggen.net/uploadfile/2024/0407/thumb_430_430_20240407103701408.jpg | page: https://www.qianggen.net/tuangou.php?/%E7%99%BE%E5%AD%90%E6%B9%BE/?loc
- l2317.png 🍜 Nan Zhou Hand Drawn Noodle House | query: Nan Zhou Hand Drawn Noodle House restaurant logo | media: https://res.cloudinary.com/the-infatuation/image/upload/c_fill,w_496,ar_4:3,g_center,f_auto/cms/reviews/nan-zhou-hand-drawn-noodle-house/banners/1581656862.13 | page: https://www.postcard.inc/@foodandwine/p/orltN9neexb/vernick-fish
- l318.png 🍽️ Shady Maple Smorgasbord | query: Shady Maple Smorgasbord restaurant logo | media: https://www.hennypenny.com/wp-content/uploads/2024/09/Blogs-720x448-2024-09-18T100344.097-min.png | page: https://www.hennypenny.com/articles/case-study/shady-maple-fried-chicken-henny-penny/
- l319.png 🍫 Hershey's Chocolate World | query: Hershey's Chocolate World restaurant logo | media: https://strapi.globalagents.net/uploads/small_Hershey_s_Chocolate_World_Logo_ae5ed351ee.jpg | page: https://globalagents.ca/news/hershey-s-chocolate-world-is-decking-the-halls-with-all-new-experiences
- l320.png 🥪 Primanti Bros | query: Primanti Bros restaurant logo | media: https://cranberrytownshipems.org/wp-content/uploads/2025/06/image-6.png | page: https://cranberrytownshipems.org/training/12th-annual-cranberry-township-ems-training-blitz/
- l321.png 华园 Hwa Yuan Szechuan | query: 华园 Hwa Yuan Szechuan logo | media: https://qunlifoods.nl/wp-content/uploads/2021/05/3huayuanlogo.png | page: https://qunlifoods.nl/ourgrocery/
- l2322.png 合记 Hop Kee | query: 合记 Hop Kee logo | media: https://novaontheroad.com/wp-content/uploads/2026/12/Hop-Kee-Restaurant.jpg | page: https://novaontheroad.com/these-10-old-school-new-york-chinese-restaurants-have-kept-locals-coming-back-for-decades/
- l323.png Ping's 海鲜酒家 | query: Ping's 海鲜酒家 logo | media: https://play-lh.googleusercontent.com/vdJ6cpnJmrK14s-soWuGhG0Ttdwoi7nULvOT1HLdMc7b98-LT8EZFv2ym6JPRIIdxA=s512 | page: None
- l2324.png 河南风味 Spicy Village | query: 河南风味 Spicy Village logo | media: https://avatars.mds.yandex.net/get-vertis-journal/4465444/Detailreiche_Fassade_eines_chinesischen_Nudelrestaurants.png_1797415403547/1600x1600 | page: https://openkitchen.eda.yandex/article/places/guides/chego-ne-hvataet-almaty
- l325.png 开封府饺子 Kai Feng Fu | query: 开封府饺子 Kai Feng Fu logo | media: https://play-lh.googleusercontent.com/bW2xxukaHgCEy0NzFTsJI6s4dTn-rV5PPYbopvtypfn6QDDWfrFfH8lW5mPw1U3WkD8=w480-h960 | page: None
- l326.png 云南风味园 Yun Nan Flavor Garden | query: 云南风味园 Yun Nan Flavor Garden logo | media: https://mms.img.susercontent.com/tw-11134216-7r98x-lyqsqth3qkfo54_tn | page: https://shopee.tw/chenningshan?entryPoint=ShopBySearch&searchKeyword=%E7%B1%B3%E7%B7%9A
- l2327.png 樱桃 Yingtao | query: 樱桃 Yingtao logo | media: https://w42st.com/wp-content/uploads/2024/01/YINGTAO_3607-scaled.jpg | page: None
- l328.png 全聚德 iDen & Quanjude | query: 全聚德 iDen & Quanjude logo | media: https://images.sirved.com/ChIJod2tPlFzhlQRCSDoo93R3-M/ceMAYBOm19.png | page: https://www.sirved.com/city/new_westminster-british_columbia-canada/all/chinese/3?_url=%2Fcity%2Fnew_westminster-british_columbia-canada%2Fall%2FChinese-restaurants%2F3
- l329.png 鸳鸯 Birds of a Feather | query: 鸳鸯 Birds of a Feather logo | media: https://nz.rs-cdn.com/images/nwsdy-q08dp/logo/cropped-49797/h436.png | page: https://www.birdsofafeather-restaurant.co.nz/
- l330.png 汉宫 Han Dynasty | query: 汉宫 Han Dynasty logo | media: https://local.cssdemo.dev/wp-content/uploads/2023/12/han-dynasty.png | page: https://cssoffice.sg/stock/
- l331.png Decoy 北京烤鸭 | query: Decoy 北京烤鸭 logo | media: https://tact-com.jp/site01/wp-content/uploads/2024/03/decoy_list.png | page: https://tact-com.jp/en/property/decoy-en/
- l2332.png Wenwen 台湾菜 | query: Wenwen 台湾菜 logo | media: https://s3-media0.fl.yelpcdn.com/bphoto/n2LHFQgddc7XidvhNPsW2g/348s.jpg | page: https://m.yelp.com.mx/biz/wenwen-brooklyn-2
- l333.png Aberdeen 海鲜早茶 | query: Aberdeen 海鲜早茶 logo | media: https://dinfo.me/aberdeencafe/image/logo.png | page: https://dinfo.me/aberdeencafe/index_en.html
- l334.png Home Taste 东北菜 | query: Home Taste 东北菜 logo | media: https://tradetm.zbjimg.com/tm/49/b9/42/14120318.jpg | page: None
- l335.png 东海大酒楼 East Harbor | query: 东海大酒楼 East Harbor logo | media: https://www.speisewelt.com/storage/restaurants/391/logo.jpg | page: https://www.speisewelt.com/speisekarte/weinheim-gourmet-tempel-weinheim-gmbh-speisekarte
- l336.png 竹园 Bamboo Garden | query: 竹园 Bamboo Garden logo | media: https://www.hongkongairport.com/iwov-resources/image/shop-dine/shopping/Bamboo-garden-logo.png | page: https://www.hongkongairport.com/en/shop-dine/highlights-promotions/cash-coupon
- l337.png 敦煌兰州拉面 | query: 敦煌兰州拉面 logo | media: https://www.lanzhoulamian.com/statics/images/logo.png | page: https://www.lanzhoulamian.com/baike/wenda/2022/07/16/1657902262361.html
- l338.png 蜜雪冰城 MIXUE | query: 蜜雪冰城 MIXUE logo | media: https://img.bosszhipin.com/beijin/upload/com/logo/20210320/f5601670a46012156c3311bb55fc6ebf82b2a3529dbd43ef3f6984607f347acc.png | page: https://m.zhipin.com/zhaopin/f6e7d3d93b09d7ae03V42ti4/
- l2339.png 贡茶（八大道） | query: 贡茶（八大道） logo | media: https://wdyuanyang.oss-cn-hongkong.aliyuncs.com/uploads/20260319/357a43289080d9343f26237f8966442c.png | page: https://www.gd-yuanyang.com/
- l340.png ViVi 奶茶 | query: ViVi 奶茶 logo | media: https://static.thuisbezorgd.nl/images/restaurants/nl/3RPORN7N/logo_465x320.png | page: https://www.vivibubbleteaandmore.nl/
- l341.png 万波 Wan Tea | query: 万波 Wan Tea logo | media: https://www.weekendhk.com/foodpanda-fan-favourite-awards-2026/assets/wanpo-tea-D7gUbBr5.png | page: https://www.weekendhk.com/foodpanda-fan-favourite-awards-2026/excellence-awards-for-f-and-b-brands
- l342.png 西安名吃 Xi'an Famous Foods | query: 西安名吃 Xi'an Famous Foods logo | media: https://www.clover.com/v2/image/officiallogo-800_3194204823697480794.png | page: None
- l343.png 川山甲 Szechuan Mountain House | query: 川山甲 Szechuan Mountain House logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/dce072c1-bff4-41b2-aa76-d008551c7247.png | page: https://doordash.com/en/store/szechuan-mountain-house-boston-29990482/
- l344.png 金丰大酒楼 Jing Fong | query: 金丰大酒楼 Jing Fong logo | media: https://cdn.doordash.com/media/restaurant/cover/Jing-Fong-Restaurant.png | page: https://order.online/store/JingFongRestaurant-54950?hideModal=true&pickup=true
- l345.png 鹿鸣春 Joe's Shanghai | query: 鹿鸣春 Joe's Shanghai logo | media: https://stat.ameba.jp/user_images/20191217/07/o-rora25/90/7e/j/o2048153614680161751.jpg?caw=800 | page: https://ameblo.jp/o-rora25/entry-12560177515.html
- l346.png 北京楼 Peking Duck House | query: 北京楼 Peking Duck House logo | media: https://1gy.d7f.myftpupload.com/wp-content/uploads/2026/04/Peking-Duck-restaurant-Logo-1.png | page: https://pixel-perfect-clone-04776.lovable.app/
- l347.png 倾城 Cafe China | query: 倾城 Cafe China logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/d611bb4a-c407-4c08-9945-f9189b99d3f7.jpg | page: https://www.doordash.com/en-GB/store/cafe-china-2680410/
- l348.png 汉 Dynasty Han Dynasty | query: 汉 Dynasty Han Dynasty logo | media: https://local.cssdemo.dev/wp-content/uploads/2023/12/han-dynasty.png | page: https://cssoffice.sg/stock/
- l349.png 纽约大酒家 Great NY Noodletown | query: 纽约大酒家 Great NY Noodletown logo | media: https://lh3.googleusercontent.com/p/AF1QipM79f0iT9s0mi1FvpIjp6TJlEKthlsm5Nk546cZ=w1220-h920-k-no | page: https://nosleep.city/best-chinese-restaurants-in-nyc-chinatown
- l350.png 和合饭店 Wo Hop | query: 和合饭店 Wo Hop logo | media: https://images.teepublic.com/derived/production/designs/90826298_0/1776602005/i_p:c_191919,bnr_1,s_630,q_90.jpg | page: None
- l351.png 瓦城 Wa Jeal | query: 瓦城 Wa Jeal logo | media: https://fastrong.tw/wp-content/uploads/2022/08/%E7%93%A6%E6%88%90.png | page: https://fastrong.tw/?p=410
- l352.png Birds of a Feather 川菜 | query: Birds of a Feather 川菜 logo | media: https://birdzofafeather.ca/birdz-of-a-feather-logo/ | page: None
- l353.png 麻辣计划 MáLà Project | query: 麻辣计划 MáLà Project logo | media: https://blog.themalamarket.com/mala_project_logo_final_new-gray/ | page: None
- l2354.png 葫芦 Uluh | query: 葫芦 Uluh logo | media: https://lonelypirouette.com/content/images/size/w1600/2025/12/IMG_5230.jpg | page: https://lonelypirouette.com/blog/joes-pizza-hype-foodie-finds/
- l2355.png 新发面包 Xin Fa Bakery | query: 新发面包 Xin Fa Bakery logo | media: https://cdn.menu-world.com/xin-fa-bakery/1.jpg | page: https://xin-fa-bakery.menu-world.com/
- l2356.png 台湾车站 Taiwan Station | query: 台湾车站 Taiwan Station logo | media: https://www.travel.taipei/content/images/attractions/573467/1024x768_attractions-image-z3epvjgx80260ap_yla2ja.jpg | page: https://www.travel.taipei/en/attraction/details/1727
- l357.png 敦煌兰州牛肉面（八大道） | query: 敦煌兰州牛肉面（八大道） logo | media: https://cube.elemecdn.com/1/35/AE605B53642C5BD973509BAA927A6png.png | page: https://ecywang.com/pic/%e7%89%9b%e8%82%89%e6%8b%89%e9%9d%a2logo/
- l358.png King's Kitchen 烧腊 | query: King's Kitchen 烧腊 logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/d35ff945-18b3-43ff-8312-72dc9d12578e.png | page: None
- l359.png Lucky Vegetarian 素食 | query: Lucky Vegetarian 素食 logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/76fb3b50-1bee-4344-83e8-00ede8235f11.png | page: https://www.doordash.com/store/lucky-vegetarian-sunset-park-1422234/
- l360.png 郑卤味福州小吃 | query: 郑卤味福州小吃 logo | media: https://tradetm.zbjimg.com/tm/5c/ba/9e/45802896.jpg | page: https://www.chatm.com/log/search?keyword=638267&queryType=1
- l361.png 香港点心 Hong Kong Dim Sum | query: 香港点心 Hong Kong Dim Sum logo | media: https://hongkongdimsum.com.au/cdn/shop/files/HKDS_Logo.png?v=1668536818&width=600 | page: https://hongkongdimsum.com.au/zh/pages/copy-of-dine-in-or-take-away-menu
- l362.png 川天下 Chuan Tian Xia | query: 川天下 Chuan Tian Xia logo | media: https://img08.zuizhifu.com/uploads/picture/20191031/oIcXrNKkn5c2UmlIhsDTIIIBDizk9SvfbxCaxQPd.jpeg | page: https://m.zuizhifu.com/news/223944
- l363.png 暖心饭团 Nuan Xin Rice Roll | query: 暖心饭团 Nuan Xin Rice Roll logo | media: https://s3-media0.fl.yelpcdn.com/bphoto/aYU3Qjmxea7UKJH3DR-5xQ/348s.jpg | page: https://m.yelp.pt/biz/nuan-xin-rice-roll-new-york-2
- l364.png 金包子 Golden Steamer | query: 金包子 Golden Steamer logo | media: https://yt3.googleusercontent.com/ytc/AIdro_loVUd_MyspCD8LkU7N3Y9jp9fiZTEDPu3SOIsrmR-a5w=s900-c-k-c0x00ffffff-no-rj | page: None
- l365.png 纯百味福州 Chun Bai Wei | query: 纯百味福州 Chun Bai Wei logo | media: https://tradetm.zbjimg.com/tm/6a/6d/ed/42613423.jpg | page: None
- l366.png 游子老鸭粉丝汤 Yozi | query: 游子老鸭粉丝汤 Yozi logo | media: https://cdn.placejoys.com/20913-oy-photo-1.jpg | page: https://yozi-flushing.placejoys.com
- l2367.png 旺旺面家 Wong Wong | query: 旺旺面家 Wong Wong logo | media: https://images.fineartamerica.com/images/artworkimages/mediumlarge/3/big-wong-chinese-restaurant-caren-aronson.jpg | page: https://pxmetalprints.com/featured/big-wong-chinese-restaurant-caren-aronson.html
- l368.png 华丰快餐 Wah Fung No.1 | query: 华丰快餐 Wah Fung No.1 logo | media: https://pub-15fb1f5e314b4a63a11ac433853710ba.r2.dev/photos/b22e7a92-f563-41b8-8b29-7e04b1411b45/573fcbf9ee1a.webp | page: https://businessesmap.com/us/ny/new-york/korean-restaurants/lululala
- l2369.png 大旺 Big Wong | query: 大旺 Big Wong logo | media: https://mitziemee.com/wp-content/uploads/2025/11/2025-11-151-1920x1440.webp | page: https://mitziemee.com/big-wong-lobster-chinatown-nyc/
- l370.png 亿记石磨肠粉 Yi Ji Shi Mo | query: 亿记石磨肠粉 Yi Ji Shi Mo logo | media: https://cdn.10100.com/content/20260608/179789df-b30d-4ab3-bb27-e82c721a4c25.png | page: None
- l371.png 美来 Wah Mei Lai Wah | query: 美来 Wah Mei Lai Wah logo | media: https://media.bestinhood.com/wp-content/uploads/2026/07/mei-lai-wah-logo.png | page: https://www.bestinhood.com/new-york/speciality-cuisine/best-chinese-restaurants-in-new-york/
- l2372.png Fong On 豆腐花 | query: Fong On 豆腐花 logo | media: https://images.happycow.net/venues/1024/25/45/hcmp254583_1657032.jpeg | page: https://www.happycow.net/reviews/fong-on-new-york-city-254583
- l373.png 金兴咖啡 Kam Hing | query: 金兴咖啡 Kam Hing logo | media: https://images.glints.com/unsafe/1200x0/glints-dashboard.oss-ap-southeast-1-internal.aliyuncs.com/company-logo/c7991c46e7e74b017c2c0bc092fc00d4.png | page: None
- l2374.png Super Taste 面馆 | query: Super Taste 面馆 logo | media: https://eastsidefeed.com/wp-content/uploads/2023/08/super-taste-noodles-dumplings.jpg | page: https://eastsidefeed.com/food-and-drink/chinatown-meets-upper-east-side-super-taste-opens-new-location-on-first-avenue/
- l2375.png Vanessa's Dumpling House | query: Vanessa's Dumpling House restaurant logo | media: https://cdn.vox-cdn.com/uploads/chorus_asset/file/7750827/LESVanessas.0.jpeg | page: None
- l376.png Tasty Dumpling | query: Tasty Dumpling restaurant logo | media: https://www.pngitem.com/pimgs/m/309-3097470_dumpling-png-transparent-png.png | page: https://www.pngitem.com/middle/iwwJmmx_dumpling-png-transparent-png/
- l377.png Deluxe Green Bo 绿波廊 | query: Deluxe Green Bo 绿波廊 logo | media: https://logocdn.feigua.cn/BloggLogo/37653c32d92e486baff97f41604d3836.jpg | page: https://dy.feigua.cn/bloggeropen/E29E5744D9D0F606031CE5E99102B430
- l378.png Dim Sum Go Go 点心 | query: Dim Sum Go Go 点心 logo | media: https://dimsumgo.it/wp-content/uploads/2021/09/DIM-SUM-GO-logo-1-1-1536x372.png | page: http://dimsumgo.it/iper-monza
- l379.png 粥之家 Congee Village（曼哈顿） | query: 粥之家 Congee Village（曼哈顿） logo | media: https://hkatvusa.com/images/sponsors/IMG_8400.JPG | page: https://hkatvusa.com/contact.html
- l2380.png 456新上海 | query: 456新上海 logo | media: https://whereyoueat.com/r_gallery_images/rgallery-28051/202405041948422389.jpg | page: https://whereyoueat.com/456-New-Shanghai-28051.html
- l381.png Bo Ky 潮州菜 | query: Bo Ky 潮州菜 logo | media: https://static.takeaway.com/images/restaurants/ch/R1000RRN/logo_465x320.png | page: https://www.bokychinarestaurant.ch/
- l382.png Cha Kee 茶记 | query: Cha Kee 茶记 logo | media: https://images.squarespace-cdn.com/content/v1/5d71a4169079ce0001c5736e/1be2e832-1d20-409f-9d3f-c57f168de422/38.png | page: https://www.brissyeater.com.au/clients
- l383.png Famous Sichuan 川菜 | query: Famous Sichuan 川菜 logo | media: https://images.glints.com/unsafe/320x0/glints-dashboard.oss-ap-southeast-1.aliyuncs.com/company-logo/3d723aacb86b8febc4bebe5d4552c300.jpeg | page: https://glints.com/companies/pt-tata-boga-utama/efae4af3-24a2-4b5c-9c12-856c379b4ac5
- l384.png Joe's Ginger 小笼包 | query: Joe's Ginger 小笼包 logo | media: https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/8d/ab/f3/8dabf3fc-13c8-8872-3624-5628c5267ca7/AppIcon-0-0-1x_U007ephone-0-11-0-85-220.png/640x0w.webp | page: None
- l385.png 蟹宝 Xie Bao Crab House | query: 蟹宝 Xie Bao Crab House logo | media: https://tradetm.zbjimg.com/tm/cb/f0/17/59651037.jpg | page: https://www.chatm.com/log/search?keyword=25998
- l386.png 24味 Spice 24 | query: 24味 Spice 24 logo | media: https://d28f3w0x9i80nq.cloudfront.net/restaurantImages/feba797d-8c06-4daa-8af0-478463e51241/Logo_1_Transparent.png | page: https://order.toasttab.com/online/spice-24-edison/item--fried-milk_00ffff48-3af0-4003-aafb-5540ac389b69
- l2387.png 敦煌兰州牛肉面（艾迪森） | query: 敦煌兰州牛肉面（艾迪森） logo | media: https://mnqmeemfkvwmfuasaing.supabase.co/storage/v1/object/public/restaurant-images/1915-lanzhou-hand-pulled-noodles-dumplings-new-york.jpg | page: https://eatmorels.com/best/noodles-in-new-york
- l388.png 面缘 Noodle's Time | query: 面缘 Noodle's Time logo | media: https://cdn-cloudstaticus.flele.com/businessregularlogo/3s6sqGwaKMIEgck10reU5Q/o.jpg | page: https://San_Jose-Sunnyvale-Santa_Clara.flele.com/food/c12
- l389.png 上海小笼 Wu's Shanghai Dumpling | query: 上海小笼 Wu's Shanghai Dumpling logo | media: https://isteam.wsimg.com/ip/f8b70097-bf9f-49f8-8e50-af7670c96194/logo04.jpg/:/cr=t:0%25,l:0%25,w:100%25,h:100%25 | page: https://steffenie.blogspot.com/2022/07/shanghai-dumpling-house-edison.html
- l390.png 红葱头台式餐厅 Red Onion | query: 红葱头台式餐厅 Red Onion logo | media: https://images.ctfassets.net/tgv5pu8pgmos/2TaBc182OIPOjaCEaBfCGM/47083d65b3f7b9c185707e3eb3afffd3/Red-Onion_STACKED_LOGO_COLOR_FINAL.png | page: https://pos.toasttab.com/partners/directory
- l2391.png 皇都海鲜 New Wonder Seafood | query: 皇都海鲜 New Wonder Seafood logo | media: https://lh5.googleusercontent.com/p/AF1QipPIssMoilYHy8Uw_jnEIUgsmPu1uWqCZ1enORcl=w1080-k-no | page: https://ganiza.me/catalog/edison/seafood/wonder-seafood-restaurant
- l392.png Edison Noodle House | query: Edison Noodle House restaurant logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/1edb013f-8080-4fae-b310-e25bd5814e4f.png | page: https://www.doordash.com/store/edison-noodle-house-edison-23034907/
- l2393.png All Blue Chinese Cuisine | query: All Blue Chinese Cuisine restaurant logo | media: https://lh5.googleusercontent.com/p/AF1QipM1RE6aiD5ZDdei8ibNI_m0nnVZuqymbSTuNMAT=w408-h306-k-no | page: https://promallu.com/toprated/united-states/blue-bay-chinese-cuisine-5meop/
- l394.png 小食代 Tasty Moment | query: 小食代 Tasty Moment logo | media: https://p.nooncdn.com/reviews-partners/partner_assets/311156/logo_ae_1742970958.320762.jpg | page: https://www.noon.com/uae-ar/seller/p-311156/?offer_code=cad8e51aef3bd1ee&sku=Z4AF5A81B76B72AA65C2AZ
- l2395.png Meemah 中马菜 | query: Meemah 中马菜 logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/40240767-7968-4a7c-8986-6fc70db51377.png | page: https://www.doordash.com/store/meama-llc-new-york-38030349/
- l2396.png 上海豫园（贝赛） | query: 上海豫园（贝赛） logo | media: https://lh5.googleusercontent.com/p/AF1QipMHAQyZAuZbHw3ZYTSLAQxpVctzQW7IXbYoouDk=w492-h369-k-no | page: https://www.postcard.inc/places/shanghai-you-garden-ny-2
- l2397.png Guh Song 韩式中餐 | query: Guh Song 韩式中餐 logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/2d620b8b-bfe6-4148-8568-e478f2ce525c.png | page: https://www.doordash.com/fr-CA/en-NZ/store/guh-sung-chinese-restaurant-bayside-134913/
- l2398.png Bell Garden 中餐馆 | query: Bell Garden 中餐馆 logo | media: https://newyork.b-cdn.net/images/listings/312936_300.jpg | page: https://newyorktravel.guide/chinese-212-2
- l2399.png Amy's Chinese Restaurant | query: Amy's Chinese Restaurant restaurant logo | media: https://fastly.4sqi.net/img/general/600x600/76764366_sMrobJ7MPuiIEaOOg7HT8hPaA1Vyktijr3gSEashns8.jpg | page: https://anodkatod.ru/amy/restaurant/
- l2400.png New King Wok | query: New King Wok restaurant logo | media: https://whereyoueat.com/r_gallery_images/rgallery-27487/202403112212186243.jpg | page: https://whereyoueat.com/L.A-Sweets-30941.html
- l401.png 翠湖海鲜酒家 Happy Garden | query: 翠湖海鲜酒家 Happy Garden logo | media: https://d1uz2kmrg3qq0r.cloudfront.net/happygardensonline.orderup.com.au/images/theme/logo/default/Logo1@3x.png | page: https://happygardensonline.orderup.com.au/stores
- l402.png 四四南村 Four Four South Village | query: 四四南村 Four Four South Village logo | media: https://images.squarespace-cdn.com/content/v1/68bfb636eea71a6a246790be/83ad886f-114b-4801-853f-23fc52e5843c/%E5%9B%9B%E5%9B%9B%E5%8D%97%E6%9D%91logo%28%E6%88%BF%E5%AD%90%29-01.png | page: https://www.phase2m.com/restaurants-1
- l403.png Chimama's Noodle House | query: Chimama's Noodle House restaurant logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/ec635f8a-320b-40b2-a5ac-661e49af5da2.png | page: https://www.doordash.com/es-US/store/chi-mama's-noodle-house-queens-758863/
- l404.png Bonchon 炸鸡（贝赛） | query: Bonchon 炸鸡（贝赛） logo | media: https://s3.eu-central-1.amazonaws.com/uberall-userpics-prod/4164302/medium_hj44ukavmT.jpg | page: https://ezlocal.com/va/richmond/asian-restaurant/0917936594
- l405.png Da-Om 韩餐 | query: Da-Om 韩餐 logo | media: https://say2eatfilestorage.blob.core.windows.net/say2eaticonblob/9913cd1c-3f2f-4934-adb1-114a55047381.logo.png | page: https://www.getsauce.com/order/daom/menu
- l2406.png 云南道过桥米线 YUNNANDAO | query: 云南道过桥米线 YUNNANDAO logo | media: https://cdn.placejoys.com/20627-oy-photo-1.jpg | page: https://yunnan-rice-noodle-house-new-york.placejoys.com/
- l407.png Golden Garden 中餐馆 | query: Golden Garden 中餐馆 logo | media: https://static.thuisbezorgd.nl/images/restaurants/nl/NOQP3OR/logo_465x320.png | page: https://www.goldengarden-amsterdam.nl/
- l2408.png Sweet Wonton House | query: Sweet Wonton House restaurant logo | media: https://whereyoueat.com/r_gallery_images/rgallery-24778/Sweet_Wonton_House_1__.jpg | page: https://whereyoueat.com/Sweet-Wonton-House-24778.html
- l409.png Noodumpling 面饺馆 | query: Noodumpling 面饺馆 logo | media: https://api.chowbus.com/api/v2/image_proxy/blobs/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBNEVQUWc9PSIsImV4cCI6bnVsbCwicHVyIjoiYmxvYl9pZCJ9fQ==--7880a8e3571b535efb17e21e61ce92d7d511234e/logo.jpg | page: https://pos.chowbus.com/online-ordering/store/noodumpling/14463
- l410.png Master Chen 中餐馆 | query: Master Chen 中餐馆 logo | media: https://www.mr-chen.co.uk/imgfix/logo.png | page: https://www.mr-chen.co.uk/menu.html
- l2411.png Red Chopsticks | query: Red Chopsticks restaurant logo | media: https://lh5.googleusercontent.com/p/AF1QipPZc9ZYU0L-8fKiOI6rDzgqy0v7kuJPCfM9MKzv=w408-h306-k-no | page: https://nearme.onl/category/chinese-restaurant-near-tivoli-h2fdzmul
- l412.png Albert's Mandarin Gourmet | query: Albert's Mandarin Gourmet restaurant logo | media: https://96f8f4f60d478d4da507-33b0735e1ef87c51ff6ab3f3c71c7652.ssl.cf1.rackcdn.com/alberts_mandarin_logo-1757340316 | page: https://secure.qgiv.com/event/2025friendsofthepoorwalk/
- l413.png WOKOBOWL 中式碗饭 | query: WOKOBOWL 中式碗饭 logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/34c18f50-6e5f-4bcf-b7f3-5ead1cd97a43.png | page: https://www.doordash.com/sdl/store/Wokobowl-Great-Neck-47220619/
- l2414.png 宝岛茶楼 Precious Island Tea Shop | query: 宝岛茶楼 Precious Island Tea Shop logo | media: https://pub-15fb1f5e314b4a63a11ac433853710ba.r2.dev/photos/4531c8c0-7b23-430e-ab26-b4eabbd9bc8e/5d5997cdb882.webp | page: https://businessesmap.com/us/ny/staten-island/italian-restaurants/piccolino-ristorante-ny
- l2415.png 印象沙县 Dumpling Town | query: 印象沙县 Dumpling Town logo | media: https://www.dumplingtownny.com/wp-content/uploads/dumplingtownny.com/2023/11/LOGO4.png | page: https://www.dumplingtownny.com/gallery/
- l416.png Empire East 中餐馆 | query: Empire East 中餐馆 logo | media: https://kitchens-at.com/sk_admin//images/banners/brand_banners/1617774385.jpeg | page: https://kitchens-at.com/dinein/Dining/fetch_dishes/1054/3826/no_cus
- l417.png Li's Happy Family | query: Li's Happy Family restaurant logo | media: https://thumbnail.kolr.ai/74377e92-59d6-430d-927b-6112066d42d4 | page: None
- l418.png 港餐饱 HKS Kitchen | query: 港餐饱 HKS Kitchen logo | media: https://storage.googleapis.com/sylviapark-production-web-assets/public/Uploads/Stores/Logos/HKS.png | page: https://www.sylviapark.com/eateries/hong-kong-station/
- l2419.png 小食堂 Little Kitchen | query: 小食堂 Little Kitchen logo | media: https://s3-media0.fl.yelpcdn.com/bphoto/zsFRJ-_ZVEyIbipvJXPViw/348s.jpg | page: https://www.yelp.se/biz/little-kitchen-wantagh-2
- l420.png Kim's Island | query: Kim's Island restaurant logo | media: https://beedesign.com.vn/wp-content/uploads/2020/03/kim.jpg | page: https://beedesign.com.vn/thiet-ke-logo-cong-ty-cho-nguoi-menh-kim/
- l2421.png Ho Wok | query: Ho Wok restaurant logo | media: https://whereyoueat.com/r_gallery_images/rgallery-13157/Hot_Wok1.jpg | page: https://whereyoueat.com/Hot-Wok-13157.html
- l422.png Hong Kong Kei One | query: Hong Kong Kei One restaurant logo | media: https://i-square.us/wp-content/uploads/2026/02/Hong-Kong-One-Logo-2026.png | page: https://i-square.us/
- l2423.png Chef Hong II | query: Chef Hong II restaurant logo | media: https://cdn.corner.inc/place-photo/AUy1YQ1APxTiQgexSO3swLkDFMPJD8SAbFP9M8Ukg-iWdhkr2sfv-aFlQv-4ClUtreXOsby3F1nUXvUSbgPszT2R3oA4u0CIBK19c_dsw93VDdxna68qxhj2nkWZ8L3aPjwdFUUEdeaRGllK8lteC8y0BwaekCCnSDhrj_d3QIGXByJPPomR3wPu2Ohd.jpeg/resolution=720 | page: None
- l2424.png Islander Taste 中餐馆 | query: Islander Taste 中餐馆 logo | media: https://ursusflux.com/assets/work/island-profile-logo.webp | page: https://ursusflux.com/
- l425.png Great China | query: Great China restaurant logo | media: https://static.hungerrush.com/menufy/width=1920,height=1080,fit=scale-down,format=auto/638518363235882679+1437223.png | page: https://www.greatchinaal.com/
- l2426.png Tack's Chinese Take Out | query: Tack's Chinese Take Out restaurant logo | media: https://itin-dev.wanderlogstatic.com/freeImage/ZwiE0UD6XKSgOuq7dV7T5pjM9iu56vpr | page: https://wanderlog.com/da/place/details/1290276/tacks-chinese-take-out
- l2427.png Chef Hong Kitchen | query: Chef Hong Kitchen restaurant logo | media: https://xcoupons.in/wp-content/uploads/2021/10/Webp.net-resizeimage-19-1024x512.jpg | page: https://xcoupons.in/author/admin-2/page/165/
- l2428.png Good Wok | query: Good Wok restaurant logo | media: https://go-wok.com/GO-WOK%20logo%20blk.png | page: https://go-wok.com/about
- l2429.png Emperor House 帝皇楼 | query: Emperor House 帝皇楼 logo | media: https://play-lh.googleusercontent.com/Tna3VLC8ALuF72bFGP5dAIQLHqKBpywo0S3pNbXT_alxTTdyLF0pGDjey22NMTOcHQ=w512 | page: None
- l430.png China Bell | query: China Bell restaurant logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/China_Bell_logo.jpg | page: https://www.doordash.com/store/china-bell-130830/
- l431.png New Win Hing | query: New Win Hing restaurant logo | media: https://www.clipartmax.com/png/full/72-724939_%C2%A0-woodford-reserve.png | page: https://www.clipartmax.com/download/m2i8G6i8A0H7m2Z5_winghing-brenlin-wing-hing/
- l432.png Lucky Garden | query: Lucky Garden restaurant logo | media: https://assets.foodhub.com/static/66f68927d8b9d3effdfcebf1d4d3032f/img/1619069610phpecNCtT.png | page: https://luckygardenmexborough.co.uk/order-now
- l2433.png Island Garden | query: Island Garden restaurant logo | media: https://islandgardens.com/wp-content/uploads/2019/09/ig-logo-horizontal-sansdots-600w.png | page: https://lumitra.io/company-intelligence/islandgardens.com
- l434.png Paris Baguette 巴黎贝甜 Fort Lee | query: Paris Baguette 巴黎贝甜 Fort Lee logo | media: https://service-api.ipaiban.com/api/util/image_proxy?url=http%3A%2F%2Fwx.qlogo.cn%2Fmmhead%2FQ3auHgzwzM6fm8nLGNf1Nhicgfwbbqia2RrT3ofW6ibMrg4WZjMm4OtgQ%2F0 | page: https://brandtime.top/offiaccount/MzU4NTA1MTU3MA==

## 自助餐厅 + 法拉盛北方大道餐馆（2026-12-23 web 核对地址，坐标地理编码）
- 连锁自助名单/地址来源: https://fastfoodclub.com/p/7-new-jersey-buffets-where-the-crab-legs-and-sushi-keep-coming-until-you-give-up/ ; https://unearththevoyage.com/the-12-best-all-you-can-eat-buffets-in-new-jersey-youll-wish-you-found-sooner/ ; https://everafterinthewoods.com/new-jersey-buffets-where-you-can-feast-without-breaking-the-bank/ ; https://everafterinthewoods.com/new-york-buffets-that-are-shockingly-affordable-for-big-eaters/ ; https://nymatinee.com/umi-hotpot-sushi-seafood-buffet-is-bringing-all-you-can-eat-39-indulgence/
- 北方大道餐馆来源: https://www.newyorkando.com/en/chinatown-flushing/ ; https://en.198work.com/local-guides/flushing-restaurants/ ; https://www.foodmapnyc.com/blog/%E3%80%90%E6%B3%95%E6%8B%89%E7%9B%9B%E3%80%91%E7%96%AF%E7%8B%82%E7%83%A4%E7%BF%85%E6%9D%A5%E8%A2%AD%EF%BC%81%E6%B7%B7%E6%90%AD%E9%B2%9C%E6%97%8F%E7%89%B9%E8%89%B2%E4%B8%9C%E5%8C%97%E8%8F%9C%EF%BC%9F/ ; https://www.restaurantji.com/ny/flushing/northern-song-lai-xiang-northern-blvd-bei-fang-da-dao-song-lai-xiang-nodeonsolhyang-gi-/

## 州立公园合并 / 自驾游 / 皮筏艇 / 钓鱼 / 羽毛球 / 中国超市（2026-12-23）
- 纽约页「其他」排删除：州立公园（73个+熊山/哈里曼/Caumsett/Sunken Meadow/Connetquot/Heckscher）合并进探索「州立公园」真实照片卡片；漂流+划艇合并改名「皮筏艇」并加大峡谷科罗拉多河6天7夜漂流；探索新增「自驾游」24条经典路线（66号、加州一号、Overseas、蓝岭、冰原大道及西部路线），放在东部爬山 Top 50 上面；钓鱼补洛杉矶/湾区/中部湖泊22个，羽毛球补洛杉矶/湾区9个；美食地图加「中国超市」7家（招牌 logo）；韩国 Spa 标题改 SPA；每排图标改5个；磨坊 logo 石磨底边与字对齐。
- 露营标题旁 KOA 小标链接 https://koa.com/（KOA 官网，2026-12-23 web 核对），ReserveAmerica 小标及营地/国家公园/州立公园详情预订按钮链接 https://www.reserveamerica.com/explore/search-results（ReserveAmerica 官网搜索页，2026-12-23 web 核对）。KOA 营地已在露营排内（8个）。
- 餐厅详情加地址展示及「预订电话·评分」「菜单·价格·人均」一键查询（Google 地图/搜索），未逐家编造菜单价格。
- 照片均 image-search 检索、跨域预检后字节存入 assets/spots|s636-s694.jpg 与 assets/logos/l435-l441.png，来源如下：
- l435.png 大华超市 99 Ranch Market | query: 99 Ranch Market logo | media: https://cdn.simplycodes.com/images/logo/99ranchmarket.jpg?preset=share_3:2 | page: https://simplycodes.com/store/99ranch.com
- l436.png H Mart 超市 | query: H Mart logo supermarket | media: https://images.squarespace-cdn.com/content/v1/5e4dcffd3ca76f65b82fa07c/93cd3842-fdf8-4a76-8cc7-50c11f6ff0a9/h+mart++%EC%98%81%EC%83%81+%EA%B4%91%EA%B3%A0+%EC%A0%9C%EC%9E%91+%EA%B8%B0%ED%9A%8D+%EB%94%94%EC%A7%80%ED%84%B8+%EB%A7%88%EC%BC%80%ED%8C%85+%EC%97%98%EC%97%90%EC%9D%B4+%EB%A1%9C%EC%8A%A4%EC%97%94%EC%A0%A4%EB%A0%88%EC%8A%A4+%EC%BC%88%EB%A6%AC%ED%8F%AC%EB%8B%88%EC%95%84+%EB%AF%B8%EA%B5%AD+%EC%9D%B8%ED%94%8C%EB%A3%A8%EC%96%B8%EC%84%9C.jpg | page: https://mauve-bear-mjd8.squarespace.com/
- l437.png 大中华超市 Great Wall | query: Great Wall Supermarket logo Flushing | media: https://d1dkd0xzfyqgiq.cloudfront.net/eyJidWNrZXQiOiJzaHV0dGVyLXNwZWVkLXByb2QiLCJrZXkiOiJtb2NrdXBzLzMwMDBweC9ncmVhdC13YWxsLXN1cGVybWFya2V0LWZsdXNoaW5nLXF1ZWVucy1uZXcteW9yay11bml0ZWQtc3RhdGVzLTMwMDBweC5qcGciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOjE0MDAsImZpdCI6ImNvdmVyIn19fQ== | page: https://www.ontheroadside.com/image/great-wall-supermarket-flushing-queens-new-york-united-states?size=24+x+32+inches&color=Unframed
- l438.png 香港超市 Hong Kong Supermarket | query: Hong Kong Supermarket logo Flushing New York | media: https://storage.ghost.io/c/3e/3b/3e3b259f-e5a2-4287-97e8-4888d22daaef/content/images/wp-content/uploads/2020/01/super-hk-flushing-untapped-new-york-nyc.jpg.jpg | page: https://www.untappedcities.com/17-hidden-gems-in-flushing-queens/
- l439.png Jmart 超市 | query: Jmart supermarket logo Flushing | media: https://www.jmartpng.com/wp-content/uploads/2017/12/JMart-Em-Best-Ya.png | page: https://www.jmartpng.com/
- l440.png iFresh 超市 | query: iFresh supermarket logo | media: https://cdn.aptoide.com/imgs/1/4/8/1484a3e708db01e9508adcd0a305d27d_fgraphic.png | page: https://ifresh.en.aptoide.com/app
- l441.png 飞龙超市 Fei Long Market | query: Fei Long Market Brooklyn logo supermarket | media: https://s3-media0.fl.yelpcdn.com/bphoto/Yju8ReGA2tz_UtO838MzyA/l.jpg | page: https://www.lx.iriss.org.uk/fei-long-market-your-guide-to-nyc-tourism/
- s636.jpg Connetquot 河州立公园 | query: Connetquot River State Park Preserve Long Island river forest | media: https://www.travelnewyorknow.com/wp-content/uploads/2022/01/Connetquot-River-State-Park-Preserve.jpg.webp | page: https://www.travelnewyorknow.com/best-hiking-trails-on-long-island/
- s637.jpg Heckscher 州立公园 | query: Heckscher State Park Long Island beach Great South Bay | media: https://assets.simpleviewinc.com/simpleview/image/upload/q_75/v1/crm/newyorkstate/HSP-25110_263c84da-c9a1-b191-9504ccc94f7c5a56.jpg | page: https://tfrotk.terryfox.org/fanhouse-net-worth-189/
- s638.jpg 66号公路 Route 66 | query: Route 66 Arizona desert highway road sign | media: https://a-us.storyblok.com/f/1021068/810x516/9ef5b1ab0e/ev-road-trip.png | page: https://www.rewiringamerica.org/go-electric/electric-enthusiasts
- s639.jpg 加州一号公路 | query: California State Route 1 Big Sur Bixby Creek Bridge Pacific Coast Highway | media: https://365atlantatraveler.com/wp-content/uploads/2022/04/big-sur-2.jpeg | page: https://365atlantatraveler.com/author/brittanycollins/
- s640.jpg 佛罗里达一号公路 Overseas Highway | query: Overseas Highway Seven Mile Bridge Florida Keys aerial | media: https://www.heyusa.com/nl/wp-content/uploads/2023/07/seven-mile-bridge-1024x683.jpg | page: https://www.heyusa.com/nl/instagram/
- s641.jpg 蓝岭公路 Blue Ridge Parkway | query: Blue Ridge Parkway Virginia road overlook summer | media: https://www.worldatlas.com/upload/73/cd/1e/157/adobestock-209162083.jpeg | page: https://www.worldatlas.com/places/9-best-spots-along-the-blue-ridge-parkway.html
- s642.jpg 冰原大道 Icefields Parkway | query: Icefields Parkway Banff Jasper Peyto Lake road | media: https://assets.benable.com/rec_object_photos/18553414/full_size/47cc817b15ad2e3db743.jpeg | page: https://benable.com/hthrmtravel/jasper-national-park
- s643.jpg 天际线公路 Skyline Drive | query: Skyline Drive Shenandoah National Park overlook autumn | media: https://looselylost.com/wp-content/uploads/2026/11/fall-foliage-places-america-img3.webp | page: https://looselylost.com/fall-foliage-places-america/
- s644.jpg Kancamagus 公路 | query: Kancamagus Highway New Hampshire fall foliage White Mountains | media: https://cdn11.bigcommerce.com/s-dv52c4a6iz/product_images/uploaded_images/kancamagus-highway.jpg | page: https://randpublishing.com/blog/kancamagus-highway-new-hampshire-guide/
- s645.jpg Acadia 公园环路 | query: Acadia National Park Loop Road Maine coast | media: https://acadiamagic.com/images/1170x580/park-loop-road-4203.webp | page: https://acadiamagic.com/park-loop-road.html
- s646.jpg 纳切兹小道 Natchez Trace Parkway | query: Natchez Trace Parkway Mississippi road forest | media: https://assets.myneworleans.com/2021/12/A1c4n88P-060-3-0308-jpeg.jpg | page: https://www.myneworleans.com/natchez-mississippi-providing-long-term-stays-for-hurricane-ida-evacuees/
- s647.jpg 大雾山 Newfound Gap 公路 | query: Newfound Gap Road Great Smoky Mountains US 441 | media: https://d2vbr83hnyiux1.cloudfront.net/image/975050285728/image_e2aphj0u455lff1c6begdq6809/-FWEBP | page: https://www.lonelyplanet.com/articles/first-time-great-smoky-mountains-national-park
- s648.jpg Needles 公路 | query: Needles Highway South Dakota Custer State Park tunnel | media: https://fernwehtun.com/wp-content/uploads/2025/05/497767467_18512687689020356_8248629437957658290_n.jpg | page: https://fernwehtun.com/page/3/
- s649.jpg 黄石大环线 Grand Loop Road | query: Yellowstone Grand Loop Road bison valley | media: https://www.wellplannedjourney.com/wp-content/uploads/Grand-Loop-Road-Bison-Herd-Yellowstone-1024x683.jpg | page: https://www.wellplannedjourney.com/best-things-to-do-in-yellowstone/
- s650.jpg Beartooth 公路 | query: Beartooth Highway Montana switchbacks mountains | media: https://roamingmontana.com/wp-content/uploads/2026/06/Alpine-road-winding-through-dramatic-mountains-1024x683.webp | page: https://roamingmontana.com/yellowstone-national-park/
- s651.jpg 向阳大道 Going-to-the-Sun Road | query: Going-to-the-Sun Road Glacier National Park Logan Pass | media: https://www.travel-experience-live.com/wp-content/uploads/2021/08/Going-to-the-Sun-Road-panorama-at-sunrise-near-Logan-Pass-Glacier-National-Park.jpg | page: https://www.travel-experience-live.com/ultimate-guide-going-to-the-sun-road-highlights-glacier/
- s652.jpg Trail Ridge 公路 | query: Trail Ridge Road Rocky Mountain National Park alpine tundra | media: https://thingtodoincity.com/wp-content/uploads/2026/11/estes-park-trail-ridge-road.webp | page: https://thingtodoincity.com/things-to-do-in-estes-park/
- s653.jpg 百万公路 Million Dollar Highway | query: Million Dollar Highway Colorado Ouray Silverton Red Mountain Pass | media: https://twoworldstreasures.com/wp-content/uploads/2026/04/red-mountain-pass-co-1024x768.jpg | page: https://twoworldstreasures.com/driving-the-million-dollar-highway-colorado/
- s654.jpg 犹他12号公路 Utah SR-12 | query: Utah State Route 12 scenic byway Hogback red rock | media: https://loveincorporated.blob.core.windows.net/contentimages/largesize/eb12167e-5a45-43f3-be25-9783a5877490-scenic-byway-12-utah.jpg | page: https://www.loveexploring.com/galleryextended/587650/the-most-scenic-drive-in-every-us-state
- s655.jpg 纪念碑谷163号公路 | query: Monument Valley highway road Utah Arizona buttes | media: https://images.squarespace-cdn.com/content/v1/5de662369f40c13aa6ab0bf7/383bec45-97e5-483c-93a1-35673eb4de7e/17+Monument+Valley+12+FG.jpg | page: https://www.darkroomeagle.com/work/2017-monument-valley
- s656.jpg Sedona 红岩89A公路 | query: Oak Creek Canyon Sedona Arizona road red rocks | media: https://images.fineartamerica.com/images/artworkimages/medium/3/oak-creek-canyon-road-vero-sexton.jpg | page: https://fineartamerica.com/featured/oak-creek-canyon-road-veronica-sexton.html?product=youth-tshirt
- s657.jpg Tioga 公路 Yosemite | query: Tioga Road Yosemite National Park Tioga Pass lake | media: https://cdn-thumbs.ohmyprints.net/1/50db311ebfdc88524b2ad87e3302f724/817x600/dynamic-size/fit/88cb4bb49b452e3feada1763e26b71bfaeeeeea592202671b28ff79f32c9c538.jpg | page: https://www.artheroes.de/de/bild/Tioga-Pass-im-Yosemite-Nationalpark/498541/94
- s658.jpg 俄勒冈海岸101公路 | query: Oregon Coast Highway 101 Cannon Beach coastal road | media: https://www.traveloffpath.com/wp-content/uploads/2023/04/Oregon-Coast-Highway-near-Cannon-Beach-Oregon-USA.jpg | page: https://www.traveloffpath.com/why-your-best-best-for-travel-this-summer-is-the-american-road-trip/
- s659.jpg 北喀斯喀特20号公路 | query: Diablo Lake North Cascades Highway Washington turquoise | media: https://usnature.vercel.app/places/cascades-1.jpg | page: https://usnature.vercel.app/place/kenai
- s660.jpg Seward 公路 Alaska | query: Seward Highway Alaska Turnagain Arm mountains road | media: https://media.q4launch.website/uploads/sites/65/2026/06/Aerial-Seward-Highway-.jpeg | page: https://thedriftwoodinn.com/blog/best-scenic-drives-around-homer-during-the-spring-and-early-summer/
- s661.jpg 哈纳之路 Road to Hana | query: Road to Hana Maui Hawaii coastal road waterfall bridge | media: https://cdn.hawaiiguide.io/cdn-cgi/image/width=1200,height=630,fit=cover,quality=85,format=auto/images/jcogs_img/cache/road-to-hana-traffic-congestion_-_abcdef_-_940d7b5a21178027b03bcc47c850a726c5b0efb4_-_abcdef_-_44743d1f888de0c85d17cad282529b98f897396f.jpg | page: https://www.hawaii-guide.com/blog/road-to-hana-traffic-congestion
- s662.jpg 大峡谷科罗拉多河漂流 | query: Grand Canyon Colorado River rafting rapids raft | media: https://cdn3.wealthyaffiliate.com/uploads/2667025/imagestudio/1771604819_c8ae8b70_original.png | page: https://earthboundtours.com/uncovering-the-secrets-of-the-grand-canyon/
- s663.jpg Santa Monica Pier 钓鱼 | query: Santa Monica Pier California fishing | media: https://images.fineartamerica.com/images/artworkimages/medium/1/group-of-people-fishing-from-santa-monica-pier-nano-calvo.jpg | page: https://pixelsmerch.com/featured/group-of-people-fishing-from-santa-monica-pier-nano-calvo.html?product=shower-curtain
- s664.jpg Redondo Beach Pier 钓鱼 | query: Redondo Beach Pier California King Harbor | media: https://www.explore.com/img/gallery/this-endless-pier-on-californias-coast-with-pretty-ocean-views-is-full-of-fun-and-food/l-intro-1719846340.jpg | page: https://www.explore.com/1613481/redondo-beach-pier-endless-california-coast-ocean-views-fun-food/
- s665.jpg Marina del Rey 钓鱼船 | query: Marina del Rey harbor boats California aerial | media: https://www.boatsetter.com/boating-resources/wp-content/uploads/2022/08/marina-del-rey-boating-guide.jpg | page: https://www.boatsetter.com/boating-resources/marina-del-rey-boating-guide
- s666.jpg San Pedro 22街钓鱼船 | query: 22nd Street Landing San Pedro sportfishing | media: https://22ndstreet.fishcity.app/_next/image?url=https%3A%2F%2Furnuspmvhryscdylqzyr.supabase.co%2Fstorage%2Fv1%2Fobject%2Fpublic%2Forg-media%2F79dbb686-3982-41f7-b66a-127be427e6ec%2Fsite-gallery-g5.jpg%3Fv%3D2&w=640&q=75 | page: https://22ndstreet.fishcity.app/
- s667.jpg Belmont Pier 钓鱼 | query: Belmont Pier Long Beach California fishing | media: https://www.traveloffpath.com/wp-content/uploads/2025/07/Belmont-Pier-in-Long-Beach-CA.jpg | page: https://www.traveloffpath.com/californias-summer-surprise-waterfront-delights-less-crowds-in-this-revamped-city/
- s668.jpg Manhattan Beach Pier 钓鱼 | query: Manhattan Beach Pier California | media: https://nonprofitlawblog.com/assets/Manhattan-Beach-Pier-1536x1024.jpeg | page: https://nonprofitlawblog.com/category/irs/
- s669.jpg 旧金山渔人码头钓鱼船 | query: Fishermans Wharf San Francisco fishing boats Pier 39 | media: https://images.fineartamerica.com/images/artworkimages/medium/1/pier-39-diana-powell.jpg | page: https://fineartamerica.com/featured/pier-39-diana-powell.html?product=kids-tshirt
- s670.jpg Berkeley Marina 钓鱼 | query: Berkeley Marina California pier fishing | media: https://www.pierfishing.com/wp-content/uploads/2017/03/2013_Berkeley.KD_54_Bay-1024x765.jpg | page: https://www.pierfishing.com/berkeley-pier/
- s671.jpg Pacifica Pier 钓鱼 | query: Pacifica Pier California fishing | media: https://s3-media0.fl.yelpcdn.com/bphoto/pYGFJztQ1ajumS8V5pk6oQ/1000s.jpg | page: https://m.yelp.nl/biz/pacifica-pier-pacifica
- s672.jpg Pillar Point Harbor 钓鱼船 | query: Pillar Point Harbor Half Moon Bay fishing boats | media: https://www.ediblesiliconvalley.com/wp-content/uploads/2025/11/HMB-Pillar-Point-Harbor-Paulette-Phlipot.webp | page: https://www.ediblesiliconvalley.com/eat-drink-local-half-moon-bay/
- s673.jpg Emeryville Marina 钓鱼船 | query: Emeryville Marina California San Francisco Bay | media: https://utopiamanagement.com/wp-content/uploads/2025/10/iStock-1318761169.jpg | page: https://utopiamanagement.com/emeryville-property-management
- s674.jpg Lake Chabot 钓鱼 | query: Lake Chabot Castro Valley California fishing lake | media: https://www.bestfishinginamerica.com/wp-content/uploads/2021/06/california-lake-chabot-dock-BristolDen-canva.webp | page: https://www.bestfishinginamerica.com/california-chabot-lake-fishing.html
- s675.jpg Lake of the Ozarks 钓鱼 | query: Lake of the Ozarks Missouri fishing lake | media: https://www.wired2fish.com/wp-content/uploads/2025/05/tmp-1708625100.webp | page: https://www.wired2fish.com/where-to-fish/fishing-destination-lake-of-the-ozarks
- s676.jpg Table Rock Lake 钓鱼 | query: Table Rock Lake Missouri Branson fishing | media: https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,h_1200,q_75,w_1200/v1/clients/bransonlakesmo/table_rock_lake_272af666-1b37-4286-ba2f-6dd9604a0e2b.jpg | page: https://www.explorebranson.com/blog-explore/blog/post/your-guide-to-fishing-branson/
- s677.jpg Lake Fork 钓鱼 | query: Lake Fork Texas bass fishing | media: https://lakeforkguideandrewgrills.com/wp-content/uploads/2019/03/m8-768x1024.jpeg | page: https://lakeforkguideandrewgrills.com/lake-fork-report-march-30/
- s678.jpg Toledo Bend 钓鱼 | query: Toledo Bend Reservoir Texas Louisiana fishing | media: https://www.louisianasportsman.com/wp-content/uploads/2025/04/ToledoBendEasyPickings02.jpg | page: https://www.louisianasportsman.com/fishing/bass-fishing/easy-pickings-at-toledo-bend/
- s679.jpg Lake Texoma 钓鱼 | query: Lake Texoma Texas Oklahoma fishing striper | media: https://reelfishingtexoma.com/wp-content/uploads/2016/07/Big-Fish-Striper-Fishing-On-Lake-Texoma-4-1.jpg | page: https://reelfishingtexoma.com/portfolio-view/plenty-of-fish/
- s680.jpg Lake Ouachita 钓鱼 | query: Lake Ouachita Arkansas fishing lake mountains | media: https://docklyne.s3.us-east-2.amazonaws.com/seo/organizer/banner1774282867.webp | page: https://docklyne.com/boat-rentals/lake-ouachita--ar--united-states
- s681.jpg Mille Lacs Lake 钓鱼 | query: Mille Lacs Lake Minnesota fishing | media: https://thereddoorresort.com/wp-content/uploads/2025/12/BigFishOnMilleLacs.jpg | page: https://thereddoorresort.com/open-water-fishing/
- s682.jpg Devils Lake 钓鱼 | query: Devils Lake North Dakota fishing walleye | media: https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,h_1200,q_75,w_1200/v1/clients/devilslakend/fishing411tv_devilslakend_walleye_1336f3f5-9549-4686-99b1-cdd196ec6020.jpg | page: https://www.devilslakend.com/blog/post/beneath-the-surface-why-devils-lake-is-the-walleye-capital-of-the-prairies/
- s683.jpg Lake Erie 伊利湖钓鱼 | query: Lake Erie Port Clinton Ohio fishing walleye | media: https://dlsmyzcs6vrg4.cloudfront.net/filters:strip_exif()/filters:format(webp)/users/d8cb0cda-60b5-4c78-b9da-9938598ef0f5/images/walleye-fish-port-clinton-3147.jpeg | page: https://www.thedirtyhookerfishingcharters.com/lake-erie-fishing-charter-photos/lake-erie-charter-fishing-2199
- s684.jpg Lake St. Clair 钓鱼 | query: Lake St Clair Michigan fishing smallmouth | media: https://www.numenonfunfishing.com/uploads/1/1/6/5/116536073/img-20190505-183945-314_orig.jpg | page: https://www.numenonfunfishing.com/numenonfunfishing/category/lake-st-clair
- s685.jpg SGV 羽毛球俱乐部 El Monte | query: San Gabriel Valley Badminton Club El Monte courts | media: https://s3-media0.fl.yelpcdn.com/bphoto/z7reW_P9At9G-Zl_C-PHag/o.jpg | page: https://maps.roadtrippers.com/us/el-monte-ca/nature/san-gabriel-valley-badminton-club
- s686.jpg 洛杉矶羽毛球俱乐部 LABC | query: Los Angeles Badminton Club El Monte | media: https://www.eliterallybc.com/images/hall1.jpg | page: https://www.eliterallybc.com/index.html?lang=en
- s687.jpg OC 羽毛球俱乐部 Orange | query: OC Badminton Club Orange California courts | media: https://www.sprung.com/wp-content/uploads/2026/02/prj_OC-Freedom-Hall-4-6-images.webp | page: https://www.sprung.com/projects/mile-square-regional-park-freedom-hall/
- s689.jpg Bay Badminton Center Burlingame | query: Bay Badminton Center Burlingame California | media: https://cdn2.teambuilding.com/cdn-cgi/image/format=webp,quality=85/4j9e3d44zd1376en14ffwpa30yas | page: https://teambuilding.com/biz/bay-badminton-center
- s690.jpg Bintang 羽毛球 South SF | query: Bintang Badminton courts interior California | media: https://media.vewez.com/facilities/1f225546-a8b4-4b85-b826-53db1b1932e4/839b8868-e016-42b3-8acb-779de02c88ab.webp | page: https://vewez.com/gyms-open-late/fremont
- s691.jpg California Badminton Academy Fremont | query: California Badminton Academy Fremont | media: https://cdn.shopify.com/s/files/1/0092/5227/4236/files/CBA_Fremont_480x480.jpg?v=1557011796 | page: https://californiamapfires.web.app/california-badminton-academy-cba.html
- s692.jpg Synergy 羽毛球 Menlo Park | query: Synergy Badminton Academy Menlo Park | media: https://tgcstorage.blob.core.windows.net/court-reserve-5889/pn-975c520112fb4d6abdc2ed7ff385d5e3.webp | page: https://app.courtreserve.com/players/courts/us/california
- s693.jpg Smash City 羽毛球 Milpitas | query: Smash City Badminton Milpitas California | media: https://stgcacentralprod01.blob.core.windows.net/cc-images/arenas/616/gallery/1cb13217-a59a-414a-803c-d356338deb4a.jpg | page: https://www.catchcorner.com/facility-page/embedded/rental/smashcity?rwg_token=AE37R_goEWzb3KS5MvsOAjyNIpvBjBFETNI_oeOdva32e5V7-ZXLBK1GkLlVyRf7LW1V9mUxW7jB55jlX7HMADLC2DnMjk_8yA%3D%3D&source=cat
- s694.jpg East Bay 羽毛球 Emeryville | query: East Bay Badminton Association Emeryville | media: https://images.activityhero.com/provider_photo/136227/large/67eb0954-5586-4cb4-b917-0fc18e023cd7.jpg | page: https://www.activityhero.com/biz/eastbay-badminton-association

## 2026-12-23 美食地图补齐 + 十大城市板块

- 纽约米其林完整星级名单（2026 五大区 71 家）：https://forbes-forbescom-live.non-prod.zephrcf.com/sites/melissakravitz/2026/12/15/michelin-guide-announces-new-stars-for-new-york/ 与 https://www.opentable.com/blog/michelin-star-restaurants-nyc/
- 纽约自助餐厅名单参考：https://www.travelmag.com/new-york-all-you-can-eat-spots-that-know-how-to-feed-a-crowd/ 与 https://www.bestinhood.com/new-york/restaurant-types/best-buffet-restaurants-in-new-york/
- 纽约海鲜/火锅/拉面名单参考：https://nycexplored.com/top-restaurants-for-seafood-in-nyc/ 、https://theexploreist.com/usa/best-hot-pot-restaurants-in-nyc-for-fresh-meats-rich-broths 、https://newyorkcity.life/food-dining/best-ramen-in-new-york
- 店招牌 logo（image-search 检索、跨域 referer 预检、字节存入 client/src/assets/logos/）：
- l442.png 🍝 Via Carota 意大利餐 | query: Via Carota New York restaurant logo sign | media: https://images.fastcompany.com/image/upload/f_webp,c_fit,w_3840,q_auto/wp-cms/uploads/2016/10/3064546-slide-s-1-louise-fili-logo-design.png | page: https://www.fastcompany.com/3064546/how-graphic-designer-louise-fili-creates-timeless-logos
- l443.png 🍝 L'Artusi 意大利餐 | query: L'Artusi New York restaurant logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/lartusi_logo.png | page: https://www.doordash.com/store/lartusi-new-york-987908/
- l444.png 🍝 Don Angie 意大利餐 | query: Don Angie New York restaurant logo sign | media: https://s3.us-east-1.amazonaws.com/industry-intelligence.thevendry.com/1702370139012Don-Angie-Owners-Are-Opening-a-New-Italian-Restaurant.jpg | page: https://thevendry.com/venue/268945/san-sabino-new-york-ny
- l445.png 🍝 Rezdôra 意大利餐 | query: Rezdora New York restaurant logo | media: https://images.getbento.com/accounts/cb4d07e36683bc851c470d0fe557ce5f/media/images/71946logo.png | page: https://fabriek69.nl/goods/00327140294.html
- l446.png 🍝 Osteria Morini 意大利餐 | query: Osteria Morini New York restaurant logo | media: https://www.thelistareyouonit.com/public/images/post/1578551199.png | page: https://www.thelistareyouonit.com/event/osteria-morini-veterans-day-special
- l447.png 🍝 Marea 意大利餐 | query: Marea New York restaurant logo | media: https://www.sevenrooms.com/.h/download/AMIfv94avKsgswnqxXYG-LE_9s7zcYao3CPS43nHkxMJWmShYNoHxlyiaz3aM4-NnwphjAQ69_dOoiB4QA-lxQlW1dVBRjP0Pg8TkUhT8wZsnOVBK2Aqio-0VGMJik_cJwZp8a56FwMZ8TIwrxZRH8WyrZdj0T_7RLZERBO3PYS13kwx68T76rmTQ1cumL0vn9pLofiSoVDG9tfwRa4pCG_Wjlm07yVrdwqhulADkOec5xOW-YLX6-6ZHY_f_QJHW08ePl_qZMce7-jt9FA-MrUKhoyGOWa9ZHeaTBXRlp7jv6E3o2oeuZqWNH0AfLLAoXXY1gOfXSpGpUvdva8qbEFAva8TIvTY0cFY3kMY-wmJuEsIuHnG4KOvX519UhjqDeGznM0uxuhymI-DF7WLMiiRS_kxPaziRDRK34U6g7NxK3lESsHPSjI | page: https://www.sevenrooms.com/explore/marea/reservations/create/details/?date=2026-11-26&details_id=ahNzfnNldmVucm9vbXMtc2VjdXJlci8LEg9uaWdodGxvb3BfVmVudWUY5PDoBgwLEgpFeHBlcmllbmNlGICAp9Lb9MEKDA&details_type=EXPERIENCE&tracking=menupage
- l448.png 🍝 Babbo 意大利餐 | query: Babbo New York restaurant logo sign | media: https://static.winenews.it/2020/02/Babbo_6-825x550.jpg | page: https://winenews.it/it/il-vino-italiano-in-usa-visto-da-babbo-a-new-york-con-una-cantina-da-3-milioni-di-dollari_409499/7/
- l449.png 🍝 Il Mulino 意大利餐 | query: Il Mulino New York restaurant logo | media: https://i.pinimg.com/originals/fd/17/0f/fd170f767d32f8bfdb89dc63e8f162eb.jpg | page: https://www.artofit.org/image-gallery/864339353514249163/baxter-an-elegant-script-font-a-handwritten-font-by-bnick/
- l450.png 🇵🇪 Mission Ceviche 秘鲁餐 | query: Mission Ceviche New York restaurant logo | media: https://a.mktgcdn.com/p/wO1mQ7h5BXQ3T6vVcrxjj_qcOoZTpVduUZonqXfJ1cc/1080x1080.png | page: https://www.golocal247.com/b/new-york-ny/seafood-restaurants
- l451.png 🇵🇪 Llama Inn 秘鲁餐 | query: Llama Inn Brooklyn restaurant logo | media: https://gohcqazhofdhkghfxfok.supabase.co/storage/v1/object/public/restaurant-logos/83-1753220130858.png | page: https://sipmunchyap.com/restaurant/llama-inn-east-williamsburg-brooklyn
- l452.png 🇧🇷 Fogo de Chão 巴西烤肉 | query: Fogo de Chao restaurant logo | media: https://tofuu.getjusto.com/orioneat-local/resized2/pJsAXdqrCjN9n6mrn-x-2400.webp | page: https://pide.fogodechao.com.mx/
- l453.png 🇧🇷 Churrascaria Plataforma 巴西烤肉 | query: Churrascaria Plataforma New York logo | media: https://i.ytimg.com/vi/ppkdVMV-43A/hqdefault.jpg | page: https://pc97.com/watch/eating-everything-on-the-menu-at-a-legendary-nyc-steakhouse-one-of-everything-bon-appetit/yw2r--0-4KA
- l454.png 🇦🇷 Buenos Aires 阿根廷餐 | query: Buenos Aires restaurant East 6th Street New York | media: https://itin-dev.wanderlogstatic.com/freeImage/B6vlH9ANk3gnFq8uBq0JyewGldgFHQKq | page: https://leriley.restaurants-info.com/
- l455.png 🇦🇷 Balvanera 阿根廷餐 | query: Balvanera New York restaurant logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/aea4697c-e5b0-4354-9896-581655956831.png | page: https://www.doordash.com/en-AU/store/balvanera-new-york-9064/
- l456.png 🇨🇴 Bogota Latin Bistro 哥伦比亚餐 | query: Bogota Latin Bistro Brooklyn logo | media: https://zerocater.com/wp-content/uploads/2026/01/bozn3n9efbv6sv48fwfg.jpg | page: https://zerocater.com/catering/new-york/brooklyn/bogota-latin-bistro/
- l457.png 🇻🇪 Arepas Cafe 委内瑞拉餐 | query: Arepas Cafe Astoria restaurant logo sign | media: https://cdn.corner.inc/place-photo/google-gallery/50729/eac0840cc5950262ceb7e32325b44baa-2048.jpeg | page: https://www.corner.inc/place/pNB1tkJ9VeL7
- l458.png 🇫🇷 Balthazar 法餐 | query: Balthazar New York restaurant logo sign | media: https://slowtravelnyc.com/wp-content/uploads/2026/08/o-2026-08-06T223804.505.jpg | page: https://slowtravelnyc.com/category/nyc-food-dining/
- l459.png 🇫🇷 Le Coucou 法餐 | query: Le Coucou New York restaurant logo | media: https://s3.amazonaws.com/uploads.thevendry.co/23050/1654111176842_b9cdbe5d-07c4-4dc8-8c40-07fda7d1dc24.jpg | page: https://thevendry.com/venue/55511/le-coucou-new-york-ny
- l460.png 🇫🇷 Daniel 法餐 | query: Restaurant Daniel New York logo | media: https://one57.com/img/location/gallery/09.jpg | page: https://one57.com/gallery
- l461.png 🇫🇷 Le Pavillon 法餐 | query: Le Pavillon New York restaurant logo | media: https://a.mktgcdn.com/p/5j80ilJDxmRIBdkkq0AtORLhQfhiveZzbg1ZU4skfs0/512x512.jpg | page: https://www.showmelocal.com/french-restaurants-in-murray-hill-manhattan-new-york-ny
- l462.png 🇫🇷 Buvette 法餐 | query: Buvette Grove Street New York storefront sign | media: https://d2gi7vg84kjm7x.cloudfront.net/store/44caad97af5c4a1991832891edc99133.jpg?vertical= | page: https://mostlovelythings.com/christmastime-in-new-york/
- l463.png 🇫🇷 Frenchette 法餐 | query: Frenchette New York restaurant logo | media: https://cdn.doordash.com/media/restaurant/cover/FRENCHETTE_NEW_YORK.png | page: https://order.online/store/-796460/?pickup=true&hideModal=true
- l464.png 🇫🇷 Minetta Tavern 法式餐馆 | query: Minetta Tavern New York logo sign | media: https://rodeoandco.com/wp-content/uploads/2024/01/rodeoandco_minetta_nyc_engagement_-1-1800x1200.jpg | page: https://rodeoandco.com/blog/engagement-sessions/greenwich-village-engagement-session-historic-minetta-tavern/
- l465.png 🇫🇷 Café Boulud 法餐 | query: Cafe Boulud New York restaurant logo | media: https://a.mktgcdn.com/p/n63QFibQD4l6GvjMHUdZuJVj5VMGOJpqfHXHetnTixc/1.0000/1350x1350.png | page: https://www.showmelocal.com/french-restaurants-in-upper-east-side-new-york-ny-page-2
- l466.png 🍽️ Witch Topokki 韩式自助 | query: Witch Topokki New York logo | media: https://img.cdn4dd.com/cdn-cgi/image/fit=contain,width=1200,height=672,format=auto/https://doordash-static.s3.amazonaws.com/media/restaurant/cover_square/fe0c8d0f-6b27-4427-ac95-67c65eba688f.jpeg | page: https://www.doordash.com/store/witch-topokki-new-york-34061799/
- l467.png 🍽️ Mizumi 寿司海鲜自助（小颈） | query: Mizumi restaurant Little Neck Northern Blvd | media: https://cdn.businessyab.com/assets/uploads2/2af78296578634e3b35de408d25b700b_-united-states-new-york-queens-county-queens-little-neck-northern-boulevard-23110-mizumi-718-229-8686.jpg | page: https://familydestinationsguide.com/famous-crawfish-buffet-oregon/
- l468.png 🍽️ The Buffet 亚洲自助（College Point） | query: The Buffet College Point restaurant logo sign | media: https://imgcache.dealmoon.com/fsvrugccache.dealmoon.com/ugc/19a/199/e0f/e3782a95469e1fba72f807a.jpg_594_594_1_a7f3.jpg | page: https://www.dealmoon.com/local-store/12807
- l469.png 🍽️ Boon Dee 泰式烤肉自助 | query: Boon Dee Moo Ka Ta Thai BBQ logo | media: https://img1.boatcdn.com/user_img/EJ24g32qRzyMhId92_vodw | page: https://wanderboat.ai/posts/highly-recommend-this-nyc-bbq-restaurant-(1)/rGSoK5aCRGC9TkPzQv7v-A
- l470.png 🍽️ Charcoal Grill 现代自助（Howard Beach） | query: Charcoal Grill Modern Buffet Howard Beach Queens restaurant | media: https://api.steps.me/v1/imagedashboard/GOOGLE_ChIJB-t-YyVdwokRxniijC8Ptuk_psavH-mO64K?width=700&height=400&reason=explore_list&app_platform=top_ten&app_version=2.0.0.0P&q=75 | page: https://tourist.it/p/11551/charcoal_grill
- l471.png 🍽️ Lakruwana 斯里兰卡自助（史丹顿岛） | query: Lakruwana Staten Island restaurant sign | media: https://offloadmedia.feverup.com/secretnyc.co/wp-content/uploads/2025/06/23163535/IMG_7828-768x576.jpg | page: https://secretnyc.co/best-sri-lankan-restaurants-staten-island-little-sri-lanka/
- l472.png 🍽️ UMI 火锅寿司海鲜自助（Queens Village） | query: UMI Hotpot Sushi Seafood Buffet Queens Village logo | media: https://renaudconsulting.net/wp-content/uploads/2024/02/Umi-logo.png | page: https://renaudconsulting.net/tenant/umi-buffet/
- l473.png 🍽️ Golden Corral 美式自助（布朗克斯） | query: Golden Corral Buffet Grill logo | media: https://ripkenbaseball.com/wp-content/uploads/2025/04/All_CRG-Logos_Golden-Corral-2048x1639.jpg | page: https://ripkenbaseball.com/locations/pigeon-forge/dining/
- l474.png 🍽️ Easy Joy 意中人火锅点心自助 | query: Easy Joy hot pot dim sum New York logo sign | media: https://img5.boatcdn.com/review_img/f4621de2760d0b01df577b0753a79f23 | page: https://wanderboat.ai/local-businesses/united-states/new-york/easy-joy-dim-sum-%26-ayce-hot-pot-%E6%84%8F%E4%B8%AD%E4%BA%BA%E7%82%B9%E5%BF%83%E5%92%8C%E8%87%AA%E5%8A%A9%E7%81%AB%E9%94%85/O_JUJ7q0Tf2lWQWQizvEeA
- l475.png 🍽️ Crab House NYC 海鲜自助 | query: Crab House NYC 135 East 55th Street restaurant | media: https://images.familydestinationsguide.com/wp-content/uploads/2025/03/new-york-eat-good-FTR.jpg | page: https://www.uidownload.com/bg/vector-jmvyu
- l476.png 🦞 Grand Central Oyster Bar 海鲜 | query: Grand Central Oyster Bar New York logo sign | media: https://d2jv02qf7xgjwx.cloudfront.net/accounts/415480/images/GCTOB_logo.jpg | page: https://prattlis.libguides.com/oystour/NYC
- l477.png 🦞 Penny 海鲜小馆 | query: Penny seafood restaurant East Village New York logo | media: https://mb.cision.com/Public/19096/logo/ab8b30a9cc784d73_org.jpg | page: https://news.cision.com/se/penny/Index/kroken%2cc1303651
- l478.png 🦞 Lure Fishbar 海鲜 | query: Lure Fishbar New York logo | media: https://www.esrtreit.com/wp-content/uploads/Lure-Fishbar-High-Res-Logo.png | page: https://www.esrtreit.com/properties/retail/130-mercer-2/
- l479.png 🦞 Astoria Seafood 海鲜市场餐厅 | query: Astoria Seafood Queens restaurant sign | media: https://cdn.usarestaurants.info/assets/uploads/621e8b0b1385b351725c51dabd8fca1b_-united-states-new-york-queens-county-30162-astoria-seafoodhtm.jpg | page: https://usarestaurants.info/explore/united-states/new-york/queens-county/30162-astoria-seafood.htm
- l480.png 🦞 AbuQir Seafood 埃及烤鱼 | query: AbuQir Seafood Astoria restaurant sign | media: https://cdn10.localdatacdn.com/ny/astoria/5002139/original/OVvhRjw85w.jpeg | page: https://www.restaurantji.com/ny/astoria/abou-rawia-/
- l481.png 🦞 The Lobster Place 海鲜 | query: The Lobster Place Chelsea Market logo | media: https://www.mylittleroadbook.com/wp-content/uploads/2024/10/chelsea_market_4.jpg | page: https://www.mylittleroadbook.com/best-things-to-do-in-manhattan-a-week-in-new-york/
- l482.png 🦞 Red Hook Lobster Pound 龙虾卷 | query: Red Hook Lobster Pound logo | media: https://logodix.com/logo/532154.jpg | page: https://logodix.com/logos/532154
- l483.png 🦞 City Island Lobster House 海鲜 | query: City Island Lobster House sign | media: https://images.ctfassets.net/1aemqu6a6t65/5etapmvOd6mzMDmAmSPNsN/749b4f316f4bd2e7114e3c8785192654/Lobster-House-City-Island-Bronx-NYC-Kelsey-Sucena.jpg | page: https://www.nyctourism.com/new-york/the-bronx/city-island
- l484.png 🦞 Maison Premiere 生蚝吧 | query: Maison Premiere Brooklyn logo sign | media: https://i.pinimg.com/originals/67/41/89/6741893d18dcea8a4b4c6b4470b05de4.png | page: 
- l485.png 🦞 The Fulton 海鲜 | query: The Fulton restaurant Seaport New York logo | media: https://guideinua.b-cdn.net/images/logo_new/832/29051667/logo.webp | page: https://guide.in.ua/business/29051667/the-fulton-by-jean-georges-new-york
- l486.png 🦞 Randazzo's Clam Bar 海鲜 | query: Randazzo's Clam Bar Sheepshead Bay sign | media: https://decorhint.com/wp-content/uploads/2025/12/Aqua-Best-Seafood-Restaurant.jpg | page: https://decorhint.com/new-york-delis-you-cant-miss-for-best-fried-fish-sandwiches-in-town/
- l487.png 🦞 theBoil 海鲜桶 | query: theBoil restaurant New York logo | media: https://s3-media0.fl.yelpcdn.com/bphoto/RLCo5hW-qCqLqCtLNLH_6A/348s.jpg | page: https://ms.yelp.my/biz/theboil-astoria-2

## 国家公园营地预订（2026-12-23）
- Recreation.gov 官方营地预订入口（web search 返回的 Full URL，逐字）：https://mobile.recreation.gov/learnmore/camping
- 每个国家公园营地名单为各公园主要营地（名称/位置/预订方式），详情页点「预定营地」跳 Recreation.gov 搜营地名预订，州立公园营地走 ReserveAmerica。

## 世界最高峰 / 世界经典徒步 / 预定直达（2026-12-23）
- 北美最高山峰 Top 30 改为「世界最高峰 Top」30座，按海拔排（突出度≥500米的独立山峰）：珠峰8,849米到道拉吉里II峰7,751米。排名/海拔来源（web search 返回的 Full URL，逐字）：https://en.wikipedia.org/wiki/List_of_mountains_by_elevation ；https://mountainfieldguide.com/top-30-tallest-mountain-peaks-in-the-world/
- 徒步排上面加「世界二十个经典徒步路线」20条（印加古道、环勃朗峰、珠峰大本营、安纳布尔纳大环线、百内W线、米尔福德、汤加里罗、约翰缪尔、PCT、AT、朝圣之路、GR20、劳加维格、乞力马扎罗、陆上步道、西海岸步道、多洛米蒂1号、国王步道、鲁特本、卡拉劳），徒步排本身不动。
- 标题：国家公园→US 国家公园，州立公园→美国州立公园，国家森林→美国国家森林；爬山排挪到各州最高峰下面；东部/中部/西部旁边加「世界」，世界板块只显示世界最高峰+世界二十个经典徒步路线。
- 露营排旁边 ReserveAmerica 小标去掉，KOA 小标缩小只写 KOA。
- 预定营地直达各自营地：州立公园点开是 ReserveAmerica 里这个公园的营地搜索页（searchTerm=公园英文名+State Park，格式来源逐字：https://www.reserveamerica.com/explore/search-results?searchTerm=New%20York&type=state&stateCode=NY ）；国家公园每个营地按钮直达 Recreation.gov 搜这个营地（写 ReserveAmerica 的营地走 ReserveAmerica，先到先得的显示营地位置）；美国国家森林/各州最高峰直达 Recreation.gov 这个地方附近营地（search?q=&inventory_type=camping&lat=&lng=&radius=50，格式来源逐字：https://www.recreation.gov/search?lat=39.64&lng=-105.34&radius=50 ）；世界最高峰大本营跟向导团打包订、不能单独订营位，按钮显示大本营位置并写明。注：ReserveAmerica/Recreation.gov 是直达该公园/营地的搜索结果页，不是逐个营位的深链（营位ID各站不公开统一格式）。
- 世界最高峰30张+世界经典徒步20张真实照片经 image-search 检索、跨域Referer预检后字节存入 client/src/assets/spots/s695-s744.jpg，逐张目检（拼图检查，无水印）。逐张来源见下：
- s695.jpg Everest | query: Mount Everest Kala Patthar view Nepal | media: https://himalayanjourney.com/_astro/kala-patthar-everest-nuptse.DXXAE-Gu_Z13abAS.webp | page: https://himalayanjourney.com/treks/everest-luxury/
- s696.jpg K2 | query: K2 mountain Karakoram peak | media: https://meridiano107.com.mx/wp-content/uploads/2026/09/6aaed90759bf5b55bc679814-1024x577.jpg | page: https://meridiano107.com.mx/alpinistas-abandonan-a-su-guia-agonizante-segun-documental-estremecedor/?amp
- s697.jpg Kangchenjunga | query: Kangchenjunga mountain Himalayas | media: https://peakvisor.com/img/news/Himalayas-Kanchenjunga.jpg | page: https://peakvisor.com/range/himalayas.html
- s698.jpg Lhotse | query: Lhotse mountain Himalayas peak | media: https://indexadventure.com/uploads/media/lhotse.webp | page: https://indexadventure.com/blog/highest-5-mountains-on-earth
- s699.jpg Makalu | query: Makalu mountain Himalayas peak | media: https://summitborn.com/wp-content/uploads/20260706-AdobeStock_581928309.jpg | page: http://summitborn.com/makalu-mountain-guide/
- s700.jpg Cho Oyu | query: Cho Oyu mountain Himalayas | media: https://ecoexpeditions.no/assets/userfiles/images/pages/extreme/cho_oyu1500.jpg | page: https://ecoexpeditions.no/ecoextreme/cho-oyu.html
- s701.jpg Dhaulagiri I | query: Dhaulagiri mountain Nepal peak | media: https://dev.outsideonline.com/wp-content/uploads/2022/04/Mountain1.jpg | page: https://dev.outsideonline.com/outdoor-adventure/everest/himalayan-climbing-season-dhaulagiri-annapurna/
- s702.jpg Manaslu | query: Manaslu mountain Nepal Himalayas | media: https://www.chhotokhabar.com/wp-content/uploads/2026/10/Manaslu.jpg | page: https://www.chhotokhabar.com/1410-climbers-get-autumn-expedition-permits-collecting-over-310-million-in-royalties/
- s703.jpg Nanga Parbat | query: Nanga Parbat mountain Pakistan | media: https://www.alpinetrekkersandtours.com/wp-content/uploads/2024/12/nanga-parbat-2.webp | page: https://www.alpinetrekkersandtours.com/author/admin/page/3/
- s704.jpg Annapurna I | query: Annapurna I mountain Nepal | media: https://nepaladventuretrail.com/wp-content/uploads/2024/11/Annapurna-I-nepal-Adventure-trail-1500x1000.webp | page: https://nepaladventuretrail.com/activities/annapurna-base-camp-trek/
- s705.jpg Gasherbrum I | query: Gasherbrum I Hidden Peak Karakoram | media: https://cdn1.matadornetwork.com/blogs/1/2016/03/Gasherbrum-I-Pakistan-China.jpg | page: https://matadornetwork.com/sports/eight-thousanders-14-highest-peaks-world/
- s706.jpg Broad Peak | query: Broad Peak Karakoram mountain | media: https://www.atlasandboots.com/wp-content/uploads/2016/02/Eight-thousanders-braod-peak.jpg | page: https://matadornetwork.com/trips/mountaineering-calendar-climb-worlds-greatest-mountains/
- s707.jpg Gasherbrum II | query: Gasherbrum II Karakoram mountain | media: https://img1.advisor.travel/fs2200x2000px-Gasherbrum_II_26.jpg | page: https://war.advisor.travel/photo_ex/2548922
- s708.jpg Shishapangma | query: Shishapangma mountain Tibet Himalayas | media: https://www.chinadragontours.com/wp-content/uploads/2020/03/Mount-Shishapangma-in-Shigatse-3-800x534.jpg | page: https://www.chinadragontours.com/destinations/tibet
- s709.jpg Gyachung Kang | query: Gyachung Kang mountain Himalayas | media: https://data.tibettravel.org/assets/images/tibet-mountains/lofty-gyachung-kang.jpg | page: https://www.tibettravel.org/tibet-travel-advice/himalaya-mountains-shigatse.html
- s710.jpg Annapurna II | query: Annapurna II mountain Nepal | media: https://globalsummitguide.com/wp-content/uploads/2026/07/AdobeStock_284878846-scaled.jpeg | page: https://globalsummitguide.com/mountain-daily/2026-12-15/
- s711.jpg Gasherbrum IV | query: Gasherbrum IV Karakoram mountain | media: https://compagniadellacima.it/wp-content/uploads/2022/01/Gasherbrum-IV.jpg | page: https://compagniadellacima.it/walter-bonatti-la-montagna-scintillante/
- s712.jpg Himalchuli | query: Himalchuli mountain Nepal Himalayas | media: https://nepalhimalpeakprofile.org/images/nma/overview/200604093426himal-chuli-east-banner.jpg | page: https://nepalhimalpeakprofile.org/himal-chuli-east
- s713.jpg Distaghil Sar | query: Distaghil Sar Karakoram mountain | media: https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhJXttP5jhnIBwGCu7a6upGQE-WgqeeEPNpCuQmf1yOBmZvIXagC-WL2X9vbxZqquXXuX6gBXlLbn5v7F5Vb8-lUTE-tcth6zrODclvGlvPrO8X85L6iJAEtJgkMp8Bgzl80u7R_-CGVc4/s16000/Distaghil+Sar+%25287885m.jpg | page: http://moutainonearth.blogspot.com/2021/03/list-of-highest-mountain-peak-in-hunza.html
- s714.jpg Ngadi Chuli | query: Ngadi Chuli mountain Nepal | media: https://travelnepaltoday.com/wp-content/uploads/2026/11/ngadi-chuli.webp | page: https://travelnepaltoday.com/ngadi-chuli/
- s715.jpg Khunyang Chhish | query: Khunyang Chhish Karakoram mountain | media: https://app.dtsgb.gog.pk/uploads/peaks_url/Peak%20Kh%20Ch-1770892691665-231636806.jpg | page: https://www.jasminetours.com/central-karakoram-national-park/
- s716.jpg Masherbrum | query: Masherbrum Karakoram mountain | media: https://images.fineartamerica.com/images/artworkimages/medium/2/masherbrum-7821-jose-lorente.jpg | page: https://fineartamerica.com/featured/masherbrum-7821-jose-lorente.html?product=fleece-blanket
- s717.jpg Nanda Devi | query: Nanda Devi mountain India Himalayas | media: https://thetravellerduo.com/wp-content/uploads/2023/10/Nanda-devi.png | page: https://thetravellerduo.com/nanda-devi-daughter-of-the-himalayas/
- s718.jpg Chomo Lonzo | query: Chomo Lonzo mountain Himalayas | media: https://pbs.twimg.com/media/F-OG74VakAAkuRm.jpg | page: https://xstalk.com/profile/rainy_sia
- s719.jpg Batura Sar | query: Batura Sar Karakoram mountain Pakistan | media: https://kabshx6sz8c9hlny.caingram.com/Pakistan/Batura.jpg | page: https://kabshx6sz8c9hlny.caingram.com/Pakistan/htm/Batura.htm
- s720.jpg Rakaposhi | query: Rakaposhi mountain Pakistan Karakoram | media: https://mountainfieldguide.com/wp-content/uploads/2017/09/Rakaposhi-peak-Karakorum-mountains-Pakistan.jpg | page: http://www.selec.net.pe/kreis-nordhausen-geht-in-die-vollen-zehn-millionen-euro-flieen-in/
- s721.jpg Namcha Barwa | query: Namcha Barwa mountain Tibet | media: https://data.tibettravel.org/assets/images/photo-gallery/jun/namcha-barwa-june-2-26.jpg | page: https://www.tibettravel.org/live-photos.html
- s722.jpg Kanjut Sar | query: Kanjut Sar Karakoram mountain | media: https://wiki.risk.ru/images/thumb/9/9e/Kanjut_Sar_01.jpg/800px-Kanjut_Sar_01.jpg | page: https://wiki.risk.ru/index.php/%D0%9A%D0%B0%D0%BD%D0%B6%D1%83%D1%82_%D0%A8%D0%B0%D1%80
- s723.jpg Kamet | query: Kamet mountain India Himalayas | media: https://www.himalayandhoora.com/images/expedition/kamet/4.jpg | page: https://www.himalayandhoora.com/kamet-expeditions.php
- s724.jpg Dhaulagiri II | query: Dhaulagiri II mountain Nepal | media: https://tourisminfonepal.com/wp-content/uploads/2025/05/Dhaulagiri_-_view_from_aircraft-1024x671.jpg | page: https://tourisminfonepal.com/climber-saved-after-two-day-on-dhaulagiri/
- s725.jpg Inca Trail | query: Inca Trail Machu Picchu Peru hiking | media: https://www.wildernesstravel.com/wp-content/uploads/2025/05/backpacker-machu-picchu-inca-trail-peru-hiking-trip-1680x2517.webp | page: https://www.wildernesstravel.com/latin-america/peru/hike-inca-trail/
- s726.jpg Tour du Mont Blanc | query: Tour du Mont Blanc trail Alps hikers | media: https://www.wildernesstravel.com/wp-content/uploads/2026/01/21-TMB-group-of-hikers-admiring-alps-tour-du-mont-banc.jpg | page: https://wildernesstravel.829dev.com/trip/tour-du-mont-blanc-hiking/
- s727.jpg Everest Base Camp | query: Everest Base Camp trek Nepal trail | media: https://mountainkick.com/wp-content/uploads/2026/08/Trekkers-on-the-trail-to-Everest-Base-Camp-in-the-Khumbu-region-of-Nepal-scaled-1.jpg | page: https://mountainkick.com/is-everest-base-camp-trek-hard-a-straight-answer-from-20-years-of-guiding/
- s728.jpg Annapurna Circuit | query: Annapurna Circuit Thorong La Nepal trail | media: https://www.adventurealternative.com/wp-content/uploads/2024/07/thorong-la-pass-annapurna-circuit-trek.jpg.webp | page: https://procasinotipers.link/
- s729.jpg Torres del Paine W | query: Torres del Paine W trek Chile towers | media: https://cdn.responsibletravelsa.com/media/2026/01/trek-los-cuernos-chile-1310.webp | page: https://responsibletravelsa.com/de/erfahrungen/wildtier-und-natur/
- s730.jpg Milford Track | query: Milford Track New Zealand fjord trail | media: https://a9snblcgc5ejgeln.public.blob.vercel-storage.com/destinations/milford-track.jpg | page: https://wishing.ai/milford-track
- s731.jpg Tongariro Crossing | query: Tongariro Alpine Crossing emerald lakes | media: https://www.darioendara.com/wp-content/uploads/2026/03/01-Tongariro-Crossing-Emerald-Lakes-New-Zealand.jpg | page: https://www.darioendara.com/travel-photography/new-zealand-north-island/
- s732.jpg John Muir Trail | query: John Muir Trail Sierra Nevada lake | media: https://jesswandering.com/wp-content/uploads/2025/10/John-Muir-Trail-53-1024x683.jpg | page: https://jesswandering.com/hiking-the-john-muir-trail-my-15-day-journey-through-the-sierra-nevada/
- s733.jpg Pacific Crest Trail | query: Pacific Crest Trail California mountains hiker | media: https://www.mountaineers.org/books/books/hiking-the-pacific-crest-trail-northern-california-section-hiking-from-tuolumne-meadows-to-donomore-pass/images/hiking-the-pct-nocal-img-1/@@images/fa691485-3306-475a-8e7b-e9e9c8f4e91b.jpeg | page: https://www.mountaineers.org/@@resolveuid/f53be41565cd46fdb191a3d6f44721b4
- s734.jpg Appalachian Trail | query: Appalachian Trail McAfee Knob Virginia | media: https://www.inspiremyholiday.com/wp-content/uploads/2023/03/mcafee-knob-appalachian-trail-virginia-tourism-corporation-katie-yarborough-1200x800-1.jpg | page: https://www.inspiremyholiday.com/holidays/virginia/
- s735.jpg Camino de Santiago | query: Camino de Santiago pilgrims Spain trail | media: https://queondaus.com/wp-content/uploads/2023/10/Grupo-de-personas-caminando-el-Camino-De-Santiago.webp | page: https://queondaus.com/santiago-de-compostela-reflexion-renacimiento/
- s736.jpg GR20 Corsica | query: GR20 Corsica mountain trail | media: https://www.abcorsica.com/wp-content/uploads/2026/01/GR20-en-Corse-Decouvrez-les-etapes-incontournables-du-celebre-sentier-de-randonnee-1.png | page: https://www.abcorsica.com/gr20-etapes-corse/
- s737.jpg Laugavegur Iceland | query: Laugavegur trail Iceland Landmannalaugar | media: https://www.bradtguides.com/wp-content/uploads/wysiwyg/destinations/europe/iceland/Landmannalaugar_Iceland_2.jpg | page: https://www.bradtguides.com/europes-greatest-hiking-trails/
- s738.jpg Kilimanjaro | query: Mount Kilimanjaro Tanzania summit trail | media: https://jekoo.s3-eu-west-1.amazonaws.com/media/2024-09-10/images/6974dc6812aa4e34aa0a449fc5926900.JPEG | page: https://www.jekoo.com/it/mapotapo/discover-two-of-the-best-hiking-trails-in-tanzania-and-conquer-the-summit-152570
- s739.jpg Overland Track | query: Overland Track Tasmania Cradle Mountain | media: https://www.intrepidtravel.com/adventures/wp-content/uploads/2021/12/Intrepid-Travel-australia_tasmania_cradle-mountain-overland-trek-1030410-overlandtrack-1.jpg | page: https://som2nynetwork.com/adventure/6-breath-taking-cradle-mountain-walks/
- s740.jpg West Coast Trail | query: West Coast Trail Canada Vancouver Island beach | media: https://anotherdayinparadise.ca/wp-content/uploads/2018/03/Westcoast-Trail-260-of-289-1024x683.jpg | page: https://anotherdayinparadise.ca/category/west-coast-trail/
- s741.jpg Alta Via 1 Dolomites | query: Alta Via 1 Dolomites trail Italy | media: https://inafarawayland.com/wp-content/uploads/2026/10/Alta-Via-1-day-7-1-4.jpg | page: https://inafarawayland.com/alta-via-one-guide-part-two/
- s742.jpg Kungsleden | query: Kungsleden trail Sweden Lapland | media: https://www.exploreunbound.com/wp-content/uploads/2019/09/kungsleden_1.jpg | page: https://www.exploreunbound.com/kungsleden/
- s743.jpg Routeburn Track | query: Routeburn Track New Zealand alpine | media: https://newzealandtrails.com/assets/Uploads/Hiking-the-Routeburn-Track__ResizedImageWzc5OSw0NTBd.jpg | page: https://newzealandtrails.com/news/top-10-new-zealand-adventures
- s744.jpg Kalalau Trail | query: Kalalau Trail Na Pali Coast Kauai | media: https://hawaiibulletin.com/wp-content/uploads/2026/12/kalalau-00-featured.webp | page: https://hawaiibulletin.com/kalalau-trail-permit/
- Airbnb 预定加在自驾游和滑雪详情页：按钮按地点名直达 Airbnb 该地房源搜索页（格式来源逐字：https://www.airbnb.com/s/Yellowstone-National-Park--WY--United-States/homes?irclid=&irgwc=1&afsrc=1&ircid=4273&sharedid=us-national-parks-to-visit-winter&af=&iratid=9627&c=.pi73.pk4273_1812864&irparam1= ）。
- Airbnb 预定也加在皮筏艇/漂流详情页（漂流条目 kind 为皮筏艇）。
- 50 个州州旗小图（2026-12-24 用户要求统一用州旗）：Wikimedia Commons 各州州旗图（Flag of <State>.svg，佐治亚为 Flag of Georgia (U.S. state).svg），经 Special:FilePath 下载 PNG 到 client/src/assets/flags/<abbr>.png，本地引用不外链。
- 2026-12-24 晚用户要求恢复最早的州徽章：探索选州、个人页去过的州、各州景点印章全部改回每州一个复古布章徽章（PatchBadge + STATE_PATCH_MOTIF，点亮彩色/没点亮黑白线条），州旗图不再引用（assets/flags 与 state-flags.ts 保留未删）。同批：个人页顶部设置齿轮齿加粗、主体缩小，不再像圆圈。

## 行程页 3D 地球仪陆地数据（2026-12-24 用户要求）
- 来源：Natural Earth 110m land GeoJSON，下载自 https://d2ad6b4ur7yvpq.cloudfront.net/naturalearth-3.3.0/ne_110m_land.geojson
- 处理：按 1.25° 经纬网格采样陆地点（13,593 点），编码为位图存 `client/src/globe-land.ts`，three.js 渲染为球面圆点；目的地钉来自行程数据本身。界面右下角标注「陆地数据 Natural Earth」。
- 2026-12-24 用户撤销地球仪：行程页恢复原地图，Globe 组件与陆地数据已删除，本节仅留记录。

## 羽毛球/攀岩场地（2026-12-24 用户要求，只加这两类）
- 来源：Meta places `local-search` discovery 查询（badminton club/gym、indoor climbing/bouldering gym，纽约各区，2026-12-24），取名称/地址/坐标，去重并剔除无关结果，存 `client/src/ny-venues.ts`。发起活动选羽毛球/室内攀岩时集合地点内滚动选择。
- 2026-12-24 晚用户反馈「徽章没改」：没点亮的布章原是白底白山、在白背景上几乎看不见，且探索页顶部选州排只有文字缩写。改：每州布章底部加州缩写标牌横幅（NY/NJ/TX…，点亮橙底白字、没点亮米底深字），没点亮改为米灰底+灰山显形（仍与点亮彩色区分），个人页州徽章放大到 48px，探索页顶部选州排每州带 30px 州徽章、已选州 32px、下拉选州 38px。用户说要去网上找各州徽章图发来，收到后按他的图再换。
- 2026-12-24 晚用户发参考图（美国各州州旗地图）定版：州徽章=每个州自己的州形轮廓里面填该州州旗图案、挖出来排在个人页州那排，去过彩色、没去过黑白；不要直接用参考图素材。实现：州形轮廓自己按公开州界数据简化绘制（PublicaMundi MappingAPI us-states.json，https://raw.githubusercontent.com/PublicaMundi/MappingAPI/master/data/geojson/us-states.json ，简化为 64x64 路径存 client/src/state-shapes.ts），州旗用本地 assets/flags 州旗图（Wikimedia Commons）以 SVG clipPath 裁进州形；个人页州排每枚徽章下带州缩写，探索选州排/下拉/各州景点印章同一套 StateBadge。上一版复古布章 PatchBadge 已删除。
- 2026-12-24 晚用户反馈注册目的地城市重复：纽约/纽约市/New York/法拉盛去重只留一个「纽约」（目的地列表过滤别名，搜别名也只出纽约；CITY_COORDS 别名保留给坐标查找）。
- 2026-12-24 晚注册兴趣调整：去掉「钓鱼」（已有海钓）；分类标题全去掉（城市活动·吃喝/运动/游戏/演出演艺、景点、课程体验及运动系标题都不显示，只留选项）；美食/Bar/咖啡/烧烤等吃喝挪到羽毛球等运动下面；新增「厨艺」；最多选 15 个（原 10 个选满后下面选项点了没反应、提示在最底下，是「选择不了」的原因；选满提示改到已选计数旁）。
- 2026-12-24 晚注册来源平台图标全换官方样式（自己 SVG 绘制，不用 emoji）：微信绿色双气泡、小红书红底白字、TikTok/抖音黑底青红音符、Instagram 渐变相机、Facebook 蓝圈白 f、X 黑底白 X、YouTube Shorts 红底白播放、Reddit 橙圈、Snapchat 黄底白幽灵、ChatGPT/AI 绿底白结、Google 搜索彩色 G。
- 2026-12-24 晚各州图标放小：个人页州排 46→34px、各州景点印章 54→42px、探索选州排 30→24px、下拉 38→30px、已选州 32→26px。
- 2026-12-24 晚用户反馈注册进去以后变黑：手机深色模式下界面 token 变暗（地图顶部 logo/日期/活动按钮全黑、黑色书法 logo 看不见）。固定浅色主题（theme.css 去掉 dark 覆盖、color-scheme: light、html/body 浅底），不再跟随系统变暗。

## 活动地点：五大区 / 探索路线地区 / 行程各类型真实场地（2026-12-24 晚用户要求）
- 聊天群消息改头像与文字同一排（群里名字在气泡上方）；聊天群图标底色改灰色（#e5e7eb，原绿蓝渐变）。
- 纽约五大区（曼哈顿/布鲁克林/皇后区/布朗克斯/史泰登岛）加入两个发起活动表单的地点选择，坐标用各区中心（与地图中文标注同源），选了存 place+lat/lng，地图按活动坐标打点。
- 探索活动地点新增「探索路线地区」搜索选择：直接复用探索 NY_SPOTS 里已有的路线/地区条目（经典路线/徒步/州立公园/国家公园等，含冰洞 Sam's Point、大蓝洞 Peekamoose Blue Hole），地址用条目的 en 地址、坐标用条目坐标，选了存进活动并在地图打点。
- 行程活动各类型真实场地：`client/src/ny-venues.ts` 从只有羽毛球/室内攀岩扩到行程全部类型（美食=唐人街/法拉盛餐厅、射击=打枪场地、高空绳索=溜索/绳索场地、打飞碟、K歌、密室、博物馆、百老汇等）。来源：2026-12-24 Meta places `local-search` discovery + known_place 查询核对名称/街道地址/坐标，剔除无关结果；查询中途触发 429 限流后停止，未再请求。汉服/书法集合地用已核对的华人文化场馆（Flushing Town Hall、China Institute、Museum of Chinese in America）。换活动类型时清掉上一个类型选的场地。
- 首页地图活动打点修复（2026-12-24 晚）：已有活动 lat/lng 为空导致首页地图看不到（蝶彩的滑雪/露营/越野/爬山/跑步/海钓/骑行/徒步/攀岩/冲浪/瑜伽等）。迁移 0029 按地点/标题关键词补坐标（Hunter Mountain、Beaver Pond、Cunningham Park、Bear Mountain、Prospect Park、Captree、Van Cortlandt、Movement LIC、Flushing Meadows 等，坐标取探索 NY_SPOTS 已核对值），再按类型补：冲浪改 Long Beach 长岛沙滩（National Blvd, Long Beach, NY 11561，地理编码核对 40.58436,-73.66712）、海钓打海上（40.55,-73.37，Fire Island 以南）、越野 Cunningham Park、徒步/爬山 Bear Mountain、露营 Beaver Pond、滑雪 Hunter Mountain、跑步 Prospect Park、骑行 Van Cortlandt、攀岩 Movement LIC、瑜伽 Flushing Meadows；行程各类型（酒吧/咖啡/烧烤/健身/瑜伽等）按 ny-venues 第一家真实场馆补。服务端 create/updateActivity 没传坐标时按地点文字/类型默认真实地点自动生成保存；客户端首页地图对没坐标活动按地点文字/类型推导打点，同城范围含周边 250 公里，点标记看活动。两个发起表单按类型自动带实际场馆地址+坐标，可改选。

## 2026-12-25 cleanup (user-requested)
- Category 高空溜索 renamed to Skyline (legacy 高空溜索/溜索 in stored data normalize to Skyline; 高空绳索 unchanged).
- Explore 最新攻略 section removed; bottom nav labels all hidden (icons only).
- Redundant data removed: unused Google Fonts @import (7 families, none referenced), dead client/src/local-cities.ts (feature removed Dec 24), and 54 image files under client/src/assets referenced nowhere (~3.9 MB; they were not in the shipped bundle). Shipped bundle was 66 MB / JS 2.8 MB (gzip ~817 KB) before this cleanup; remaining size is the used spot/park photos and built-in guide/spot data.
- Migration 0033 deletes test chat groups (name contains 测试/test) and test activities (title contains 测试/test) with their members/messages, per user request.
- Skyline 存量迁移补完（2026-12-25 晚）：迁移 0034 把 posts 与 activities 表里类别为「高空溜索」「溜索」的存量行统一改成 Skyline（「高空绳索」是另一种运动，不动）。服务端新增唯一口径的 `normalizeCategory`（server/src/actions.ts，映射 海钓→钓鱼、溜索/高空溜索→Skyline、爬山→登山），getState 的活动/帖子、聊天列表的活动类别、个人统计 joinedCats、createActivity/updateActivity 写入、createPost 的 autoPostCategory 全部走它；客户端显示/筛选原本已走 normalizeCat/postSport。起因：WildPlay Jones Beach 攻略存量类别还是「高空溜索」，点 Skyline 筛选看不到。
- 仓库清理：backups/2026-12-25-trips-plus/source-backup.tar.gz（二进制压缩包，构建安全审查读不了、曾拦停构建）已移出源码树，存到 ~/workspace/artifact-backups/zhong-wen-lv-xing-yue-fan/source-backup-2026-12-25-trips-plus.tar.gz；backups/ 里只留 README 和 assets-manifest 文本。

## 2026-12-27 总裁办公室问题逐项修复（用户点名 8 项）
- ① 用户 ID：服务端 identityKey 早已把平台标识散列成站内匿名 ID（u_…/owner）再当用户 key，全库扫描无 peer: 残留，本轮复核 getState/聊天/群组/摇一摇等所有下发面，确认无原始平台 ID 下发。
- ② 建档校验收紧：saveProfile 年龄必填 16–99、性别枚举、语言/兴趣至少各 1（原已在服务端）；本轮新增城市拒绝邮编/门牌等过细位置（服务端 refine 拦 4+ 位数字串和数字开头的详细地址，客户端注册/改资料两处同步提示，占位文案不再邀人填邮编）；照片类型校验统一走 decodePhoto 按文件头认真身。
- ③【严重】报名地址 fromPlace：getState 改为只对活动发起人下发真实值，其他所有人（含报名者本人）拿到空字符串；transport/agreedWaiver 仍只给发起人和本人。连带：joinActivity 改接龙时 fromPlace 留空 = 保持原地址（本人读不回也不能误删），客户端地址必填只对首次报名生效。
- ④ 免责声明：joinActivity 服务端改为声明为空不要求 agreedWaiver、声明非空且未同意过才拦；活动详情新增免责声明正文+同意勾选（原来声明根本没渲染、报名永远传 false）；快速加入聊天入口在有声明时仍先跳详情同意。
- ⑤ 注册后首屏：地图空状态的解释文案按真实原因分流（日期筛选/活动都结束/定位未开/附近没人，不再一律赖日期筛选）；地图打不开的列表兜底补完整空状态（说明 +「看全部城市活动」「发起第一个活动」入口）；计数口径与服务端下发的未结束活动一致。
- ⑥ 资料完整度：公式含头像照片一项，无照片最高 87%（复核确认不再显示 100%）；探索选州的英文 ALL 两处改中文「全部」。
- ⑦ 新用户隐私默认值：注册流程在「资料创建成功」后新增隐私快捷设置步（谁可以私信/隐藏距离/隐藏性别，默认仅好友+隐藏距离+不隐藏性别，保存走 updateSettings，可跳过用默认）。
- ⑧ 帖子补图：setPostImage 的 imageType 改为可缺省（与 createPost 同口径），decodePhoto 改为按文件头嗅探真实格式（声明类型写错/写成 image/jpg/缺失、带 data: 前缀都不再误拦），存 blob 时用嗅探出的 contentType；setGuidePhoto/saveProfile/头像/封面/createPost 全部上传路径统一同一套校验。起因：菲菲给试点帖 157 补 512×341 图时参数校验失败。

## 2026-12-27 补图新增图片 URL 入口（协作者换 512 图）
- 起因：菲菲试点 Rockaway 512×341、31,870 字节图仍失败——协作者在别人主持的 Space 里文件直传被拒，base64 直填 42,496 字符在传递中损坏；上一轮修复只有图片类型可选，没有 URL/文件直传字段。
- 新增服务端动作 `setGuidePhotoFromUrl`（攻略路线照片）与 `setPostImageFromUrl`（帖子补图）：调用方只传图片 http/https 链接，服务端抓取后走与 base64 路径完全相同的字节校验（checkImageBytes：文件头嗅探 + JPEG/PNG/WebP 结构完整性），存 blob 入库；权限口径与各自的 base64 版一致（攻略图需有资料、帖图仅作者本人）。
- 抓取护栏（fetchImageByUrl/assertPublicImageUrl）：只收 http/https、无内嵌账号密码；IPv4 字面量按 WHATWG 全记法解析（分段十进制/整数/0x 十六进制/0 前缀八进制都归一成点分四段再验），IPv6 字面量验段，localhost/.local、私网/环回/链路本地/CGNAT/文档/组播段一律拒；域名先经 DoH（Cloudflare 优先、Google 兜底，含 CNAME 顺查）解析，全部 A/AAAA 逐个验私网、任一命中或解析失败即拒；重定向手动逐跳重复整套检查、最多 5 跳；单图上限 10MB（流式读、超限即断，content-length 先行拦截）；整趟 20 秒超时；错误文案区分链接格式/打不开/太大/图已损坏/格式不支持。
- 客户端三处补图 UI（帖子卡片、探索全屏流、路线详情「路线照片」）各加并列入口「🔗 用图片链接补图」（共用 ImageUrlForm 组件）：展开粘贴链接→添加，失败原因就地显示。不降 512、不删帖，base64 与文件直传入口保留不动。
