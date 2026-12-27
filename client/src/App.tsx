import { Fragment, useEffect, useId, useMemo, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent, type MouseEvent as ReactMouseEvent, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { createPortal } from "react-dom";
import { SafeAreaTopScrim, setFailureNoticeText, useSpaceViewer } from "@hatch/space-sdk/client";
import { MapViewer } from "@hatch/space-sdk/map";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import { api, type ApiResponse } from "./api";
import { TRAIL_LINES, TRAIL_PEAKS } from "./trail-routes";
import { CONTOUR_LINES, CONTOUR_LABELS } from "./contour-lines";
import { SPOT_PHOTO } from "./spot-covers";
import { NY_VENUES } from "./ny-venues";
import { STATE_FLAGS } from "./state-flags";
import { STATE_SHAPE_PATH } from "./state-shapes";
import mofangCalligraphy from "./assets/mofang-calligraphy.png";
import parkYELLImg from "./assets/parks/yell.jpg";
import parkGRCAImg from "./assets/parks/grca.jpg";
import parkYOSEImg from "./assets/parks/yose.jpg";
import parkZIONImg from "./assets/parks/zion.jpg";
import parkGRTEImg from "./assets/parks/grte.jpg";
import parkGLACImg from "./assets/parks/glac.jpg";
import parkROMOImg from "./assets/parks/romo.jpg";
import parkARCHImg from "./assets/parks/arch.jpg";
import parkBRCAImg from "./assets/parks/brca.jpg";
import parkJOTRImg from "./assets/parks/jotr.jpg";
import parkDEVAImg from "./assets/parks/deva.jpg";
import parkSEKIImg from "./assets/parks/seki.jpg";
import parkOLYMImg from "./assets/parks/olym.jpg";
import parkMORAImg from "./assets/parks/mora.jpg";
import parkGRSMImg from "./assets/parks/grsm.jpg";
import parkACADImg from "./assets/parks/acad.jpg";
import parkEVERImg from "./assets/parks/ever.jpg";
import parkSAGUImg from "./assets/parks/sagu.jpg";
import parkCANYImg from "./assets/parks/cany.jpg";
import parkCAREImg from "./assets/parks/care.jpg";
import parkGRSAImg from "./assets/parks/grsa.jpg";
import parkMEVEImg from "./assets/parks/meve.jpg";
import parkCRLAImg from "./assets/parks/crla.jpg";
import parkNOCAImg from "./assets/parks/noca.jpg";
import parkREDWImg from "./assets/parks/redw.jpg";
import parkCHISImg from "./assets/parks/chis.jpg";
import parkDENAImg from "./assets/parks/dena.jpg";
import parkKEFJImg from "./assets/parks/kefj.jpg";
import parkHAVOImg from "./assets/parks/havo.jpg";
import parkHALEImg from "./assets/parks/hale.jpg";
import parkWHSAImg from "./assets/parks/whsa.jpg";
import parkCAVEImg from "./assets/parks/cave.jpg";
import parkWICAImg from "./assets/parks/wica.jpg";
import parkBADLImg from "./assets/parks/badl.jpg";
import parkBIBEImg from "./assets/parks/bibe.jpg";
import parkGUMOImg from "./assets/parks/gumo.jpg";
import parkHOSPImg from "./assets/parks/hosp.jpg";
import parkMACAImg from "./assets/parks/maca.jpg";
import parkSHENImg from "./assets/parks/shen.jpg";
import parkINDUImg from "./assets/parks/indu.jpg";
import parkISROImg from "./assets/parks/isro.jpg";
import parkVOYAImg from "./assets/parks/voya.jpg";
import parkTHROImg from "./assets/parks/thro.jpg";
import parkPEFOImg from "./assets/parks/pefo.jpg";
import parkGRBAImg from "./assets/parks/grba.jpg";
import parkPINNImg from "./assets/parks/pinn.jpg";
import parkLAVOImg from "./assets/parks/lavo.jpg";
import parkDRTOImg from "./assets/parks/drto.jpg";
import parkNPSAImg from "./assets/parks/npsa.jpg";
import parkVIISImg from "./assets/parks/viis.jpg";
import parkBISCImg from "./assets/parks/bisc.jpg";
import parkBLCAImg from "./assets/parks/blca.jpg";
import parkCONGImg from "./assets/parks/cong.jpg";
import parkCUVAImg from "./assets/parks/cuva.jpg";
import parkGAARImg from "./assets/parks/gaar.jpg";
import parkGLBAImg from "./assets/parks/glba.jpg";
import parkKATMImg from "./assets/parks/katm.jpg";
import parkKICAImg from "./assets/parks/kica.jpg";
import parkKOVAImg from "./assets/parks/kova.jpg";
import parkLACLImg from "./assets/parks/lacl.jpg";
import parkNERIImg from "./assets/parks/neri.jpg";
import parkWRSTImg from "./assets/parks/wrst.jpg";
import shingleGullyImg from "./assets/spots/s388.jpg";
import rosendaleTrestleImg from "./assets/rosendale-trestle.jpg";
import peekamooseBlueHoleImg from "./assets/peekamoose-blue-hole.jpg";
import raymondskillFallsImg from "./assets/raymondskill-falls.jpg";
import fireIslandImg from "./assets/fire-island.jpg";
import blackRockForestImg from "./assets/black-rock-forest.jpg";
import skylandsGardenImg from "./assets/skylands-garden.jpg";
import devilsPathImg from "./assets/devils-path.jpg";
import coppermineImg from "./assets/coppermine.jpg";
import minnewaskaImg from "./assets/minnewaska.jpg";
import mohonkImg from "./assets/mohonk.jpg";
import samsPointIceCavesImg from "./assets/sams-point-ice-caves.jpg";
import shepherdLakeImg from "./assets/shepherd-lake.jpg";
import fahnestockImg from "./assets/fahnestock.jpg";
import breakneckImg from "./assets/breakneck.jpg";
import tumblingWatersImg from "./assets/tumbling-waters.jpg";
import anthonysNoseImg from "./assets/anthonys-nose.jpg";
import bearMountainImg from "./assets/bear-mountain.jpg";
import giantStairsImg from "./assets/giant-stairs.jpg";
import schunnemunkImg from "./assets/schunnemunk.jpg";
import sterlingLakeImg from "./assets/sterling-lake.jpg";
import raymondskillCreekImg from "./assets/raymondskill-creek.jpg";
import coxingTrailheadImg from "./assets/coxing-trailhead.jpg";
import macedoniaBrookImg from "./assets/macedonia-brook.jpg";
import blueLakeSterlingImg from "./assets/blue-lake-sterling.jpg";
import sevenLakesSoutheastImg from "./assets/seven-lakes-southeast.jpg";
import sevenLakesCentralImg from "./assets/seven-lakes-central.jpg";
import sevenLakesRedMeadowImg from "./assets/seven-lakes-red-meadow.jpg";
import paWaterfallsMapleImg from "./assets/pa-waterfalls-maple.jpg";
import delawareWaterfalls2Img from "./assets/delaware-waterfalls-2.jpg";
import sunriseMountainNjImg from "./assets/sunrise-mountain-nj.jpg";
import bonticouCragImg from "./assets/bonticou-crag.jpg";
import watergateCreekImg from "./assets/watergate-creek.jpg";
import neversinkGorge2Img from "./assets/neversink-gorge-2.jpg";
import devilsPath2Img from "./assets/devils-path-2.jpg";
import letchworthGorgeImg from "./assets/letchworth-gorge.jpg";
import beaconOverlookImg from "./assets/beacon-overlook.jpg";
import bearMountainNorthwestImg from "./assets/bear-mountain-northwest.jpg";
import hawkRiverOfRocksImg from "./assets/hawk-river-of-rocks.jpg";
import kaaterskillFallsImg from "./assets/kaaterskill-falls.jpg";
import lemonSqueezerImg from "./assets/lemon-squeezer.jpg";
import stormKingImg from "./assets/storm-king.jpg";
import mountTammanyImg from "./assets/mount-tammany.jpg";
import gertrudesNoseImg from "./assets/gertrudes-nose.jpg";

const FIELDS = actionFields<typeof Actions>();

setFailureNoticeText((_error, message) => message || "操作失败，请重试");

type State = ApiResponse<typeof api, "getState">;
type Profile = State["people"][number];
type Activity = State["activities"][number];
type Post = State["posts"][number];
type Thread = ApiResponse<typeof api, "listThreads">["threads"][number];

const CATEGORIES = [
  { key: "爬山", icon: "⛰️" },
  { key: "越野", icon: "🚙" },
  { key: "徒步", icon: "🚶" },
  { key: "露营", icon: "🏕️" },
  { key: "滑雪", icon: "⛷️" },
  { key: "跑步", icon: "🏃" },
  { key: "钓鱼", icon: "🎣" },
  { key: "骑行", icon: "🚴" },
  { key: "冲浪", icon: "🏄" },
  { key: "攀岩", icon: "🧗" },
  { key: "瑜伽", icon: "🧘" },
  { key: "羽毛球", icon: "🏸" },
  { key: "摄影", icon: "📸" },
  { key: "汉服", icon: "👘" },
  { key: "摩托艇", icon: "🚤" },
  { key: "帆船", icon: "⛵" },
  { key: "烧烤", icon: "🍢" },
  { key: "吃饭", icon: "🍴" },
  { key: "夜生活", icon: "🌃" },
  { key: "萌宠", icon: "🐾" },
  { key: "咖啡", icon: "☕" },
  { key: "City Walk", icon: "🏙️" },
  { key: "Bar", icon: "🍻" },
  { key: "骑马", icon: "🐎" },
  { key: "自驾游", icon: "🚗" },
  { key: "皮筏艇", icon: "🛶" },
  { key: "潜水", icon: "🤿" },
  { key: "飞行", icon: "🛩️" },
  { key: "跳伞", icon: "🪂" },
  { key: "摩托车", icon: "🏍️" },
  { key: "雪地摩托", icon: "🛷" },
  { key: "Skyline", icon: "🪢" },
  { key: "游泳", icon: "🏊" },
  { key: "桨板", icon: "🏄" },
  { key: "自行车越野", icon: "🚵" },
  { key: "滑翔伞", icon: "🪂" },
];
// 市区休闲活动（行程里发起）：吃饭、喝酒、摄影、汉服、约饭、烧烤、萌宠、咖啡、
// 城市旅游、旅游这些本地活动，不走爬山那套路线/拼车/免责
const CITY_CATEGORIES = [
  { key: "吃饭", icon: "🍴" },
  { key: "夜生活", icon: "🌃" },
  { key: "厨艺", icon: "🍳" },
  { key: "Bar", icon: "🍻" },
  { key: "咖啡", icon: "☕" },
  { key: "烧烤", icon: "🍢" },
  { key: "摄影", icon: "📸" },
  { key: "汉服", icon: "👘" },
  { key: "City Walk", icon: "🏙️" },
  { key: "羽毛球", icon: "🏸" },
  { key: "瑜伽", icon: "🧘" },
  { key: "K歌", icon: "🎤" },
  { key: "密室逃脱", icon: "🔐" },
  { key: "游乐园", icon: "🎢" },
  { key: "水上乐园", icon: "🛝" },
  { key: "狼人杀", icon: "🐺" },
  { key: "德州扑克", icon: "♠️" },
  { key: "塔罗牌", icon: "🔮" },
  { key: "牌类", icon: "🎴" },
  { key: "游戏室", icon: "🎮" },
  { key: "打篮球", icon: "🏀" },
  { key: "晨跑", icon: "🌅" },
  { key: "桌游", icon: "🎲" },
  { key: "剧本杀", icon: "📖" },
  { key: "台球", icon: "🎱" },
  { key: "保龄球", icon: "🎳" },
  { key: "乒乓球", icon: "🏓" },
  { key: "网球", icon: "🎾" },
  { key: "游泳", icon: "🏊" },
  { key: "健身", icon: "🏋️" },
  { key: "看电影", icon: "🎬" },
  { key: "演唱会", icon: "🎵" },
  { key: "脱口秀", icon: "🎙️" },
  { key: "百老汇", icon: "🎭" },
  { key: "爵士乐", icon: "🎷" },
  { key: "博物馆", icon: "🏛️" },
  { key: "展览", icon: "🖼️" },
  { key: "市集", icon: "🛍️" },
  { key: "游船", icon: "🚢" },
  { key: "观景台", icon: "🔭" },
  { key: "动物园", icon: "🦁" },
  { key: "水族馆", icon: "🐠" },
  { key: "滑冰", icon: "⛸️" },
  { key: "烹饪课", icon: "👩‍🍳" },
  { key: "舞蹈课", icon: "💃" },
  { key: "射箭", icon: "🏹" },
  { key: "卡丁车", icon: "🏎️" },
  { key: "VR游戏", icon: "🥽" },
  { key: "夜市", icon: "🌃" },
  { key: "美食节", icon: "🍡" },
  { key: "街头表演", icon: "🤹" },
  { key: "插花", icon: "💐" },
  { key: "茶艺", icon: "🍵" },
  { key: "品酒", icon: "🍷" },
  { key: "志愿者", icon: "🤝" },
  { key: "亲子活动", icon: "👨‍👩‍👧" },
  { key: "宠物聚会", icon: "🐶" },
  { key: "飞镖", icon: "🎯" },
  { key: "植物园", icon: "🌷" },
  { key: "室内攀岩", icon: "🧗" },
  { key: "高空绳索", icon: "🪢" },
  { key: "射击", icon: "🎯" },
  { key: "打飞碟", icon: "🛸" },
  { key: "陶艺", icon: "🏺" },
  { key: "语言交换", icon: "🗣️" },
  { key: "读书会", icon: "📚" },
  { key: "电子游戏", icon: "🕹️" },
  { key: "看球赛", icon: "🏟️" },
  { key: "画画", icon: "🎨" },
  { key: "书法", icon: "🖌️" },
];
// 行程发起活动类型分组显示
const CITY_CATEGORY_GROUPS: { name: string; keys: string[] }[] = [
  { name: "吃喝", keys: ["吃饭", "夜生活", "Bar", "咖啡", "烧烤", "厨艺", "夜市", "美食节", "品酒", "茶艺"] },
  { name: "运动", keys: ["羽毛球", "瑜伽", "打篮球", "晨跑", "乒乓球", "网球", "游泳", "健身", "滑冰", "台球", "保龄球", "射箭", "卡丁车", "室内攀岩", "高空绳索", "射击", "打飞碟"] },
  { name: "游戏", keys: ["K歌", "密室逃脱", "狼人杀", "德州扑克", "塔罗牌", "牌类", "游戏室", "桌游", "剧本杀", "VR游戏", "飞镖", "电子游戏"] },
  { name: "演出文艺", keys: ["看电影", "演唱会", "脱口秀", "百老汇", "爵士乐", "街头表演", "汉服", "摄影", "看球赛"] },
  { name: "逛景点", keys: ["City Walk", "游乐园", "水上乐园", "博物馆", "展览", "市集", "游船", "观景台", "动物园", "水族馆", "植物园"] },
  { name: "课程体验", keys: ["烹饪课", "舞蹈课", "插花", "志愿者", "亲子活动", "宠物聚会", "陶艺", "语言交换", "读书会", "画画", "书法"] },
];
// 探索里发起活动只放户外运动类型，市区休闲的去行程里发起
const OUTDOOR_CATEGORIES = CATEGORIES.filter((c) =>
  !["摄影", "汉服", "烧烤", "夜生活", "吃饭", "萌宠", "咖啡", "City Walk", "Bar"].includes(c.key));
const INTERESTS = [...new Set([...OUTDOOR_CATEGORIES.map((c) => c.key), "马拉松", ...CITY_CATEGORIES.map((c) => c.key)])];
// 运动类目：所有户外运动 + 城市里的运动，都放「运动」一栏；剩下的（夜生活、吃饭、咖啡…）才是兴趣
const SPORT_KEYS = [...new Set([
  ...OUTDOOR_CATEGORIES.map((c) => (c.key === "爬山" ? "登山" : c.key)),
  "马拉松", "摩托车越野", "ATV越野",
  ...(CITY_CATEGORY_GROUPS.find((g) => g.name === "运动")?.keys ?? []),
])];
const LANGUAGES = ["中文", "英文", "粤语", "闽南语", "日语", "韩语", "西班牙语", "法语"];
const AVATARS = ["🧗", "🥾", "🏕️", "🛻", "🎿", "🏃", "🎣", "🏄", "🧘", "🏸", "👘", "🚤", "⛵", "🍖", "🍜", "☕", "📸", "🚴", "🎒", "🌲", "🏔️", "🦊", "🐼"];
const COLORS = ["#FF4D6D", "#FF8A3D", "#FFC53D", "#22C55E", "#14B8A6", "#3B82F6", "#8B5CF6", "#EC4899"];
// 探索里的分类只留有自己图标的。美食、划船、海边、自驾游、逛博物馆、夜生活、
// 烹饪、烘焙、品酒、精酿啤酒、无酒精、纯素、素食这些是兴趣，放在注册里面挑，
// 不放探索（之前没图标，全顶着一个🎒红色背包，全部去掉）。
const POST_CATEGORIES = [
  "登山", "越野", "徒步", "露营", "自驾游", "滑雪", "跑步", "钓鱼", "骑行", "冲浪", "攀岩",
  "羽毛球", "摩托艇", "帆船", "骑马", "皮筏艇", "马拉松",
  "潜水", "飞行", "跳伞", "摩托车", "雪地摩托", "Skyline", "游泳", "桨板", "自行车越野", "滑翔伞",
  "摩托车越野", "ATV越野",
];

// 城市中心坐标与纽约通用集合地点坐标，2026-12-23 用 Meta 地理编码核对过。
const CITY_COORDS: Record<string, { lat: number; lng: number }> = {
  "纽约": { lat: 40.71453, lng: -74.00712 },
  "纽约市": { lat: 40.71453, lng: -74.00712 },
  "New York": { lat: 40.71453, lng: -74.00712 },
  "法拉盛": { lat: 40.76358, lng: -73.83004 },
  "洛杉矶": { lat: 34.05357, lng: -118.24545 },
  "旧金山": { lat: 37.77712, lng: -122.41966 },
  "西雅图": { lat: 47.60357, lng: -122.32945 },
  "芝加哥": { lat: 41.88425, lng: -87.63245 },
  "波士顿": { lat: 42.35866, lng: -71.05674 },
  "休斯顿": { lat: 29.76078, lng: -95.36952 },
  "华盛顿": { lat: 38.89037, lng: -77.03196 },
  "迈阿密": { lat: 25.77481, lng: -80.19773 },
  "多伦多": { lat: 43.64869, lng: -79.38544 },
  "温哥华": { lat: 49.26038, lng: -123.11336 },
  "Staten Island": { lat: 40.64242, lng: -74.07527 },
  // 五大区英文名也要认：活动城市栏写 Queens/Brooklyn 时同样算纽约、同样上地图
  "Queens": { lat: 40.7282, lng: -73.7949 },
  "Brooklyn": { lat: 40.65, lng: -73.9496 },
  "Manhattan": { lat: 40.7831, lng: -73.9712 },
  "Bronx": { lat: 40.8448, lng: -73.8648 },
  "Flushing": { lat: 40.76358, lng: -73.83004 },
  "Jersey City": { lat: 40.7178, lng: -74.0431 },
  "新泽西": { lat: 40.73197, lng: -74.17421 },
  "DC": { lat: 38.89037, lng: -77.03196 },
  "圣何塞": { lat: 37.33865, lng: -121.88542 },
  "圣地亚哥": { lat: 32.71568, lng: -117.16171 },
  "拉斯维加斯": { lat: 36.17193, lng: -115.14001 },
  "达拉斯": { lat: 32.77822, lng: -96.79512 },
  "费城": { lat: 39.95222, lng: -75.16218 },
  "亚特兰大": { lat: 33.74831, lng: -84.39111 },
  "旧金山湾区": { lat: 37.77712, lng: -122.41966 },
};

function cityCoord(city: string): { lat: number; lng: number } | null {
  const c = city.trim();
  if (CITY_COORDS[c]) return CITY_COORDS[c];
  for (const [name, coord] of Object.entries(CITY_COORDS)) {
    if (c.includes(name)) return coord;
  }
  return null;
}

// 搭子按区/社区分：资料里写了邮编就按邮编区域，写了区名就按区名，都没有就按城市
const ZIP_AREAS: [RegExp, string][] = [
  [/^1135[4-8]$|^1136[0-9]$|^1137[0-9]$/, "法拉盛"],
  [/^100|^101|^102/, "曼哈顿"],
  [/^112/, "布鲁克林"],
  [/^104/, "布朗克斯"],
  [/^103/, "史丹顿岛"],
  [/^111|^113|^114|^116/, "皇后区"],
  [/^110|^115|^117|^118|^119/, "长岛"],
  [/^07|^08/, "新泽西"],
];
const AREA_KEYWORDS = [
  "法拉盛", "曼哈顿", "布鲁克林", "皇后区", "布朗克斯", "史丹顿岛",
  "长岛", "新泽西", "泽西市", "唐人街", "八大道", "艾姆赫斯特",
  "贝赛", "小颈", "白石镇", "森林小丘", "雷哥公园", "日落公园",
];
// 同城判断：城市栏可以带区和邮编（纽约·法拉盛 11354），纽约五大区都算同城
function cityScopeKey(city: string): string {
  const base = city.trim().split(/[·\s,，]/)[0] ?? "";
  if (["纽约", "纽约市", "New", "法拉盛", "布鲁克林", "皇后区", "曼哈顿", "布朗克斯", "史丹顿岛", "史泰登岛",
    "Queens", "Brooklyn", "Manhattan", "Bronx", "Staten", "Flushing"].includes(base)) return "纽约";
  return base;
}

function areaOfPerson(p: { city: string; home: string }): string {
  const text = `${p.city} ${p.home}`;
  const zip = text.match(/\b\d{5}\b/)?.[0];
  if (zip) {
    for (const [re, name] of ZIP_AREAS) {
      if (re.test(zip)) return `${name} ${zip}`;
    }
    return `邮编 ${zip}`;
  }
  for (const k of AREA_KEYWORDS) {
    if (text.includes(k)) return k;
  }
  return p.city.trim() || "其他";
}

// 发活动时可一键选的集合点，选了就会在地图上标出来。
const MEET_SPOTS = [
  { name: "熊山 Bear Mountain", lat: 41.298, lng: -73.88392 },
  { name: "哈里曼 Harriman State Park", lat: 41.22112, lng: -74.12115 },
  { name: "断颈岭 Breakneck Ridge", lat: 41.41846, lng: -73.95883 },
  { name: "中央公园 Central Park", lat: 40.78392, lng: -73.96584 },
  { name: "法拉盛草原公园", lat: 40.74612, lng: -73.85279 },
  { name: "展望公园 Prospect Park", lat: 40.67376, lng: -73.96958 },
  { name: "自由州立公园 Liberty State Park", lat: 40.70828, lng: -74.05749 },
  { name: "琼斯海滩 Jones Beach", lat: 40.59474, lng: -73.5222 },
  // 活动帖里的集合点（用户 2026-12-23 提供；瀑布用帖里的 GPS，其余地址经地理编码核对）
  { name: "瀑布群集合点 1978 18324, River Rd, Milford, PA 18337", lat: 41.30376, lng: -74.83289 },
  { name: "七星湖 Elk Pen Parking lot, Tuxedo, NY 10975", lat: 41.2646873, lng: -74.1543446 },
  { name: "冰洞 Sam's Point, Cragsmoor, NY", lat: 41.67124, lng: -74.4331 },
  { name: "曼哈顿唐人街 26 Canal St, NY", lat: 40.71431, lng: -73.99041 },
  { name: "LIC Hilton Garden Inn, 29-21 41st Ave", lat: 40.7503, lng: -73.9369 },
  { name: "法拉盛 mobio加油站 137-17 Northern Blvd", lat: 40.76359, lng: -73.83057 },
  { name: "法拉盛小停车场 135-23 39th Ave", lat: 40.76011, lng: -73.83147 },
  { name: "BK-BP加油站 802 65th St, Brooklyn", lat: 40.63231, lng: -74.01249 },
  { name: "JC Staples停车场 613 Washington Blvd", lat: 40.7305, lng: -74.03472 },
  { name: "NJ Edison 561 U.S. Rte 1", lat: 40.50696, lng: -74.39655 },
];

// 纽约五大区：活动地点可以选任意一区，选了存该区中心坐标，地图上打点显示
const NY_BOROUGHS = [
  { name: "曼哈顿", en: "Manhattan, New York, NY", lat: 40.7831, lng: -73.9712 },
  { name: "布鲁克林", en: "Brooklyn, New York, NY", lat: 40.65, lng: -73.9496 },
  { name: "皇后区", en: "Queens, New York, NY", lat: 40.7282, lng: -73.7949 },
  { name: "布朗克斯", en: "Bronx, New York, NY", lat: 40.8448, lng: -73.8648 },
  { name: "史泰登岛", en: "Staten Island, New York, NY", lat: 40.5795, lng: -74.1502 },
];

// ---------- 登山队：队规、参加活动须知（队里原文，2026年6月18号更新） ----------

const TEAM_RULES: { title: string; body: string }[] = [
  {
    title: "一、序言",
    body: "登山队非盈利户外运动组织，由一群喜欢徒步爱好者组成的半公开公益团体，相约每周徒步/露营等户外活动，鉴于徒步路线比较硬核，故对参与者的体能有较高的的要求，为了安全不接受有心肺呼吸道等基础疾病参与爬山，不接受有精神疾病史的人报名，75年前出生的需要提供无基础疾病报告（如因个人原因在途中发生突发意外状况，本登山队将不予承担任何责任），不接受20岁以下未成年参加。",
  },
  {
    title: "二、参与",
    body: "第一次参加登山队须准备：\n3次5麦跑步完整记录；\n基本装备（登山包/登山鞋/登山杖），\n达到要求后跟水哥确认再接龙。",
  },
  {
    title: "三、群规",
    body: "1:本群只用于爬山接龙报名\n2:与接龙无关请发在聊天4/6群\n3:接龙时须按统一格式填写清楚\n4:未按群规定接龙报名均视为无效\n5:不能通过本群添加陌生人为好友\n6:私下拉人建小群将取消报名优先\n7:取消接龙报名需联系水哥\n8:加群需要观察两周才接受报名\n9:有朋友加入登山队直接拉群\n10:请引导朋友阅读群公告内的群规\n11:迟到一次暂停报名一次\n12:迟到两暂停报名一个月\n13:迟到三次暂停报名一年\n14:无故爽约第一次暂停三个月\n15:无故爽约第二次暂停一年\n16:首次接龙后不来直接请出去群\n17:不接受没接龙的来参加徒步\n18:每次徒步前会点名报人数\n19:不能要求司机上门接送\n20:退群后再加群需说明情况",
  },
];

const ACTIVITY_NOTICE: { title: string; body: string }[] = [
  {
    title: "谁能参加",
    body: "• 20岁以上成年人；不接受20岁以下未成年参加\n• 为了安全，不接受有心肺呼吸道等基础疾病的人参与爬山，不接受有精神疾病史的人报名\n• 75年前出生的需要提供无基础疾病报告\n• 路线比较硬核，对体能要求较高，请认真评估自己是否满足条件",
  },
  {
    title: "第一次参加须准备",
    body: "• 3次5麦跑步完整记录\n• 基本装备：登山包 / 登山鞋 / 登山杖\n• 达到要求后跟水哥确认，再接龙报名\n• 加群需要观察两周才接受报名",
  },
  {
    title: "报名接龙格式",
    body: "• 名字 + 地址 + 自驾/拼车\n• 自己接龙报名，不能代替别人\n• CP格式：AA&BB + 地址 + 自驾\n• 如不接受他人拼车，直接写自驾\n• 未按群规定接龙报名均视为无效\n• 不接受没接龙的来参加徒步，每次徒步前会点名报人数",
  },
  {
    title: "取消与迟到",
    body: "• 取消接龙报名需联系水哥（退出请在周五前发消息）\n• 迟到、爽约按队规暂停报名：迟到一次暂停一次，两次暂停一个月，三次暂停一年；无故爽约第一次暂停三个月，第二次暂停一年；首次接龙后不来直接请出群",
  },
];


const DEFAULT_SIGNUP_RULES =
  "*名字+地址+自驾/拼车\n*自己接龙报名不能代替\n*CP格式AA&BB+地址+自驾\n*如不接受他人拼车直接写自驾\n*退出在周五前发消息给发起人";

const RATING_LABELS = [
  ["balance", "灵活平衡"],
  ["endurance", "耐力系数"],
  ["fitness", "体力指数"],
  ["scenery", "风景指数"],
  ["adventure", "探险指数"],
  ["danger", "危险系数"],
  ["cooling", "清凉避暑"],
] as const;
type RatingKey = (typeof RATING_LABELS)[number][0];
type Ratings = Record<RatingKey, number>;
const EMPTY_RATINGS: Ratings = {
  balance: 0, endurance: 0, fitness: 0, scenery: 0, adventure: 0, danger: 0, cooling: 0,
};

// 装备要求点选：装备都摆出来，点一下选上、再点一下取消
const EQUIPMENT_OPTIONS = [
  "🎒 背包", "🥾 登山鞋", "👟 徒步鞋", "🦯 登山杖", "🧦 厚袜子", "🦟 驱蚊液",
  "💡 头灯", "🕶️ 眼镜", "🧢 太阳帽子", "🧴 防晒霜", "👕 速干衣裤", "🧥 保暖外套",
  "🌧️ 雨衣", "🧤 手套", "💧 1L以上水", "🍎 食物和水果", "📻 对讲机", "🔋 充电宝",
  "🩹 急救包", "🏊 游泳装备", "🛏️ 吊床", "🧖 毛巾", "👕 换洗衣服", "🩴 拖鞋",
  "🧊 冰爪", "❄️ 雪套", "🗑️ 垃圾袋",
] as const;

function Stars({ value }: { value: number }) {
  return (
    <span aria-label={`${value} 星`} className="tracking-[2px]">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} style={{ color: value >= s ? "#F59E0B" : "var(--border)" }}>★</span>
      ))}
    </span>
  );
}

// 旧数据里的旧分类名对应现在的名字：海钓→钓鱼，溜索/高空溜索→Skyline，约饭/美食→吃饭，喝一杯/吧→Bar，
// 一日游/观光/旅游/纽约游/城市游行/城市旅游→City Walk（只留一个）
function normalizeCat(cat: string) {
  if (cat === "爬山") return "登山";
  if (cat === "海钓") return "钓鱼";
  if (cat === "溜索" || cat === "高空溜索") return "Skyline";
  if (cat === "划艇" || cat === "漂流") return "皮筏艇";
  if (cat === "约饭" || cat === "美食" || cat === "城市活动") return "吃饭";
  if (cat === "喝一杯" || cat === "吧") return "Bar";
  if (["一日游", "观光", "旅游", "纽约游", "城市游行", "城市旅游"].includes(cat)) return "City Walk";
  return cat;
}

const SPORT_KEYWORDS: [string, string[]][] = [
  ["摩托艇", ["摩托艇", "水上摩托", "jet ski", "jetski"]],
  ["雪地摩托", ["雪地摩托", "snowmobile"]],
  ["摩托车越野", ["摩托车越野", "越野摩托", "dirt bike"]],
  ["ATV越野", ["atv", "全地形车"]],
  ["自行车越野", ["自行车越野", "山地车", "mountain bike", "mtb"]],
  ["Skyline", ["skyline", "高空溜索", "溜索", "zipline", "zip line"]],
  ["滑翔伞", ["滑翔伞", "paraglid"]],
  ["跳伞", ["跳伞", "skydiv"]],
  ["潜水", ["潜水", "浮潜", "scuba", "snorkel", "diving"]],
  ["冲浪", ["冲浪", "surf"]],
  ["桨板", ["桨板", "paddleboard", "stand up paddle"]],
  ["皮筏艇", ["皮筏艇", "皮划艇", "kayak", "rafting", "漂流"]],
  ["帆船", ["帆船", "sailing", "sailboat"]],
  ["马拉松", ["马拉松", "marathon"]],
  ["跑步", ["跑步", "晨跑", "夜跑", "running", "run club"]],
  ["滑雪", ["滑雪", "雪场", "单板", "ski", "snowboard"]],
  ["攀岩", ["攀岩", "抱石", "climbing", "boulder"]],
  ["羽毛球", ["羽毛球", "badminton"]],
  ["骑马", ["骑马", "horseback"]],
  ["飞行", ["飞行", "小飞机", "滑翔机", "pilot"]],
  ["游泳", ["游泳", "swim"]],
  ["钓鱼", ["钓鱼", "海钓", "fishing"]],
  ["摩托车", ["摩托车", "motorcycle"]],
  ["自驾游", ["自驾游", "自驾", "公路旅行", "road trip"]],
  ["露营", ["露营", "营地", "camping"]],
  ["骑行", ["骑行", "骑车", "cycling"]],
  ["越野", ["越野", "off-road", "off road", "四驱", "4x4"]],
  ["登山", ["登山", "爬山", "登顶", "summit"]],
  ["徒步", ["徒步", "hiking", "步道"]],
];
function classifySport(text: string): string | null {
  const t = text.toLowerCase();
  let best: string | null = null;
  let bestScore = 0;
  for (const [sport, words] of SPORT_KEYWORDS) {
    let score = 0;
    for (const w of words) if (t.includes(w)) score += w.length;
    if (score > bestScore) { bestScore = score; best = sport; }
  }
  return best;
}
// 攻略自动归类：标题/地点里写了什么运动就进什么运动（摩托艇进摩托艇、
// 冲浪进冲浪、潜水进潜水……），不靠发布人手动选对；标题没写的，
// 发布时选的类别算数；类别是「攻略」这类泛称的，再按全文归类。
// 已发布的攻略也照这个补归类，点哪个运动就能看到哪个运动的攻略。
function postSport(post: { category: string; place: string; text: string }): string {
  const cat = normalizeCat(post.category);
  const firstLine = post.text.split("\n")[0] ?? "";
  const strong = classifySport(`${post.place} ${firstLine}`);
  if (strong) return strong;
  if (POST_CATEGORIES.includes(cat)) return cat;
  return classifySport(post.text) ?? cat;
}

// 发布作品地点和分享内容合并在一个框：地点写在内容里，
// 第一行写了地点和州（如「熊山州立公园, NY」）就拿第一行当地点，
// 没写就只认内容里出现的州缩写，攻略头条照样按州排。
function placeFromText(text: string): string {
  const firstLine = (text.trim().split("\n")[0] ?? "").trim();
  const abbrRe = /(?:^|[\s,，])(AL|AK|AZ|AR|CA|CO|CT|DE|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY|DC)(?:$|[\s,，）)])/;
  if (firstLine.length <= 40 && abbrRe.test(firstLine)) return firstLine;
  const m = text.match(abbrRe);
  return m?.[1] ?? "";
}

function catIcon(cat: string) {
  const extra: Record<string, string> = {
    聚餐: "🍲", 运动: "🏃", 旅行: "✈️", 音乐: "🎵", 游戏: "🎮", 其他: "💬", 宠物: "🐾",
    美甲: "💅", 餐馆: "🍴", 二手装备: "♻️", 钓鱼: "🐟", 租房: "🏠", 留子: "🎓",
    "City Walk": "🏙️", "摩托车越野": "🏍️", "ATV越野": "🚙", K歌: "🎤", 密室逃脱: "🔐", 游乐园: "🎢", 水上乐园: "🛝", 狼人杀: "🐺", 德州扑克: "♠️", 塔罗牌: "🔮", 牌类: "🎴", 游戏室: "🎮", 打篮球: "🏀", 晨跑: "🌅", 马拉松: "🏅", 飞镖: "🎯", 室内攀岩: "🧗", 陶艺: "🏺", 语言交换: "🗣️", 读书会: "📚", VR游戏: "🥽", 电子游戏: "🕹️", 看球赛: "🏟️", 夜市: "🌃", 美食节: "🍡", 街头表演: "🤹", 画画: "🎨", 书法: "🖌️", 插花: "💐", 茶艺: "🍵", 品酒: "🍷", 志愿者: "🤝", 亲子活动: "👨‍👩‍👧", 桌游: "🎲", 剧本杀: "📖", 台球: "🎱", 保龄球: "🎳", 乒乓球: "🏓", 网球: "🎾", 游泳: "🏊", 健身: "🏋️", 看电影: "🎬", 演唱会: "🎵", 脱口秀: "🎙️", 百老汇: "🎭", 爵士乐: "🎷", 博物馆: "🏛️", 展览: "🖼️", 市集: "🛍️", 游船: "🚢", 观景台: "🔭", 水族馆: "🐠", 滑冰: "⛸️", 烹饪课: "👩‍🍳", 舞蹈课: "💃", 射箭: "🏹", 卡丁车: "🏎️", 宠物聚会: "🐶",
  };
  return extra[cat] ?? CATEGORIES.find((c) => c.key === normalizeCat(cat))?.icon ?? "✨";
}

// 城市活动：类型是城市类的、又没带登山队报名格式的，详情和报名都按城市活动那样简单来
function isCityActivity(a: Activity) {
  return (
    CITY_CATEGORIES.some((c) => c.key === normalizeCat(a.category))
    && !a.signupRules && !a.disclaimer
  );
}

// 旧活动报名格式里已删掉的行（群名一致、地址续写州、拼车表、免责）不再显示
function cleanSignupRules(rules: string): string {
  return rules.split("\n").filter((line) =>
    !/群名|city\s*\+\s*NJ|NJ报名|拼车表|免责/.test(line)).join("\n").trim();
}

function fmtTime(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("zh-CN", {
    month: "numeric", day: "numeric", weekday: "short", hour: "numeric", minute: "2-digit",
  });
}
function ago(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diff / 60000);
  if (min < 1) return "刚刚";
  if (min < 60) return `${min}分钟前`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h}小时前`;
  return `${Math.floor(h / 24)}天前`;
}

function Avatar({
  p, size = 48,
}: {
  p: Pick<Profile, "emoji" | "color" | "name"> & { photoUrl?: string | null; photoUrls?: string[] };
  size?: number;
}) {
  // 有头像照片就显示照片，只看 photoUrl/photoUrls，不拿 photoCount 做门控。
  // 图片加载失败（地址失效等）就试下一张，都不行就落到下面的 emoji/首字，
  // 不显示破图图标。
  const candidates = [...new Set([p.photoUrl, ...(p.photoUrls ?? [])].filter(
    (u): u is string => !!u,
  ))];
  const [failed, setFailed] = useState<string[]>([]);
  const photo = candidates.find((u) => !failed.includes(u));
  if (photo) {
    return (
      <img key={photo} src={photo} alt="" aria-hidden
        onError={() => setFailed((prev) => (prev.includes(photo) ? prev : [...prev, photo]))}
        className="shrink-0 rounded-full object-cover"
        style={{ width: size, height: size }} />
    );
  }
  // 没照片时只认注册里选的头像图标；资料里存了别的符号（比如测试账号的 🧪，
  // 小尺寸下看着像一支笔）就显示名字首字，不把怪符号顶在头上
  const showEmoji = AVATARS.includes(p.emoji);
  return (
    <span
      aria-hidden
      className="inline-flex shrink-0 items-center justify-center rounded-full font-black text-white"
      style={{
        width: size, height: size, background: p.color,
        fontSize: showEmoji ? size * 0.52 : size * 0.44,
      }}
    >
      {showEmoji ? p.emoji : (p.name.trim().charAt(0) || "搭")}
    </span>
  );
}

// 活动小图标：所有运动方式与兴趣都在，参加过这类活动就点亮，没参加的灰着。
// 爬山（山）和徒步（一个人走路）是两个分开的图标，不合并、不重叠。
// twoRows（资料页）：整齐排成两排网格；不然一排横滑。
function ActivityIconsRow({ joinedCats, twoRows }: { joinedCats: string[]; twoRows?: boolean }) {
  const lit = new Set(joinedCats.map(normalizeCat));
  const cells = CATEGORIES
    .filter((c) => c.key !== "吃饭")
    .map((c) =>
      // 露营提出来：占宽一格，图标旁边带「露营」两个字
      c.key === "露营"
        ? { key: "露营", icon: "🏕️ 露营", on: lit.has("露营") }
        : { key: c.key, icon: c.icon, on: lit.has(c.key) })
    .sort((a, b) =>
      (a.key === "露营" ? 0 : a.key === "爬山" ? 1 : a.key === "徒步" ? 2 : 3) -
      (b.key === "露营" ? 0 : b.key === "爬山" ? 1 : b.key === "徒步" ? 2 : 3));
  return (
    <div className={twoRows
      ? "mt-1.5 grid grid-cols-[repeat(13,minmax(0,1fr))] gap-1"
      : "mt-1.5 flex gap-1 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"}
      aria-label="参加过的活动类型">
      {cells.map((c) => {
        const on = c.on;
        return (
          <span key={c.key}
            className={twoRows
              ? `flex h-10 items-center justify-center rounded-full ${c.key === "露营" ? "col-span-2 text-[13px] font-extrabold" : "text-[17px]"}`
              : `flex h-10 shrink-0 items-center justify-center rounded-full ${c.key === "露营" ? "w-[calc((100%-20px)/3)] text-[13px] font-extrabold" : "w-[calc((100%-20px)/6)] text-[19px]"}`}
            style={{
              background: on ? "#fff1f2" : "var(--bg)",
              border: on ? "1.5px solid var(--accent)" : "1.5px solid transparent",
              opacity: on ? 1 : 0.6,
              filter: on ? undefined : "grayscale(1)",
            }}
            role="img" aria-label={`${c.key}${on ? "（参加过）" : ""}`}>
            {c.key === "露营" ? <><CampIcon size={22} /> 露营</> : <CatGlyph catKey={c.key} icon={c.icon} size={24} />}
          </span>
        );
      })}
    </div>
  );
}

// 露营图标：帐篷露营的样子——橙色帐篷、松树、篝火，自己画的
function CampIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      {/* 松树 */}
      <path d="M7 6l4.5 8H9l4 7H8.6L12 27H2l3.4-6H1L5 14H2.5Z" fill="#2e7d4f" />
      <path d="M5.8 27h2.4v6H5.8z" fill="#6e451f" />
      <path d="M42 10l3.6 6.4h-2l3.2 5.6h-3.4L46 27h-8l2.6-5h-3.4l3.2-5.6h-2Z" fill="#35945e" />
      <path d="M40.9 27h2.2v5h-2.2z" fill="#6e451f" />
      {/* 帐篷 */}
      <path d="M9 38L24 15l15 23Z" fill="#f59a3d" stroke="#b45f14" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M24 15L17.5 38h13Z" fill="#7a3b12" stroke="#b45f14" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M24 15v23" stroke="#b45f14" strokeWidth="1.4" />
      {/* 篝火 */}
      <path d="M40.5 38c-2-2.6-.8-5 1-7 .3 1.6 1.1 2.4 2 3.2 1.4-1.2 1.6-3.2 1.3-5.2 2.6 2.4 3.6 6 1.4 9Z" fill="#e63a2e" />
      <path d="M41.8 38c-1-1.4-.4-2.8.6-4 .2.9.6 1.3 1.1 1.8.8-.7.9-1.8.7-2.9 1.5 1.3 2 3.4.8 5.1Z" fill="#f7c948" />
      <path d="M37.5 41l9-2.4M46.5 41l-9-2.4" stroke="#6e451f" strokeWidth="2.2" strokeLinecap="round" />
      {/* 草地 */}
      <path d="M3 42c7-2.4 14-2.4 21 0s14 2.4 21 0" stroke="#5c9448" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

// 美食图标：一把叉子和一把刀交叉放，不要盘子
// 分类图标统一渲染：每个运动都是它特色的动作图标——
// 户外运动黑色剪影小人，自己画的（滑雪/跑步/骑行/冲浪/骑马/钓鱼）
export const INK = "#263238";

// 个人页头像底下那排户外运动图标：跟探索顶上那种原来的彩色小图标一样
// （摩托艇🚤、帆船⛵、钓鱼🐟、骑马🐎那种），爬山这些都一样，不用线条图标、
// 也不用黑色小人。雪地摩托、Skyline（高空溜索）、桨板没有现成彩色图标，自己画同风格的彩色小图。
function SnowmobileIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      {/* 骑雪地摩托的人 */}
      <circle cx="22" cy="10" r="4" fill="#ffd9a0" stroke="#7a4a21" strokeWidth="2" />
      <path d="M18.5 8.5a4 4 0 0 1 7 0Z" fill="#e63a2e" />
      <path d="M22 14l-2 8M21 17l8 3M20 22l-4 6M20 22l7 3" stroke="#2f7fe0" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      {/* 车身：前面翘起的雪橇板 + 后面履带 */}
      <path d="M14 30h16l9-6c2.4-1.6 5 .4 4.4 3L42 32H16Z" fill="#e63a2e" stroke="#8f1d14" strokeWidth="2" strokeLinejoin="round" />
      <path d="M30 24l4-6h4l-3 7Z" fill="#cfe8f5" stroke="#33506e" strokeWidth="1.8" strokeLinejoin="round" />
      <rect x="7" y="33" width="24" height="7" rx="3.5" fill="#3a3f47" stroke="#22262c" strokeWidth="2" />
      <circle cx="13" cy="36.5" r="2" fill="#cfd6dd" />
      <circle cx="20" cy="36.5" r="2" fill="#cfd6dd" />
      <circle cx="27" cy="36.5" r="2" fill="#cfd6dd" />
      <path d="M34 40c3-2 6-2 9 0" stroke="#7fc4e8" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M4 44c4-2.4 8-2.4 12 0s8 2.4 12 0 8-2.4 12 0" stroke="#bfe3f5" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}
function ZiplineIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      {/* Skyline（高空溜索）：斜拉的钢索 + 滑轮 + 吊着滑的人 */}
      <path d="M2 8L46 20" stroke="#5b6670" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M6 4v8M42 15v9" stroke="#2e7d4f" strokeWidth="3" strokeLinecap="round" />
      <circle cx="25" cy="14.5" r="3.4" fill="#f5b301" stroke="#8a6400" strokeWidth="2" />
      <path d="M25 18v5" stroke="#5b3a1a" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="25" cy="27" r="4" fill="#ffd9a0" stroke="#7a4a21" strokeWidth="2" />
      <path d="M25 23l-1-4M25 23l2-4" stroke="#e63a2e" strokeWidth="3" strokeLinecap="round" />
      <path d="M25 31l-1 6M24 37l-7 5M24 37l8 3" stroke="#2f7fe0" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 45c3-4 6-4 9 0M14 45c3-4 6-4 9 0M34 45c3-4 6-4 9 0" stroke="#2e7d4f" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
function SupIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      {/* 站在桨板上划桨的人 */}
      <circle cx="21" cy="9" r="4" fill="#ffd9a0" stroke="#7a4a21" strokeWidth="2" />
      <path d="M21 13v11M20 16l9 6M21 24l-5 10M21 24l6 9" stroke="#e8873a" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M29 22l8 13" stroke="#5b3a1a" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M37 35l3.4 6.4-6.6-1.2Z" fill="#f5b301" stroke="#8a6400" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M4 38c10 3.4 28 3.4 40-2-1.6 4.4-9 7-20 7S6 41.6 4 38Z" fill="#2bb3a3" stroke="#1a8a7d" strokeWidth="2" strokeLinejoin="round" />
      <path d="M6 45c4-2.6 8-2.6 12 0s8 2.6 12 0 8-2.6 12 0" stroke="#2f7fe0" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}
function ParagliderIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      {/* 滑翔伞：弧形伞翼 + 伞绳 + 吊在下面的人 */}
      <path d="M4 16c6-8 14-11 20-11s14 3 20 11c-6-3.4-13-5-20-5S10 12.6 4 16Z" fill="#e63a2e" stroke="#8f1d14" strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 9.5c3 1 5 2.6 6.4 4.6M34 9.5c-3 1-5 2.6-6.4 4.6" stroke="#f7c948" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M7 15l15 13M17 11.5l6 16.5M31 11.5l-6 16.5M41 15L26 28" stroke="#5b6670" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="24" cy="31" r="3.8" fill="#ffd9a0" stroke="#7a4a21" strokeWidth="2" />
      <path d="M24 35l-1 6M23 41l-7 4M23 41l8 2" stroke="#2f7fe0" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function AtvIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      {/* 人骑 ATV 四轮越野车 */}
      <circle cx="21" cy="9" r="4" fill="#ffd9a0" stroke="#7a4a21" strokeWidth="2" />
      <path d="M17.5 7.5a4 4 0 0 1 7 0Z" fill="#2f7fe0" />
      <path d="M21 13l-2 8M20 16l9 4M19 21l-3 7M19 21l8 4" stroke="#e63a2e" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 30l4-6h14l8 3 6 1c2.4.4 3.6 2 3.4 4.4L43 36H10Z" fill="#5b8c3e" stroke="#2f4a1f" strokeWidth="2" strokeLinejoin="round" />
      <path d="M29 20l5 4" stroke="#2f4a1f" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="15" cy="37" r="6.4" fill="#22262c" />
      <circle cx="15" cy="37" r="2.6" fill="#cfd6dd" />
      <circle cx="36" cy="37" r="6.4" fill="#22262c" />
      <circle cx="36" cy="37" r="2.6" fill="#cfd6dd" />
    </svg>
  );
}
function RopesCourseIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      {/* 高空绳索：人戴头盔走两棵树之间的木板吊桥 */}
      <path d="M7 44V14M41 44V14" stroke="#6e451f" strokeWidth="4" strokeLinecap="round" />
      <circle cx="7" cy="10" r="6" fill="#2e7d4f" />
      <circle cx="41" cy="10" r="6" fill="#35945e" />
      <path d="M7 18c9 4 25 4 34 0M7 30c9 5 25 5 34 0" stroke="#5b3a1a" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 32.4l4 .8M21 33.6l4 .2M28 33.4l4-.6" stroke="#b45f14" strokeWidth="3" strokeLinecap="round" />
      <circle cx="24" cy="16" r="3.8" fill="#ffd9a0" stroke="#7a4a21" strokeWidth="2" />
      <path d="M20.4 14.6a3.8 3.8 0 0 1 7.2 0Z" fill="#f5b301" />
      <path d="M24 20v8M23 22l-7-2M25 22l7-2M24 28l-4 6M24 28l5 5" stroke="#e63a2e" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function ShootingIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      {/* 射击：人端枪瞄准靶子 */}
      <circle cx="13" cy="13" r="4" fill="#ffd9a0" stroke="#7a4a21" strokeWidth="2" />
      <path d="M13 17l-1 11M12 20l11-4M12 28l-6 13M12 28l8 7 1 8" stroke="#2f7fe0" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 18l16-5" stroke="#5b3a1a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="40" cy="12" r="7" fill="#fff" stroke="#c9d4e0" strokeWidth="1.8" />
      <circle cx="40" cy="12" r="4.6" fill="#e63a2e" />
      <circle cx="40" cy="12" r="2" fill="#fff" />
    </svg>
  );
}
function ClayShootingIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      {/* 打飞碟：人端猎枪打天上的橙色飞碟 */}
      <circle cx="13" cy="17" r="4" fill="#ffd9a0" stroke="#7a4a21" strokeWidth="2" />
      <path d="M13 21l-1 10M12 24l11-7M12 31l-6 12M12 31l8 6 1 7" stroke="#2e7d4f" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 20l17-9" stroke="#5b3a1a" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="40" cy="8" rx="6.4" ry="2.8" transform="rotate(-18 40 8)" fill="#f59a3d" stroke="#b45f14" strokeWidth="1.8" />
      <path d="M31 15l3-3M35 17l2.4-3.4" stroke="#f7c948" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

// 注册来源平台图标：照官方样式自己画（微信绿双气泡、小红书红底白字、抖音黑底音符、
// Instagram 渐变相机、Facebook 蓝圈 f、X 黑底、YouTube 红底播放、Reddit 橙圈、
// Snapchat 黄底幽灵、ChatGPT 黑白结、Google 彩色 G），不用 emoji 凑。
function BrandIcon({ name, size = 27 }: { name: string; size?: number }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const common = { width: size, height: size, viewBox: "0 0 48 48", "aria-hidden": true } as const;
  switch (name) {
    case "微信": return (
      <svg {...common}><rect width="48" height="48" rx="11" fill="#07c160" />
        <ellipse cx="19" cy="19" rx="11" ry="8.6" fill="#fff" />
        <path d="M12 25.5 L10 31 L17 27.4Z" fill="#fff" />
        <circle cx="15" cy="18" r="1.7" fill="#07c160" /><circle cx="23" cy="18" r="1.7" fill="#07c160" />
        <ellipse cx="32.5" cy="29.5" rx="9.6" ry="7.6" fill="#fff" />
        <path d="M38.5 35.4 L40.4 40.4 L34.4 37.2Z" fill="#fff" />
        <circle cx="29.2" cy="28.6" r="1.5" fill="#07c160" /><circle cx="35.8" cy="28.6" r="1.5" fill="#07c160" />
      </svg>);
    case "小红书": return (
      <svg {...common}><rect width="48" height="48" rx="11" fill="#ff2442" />
        <text x="24" y="21" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#fff">小红</text>
        <text x="24" y="37" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#fff">书</text>
      </svg>);
    case "TikTok / 抖音": return (
      <svg {...common}><rect width="48" height="48" rx="11" fill="#000" />
        <g fill="none" strokeWidth="4.4" strokeLinecap="round">
          <path d="M29.5 9v20.5a8 8 0 1 1-8-8" stroke="#25f4ee" transform="translate(-1.6 1.2)" />
          <path d="M29.5 9v20.5a8 8 0 1 1-8-8" stroke="#fe2c55" transform="translate(1.6 -1.2)" />
          <path d="M29.5 9v20.5a8 8 0 1 1-8-8" stroke="#fff" />
          <path d="M29.5 9c.8 5 4 8.4 9 9.4" stroke="#fff" />
        </g>
      </svg>);
    case "Instagram": return (
      <svg {...common}><defs><linearGradient id={`ig-${uid}`} x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#feda75" /><stop offset=".45" stopColor="#fa7e1e" />
        <stop offset=".7" stopColor="#d62976" /><stop offset="1" stopColor="#4f5bd5" />
      </linearGradient></defs>
        <rect width="48" height="48" rx="13" fill={`url(#ig-${uid})`} />
        <rect x="11" y="11" width="26" height="26" rx="8" fill="none" stroke="#fff" strokeWidth="3" />
        <circle cx="24" cy="24" r="6.4" fill="none" stroke="#fff" strokeWidth="3" />
        <circle cx="33.4" cy="14.6" r="2.1" fill="#fff" />
      </svg>);
    case "Facebook": return (
      <svg {...common}><circle cx="24" cy="24" r="22" fill="#1877f2" />
        <path d="M30.5 45V28.5h5l.8-6h-5.8v-3.8c0-1.7.6-2.9 3.1-2.9h2.9V10.4c-.5-.1-2.3-.2-4.3-.2-4.3 0-7.2 2.6-7.2 7.4v4.9h-4.8v6H25V45Z" fill="#fff" />
      </svg>);
    case "X": return (
      <svg {...common}><rect width="48" height="48" rx="11" fill="#000" />
        <path d="M13 10h6.2l6.4 8.7L33.4 10H38l-9.9 12.6L38.6 38h-6.2l-7-9.5L17.2 38H12.6l10.6-13.5Z" fill="#fff" />
      </svg>);
    case "YouTube Shorts": return (
      <svg {...common}><rect x="3" y="8" width="42" height="32" rx="9" fill="#ff0033" />
        <path d="M20 16.5v15l13-7.5Z" fill="#fff" />
      </svg>);
    case "Reddit": return (
      <svg {...common}><circle cx="24" cy="24" r="22" fill="#ff4500" />
        <circle cx="24" cy="27" r="10.5" fill="#fff" />
        <circle cx="14.5" cy="24" r="3.4" fill="#fff" /><circle cx="33.5" cy="24" r="3.4" fill="#fff" />
        <path d="M25 17.5 31 11l5 1.6" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="37.6" cy="12.2" r="3" fill="#fff" />
        <circle cx="20.4" cy="26.4" r="1.9" fill="#ff4500" /><circle cx="27.6" cy="26.4" r="1.9" fill="#ff4500" />
        <path d="M19.5 31.4c2.8 2 6.2 2 9 0" fill="none" stroke="#ff4500" strokeWidth="2.2" strokeLinecap="round" />
      </svg>);
    case "Snapchat": return (
      <svg {...common}><rect width="48" height="48" rx="11" fill="#fffc00" />
        <path d="M24 8c6.6 0 10.5 4.6 10.5 11.2 0 2.2.5 4.2 1.6 5.6 1 1.3 2.7 1.9 3.9 2.6.5.3.4 1.2-.2 1.6-1 .7-2.3 1-3.4 1.7-.4.3-.5 1-.4 1.7.1 1 .4 2 .2 2.9-.1.7-1 1-1.8.8-1.7-.5-3.4-1.5-5.2-2.2-1.6-.6-3.4-.6-5 0-1.8.7-3.5 1.7-5.2 2.2-.8.2-1.7-.1-1.8-.8-.2-.9.1-1.9.2-2.9.1-.7 0-1.4-.4-1.7-1.1-.7-2.4-1-3.4-1.7-.6-.4-.7-1.3-.2-1.6 1.2-.7 2.9-1.3 3.9-2.6 1.1-1.4 1.6-3.4 1.6-5.6C13.5 12.6 17.4 8 24 8Z" fill="#fff" stroke="#111" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>);
    case "ChatGPT / AI": return (
      <svg {...common}><rect width="48" height="48" rx="11" fill="#10a37f" />
        <g fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round">
          <path d="M24 10v13M24 23l11 6.5M24 23 13 29.5M13 29.5V16M35 29.5V16M13 16l11-6 11 6M13 32l11 6 11-6" opacity=".95" />
        </g>
        <circle cx="24" cy="24" r="3.2" fill="#fff" />
      </svg>);
    case "Google 搜索": return (
      <svg {...common}><circle cx="24" cy="24" r="22" fill="#fff" stroke="#e5e7eb" />
        <path d="M38.5 24.8c0-1.6-.15-3-.44-4.4H24v8.3h8.1c-.35 1.9-1.4 3.5-3 4.6v3.8h4.9c2.9-2.7 4.5-6.6 4.5-12.3Z" fill="#4285f4" />
        <path d="M24 39c4.1 0 7.5-1.36 10-3.7l-4.9-3.8c-1.36.9-3.1 1.45-5.1 1.45-3.9 0-7.2-2.65-8.4-6.2h-5.05v3.9C12.98 35.8 18.1 39 24 39Z" fill="#34a853" />
        <path d="M15.6 26.75c-.3-.9-.47-1.85-.47-2.75s.17-1.85.47-2.75V17.35H10.55A15.1 15.1 0 0 0 9 24c0 2.45.6 4.75 1.55 6.65Z" fill="#fbbc05" />
        <path d="M24 15.05c2.2 0 4.2.76 5.75 2.25l4.3-4.3C31.45 10.6 28.1 9 24 9c-5.9 0-11.02 3.2-13.45 8.35l5.05 3.9c1.2-3.55 4.5-6.2 8.4-6.2Z" fill="#ea4335" />
      </svg>);
    default: return null;
  }
}

function CatGlyph({ catKey, icon, size = 24 }: { catKey: string; icon: string; size?: number }) {
  if (["微信", "小红书", "TikTok / 抖音", "Instagram", "Facebook", "X", "YouTube Shorts", "Reddit", "Snapchat", "ChatGPT / AI", "Google 搜索"].includes(catKey)) {
    return <BrandIcon name={catKey} size={size} />;
  }
  if (catKey === "射击") return <ShootingIcon size={size} />;
  if (catKey === "打飞碟") return <ClayShootingIcon size={size} />;
  if (catKey === "高空绳索") return <RopesCourseIcon size={size} />;
  if (catKey === "ATV越野") return <AtvIcon size={size} />;
  if (catKey === "滑翔伞") return <ParagliderIcon size={size} />;
  if (catKey === "雪地摩托") return <SnowmobileIcon size={size} />;
  if (normalizeCat(catKey) === "Skyline") return <ZiplineIcon size={size} />;
  if (catKey === "桨板") return <SupIcon size={size} />;
  return (
    <span aria-hidden className="inline-block leading-none" style={{ fontSize: Math.round(size * 0.95) }}>
      {icon}
    </span>
  );
}

// 勋章后面的运动图标：之前设定的所有运动都放进去（含冲浪、钓鱼），
// 小小的一排跟在勋章后面、只占一半宽，可以左右拉，不单独开一排。
// 参加过的点亮排前面，点开看说明。越野是吉普车，徒步是一个人走路，
// 爬山和徒步分开两个图标不重叠。
export function SportIconsRow({ joinedCats, wrap = false }: { joinedCats: string[]; wrap?: boolean }) {
  const lit = new Set(joinedCats.map(normalizeCat));
  // 运动徽章里不要吃饭/约饭，也不要夜生活
  const all = CATEGORIES.filter((c) => c.key !== "夜生活" && c.key !== "吃饭");
  // 排列：徒步、滑雪、跑步、骑行靠前面，越野、爬山放后面；
  // 中间的参加过点亮的排前面。
  const frontKeys = ["徒步", "滑雪", "跑步", "骑行"];
  const backKeys = ["越野", "爬山"];
  const middle = all.filter((c) => !frontKeys.includes(c.key) && !backKeys.includes(c.key));
  const ordered = [
    ...frontKeys.flatMap((k) => all.filter((c) => c.key === k)),
    ...middle.filter((c) => lit.has(c.key)),
    ...middle.filter((c) => !lit.has(c.key)),
    ...backKeys.flatMap((k) => all.filter((c) => c.key === k)),
  ];
  const [openKey, setOpenKey] = useState<string | null>(null);
  const open = ordered.find((c) => c.key === openKey) ?? null;
  return (
    <span className="block min-w-0 flex-1">
      <span data-hscroll className={wrap
        ? "flex flex-wrap items-center gap-1.5"
        : "flex touch-pan-x flex-nowrap items-center gap-1 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"} aria-label="运动图标">
        {ordered.map((c) => {
          const on = lit.has(c.key);
          return (
            <button key={c.key} type="button"
              aria-label={c.key}
              aria-expanded={openKey === c.key}
              onClick={() => setOpenKey(openKey === c.key ? null : c.key)}
              className="h-[30px] min-h-0 w-[30px] shrink-0">
              <span aria-hidden
                className="flex h-[30px] w-[30px] items-center justify-center rounded-full text-[15px] leading-none"
                style={{
                  // 不要外圈：参加过的靠点亮和底色区分，点开的放大一点
                  background: openKey === c.key ? "#ffe4e6" : on ? "#fff1f2" : "var(--bg)",
                  transform: openKey === c.key ? "scale(1.14)" : undefined,
                  opacity: on ? 1 : 0.6,
                  filter: on ? undefined : "grayscale(1)",
                }}>
                <CatGlyph catKey={c.key} icon={c.icon} size={22} />
              </span>
            </button>
          );
        })}
      </span>
      {open && (
        <span role="status" className="mt-1.5 block rounded-2xl bg-[var(--bg)] px-3 py-1.5 text-center text-[12px] font-bold text-[var(--text)]">
          <span className="inline-flex items-center gap-1.5"><CatGlyph catKey={open.key} icon={open.icon} size={16} />{open.key}</span>
        </span>
      )}
    </span>
  );
}

function Chips({
  options, value, onToggle, multi = true,
}: {
  options: string[];
  value: string[];
  onToggle: (v: string[]) => void;
  multi?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value.includes(o);
        return (
          <button
            key={o}
            type="button"
            aria-pressed={on}
            onClick={() =>
              onToggle(on ? value.filter((x) => x !== o) : multi ? [...value, o] : [o])
            }
            className="rounded-full px-4 py-2 text-sm font-semibold transition-colors"
            style={{
              background: on ? "var(--accent)" : "var(--surface)",
              color: on ? "var(--on-accent)" : "var(--text)",
              border: `1.5px solid ${on ? "var(--accent)" : "var(--border)"}`,
            }}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

// 通用集合地点收成一个按钮：展开后在限高的区域里上下滚动选地址，不全铺开占满页面，选完自动收起
function MeetSpotPicker({
  coord, onPick, chipBg = "var(--surface)", sideAction,
}: {
  coord: { lat: number; lng: number } | null;
  onPick: (spot: { name: string; lat: number; lng: number }) => void;
  chipBg?: string;
  // 放在「展开」旁边的按钮（比如「用我的当前位置」），和通用集合地点同一排
  sideAction?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const selected = MEET_SPOTS.find((sp) => coord?.lat === sp.lat && coord?.lng === sp.lng);
  return (
    <div className="mt-2">
      <div className="flex w-full items-center gap-2 rounded-full py-1.5 pl-4 pr-2 text-sm font-extrabold text-[var(--text)]"
        style={{ background: chipBg, border: "1.5px solid var(--border)" }}>
        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? "收起通用集合地点" : "展开通用集合地点"}
          onClick={() => setOpen(!open)}
          className="min-w-0 flex-1 truncate text-left"
        >
          📍 通用集合地点{selected ? ` · ${selected.name}` : ""}
        </button>
        {sideAction}
        <button type="button" aria-expanded={open} aria-label="展开或收起通用集合地点"
          onClick={() => setOpen(!open)}
          className="shrink-0 whitespace-nowrap px-1 text-[var(--dim)]">
          {open ? "收起 ▴" : "展开 ▾"}
        </button>
      </div>
      {open && (
        <div className="mt-2 max-h-56 touch-pan-y overflow-y-auto overscroll-contain rounded-2xl p-2"
          style={{ background: chipBg, border: "1.5px solid var(--border)" }}
          role="group" aria-label="选择通用集合地点，上下滚动选地址">
          <div className="flex flex-wrap gap-2">
          {MEET_SPOTS.map((spot) => {
            const on = coord?.lat === spot.lat && coord?.lng === spot.lng;
            return (
              <button key={spot.name} type="button" aria-pressed={on}
                onClick={() => { onPick(spot); setOpen(false); }}
                className="rounded-full px-3.5 py-1.5 text-sm font-bold"
                style={{
                  background: on ? "var(--accent)" : chipBg,
                  color: on ? "#fff" : "var(--text)",
                  border: `1.5px solid ${on ? "var(--accent)" : "var(--border)"}`,
                }}>
                📍 {spot.name}
              </button>
            );
          })}
          </div>
        </div>
      )}
    </div>
  );
}

// 纽约五大区一排点选：五个区都可以选，选了活动地点就是该区，地图按区中心打点
function BoroughPicker({
  coord, onPick, chipBg = "var(--surface)",
}: {
  coord: { lat: number; lng: number } | null;
  onPick: (spot: { name: string; lat: number; lng: number }) => void;
  chipBg?: string;
}) {
  return (
    <div className="mt-3">
      <p className="px-1 text-sm font-black text-[var(--text)]">
        🗽 纽约五大区
        <span className="ml-2 text-xs font-bold text-[var(--dim)]">选一区，地图上打点</span>
      </p>
      <div className="mt-1.5 flex flex-wrap gap-2" role="group" aria-label="选择纽约五大区">
        {NY_BOROUGHS.map((b) => {
          const on = coord?.lat === b.lat && coord?.lng === b.lng;
          return (
            <button key={b.name} type="button" aria-pressed={on}
              aria-label={`活动地点选${b.name}`}
              onClick={() => onPick({ name: `${b.name}（${b.en}）`, lat: b.lat, lng: b.lng })}
              className="rounded-full px-3.5 py-1.5 text-sm font-bold"
              style={{
                background: on ? "var(--accent)" : chipBg,
                color: on ? "#fff" : "var(--text)",
                border: `1.5px solid ${on ? "var(--accent)" : "var(--border)"}`,
              }}>
              📍 {b.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// 探索里已有的路线地区（冰洞、大蓝洞这些）：搜索或上下滚动选一个，
// 地址用探索里那条路线的地址，坐标存进活动，地图上打点
const EXPLORE_ROUTE_KINDS = [
  "经典路线", "全美经典路线", "徒步", "世界经典徒步路线", "州立公园", "国家公园",
  "国家森林", "森林公园", "各州最高峰", "攀岩馆", "骑行", "越野", "露营",
  "滑雪", "钓鱼", "皮筏艇", "自驾游",
];
function ExploreRoutePicker({
  coord, onPick, chipBg = "var(--surface)",
}: {
  coord: { lat: number; lng: number } | null;
  onPick: (spot: { name: string; lat: number; lng: number }) => void;
  chipBg?: string;
}) {
  const [open, setOpen] = useState(false);
  const [kw, setKw] = useState("");
  const all = NY_SPOTS
    .filter((sp) => EXPLORE_ROUTE_KINDS.includes(sp.kind))
    .sort((a, b) =>
      distanceKm({ lat: 40.71453, lng: -74.00712 }, a) -
      distanceKm({ lat: 40.71453, lng: -74.00712 }, b));
  const q = kw.trim().toLowerCase();
  const list = (q
    ? all.filter((sp) => `${sp.name} ${sp.en} ${sp.borough} ${sp.kind}`.toLowerCase().includes(q))
    : all
  ).slice(0, 40);
  const selected = all.find((sp) => coord?.lat === sp.lat && coord?.lng === sp.lng);
  return (
    <div className="mt-3">
      <div className="flex w-full items-center gap-2 rounded-full py-1.5 pl-4 pr-2 text-sm font-extrabold text-[var(--text)]"
        style={{ background: chipBg, border: "1.5px solid var(--border)" }}>
        <button type="button" aria-expanded={open}
          aria-label={open ? "收起探索路线地区" : "展开探索路线地区"}
          onClick={() => setOpen(!open)}
          className="min-w-0 flex-1 truncate text-left">
          🧭 探索路线地区{selected ? ` · ${selected.name}` : "（冰洞、大蓝洞…）"}
        </button>
        <button type="button" aria-expanded={open} aria-label="展开或收起探索路线地区"
          onClick={() => setOpen(!open)}
          className="shrink-0 whitespace-nowrap px-1 text-[var(--dim)]">
          {open ? "收起 ▴" : "展开 ▾"}
        </button>
      </div>
      {open && (
        <div className="mt-2 rounded-2xl p-2"
          style={{ background: chipBg, border: "1.5px solid var(--border)" }}>
          <input aria-label="搜索探索路线地区" value={kw}
            onChange={(e) => setKw(e.target.value)}
            placeholder="🔍 搜冰洞 / 大蓝洞 / 路线名"
            className="w-full rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-bold text-[var(--text)] outline-none"
            style={{ border: "1.5px solid var(--border)" }} />
          <div className="mt-1.5 max-h-64 touch-pan-y overflow-y-auto overscroll-contain"
            role="group" aria-label="选择探索路线地区，上下滚动选地址">
            {list.map((sp) => {
              const on = coord?.lat === sp.lat && coord?.lng === sp.lng;
              return (
                <button key={`${sp.name}-${sp.en}`} type="button" aria-pressed={on}
                  aria-label={`活动地点选 ${sp.name}，${sp.en}`}
                  onClick={() => {
                    onPick({ name: `${sp.name}（${sp.en}）`.slice(0, 120), lat: sp.lat, lng: sp.lng });
                    setOpen(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left"
                  style={{ background: on ? "var(--accent)" : "transparent" }}>
                  <span aria-hidden>{on ? "✅" : "📍"}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-extrabold" style={{ color: on ? "#fff" : "var(--text)" }}>{sp.name}</span>
                    <span className="block truncate text-xs font-semibold" style={{ color: on ? "#ffe4ec" : "var(--dim)" }}>
                      {sp.en} · {sp.borough}
                    </span>
                  </span>
                </button>
              );
            })}
            {list.length === 0 && (
              <p className="p-3 text-sm font-semibold text-[var(--dim)]">没找到这个路线地区，换个词试试</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// 按地点文字找坐标：五大区、通用集合点、探索路线地区、行程各类型场地都在索引里。
// 老活动 lat/lng 是空的、或手填了文字地址时，靠这个在首页地图按实际地点打点，
// 不再都挤在曼哈顿市中心。
let placeCoordIndex: { key: string; lat: number; lng: number }[] | null = null;
function coordForPlaceText(text: string): { lat: number; lng: number } | null {
  if (!placeCoordIndex) {
    const idx: { key: string; lat: number; lng: number }[] = [];
    const add = (key: string, lat: number, lng: number) => {
      const k = key.trim().toLowerCase().replace(/^[^\p{L}\p{N}]+/u, "");
      if (k.length >= 3 || /[\u4e00-\u9fff]/.test(k)) idx.push({ key: k, lat, lng });
    };
    for (const b of NY_BOROUGHS) { add(b.name, b.lat, b.lng); add(b.en, b.lat, b.lng); }
    for (const s of MEET_SPOTS) add(s.name, s.lat, s.lng);
    for (const sp of NY_SPOTS) {
      add(sp.name, sp.lat, sp.lng);
      add(sp.en.split("·")[0] ?? "", sp.lat, sp.lng);
    }
    for (const group of Object.values(NY_VENUES)) {
      for (const v of group.venues) { add(v.name, v.lat, v.lng); add(v.address, v.lat, v.lng); }
    }
    // 常用别名（活动标题/地点里常这么写）
    const aliases: [string, number, number][] = [
      ["rockaway beach", 40.57848, -73.8377], ["洛克威海滩", 40.57848, -73.8377],
      ["洛克威", 40.57848, -73.8377], ["冰洞", 41.67124, -74.4331],
      ["大蓝洞", 41.92294, -74.41485], ["蓝洞", 41.92294, -74.41485],
      ["熊山", 41.298, -73.88392], ["中央公园", 40.78392, -73.96584],
      ["展望公园", 40.67376, -73.96958], ["法拉盛草原", 40.74612, -73.85279],
      ["唐人街", 40.71431, -73.99041], ["法拉盛", 40.76358, -73.83004],
    ];
    for (const [k, lat, lng] of aliases) add(k, lat, lng);
    placeCoordIndex = idx.sort((a, b) => b.key.length - a.key.length);
  }
  const t = text.toLowerCase();
  for (const e of placeCoordIndex) {
    if (t.includes(e.key)) return { lat: e.lat, lng: e.lng };
  }
  return null;
}

// 带匹配词的版本：判断匹配到的是具体场馆还是泛泛的区/城市名
function coordForPlaceTextKey(text: string): { lat: number; lng: number; key: string } | null {
  coordForPlaceText(""); // 确保索引已建
  const t = text.toLowerCase();
  for (const e of placeCoordIndex ?? []) {
    if (t.includes(e.key)) return { lat: e.lat, lng: e.lng, key: e.key };
  }
  return null;
}
const GENERIC_PLACE_KEYS = new Set([
  "曼哈顿", "布鲁克林", "皇后区", "布朗克斯", "史泰登岛", "史丹顿岛",
  "manhattan", "brooklyn", "queens", "bronx", "staten island",
  "纽约", "new york", "nyc", "法拉盛", "flushing",
]);

// 每种运动的默认真实地点（坐标都来自探索攻略/已核对场地）：
// 越野去越野公园、徒步爬山去一座山、露营去营地、滑雪去雪场、跑步去公园、
// 钓鱼出海在海上、骑行去骑行公园、冲浪去长岛沙滩。没选具体地点时用这个打点。
const CATEGORY_DEFAULT_PLACES: Record<string, { name: string; lat: number; lng: number }> = {
  越野: { name: "Cunningham Park 越野公园（Fresh Meadows, Queens）", lat: 40.74, lng: -73.77 },
  徒步: { name: "熊山 Bear Mountain", lat: 41.298, lng: -73.88392 },
  爬山: { name: "熊山 Bear Mountain", lat: 41.298, lng: -73.88392 },
  露营: { name: "Beaver Pond 营地（700 Kanawauke Rd, Stony Point）", lat: 41.23209, lng: -74.06823 },
  滑雪: { name: "Hunter Mountain 滑雪场（64 Klein Ave, Hunter, NY 12442）", lat: 42.20466, lng: -74.21113 },
  跑步: { name: "展望公园 Prospect Park（Brooklyn）", lat: 40.67376, lng: -73.96958 },
  // 钓鱼集合在 Captree 码头，地图点打在出海的海上（Fire Island 以南海面）
  钓鱼: { name: "Captree 码头出海钓鱼（Captree State Park, Babylon）", lat: 40.55, lng: -73.37 },
  骑行: { name: "Van Cortlandt Park 骑行道（Bronx）", lat: 40.8951, lng: -73.8802 },
  冲浪: { name: "Long Beach 长岛沙滩（National Blvd, Long Beach, NY 11561）", lat: 40.58436, lng: -73.66712 },
  攀岩: { name: "Movement LIC 攀岩馆（11-11 44th Dr, Long Island City）", lat: 40.74855, lng: -73.94881 },
  瑜伽: { name: "Yoga Loft Manhattan 瑜伽馆（312 W 36th St, New York）", lat: 40.75372, lng: -73.99326 },
  羽毛球: { name: "纽约羽毛球中心（132-70 34th Ave, Flushing）", lat: 40.76555, lng: -73.83454 },
};

// 发起活动按类型自动带实际场馆/地点地址+坐标（攀岩馆、健身房、瑜伽馆、
// 酒吧、咖啡店、烧烤店……），用户可以再改选别的地点
function defaultPlaceForCategory(cat: string): { name: string; lat: number; lng: number } | null {
  const d = CATEGORY_DEFAULT_PLACES[normalizeCat(cat)];
  if (d) return d;
  const v = NY_VENUES[normalizeCat(cat)]?.venues[0];
  return v ? { name: `${v.name}（${v.address}）`, lat: v.lat, lng: v.lng } : null;
}

// 活动在地图上的位置：存了坐标用坐标，没存按地点文字推导，
// 再不行按运动类型的默认真实地点，最后才落到城市中心。
// 首页地图、活动详情小地图都用这个。
function activityCoord(a: {
  lat: number | null; lng: number | null; place: string; title: string; city: string;
  category?: string;
}): { lat: number; lng: number } | null {
  // 地点文字能匹配到具体场馆时用场馆精确坐标（老数据坐标有的偏到河里），
  // 只匹配到区/城市名这种泛称时才用存的坐标
  const byText = coordForPlaceTextKey(`${a.place} ${a.title}`);
  if (byText && !GENERIC_PLACE_KEYS.has(byText.key)) {
    return { lat: byText.lat, lng: byText.lng };
  }
  if (a.lat !== null && a.lng !== null) return { lat: a.lat, lng: a.lng };
  if (byText) return { lat: byText.lat, lng: byText.lng };
  const byCityText = coordForPlaceText(a.city);
  if (byCityText) return byCityText;
  const catKey = a.category ? normalizeCat(a.category) : "";
  const byCat = CATEGORY_DEFAULT_PLACES[catKey] ?? NY_VENUES[catKey]?.venues[0];
  if (byCat) return { lat: byCat.lat, lng: byCat.lng };
  return cityCoord(a.city);
}

// 活动类型一排左右滑动：徒步、滑雪、露营、越野排前面，其它往右滑，没有展开/收起，也不重复
const FIRST_CATEGORIES = ["徒步", "滑雪", "露营", "越野"];
function CategoryPicker({
  value, onChange, chipBg = "var(--surface)",
}: {
  value: string;
  onChange: (v: string) => void;
  chipBg?: string;
}) {
  const chip = (c: { key: string; icon: string }) => (
    <button key={c.key} type="button" aria-pressed={value === c.key}
      onClick={() => onChange(c.key)}
      className="shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-bold"
      style={{
        background: value === c.key ? "var(--accent)" : chipBg,
        color: value === c.key ? "#fff" : "var(--text)",
        border: `1.5px solid ${value === c.key ? "var(--accent)" : "var(--border)"}`,
      }}>
      {c.key}
    </button>
  );
  const ordered = [
    ...FIRST_CATEGORIES
      .map((k) => OUTDOOR_CATEGORIES.find((c) => c.key === k))
      .filter((c): c is { key: string; icon: string } => Boolean(c)),
    ...OUTDOOR_CATEGORIES.filter((c) => !FIRST_CATEGORIES.includes(c.key)),
  ];
  const selected = CATEGORIES.find((c) => c.key === value);
  if (selected && !ordered.some((c) => c.key === selected.key)) ordered.push(selected);
  return (
    <div className="flex items-center gap-2">
      <span className="shrink-0 text-sm font-extrabold text-[var(--text)]">活动类型</span>
      <div className="flex min-w-0 flex-1 touch-pan-x gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="group" aria-label="选择户外活动类型，左右滑动看更多">
        {ordered.map(chip)}
      </div>
    </div>
  );
}

// min-w-0/max-w-full：iOS 日期、时间输入框自带最小宽度，不压住会撑出格子跟旁边的框重叠
const inputCls =
  "w-full min-w-0 max-w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-base text-[var(--text)] outline-none focus:border-[var(--accent)]";
const labelCls = "mb-1.5 block text-sm font-bold text-[var(--text)]";

function PinkButton({
  children, onClick, disabled, type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="w-full rounded-full py-4 text-lg font-extrabold text-white shadow-lg transition-opacity disabled:opacity-50"
      style={{ background: "var(--accent)", boxShadow: "0 10px 24px rgba(255,77,109,.35)" }}
    >
      {children}
    </button>
  );
}

// 底部面板：手指按住顶部往下拉就能关掉（拉过约90px松手关闭），点灰色背景也能关，✕ 照样能关
function Sheet({
  title, onClose, children, hideHint = false, titleAction, noSticky = false,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  hideHint?: boolean;
  titleAction?: ReactNode;
  noSticky?: boolean;
}) {
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startY = useRef<number | null>(null);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    startY.current = e.clientY;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (startY.current === null) return;
    setDragY(Math.max(0, e.clientY - startY.current));
  };
  const endDrag = () => {
    if (startY.current === null) return;
    startY.current = null;
    setDragging(false);
    if (dragY > 90) onClose();
    else setDragY(0);
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-end justify-center bg-black/45 sm:items-center"
      role="dialog"
      aria-label={title}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="max-h-[92dvh] w-full max-w-[430px] overflow-y-auto rounded-t-[28px] bg-[var(--bg)] px-5 pb-5 pb-safe sm:rounded-[28px]"
        style={{
          transform: dragY ? `translateY(${dragY}px)` : undefined,
          transition: dragging ? "none" : "transform .25s ease",
        }}
      >
        <div
          className={`${noSticky ? "" : "sticky top-0 z-10 "}-mx-5 cursor-grab touch-none bg-[var(--bg)] px-5 pb-3 pt-2.5 active:cursor-grabbing`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          aria-label="按住往下拉关闭"
        >
          <div aria-hidden className="mx-auto mb-2.5 h-1.5 w-12 rounded-full bg-[var(--border)]" />
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2">
              <h2 className="min-w-0 truncate text-xl font-extrabold text-[var(--text)]">{title}</h2>
              {titleAction}
            </div>
            <button
              type="button"
              aria-label="关闭"
              onClick={onClose}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-lg text-[var(--text)]"
            >
              ✕
            </button>
          </div>
          {!hideHint && (
            <p className="mt-1 text-xs font-semibold text-[var(--dim)]">👇 按住这里往下拉关闭</p>
          )}
        </div>
        {children}
      </div>
    </div>
  );
}

function DocSections({ sections }: { sections: { title: string; body: string }[] }) {
  return (
    <div className="space-y-5">
      {sections.map((s) => (
        <section key={s.title}>
          <h3 className="text-base font-extrabold text-[var(--text)]">{s.title}</h3>
          <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-[var(--text)]">
            {s.body}
          </p>
        </section>
      ))}
    </div>
  );
}

function NoticeSheet({ onClose }: { onClose: () => void }) {
  return (
    <Sheet title="📋 参加活动须知" onClose={onClose}>
      <p className="mb-5 text-sm font-semibold text-[var(--dim)]">
        登山队 · 报名接龙前请先看完
      </p>
      <DocSections
        sections={[
          ...ACTIVITY_NOTICE,
          ...TEAM_RULES.map((s) => ({ ...s, title: `⛰️ 登山队队规 · ${s.title}` })),
        ]}
      />
    </Sheet>
  );
}

function TeamRulesSheet({ onClose }: { onClose: () => void }) {
  return (
    <Sheet title="⛰️ 登山队规则" onClose={onClose}>
      <DocSections sections={TEAM_RULES} />
    </Sheet>
  );
}

function useInvalidate() {
  const qc = useQueryClient();
  return () => {
    void qc.invalidateQueries({ queryKey: ["state"] });
    void qc.invalidateQueries({ queryKey: ["threads"] });
    void qc.invalidateQueries({ queryKey: ["messages"] });
  };
}

// ---------- 首屏 + 完善资料（照参考截图构图） ----------

// ---------- 新用户注册流程（欢迎 → 几个问题 → 完善资料 → 进入导航） ----------

const HEAR_OPTIONS = [
  { icon: "📸", name: "Instagram" },
  { icon: "🎵", name: "TikTok / 抖音" },
  { icon: "📕", name: "小红书" },
  { icon: "💬", name: "微信" },
  { icon: "👥", name: "朋友推荐" },
  { icon: "𝕏", name: "X" },
  { icon: "▶️", name: "YouTube Shorts" },
  { icon: "🟠", name: "Reddit" },
  { icon: "👍", name: "Facebook" },
  { icon: "👻", name: "Snapchat" },
  { icon: "✨", name: "ChatGPT / AI" },
  { icon: "🔍", name: "Google 搜索" },
];

const COUNTRIES = [
  "🇨🇳 中国", "🇺🇸 美国", "🇨🇦 加拿大", "🇭🇰 中国香港", "🇬🇧 英国", "🇦🇺 澳大利亚",
  "🇯🇵 日本", "🇰🇷 韩国", "🇸🇬 新加坡", "🇲🇾 马来西亚", "🇹🇭 泰国", "🇻🇳 越南",
  "🇵🇭 菲律宾", "🇮🇳 印度", "🇫🇷 法国", "🇩🇪 德国", "🇪🇸 西班牙", "🇮🇹 意大利",
  "🇳🇱 荷兰", "🇨🇭 瑞士", "🇸🇪 瑞典", "🇳🇴 挪威", "🇩🇰 丹麦", "🇫🇮 芬兰",
  "🇵🇹 葡萄牙", "🇬🇷 希腊", "🇹🇷 土耳其", "🇦🇪 阿联酋", "🇲🇽 墨西哥", "🇧🇷 巴西",
  "🇳🇿 新西兰", "🇮🇪 爱尔兰",
];

const TRAVELER_TYPES = [
  { icon: "✈️", name: "休闲旅行", desc: "出来玩、探索新地方" },
  { icon: "💻", name: "数字游民", desc: "边远程工作边旅行" },
  { icon: "📚", name: "留学", desc: "在国外读书" },
  { icon: "🗺️", name: "海外长住", desc: "长期住在国外" },
  { icon: "🏠", name: "本地人", desc: "本地人，想认识旅行者和本地搭子" },
  { icon: "👨‍👩‍👧", name: "互惠生", desc: "住在寄宿家庭" },
  { icon: "❤️", name: "志愿者", desc: "做志愿者或换工旅行" },
  { icon: "🎒", name: "背包客", desc: "省钱旅行、爱冒险" },
  { icon: "💼", name: "商务旅行", desc: "出差旅行" },
  { icon: "🌍", name: "间隔年", desc: "休整一段时间出来旅行" },
  { icon: "🚐", name: "房车生活", desc: "住在房车里旅行" },
];

function OptionRow({
  icon, name, desc, on, onClick,
}: {
  icon: string; name: string; desc?: string; on: boolean; onClick: () => void;
}) {
  return (
    <button type="button" aria-pressed={on} aria-label={name} onClick={onClick}
      className="flex w-full items-center gap-3.5 rounded-full bg-[var(--surface)] px-5 py-3.5 text-left shadow-sm"
      style={{ outline: on ? "2.5px solid var(--accent)" : "1.5px solid var(--border)" }}>
      <span className="flex w-8 shrink-0 items-center justify-center" aria-hidden><CatGlyph catKey={name} icon={icon} size={27} /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-extrabold text-[var(--text)]">{name}</span>
        {desc && <span className="block text-sm text-[var(--dim)]">{desc}</span>}
      </span>
      {on && <span aria-hidden className="shrink-0 text-lg font-black" style={{ color: "var(--accent)" }}>✓</span>}
    </button>
  );
}


const INTEREST_GROUPS: { title: string; items: { icon: string; name: string }[] }[] = [
  {
    title: "运动系 · 探索户外",
    items: [...OUTDOOR_CATEGORIES.map((c) => c.key), "马拉松"]
      .filter((name) => !["羽毛球", "瑜伽", "游泳"].includes(name))
      .map((name) => ({ icon: catIcon(name), name })),
  },
  ...[...CITY_CATEGORY_GROUPS]
    .sort((a, b) => (a.name === "运动" ? -1 : b.name === "运动" ? 1 : a.name === "吃喝" ? -1 : b.name === "吃喝" ? 1 : 0))
    .map((g) => ({
    title: `城市活动 · ${g.name}`,
    items: g.keys.map((name) => ({
      icon: CITY_CATEGORIES.find((c) => c.key === name)?.icon ?? catIcon(name),
      name,
    })),
  })),
];

// 磨坊 logo：「坊」字正上方一小双带脚趾的脚印紧跟着英文 MILL US（缩小收紧），
// 左下「磨坊」书法字（参考图原字，略往下），右边花岗岩颜色的石磨（底边和「磨坊」字对齐）
function MofangLogo({ size = 78, english = false }: { size?: number; withText?: boolean; english?: boolean }) {
  const foot = (
    <>
      <path d="M-0.1-2.3C1.6-2.3 2.95-1.4 2.9 0.1 2.85 1.25 1.8 1.85 1.4 2.75 1.2 3.2 1.75 3.75 1.8 4.35 1.85 5.15 0.7 5.65-0.55 5.5-1.85 5.35-2.25 4.4-2.25 3.3-2.25 1.95-3.05 0.7-2.95-0.65-2.85-1.85-1.7-2.3-0.1-2.3Z" />
      <ellipse cx="2.2" cy="-3.55" rx="0.95" ry="1.08" />
      <circle cx="0.82" cy="-4.3" r="0.8" />
      <circle cx="-0.48" cy="-4.42" r="0.72" />
      <circle cx="-1.68" cy="-4.15" r="0.62" />
      <circle cx="-2.68" cy="-3.55" r="0.52" />
    </>
  );
  return (
    <span className="inline-flex" role="img" aria-label="磨坊 logo：磨坊书法字和花岗岩石磨">
      <svg width={Math.round(size * 2.74)} height={Math.round(size * 1.0)} viewBox="0 74 312 114" aria-hidden>
        {/* 脚印 + 英文 MILL US：再小一点、收紧一点，一起压在「坊」字正上方 */}
        {english && (
          <>
            <g fill="#141114">
              <g transform="translate(108 80) rotate(-14) scale(1.5)">{foot}</g>
              <g transform="translate(121 88) rotate(-14) scale(-1.5 1.5)">{foot}</g>
            </g>
            <text x="132" y="88" fontSize="13" fontWeight="700" fill="#141114" letterSpacing="1"
              style={{ fontFamily: 'Georgia,"Times New Roman",serif' }}>
              MILL US
            </text>
          </>
        )}
        {/* 左下：磨坊书法字（参考图原字），往下一点点 */}
        <image href={mofangCalligraphy} x="4" y="90" width="176" height="94" />
        {/* 右边：花岗岩颜色的石磨（粉灰底 + 黑白粉斑点），底边和「磨坊」书法字对齐 */}
        <defs>
          <clipPath id="granite-mill">
            <path d="M196 108 L178 116 L180 126 L198 122 Z" />
            <path d="M206 118 a62 20 0 0 0 104 0 l-4 22 a58 18 0 0 1 -96 0 Z" />
            <ellipse cx="258" cy="118" rx="62" ry="20" />
            <path d="M216 62 v44 a42 14 0 0 0 84 0 V62 Z" />
            <ellipse cx="258" cy="62" rx="42" ry="15" />
          </clipPath>
        </defs>
        <g transform="translate(28 62) scale(0.87)">
          <path d="M196 108 L178 116 L180 126 L198 122 Z" fill="#b4b7ba" stroke="#83878c" strokeWidth="2" />
          <path d="M206 118 a62 20 0 0 0 104 0 l-4 22 a58 18 0 0 1 -96 0 Z" fill="#9ea2a6" stroke="#83878c" strokeWidth="2" />
          <ellipse cx="258" cy="118" rx="62" ry="20" fill="#c9ccd0" stroke="#83878c" strokeWidth="2" />
          <path d="M216 62 v44 a42 14 0 0 0 84 0 V62 Z" fill="#b4b7ba" stroke="#83878c" strokeWidth="2" />
          <ellipse cx="258" cy="62" rx="42" ry="15" fill="#d9dbdd" stroke="#83878c" strokeWidth="2" />
          {/* 花岗岩斑点 */}
          <g clipPath="url(#granite-mill)">
            {Array.from({ length: 260 }, (_, i) => {
              const x = 178 + ((i * 67) % 140);
              const y = 48 + ((i * 41) % 96);
              const c = ["#3a3d40", "#f2f3f4", "#7c8085", "#c8b8b4"][i % 4];
              return <circle key={i} cx={x} cy={y} r={i % 5 === 0 ? 1.7 : 1.1} fill={c} opacity="0.75" />;
            })}
          </g>
          <ellipse cx="242" cy="64" rx="5" ry="3" fill="#6e7276" />
          <rect x="298" y="78" width="16" height="7" rx="3" fill="#9aa0a4" stroke="#83878c" strokeWidth="1.5" />
          <rect x="308" y="48" width="7" height="34" rx="3.5" fill="#c9ccd0" stroke="#83878c" strokeWidth="1.5" />
        </g>
      </svg>
    </span>
  );
}

function RegisterFlow({ onDone, onStart }: { onDone: () => void; onStart: () => void }) {
  useEffect(() => { onStart(); }, []);
  const invalidate = useInvalidate();
  const [step, setStep] = useState(0);
  const [hearFrom, setHearFrom] = useState("");
  const [gender, setGender] = useState("");
  const [homeCountry, setHomeCountry] = useState("");
  const [instagram, setInstagram] = useState("");
  const [travelerTypes, setTravelerTypes] = useState<string[]>([]);
  const [destination, setDestination] = useState("");
  const [destQuery, setDestQuery] = useState("");
  const [bio, setBio] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [home, setHome] = useState("");
  const [city, setCity] = useState("");
  const [languages, setLanguages] = useState<string[]>(["中文"]);
  const [interests, setInterests] = useState<string[]>([]);
  const [emoji, setEmoji] = useState("🧗");
  const [color, setColor] = useState(COLORS[0] ?? "#FF4D6D");
  const [error, setError] = useState("");
  const [legal, setLegal] = useState("");
  const [photo, setPhoto] = useState<{ data: string; type: string; preview: string } | null>(null);
  const photoRef = useRef<HTMLInputElement>(null);
  const pickAvatar = async (file: File | undefined) => {
    if (!file) return;
    try {
      const { data, type } = await fileToJpegBase64(file);
      setPhoto({ data, type, preview: `data:${type};base64,${data}` });
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "这张照片读不出来，换一张试试");
    }
  };
  const todayLabel = new Date().toLocaleDateString("zh-CN", {
    year: "numeric", month: "long", day: "numeric",
  });
  const memberNo = String(
    [...`${name}|${city}`].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 900000, 100000),
  );

  const save = useMutation({
    mutationFn: () =>
      api.saveProfile({
        name: name.trim(),
        age: Number(age),
        gender: gender as "男" | "女" | "非二元",
        home: home.trim(),
        city: city.trim(),
        languages,
        interests,
        bio: bio.trim(),
        hearFrom,
        homeCountry,
        instagram: instagram.trim(),
        travelerTypes,
        destination,
        photoBase64: photo?.data ?? null,
        photoType: photo?.type ?? null,
        emoji,
        color,
      }),
    onSuccess: () => { invalidate(); setStep(11); },
    onError: (e) => setError(e instanceof Error ? e.message : "保存失败，请重试"),
  });

  // 注册后首屏的隐私快捷设置：默认从严（仅好友私信、隐藏距离），
  // 新用户在进主界面前就能当场改，不用再去设置页里找。
  const [privMsgFrom, setPrivMsgFrom] = useState<"everyone" | "friends">("friends");
  const [privHideDistance, setPrivHideDistance] = useState(true);
  const [privHideGender, setPrivHideGender] = useState(false);
  const savePrivacy = useMutation({
    mutationFn: () =>
      api.updateSettings({
        messageFrom: privMsgFrom,
        hideDistance: privHideDistance,
        hideGender: privHideGender,
      }),
    onSuccess: () => { invalidate(); next(); },
    onError: (e) => setError(e instanceof Error ? e.message : "隐私设置没存上，可以先跳过，之后在「我 → 设置」里改"),
  });

  const next = () => { setError(""); setStep((s) => Math.min(14, s + 1)); };
  const head = (title: string, sub?: string) => (
    <>
      <div className="pt-2 text-center"><MofangLogo size={36} /></div>
      <h2 className="mt-6 text-3xl font-black leading-snug text-[var(--text)]">{title}</h2>
      {sub && <p className="mt-2 text-base text-[var(--dim)]">{sub}</p>}
    </>
  );
  const foot = (label: string, onClick: () => void, disabled = false, skipLabel?: string) => (
    <div className="mt-auto pb-8 pt-8">
      <PinkButton onClick={onClick} disabled={disabled}>{label}</PinkButton>
      {skipLabel && (
        <button type="button" onClick={next}
          className="mt-2 w-full py-2 text-center font-extrabold text-[var(--dim)]">
          {skipLabel}
        </button>
      )}
    </div>
  );
  // 目的地城市去重：纽约/纽约市/New York/法拉盛是同一个，只留一个「纽约」
  // （CITY_COORDS 里的别名保留给坐标查找，不进目的地列表；搜别名也只出纽约）
  const destCities = [...new Set([...Object.keys(CITY_COORDS), "丹佛", "拉斯维加斯", "火奴鲁鲁", "安克雷奇", "盐湖城", "凤凰城", "圣路易斯", "纳什维尔", "奥斯汀", "波特兰"])]
    .filter((c) => !["纽约市", "New York", "法拉盛"].includes(c))
    .filter((c) => {
      const q = destQuery.trim().toLowerCase();
      if (!q) return true;
      if (c.toLowerCase().includes(q)) return true;
      return c === "纽约" && ["纽约市", "new york", "法拉盛", "flushing"].some((a) => a.includes(q) || q.includes(a));
    })
    .slice(0, 8);

  return (
    <div className="mx-auto flex h-dvh-safe w-full max-w-[430px] flex-col overflow-y-auto px-6 pb-safe pt-safe">
      {step > 0 && step <= 10 && (
        <div className="flex items-center justify-between pt-5">
          <button type="button" aria-label="上一步" className="text-2xl text-[var(--text)]"
            onClick={() => setStep(step - 1)}>←</button>
          <div className="flex gap-1" aria-hidden>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
              <span key={i} className="h-1.5 w-4 rounded-full"
                style={{ background: i <= step ? "var(--accent)" : "var(--border)" }} />
            ))}
          </div>
          <span className="w-8" />
        </div>
      )}

      {step === 0 && (
        <>
          <div className="pt-8 text-center">
            <MofangLogo size={64} />
          </div>
          <h1 className="mt-5 text-center text-4xl font-black leading-snug text-[var(--text)]">
            欢迎来到
            <br />
            磨坊
          </h1>
          <p className="mt-3 text-center text-base font-bold text-[var(--dim)]">
            找同城户外搭子，一起登山、徒步、露营、滑雪
          </p>
          <div className="mt-8 space-y-3">
            <button type="button" onClick={next}
              className="w-full rounded-full py-4 text-lg font-extrabold text-white shadow"
              style={{ background: "var(--accent)" }}>
              开始注册
            </button>
          </div>
          <p className="mt-4 text-center text-sm font-bold text-[var(--dim)]">
            你已经通过 Muse 登录了，不用再填邮箱和密码，点上面开始建档就行
          </p>
          <p className="mt-2 text-center text-sm font-bold" style={{ color: "var(--accent)" }}>
            磨坊只对 16 岁以上开放
          </p>
          <p className="mt-2 text-center text-sm leading-relaxed text-[var(--dim)]">
            🔒 隐私默认从严：只有好友能给你发私信，距离默认隐藏。
            注册完会让你当场确认一遍，之后也可以在「我 → 设置」里改。
          </p>
          <p className="mt-3 pb-8 text-center text-sm leading-relaxed text-[var(--dim)]">
            继续即同意
            <button type="button" className="font-bold underline" style={{ color: "var(--accent)" }}
              onClick={() => setLegal(legal === "privacy" ? "" : "privacy")}>隐私政策</button>
            和
            <button type="button" className="font-bold underline" style={{ color: "var(--accent)" }}
              onClick={() => setLegal(legal === "terms" ? "" : "terms")}>服务条款</button>
          </p>
          {legal && (
            <p className="mb-8 rounded-[var(--radius)] bg-[var(--surface)] p-4 text-sm leading-relaxed text-[var(--dim)]">
              {legal === "privacy"
                ? "隐私政策：你的资料只用于帮你找搭子、参加活动和聊天。定位只在你允许后使用，用途是在地图上显示你自己、帮你找附近搭子和活动、把集合地点填到活动里；精确位置只在你自己的设备上显示，不会存到服务器，你可以随时关掉定位或开启隐身。你可以随时修改资料，也可以在个人页和活动卡上举报、拉黑其他用户，拉黑后双方互不可见。"
                : "服务条款：请友善待人，参加户外活动请量力而行、注意安全。发现违规内容或用户，请用个人页和活动卡上的举报、拉黑功能；违规内容会被移除，严重违规会被封禁。"}
            </p>
          )}
        </>
      )}

      {step === 1 && (
        <>
          {head("你是怎么知道我们的？", "帮我们了解一下你是怎么找到这个 App 的")}
          <div className="mt-6 space-y-2.5">
            {HEAR_OPTIONS.map((o) => (
              <OptionRow key={o.name} icon={o.icon} name={o.name}
                on={hearFrom === o.name} onClick={() => setHearFrom(o.name)} />
            ))}
          </div>
          {foot("下一步", next, !hearFrom, "跳过")}
        </>
      )}

      {step === 2 && (
        <>
          {head("你的性别？", "用于你的个人资料")}
          <div className="mt-6 space-y-2.5">
            {[{ icon: "♂️", name: "男" }, { icon: "♀️", name: "女" }, { icon: "○", name: "非二元" }].map((o) => (
              <OptionRow key={o.name} icon={o.icon} name={o.name}
                on={gender === o.name} onClick={() => setGender(o.name)} />
            ))}
          </div>
          {foot("下一步", next, !gender)}
        </>
      )}

      {step === 3 && (
        <>
          {head("你的家乡国家？", "国旗会显示在你的个人资料上")}
          <label className="sr-only" htmlFor="reg-country">选择你的家乡国家</label>
          <select id="reg-country" value={homeCountry} onChange={(e) => setHomeCountry(e.target.value)}
            className={`${inputCls} mt-6 rounded-full py-4 text-lg font-bold`}>
            <option value="">选择你的国家</option>
            {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {homeCountry && (
            <p className="mt-4 text-center text-5xl" aria-hidden>{homeCountry.split(" ")[0]}</p>
          )}
          {foot("下一步", next, !homeCountry, "跳过")}
        </>
      )}

      {step === 4 && (
        <>
          {head("你的 Instagram？", "帮助其他搭子确认你是真人（选填）")}
          <label className="sr-only" htmlFor="reg-ig">Instagram 用户名</label>
          <input id="reg-ig" {...FIELDS.saveProfile.instagram} className={`${inputCls} mt-6 rounded-full py-4`} value={instagram}
            onChange={(e) => setInstagram(e.target.value)}
            placeholder="Instagram 用户名（不用加 @）" autoComplete="off" />
          {foot(instagram.trim() ? "下一步" : "跳过", next)}
        </>
      )}

      {step === 5 && (
        <>
          {head("关于我", "加入时先选好，最多选 2 个；关于我、户外运动、兴趣总共最多选 10 个")}
          <div className="mt-6 space-y-2.5">
            {TRAVELER_TYPES.map((o) => (
              <OptionRow key={o.name} icon={o.icon} name={o.name} desc={o.desc}
                on={travelerTypes.includes(o.name)}
                onClick={() =>
                  setTravelerTypes((prev) =>
                    prev.includes(o.name)
                      ? prev.filter((x) => x !== o.name)
                      : prev.length >= 2 ? prev : [...prev, o.name],
                  )
                } />
            ))}
          </div>
          {travelerTypes.length >= 2 && (
            <p className="mt-3 text-center text-sm font-bold text-[var(--dim)]">最多选 2 个，先取消一个再换</p>
          )}
          {foot("下一步", next, travelerTypes.length === 0, "跳过")}
        </>
      )}

      {step === 6 && (
        <>
          {head("你要去哪里？", "添加你的下一个目的地，那里的搭子就能找到你")}
          <label className="sr-only" htmlFor="reg-dest">搜索城市</label>
          <input id="reg-dest" {...FIELDS.saveProfile.destination} className={`${inputCls} mt-6`} value={destQuery}
            onChange={(e) => setDestQuery(e.target.value)} placeholder="🔍 搜索城市…" />
          {destination && (
            <p className="mt-4">
              <span className="inline-flex items-center gap-2 rounded-full px-4 py-2 font-extrabold text-white"
                style={{ background: "var(--accent)" }}>
                📍 {destination}
                <button type="button" aria-label="移除目的地" onClick={() => setDestination("")}>✕</button>
              </span>
            </p>
          )}
          <div className="mt-4 space-y-2.5">
            {destCities.map((c) => (
              <OptionRow key={c} icon="📍" name={c} on={destination === c}
                onClick={() => setDestination(c)} />
            ))}
            {destQuery.trim() && !destCities.includes(destQuery.trim()) && (
              <OptionRow icon="➕" name={`添加「${destQuery.trim()}」`}
                on={destination === destQuery.trim()}
                onClick={() => setDestination(destQuery.trim())} />
            )}
          </div>
          {foot(destination ? "下一步" : "稍后再加", next)}
        </>
      )}

      {step === 7 && (
        <>
          {head("介绍一下自己", "一句话简介，帮助搭子认识你（选填）")}
          <label className="sr-only" htmlFor="reg-bio">个人简介</label>
          <textarea id="reg-bio" {...FIELDS.saveProfile.bio} className={`${inputCls} mt-6`} rows={4} value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="比如：每周爬一次山，爬完最爱找家面馆大吃一顿…" />
          <p className="mt-1.5 text-right text-sm text-[var(--dim)]">{bio.length}/200</p>
          {foot(bio.trim() ? "下一步" : "跳过", next)}
        </>
      )}

      {step === 8 && (
        <>
          {head("你是谁，现在在哪？", "昵称和所在城市必填，这样才能找到同城搭子")}
          <div className="mt-6 space-y-5">
            <div>
              <label className={labelCls} htmlFor="reg-name">昵称</label>
              <input id="reg-name" {...FIELDS.saveProfile.name} className={inputCls} value={name}
                onChange={(e) => setName(e.target.value)} placeholder="你的名字" />
            </div>
            <div>
              <label className={labelCls} htmlFor="reg-city">现在所在的城市</label>
              <input id="reg-city" {...FIELDS.saveProfile.city} className={inputCls} value={city}
                onChange={(e) => setCity(e.target.value)} placeholder="比如：纽约·法拉盛（填到区，不要填邮编和详细地址）" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls} htmlFor="reg-age">年龄（必填，16 岁以上）</label>
                <input id="reg-age" {...FIELDS.saveProfile.age} className={inputCls} value={age}
                  onChange={(e) => setAge(e.target.value)} placeholder="30" />
              </div>
              <div>
                <label className={labelCls} htmlFor="reg-home">你来自哪里（可选）</label>
                <input id="reg-home" {...FIELDS.saveProfile.home} className={inputCls} value={home}
                  onChange={(e) => setHome(e.target.value)} placeholder="比如：福建福州" />
              </div>
            </div>
          </div>
          {error && <p role="alert" className="mt-4 font-semibold text-red-500">{error}</p>}
          {foot("下一步", () => {
            if (!name.trim()) return setError("请填你的昵称");
            if (city.trim().length < 2 || !/[\u4e00-\u9fa5A-Za-z]/.test(city.trim())) {
              return setError("请填你现在所在的城市，比如：纽约·法拉盛，这样才能找到同城搭子");
            }
            if (/\d{4,}/.test(city.trim()) || /^\d+\s/.test(city.trim())) {
              return setError("城市填到区就行，不要填邮编和详细地址，这样更安全");
            }
            const ageNum = Number(age);
            if (!age.trim() || !Number.isInteger(ageNum) || ageNum < 16 || ageNum > 99) {
              return setError("请填真实年龄，磨坊只对 16 岁以上开放");
            }
            next();
          })}
        </>
      )}

      {step === 9 && (
        <>
          {head("户外运动与兴趣", "户外运动最多选 5 个、兴趣最多选 5 个，加上关于我总共最多 10 个；注册后就不能再添加了")}
          {(() => {
            const sportPicked = interests.filter((i) => SPORT_KEYS.includes(normalizeCat(i)));
            const interestPicked = interests.filter((i) => !SPORT_KEYS.includes(normalizeCat(i)));
            const total = travelerTypes.length + interests.length;
            const toggle = (name: string, groupCount: number) =>
              setInterests((prev) =>
                prev.includes(name)
                  ? prev.filter((x) => x !== name)
                  : groupCount >= 5 || total >= 10 ? prev : [...prev, name],
              );
            const chip = (name: string, groupCount: number) => {
              const on = interests.includes(name);
              return (
                <button key={name} type="button" aria-pressed={on} aria-label={`${SPORT_KEYS.includes(name) ? "户外运动" : "兴趣"} ${name}`}
                  onClick={() => toggle(name, groupCount)}
                  className="flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-3 text-left font-extrabold text-[var(--text)] shadow-sm"
                  style={{ outline: on ? "2.5px solid var(--accent)" : "1.5px solid var(--border)" }}>
                  <CatGlyph catKey={name} icon={catIcon(name)} size={22} />
                  <span className="min-w-0 flex-1 truncate">{name}</span>
                  {on && <span aria-hidden style={{ color: "var(--accent)" }}>✓</span>}
                </button>
              );
            };
            return (
              <>
                <p className="mt-3 text-sm font-extrabold" style={{ color: "var(--accent)" }}>
                  总共已选 {total}/10（关于我 {travelerTypes.length} · 户外运动 {sportPicked.length}/5 · 兴趣 {interestPicked.length}/5）
                  {total >= 10 && <span className="ml-2 font-bold text-[var(--dim)]">总共最多 10 个，先取消一个再换</span>}
                </p>
                <p className="mt-5 text-sm font-black tracking-widest text-[var(--dim)]">户外运动</p>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  {SPORT_KEYS.map((name) => chip(name, sportPicked.length))}
                </div>
                <p className="mt-6 text-sm font-black tracking-widest text-[var(--dim)]">兴趣</p>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  {[...new Set(INTERESTS.map(normalizeCat))]
                    .filter((name) => !SPORT_KEYS.includes(name))
                    .map((name) => chip(name, interestPicked.length))}
                </div>
              </>
            );
          })()}
          <div className="mt-7">
            <span className={labelCls}>语言</span>
            <Chips options={LANGUAGES} value={languages} onToggle={setLanguages} />
          </div>
          {interests.length === 0 && (
            <p className="mt-3 text-center text-sm font-bold text-[var(--dim)]">至少选 1 个，帮你匹配搭子</p>
          )}
          {languages.length === 0 && (
            <p className="mt-1 text-center text-sm font-bold text-[var(--dim)]">至少选 1 种语言</p>
          )}
          {foot("下一步", next, interests.length === 0 || languages.length === 0)}
        </>
      )}

      {step === 10 && (
        <>
          {head("添加头像照片", "让搭子认出你，照片里脸要看得清（选填）")}
          <input ref={photoRef} type="file" accept="image/*" className="hidden"
            aria-label="选择头像照片"
            onChange={(e) => void pickAvatar(e.target.files?.[0])} />
          <button type="button" aria-label="点按添加头像照片"
            onClick={() => photoRef.current?.click()}
            className="mx-auto mt-8 flex aspect-square w-[min(64vw,260px)] flex-col items-center justify-center gap-2 overflow-hidden rounded-full bg-[var(--surface)] shadow-sm"
            style={{ border: "1.5px solid var(--border)" }}>
            {photo ? (
              <img src={photo.preview} alt="头像照片预览" className="h-full w-full object-cover" />
            ) : (
              <>
                <span className="text-6xl" aria-hidden>📷</span>
                <span className="text-lg font-extrabold text-[var(--text)]">点按添加照片</span>
              </>
            )}
          </button>
          {photo && (
            <button type="button" onClick={() => setPhoto(null)}
              className="mx-auto mt-3 block rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-bold text-red-500">
              移除照片
            </button>
          )}
          <p className="mt-5 text-center text-sm text-[var(--dim)]">
            💡 小提示：如果上传失败，试试在 WiFi 和手机流量之间切换。不加照片也可以用下面的头像
          </p>
          <div className="mt-4 flex items-center justify-center gap-4">
            <Avatar p={{ emoji, color, name }} size={64} />
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <button key={c} type="button" aria-label={`头像底色 ${c}`}
                  onClick={() => setColor(c)} className="h-9 w-9 rounded-full"
                  style={{ background: c, outline: color === c ? "3px solid var(--text)" : "none", outlineOffset: 2 }} />
              ))}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {AVATARS.map((e) => (
              <button key={e} type="button" aria-label={`头像 ${e}`} aria-pressed={emoji === e}
                onClick={() => setEmoji(e)}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface)] text-2xl"
                style={{ outline: emoji === e ? "3px solid var(--accent)" : "1.5px solid var(--border)" }}>
                {e}
              </button>
            ))}
          </div>
          {error && <p role="alert" className="mt-4 font-semibold text-red-500">{error}</p>}
          {foot(save.isPending ? "创建中…" : "创建账号 🎉", () => save.mutate(), save.isPending)}
        </>
      )}

      {step === 11 && (
        <>
          <div className="mt-4 rounded-[28px] bg-[var(--surface)] p-6 text-center shadow-sm"
            style={{ border: "2px dashed var(--border)" }}>
            <p className="text-sm font-black tracking-[0.35em] text-[var(--dim)]">磨坊</p>
            <div className="relative mx-auto mt-5 w-fit">
              {photo ? (
                <img src={photo.preview} alt="我的头像" className="h-32 w-32 rounded-full object-cover" />
              ) : (
                <Avatar p={{ emoji, color, name }} size={128} />
              )}
              {homeCountry && (
                <span className="absolute -bottom-1 -left-2 text-4xl" aria-hidden>
                  {homeCountry.split(" ")[0]}
                </span>
              )}
            </div>
            <h2 className="mt-4 text-3xl font-black text-[var(--text)]">
              {name}{age ? `，${age}` : ""}
            </h2>
            <div className="mx-auto mt-4 w-fit -rotate-6 rounded-xl px-5 py-2"
              style={{ border: "3px solid var(--accent)", color: "var(--accent)" }}>
              <span className="block text-2xl font-black tracking-widest">已通过 ✓</span>
              <span className="block text-xs font-bold">{todayLabel}</span>
            </div>
            {travelerTypes.length > 0 && (
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {travelerTypes.map((t) => (
                  <span key={t} className="rounded-full bg-[var(--bg)] px-4 py-1.5 font-extrabold text-[var(--text)]">
                    {TRAVELER_TYPES.find((x) => x.name === t)?.icon ?? "🎒"} {t}
                  </span>
                ))}
              </div>
            )}
            <div className="mt-6 flex items-center justify-between border-t border-dashed border-[var(--border)] pt-4 text-sm font-bold text-[var(--dim)]">
              <span>发卡日期：{todayLabel}</span>
              <span>编号 NO. {memberNo}</span>
            </div>
          </div>
          <h2 className="mt-7 text-center text-3xl font-black text-[var(--text)]">资料创建成功 🎉</h2>
          <p className="mt-2 text-center text-base text-[var(--dim)]">
            都准备好了，再完成最后几个小步骤
          </p>
          {foot("继续", next)}
        </>
      )}

      {step === 12 && (
        <>
          <div className="pt-2 text-center"><MofangLogo size={36} /></div>
          <h2 className="mt-6 text-3xl font-black leading-snug text-[var(--text)]">先把隐私设好</h2>
          <p className="mt-2 text-base text-[var(--dim)]">
            默认已经从严了：只有好友能私信你、别人看不到你的距离。现在就能改，之后在「我 → 设置」里随时能再改。
          </p>
          <div className="mt-7">
            <span className={labelCls}>谁可以给我发私信</span>
            <div className="mt-2 space-y-2.5">
              <OptionRow icon="👥" name="仅好友" desc="互关成为好友后才能私信（推荐）"
                on={privMsgFrom === "friends"} onClick={() => setPrivMsgFrom("friends")} />
              <OptionRow icon="🌍" name="所有人" desc="任何搭子都能直接私信你"
                on={privMsgFrom === "everyone"} onClick={() => setPrivMsgFrom("everyone")} />
            </div>
          </div>
          <div className="mt-5 space-y-3">
            {([
              ["📍", "隐藏我的距离", "别人看不到你离他多远", privHideDistance, setPrivHideDistance],
              ["🚻", "隐藏我的性别", "个人资料里不显示性别", privHideGender, setPrivHideGender],
            ] as const).map(([icon, label, sub, on, setOn]) => (
              <div key={label} className="flex items-center gap-3 rounded-2xl bg-[var(--surface)] px-4 py-3.5 shadow-sm">
                <span className="w-7 text-center text-xl" aria-hidden>{icon}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold text-[var(--text)]">{label}</span>
                  <span className="block text-xs font-semibold text-[var(--dim)]">{sub}</span>
                </span>
                <button type="button" role="switch" aria-checked={on} aria-label={`${label}开关`}
                  onClick={() => setOn(!on)}
                  className="relative h-8 w-14 shrink-0 rounded-full transition-colors"
                  style={{ background: on ? "var(--accent)" : "var(--border)" }}>
                  <span className="absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all"
                    style={{ left: on ? "1.75rem" : "0.25rem" }} />
                </button>
              </div>
            ))}
          </div>
          {error && <p role="alert" className="mt-4 font-semibold text-red-500">{error}</p>}
          <div className="mt-auto pb-8 pt-8">
            <PinkButton onClick={() => savePrivacy.mutate()} disabled={savePrivacy.isPending}>
              {savePrivacy.isPending ? "保存中…" : "保存并继续"}
            </PinkButton>
            <button type="button" onClick={next}
              className="mt-2 w-full py-2 text-center font-extrabold text-[var(--dim)]">
              先跳过（用上面的默认）
            </button>
          </div>
        </>
      )}

      {step === 13 && (
        <>
          <div className="pt-2 text-center"><MofangLogo size={36} /></div>
          <div className="mx-auto mt-8 flex h-28 w-28 items-center justify-center rounded-full text-6xl"
            style={{ background: "rgba(255,77,109,.14)" }} aria-hidden>
            🔔
          </div>
          <h2 className="mt-6 text-3xl font-black text-[var(--text)]">开启通知</h2>
          <p className="mt-2 text-base text-[var(--dim)]">伙伴想约你或给你发消息时，第一时间知道</p>
          <div className="mt-8 space-y-6">
            <div className="flex gap-3.5">
              <span className="text-2xl" aria-hidden>👥</span>
              <span>
                <span className="block text-lg font-extrabold text-[var(--text)]">不错过伙伴邀约</span>
                <span className="block text-[var(--dim)]">搭子想约你见面或给你发消息时通知你</span>
              </span>
            </div>
            <div className="flex gap-3.5">
              <span className="text-2xl" aria-hidden>📍</span>
              <span>
                <span className="block text-lg font-extrabold text-[var(--text)]">附近活动实时更新</span>
                <span className="block text-[var(--dim)]">附近有新活动、活动有变化时及时告诉你</span>
              </span>
            </div>
          </div>
          <div className="mt-auto pb-8 pt-8">
            <PinkButton onClick={() => {
              try {
                if ("Notification" in window && Notification.permission === "default") {
                  void Notification.requestPermission().catch(() => undefined);
                }
              } catch { /* 设备不支持就跳过 */ }
              next();
            }}>继续</PinkButton>
            <button type="button" onClick={next}
              className="mt-2 w-full py-2 text-center font-extrabold text-[var(--dim)]">
              先跳过
            </button>
            <p className="mt-2 text-center text-sm italic text-[var(--dim)]">
              你可以随时在设备设置里修改通知设置
            </p>
          </div>
        </>
      )}

      {step === 14 && (
        <>
          <div className="pt-2 text-center"><MofangLogo size={36} /></div>
          <div className="relative mx-auto mt-8 aspect-square w-[min(72vw,300px)] shrink-0">
            <div className="absolute left-1/2 top-1/2 flex aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full text-white"
              style={{ background: "var(--accent)", boxShadow: "0 0 0 10px rgba(255,77,109,.18)" }}>
              <span className="text-4xl" aria-hidden>⛰️</span>
              <span className="mt-1 text-lg font-black">一起出发</span>
            </div>
            {[
              { e: "🧗", c: "#FF8A3D", b: "🍜", x: 50, y: 2 },
              { e: "🏄", c: "#3B82F6", b: "🎣", x: 88, y: 16 },
              { e: "🎿", c: "#8B5CF6", b: "🍜", x: 96, y: 52 },
              { e: "🏃", c: "#22C55E", b: "☕", x: 80, y: 86 },
              { e: "🏕️", c: "#14B8A6", b: "🍜", x: 46, y: 96 },
              { e: "🛻", c: "#FFC53D", b: "🥾", x: 12, y: 82 },
              { e: "🎣", c: "#EC4899", b: "🍜", x: 3, y: 46 },
              { e: "🥾", c: "#FF4D6D", b: "☕", x: 14, y: 12 },
            ].map((r, i) => (
              <span key={i} aria-hidden
                className="absolute flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-[var(--bg)] text-3xl shadow-md"
                style={{ left: `${r.x}%`, top: `${r.y}%`, background: r.c }}>
                {r.e}
                <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm shadow">
                  {r.b}
                </span>
              </span>
            ))}
          </div>
          <h2 className="mt-7 text-center text-3xl font-black leading-snug text-[var(--text)]">
            兴趣相投的伙伴
            <br />
            在等你一起出发 :)
          </h2>
          <p className="mt-3 text-center text-base text-[var(--dim)]">把资料完善好，就能开始找搭子了</p>
          {foot("进入导航", onDone)}
        </>
      )}
    </div>
  );
}

function ProfileForm({
  initial, onDone, onCancel,
}: {
  initial: Profile | null;
  onDone: () => void;
  onCancel?: () => void;
}) {
  const invalidate = useInvalidate();
  const [step, setStep] = useState(0);
  const [name, setName] = useState(initial?.name ?? "");
  const [age, setAge] = useState(initial?.age ? String(initial.age) : "");
  const [gender, setGender] = useState(initial?.gender ?? "");
  const [home, setHome] = useState(initial?.home ?? "");
  const [city, setCity] = useState(initial?.city ?? "");
  const [languages, setLanguages] = useState<string[]>(initial?.languages ?? ["中文"]);
  const [interests, setInterests] = useState<string[]>(initial?.interests ?? []);
  const [bio, setBio] = useState(initial?.bio ?? "");
  const [emoji, setEmoji] = useState(initial?.emoji ?? "🧗");
  const [color, setColor] = useState(initial?.color ?? COLORS[0] ?? "#FF4D6D");
  const [error, setError] = useState("");
  // 三张头像照片：点槽位上传，点 ✕ 删除
  const [avatarPreviews, setAvatarPreviews] = useState<(string | null)[]>([
    initial?.photoUrls[0] ?? null,
    initial?.photoUrls[1] ?? null,
    initial?.photoUrls[2] ?? null,
  ]);
  const [avatarBusy, setAvatarBusy] = useState<number | null>(null);
  const avatarFileRef = useRef<HTMLInputElement>(null);
  const avatarSlotRef = useRef(1);
  const pickAvatarSlot = async (file: File | undefined) => {
    if (!file) return;
    const slot = avatarSlotRef.current;
    setAvatarBusy(slot);
    try {
      const { data, type } = await fileToJpegBase64(file);
      await api.setAvatarPhoto({ slot, photoBase64: data, photoType: type });
      setAvatarPreviews((prev) =>
        prev.map((v, i) => (i === slot - 1 ? `data:${type};base64,${data}` : v)),
      );
      invalidate();
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "这张头像没传上去，换一张试试");
    } finally {
      setAvatarBusy(null);
    }
  };
  const removeAvatarSlot = async (slot: number) => {
    setAvatarBusy(slot);
    try {
      await api.setAvatarPhoto({ slot, photoBase64: null, photoType: null });
      setAvatarPreviews((prev) => prev.map((v, i) => (i === slot - 1 ? null : v)));
      invalidate();
    } catch {
      setError("这张头像没删掉，再试一次");
    } finally {
      setAvatarBusy(null);
    }
  };

  const save = useMutation({
    mutationFn: () =>
      api.saveProfile({
        name: name.trim(),
        age: Number(age),
        gender: gender as "男" | "女" | "非二元",
        home: home.trim(),
        city: city.trim(),
        languages,
        interests,
        bio: bio.trim(),
        hearFrom: initial?.hearFrom ?? "",
        homeCountry: initial?.homeCountry ?? "",
        instagram: initial?.instagram ?? "",
        travelerTypes: initial?.travelerTypes ?? [],
        destination: initial?.destination ?? "",
        emoji,
        color,
      }),
    onSuccess: () => {
      invalidate();
      onDone();
    },
    onError: (e) => setError(e instanceof Error ? e.message : "保存失败，请重试"),
  });

  const next = () => {
    if (step === 0) {
      if (!name.trim()) return setError("请填你的昵称");
      const ageNum = Number(age);
      if (!age.trim() || !Number.isInteger(ageNum) || ageNum < 16 || ageNum > 99) {
        return setError("请填真实年龄，磨坊只对 16 岁以上开放");
      }
      if (!gender) return setError("请选择性别");
      if (city.trim().length < 2 || !/[\u4e00-\u9fa5A-Za-z]/.test(city.trim())) {
        return setError("请填你现在所在的城市，比如：纽约·法拉盛，这样才能找到同城搭子");
      }
      if (/\d{4,}/.test(city.trim()) || /^\d+\s/.test(city.trim())) {
        return setError("城市填到区就行，不要填邮编和详细地址，这样更安全");
      }
    }
    if (step === 1) {
      if (languages.length === 0) return setError("请至少选一种语言");
      if (interests.length === 0) return setError("请至少选一个兴趣，帮你匹配搭子");
    }
    setError("");
    setStep((s) => Math.min(2, s + 1));
  };

  return (
    <div className="mx-auto flex h-dvh-safe w-full max-w-[430px] flex-col overflow-y-auto px-6 pb-safe pt-safe">
      <div className="flex items-center justify-between pt-6">
        <button
          type="button"
          aria-label="上一步"
          className="text-2xl text-[var(--text)]"
          onClick={() => (step > 0 ? setStep(step - 1) : onCancel?.())}
        >
          ←
        </button>
        <div className="flex gap-1.5" aria-hidden>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-1.5 w-10 rounded-full"
              style={{ background: i <= step ? "var(--accent)" : "var(--border)" }}
            />
          ))}
        </div>
        <span className="w-8" />
      </div>

      {step === 0 && (
        <div className="mt-8 space-y-5">
          <h2 className="text-3xl font-black text-[var(--text)]">你是谁，现在在哪？</h2>
          <div>
            <label className={labelCls} htmlFor="pf-name">昵称</label>
            <input id="pf-name" {...FIELDS.saveProfile.name} className={inputCls} value={name}
              onChange={(e) => setName(e.target.value)} placeholder="你的名字" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls} htmlFor="pf-age">年龄（必填，16 岁以上）</label>
              <input id="pf-age" {...FIELDS.saveProfile.age} className={inputCls} value={age}
                onChange={(e) => setAge(e.target.value)} placeholder="30" />
            </div>
            <div>
              <span className={labelCls}>性别（必填）</span>
              <Chips options={["男", "女", "非二元"]} value={gender ? [gender] : []}
                onToggle={(v) => setGender(v[0] ?? "")} multi={false} />
            </div>
          </div>
          <div>
            <label className={labelCls} htmlFor="pf-home">你来自哪里</label>
            <input id="pf-home" {...FIELDS.saveProfile.home} className={inputCls} value={home}
              onChange={(e) => setHome(e.target.value)} placeholder="比如：福建福州" />
          </div>
          <div>
            <label className={labelCls} htmlFor="pf-city">现在所在的城市</label>
            <input id="pf-city" {...FIELDS.saveProfile.city} className={inputCls} value={city}
              onChange={(e) => setCity(e.target.value)} placeholder="比如：纽约·法拉盛（填到区，不要填邮编和详细地址）" />
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="mt-8 space-y-7">
          <h2 className="text-3xl font-black text-[var(--text)]">你会说什么，喜欢玩什么？</h2>
          <div>
            <span className={labelCls}>语言</span>
            <Chips options={LANGUAGES} value={languages} onToggle={setLanguages} />
          </div>
          <div>
            <span className={labelCls}>兴趣（多选，帮你匹配搭子）</span>
            <Chips options={INTERESTS} value={interests} onToggle={setInterests} />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="mt-8 space-y-6">
          <h2 className="text-3xl font-black text-[var(--text)]">选个头像，介绍一下自己</h2>
          <div>
            <span className={labelCls}>头像照片（可以放三张，点槽位上传）</span>
            <input ref={avatarFileRef} type="file" accept="image/*" className="hidden"
              aria-label="选择头像照片"
              onChange={(e) => {
                void pickAvatarSlot(e.target.files?.[0]);
                e.target.value = "";
              }} />
            <div className="flex gap-3">
              {[1, 2, 3].map((slot) => {
                const preview = avatarPreviews[slot - 1];
                return (
                  <span key={slot} className="relative">
                    <button type="button" disabled={avatarBusy !== null || !initial}
                      aria-label={preview ? `换第${slot}张头像照片` : `上传第${slot}张头像照片`}
                      onClick={() => {
                        avatarSlotRef.current = slot;
                        avatarFileRef.current?.click();
                      }}
                      className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-[var(--surface)] text-2xl font-black text-[var(--dim)] shadow-sm disabled:opacity-60"
                      style={{ border: "2px dashed var(--border)" }}>
                      {avatarBusy === slot ? "…" : "＋"}
                      {preview && (
                        <img key={preview} src={preview} alt={`第${slot}张头像照片`}
                          onError={(e) => { e.currentTarget.style.display = "none"; }}
                          className="absolute inset-0 h-full w-full object-cover" />
                      )}
                    </button>
                    {preview && (
                      <button type="button" disabled={avatarBusy !== null}
                        aria-label={`删除第${slot}张头像照片`}
                        onClick={() => void removeAvatarSlot(slot)}
                        className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full text-sm font-black text-white shadow disabled:opacity-60"
                        style={{ background: "#dc2626" }}>
                        ✕
                      </button>
                    )}
                  </span>
                );
              })}
            </div>
            {!initial && (
              <p className="mt-2 text-sm text-[var(--dim)]">先保存资料，之后在「我」里编辑资料就能放三张头像</p>
            )}
          </div>
          <div className="flex items-center gap-4">
            <Avatar p={{ emoji, color, name }} size={76} />
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <button key={c} type="button" aria-label={`头像底色 ${c}`}
                  onClick={() => setColor(c)}
                  className="h-9 w-9 rounded-full"
                  style={{ background: c, outline: color === c ? "3px solid var(--text)" : "none", outlineOffset: 2 }} />
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {AVATARS.map((e) => (
              <button key={e} type="button" aria-label={`头像 ${e}`} aria-pressed={emoji === e}
                onClick={() => setEmoji(e)}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--surface)] text-3xl"
                style={{ outline: emoji === e ? "3px solid var(--accent)" : "1.5px solid var(--border)" }}>
                {e}
              </button>
            ))}
          </div>
          <div>
            <label className={labelCls} htmlFor="pf-bio">一句话介绍（可选）</label>
            <textarea id="pf-bio" {...FIELDS.saveProfile.bio} className={inputCls} rows={3} value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="比如：每周爬一次山，爬完最爱找家面馆大吃一顿" />
          </div>
        </div>
      )}

      {error && <p role="alert" className="mt-4 font-semibold text-red-500">{error}</p>}
      <div className="mt-auto pb-8 pt-10">
        {step < 2 ? (
          <PinkButton onClick={next}>继续</PinkButton>
        ) : (
          <PinkButton onClick={() => save.mutate()} disabled={save.isPending}>
            {save.isPending ? "保存中…" : initial ? "保存资料" : "完成，开始找搭子"}
          </PinkButton>
        )}
      </div>
    </div>
  );
}


// ---------- 个人主页：点头像进来，地图背景 + 头像国旗 + 点亮图标 + 介绍 + 照片 ----------
// 资料页：只留我的/作品两个页签；社区删掉，活动和收藏的内容放在我的下面
// 数字全部来自真实参加过的活动和作品，没有就显示 0，不编
function ProfileOverview({ p, state, myActs, isMe, upcomingActs, pastActs, onOpenActivity }: {
  p: Profile; state: State; myActs: Activity[]; isMe: boolean;
  upcomingActs: Activity[]; pastActs: Activity[];
  onOpenActivity?: (a: Activity) => void;
}) {
  const [tab, setTab] = useState<"我的" | "作品">("我的");
  const [recapOpen, setRecapOpen] = useState(false);
  const [challengeOpen, setChallengeOpen] = useState(false);
  const [challengeJoined, setChallengeJoined] = useState(() => {
    try { return localStorage.getItem(`mofang-challenge-${p.id}`) === "1"; }
    catch { return false; }
  });
  const toggleChallenge = () => {
    const next = !challengeJoined;
    setChallengeJoined(next);
    try {
      if (next) localStorage.setItem(`mofang-challenge-${p.id}`, "1");
      else localStorage.removeItem(`mofang-challenge-${p.id}`);
    } catch { /* 忽略 */ }
  };
  const year = new Date().getFullYear();
  const thisYear = myActs.filter((a) => new Date(a.startsAt).getFullYear() === year
    && new Date(a.startsAt).getTime() < Date.now());
  const miles = thisYear.reduce((sum, a) => sum + (parseRangeMid(a.routeLength) ?? 0), 0);
  const gain = thisYear.reduce((sum, a) => sum + (parseRangeMid(a.elevation) ?? 0), 0);
  const hours = miles / 2.5 + gain / 2000;
  // 作品：自己发的都在这里——照片和攻略（以前朋友圈发的也算作品，不丢）
  const myPosts = state.posts.filter((post) => post.authorKey === p.id);
  return (
    <div className="mt-6">
      <div data-hscroll className="flex touch-pan-x gap-3 overflow-x-auto overscroll-x-contain border-b border-[var(--border)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="资料分类">
        {([ "我的", "作品"] as const).map((t) => (
          <button key={t} type="button" role="tab" aria-selected={tab === t}
            aria-label={`资料${t}`} onClick={() => setTab(t)}
            className="shrink-0 whitespace-nowrap pb-2 text-[17px] font-black"
            style={{
              color: tab === t ? "var(--text)" : "var(--dim)",
              borderBottom: tab === t ? "3px solid var(--text)" : "3px solid transparent",
            }}>
            {t}
          </button>
        ))}
      </div>

      {tab === "我的" && (
        <div className="mt-4 space-y-5">
          {/* 今年距离、爬升、户外时间 */}
          <div className="rounded-[var(--radius)] bg-[var(--surface)] p-4 shadow-sm">
            <p className="text-lg font-black text-[var(--text)]">{year} ›</p>
            <div className="mt-3 flex">
              <div className="flex-1">
                <p className="text-3xl font-black text-[var(--text)]">{miles.toFixed(1)}<span className="text-base"> 迈</span></p>
                <p className="mt-1 font-semibold text-[var(--dim)]">距离</p>
              </div>
              <div className="flex-1">
                <p className="text-3xl font-black text-[var(--text)]">{gain >= 1000 ? `${(gain / 1000).toFixed(1)}K` : Math.round(gain)}<span className="text-base"> ft</span></p>
                <p className="mt-1 font-semibold text-[var(--dim)]">爬升</p>
              </div>
              <div className="flex-1">
                <p className="text-3xl font-black text-[var(--text)]">{hours.toFixed(1)}<span className="text-base"> 小时</span></p>
                <p className="mt-1 font-semibold text-[var(--dim)]">户外时间</p>
              </div>
            </div>
            <p className="mt-3 font-semibold text-[var(--dim)]">
              🔥 今年参加了 {thisYear.length} 次活动{thisYear.length === 0 ? "，今天就出发重启连胜" : ""}
            </p>
          </div>

          {/* 年度回顾 */}
          <div className="rounded-[var(--radius)] p-4 shadow-sm" style={{ background: "#f3ede2" }}>
            <div className="flex items-center justify-between gap-3">
              <p className="font-bold text-[var(--text)]">回看你今年户外运动的足迹</p>
              <button type="button" aria-expanded={recapOpen}
                aria-label={recapOpen ? "收起年度回顾" : "查看年度回顾"}
                onClick={() => setRecapOpen(!recapOpen)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xl font-light leading-none text-white"
                style={{ background: "#1c2a1e" }}>
                {recapOpen ? "−" : "＋"}
              </button>
            </div>
            {recapOpen && (
              thisYear.length > 0 ? (
                <div className="mt-3 grid grid-cols-3 gap-2" role="list" aria-label="今年参加过的活动">
                  {thisYear.map((a) => (
                    <button key={a.id} type="button" role="listitem"
                      aria-label={`查看活动 ${a.title}`}
                      onClick={() => onOpenActivity?.(a)}
                      className="flex flex-col items-center gap-1 rounded-2xl bg-white/70 px-1.5 py-2.5 shadow-sm">
                      <CatGlyph catKey={a.category} icon={catIcon(a.category)} size={32} />
                      <span className="w-full truncate text-center text-xs font-black text-[var(--text)]">
                        {a.title}
                      </span>
                      <span className="text-[11px] font-bold text-[var(--dim)]">
                        {fmtTime(a.startsAt)}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="mt-3 flex justify-center py-2" aria-label="今年还没有参加活动">
                  <span aria-hidden className="text-4xl opacity-50">🥾</span>
                </div>
              )
            )}
          </div>

          {/* 挑战 */}
          <div>
            <div className="mt-3 rounded-[var(--radius)] bg-[var(--surface)] p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-lg font-black text-[var(--text)]">⛰️ 磨坊挑战</p>
                  <p className="text-sm font-bold text-[var(--dim)]">磨坊公开活动的挑战</p>
                  <p className="mt-1 font-semibold text-[var(--dim)]">
                    {year} 年 12 月 31 日前参加 3 次活动，完成挑战。
                    已参加 {Math.min(thisYear.length, 3)}/3 次。
                    {challengeJoined ? " 已参加挑战 ✅" : ""}
                  </p>
                </div>
                <button type="button" aria-expanded={challengeOpen}
                  aria-label={challengeOpen ? "收起挑战" : "打开挑战"}
                  onClick={() => setChallengeOpen(!challengeOpen)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xl font-light leading-none text-white"
                  style={{ background: challengeJoined ? "#1d7a3a" : "#1c2a1e" }}>
                  {challengeOpen ? "−" : "＋"}
                </button>
              </div>
              {challengeOpen && (
                <div className="mt-3 border-t border-[var(--border)] pt-3">
                  <p className="font-bold text-[var(--text)]">
                    🎯 挑战目标：{year} 年 12 月 31 日前参加 3 次磨坊公开活动
                  </p>
                  <div className="mt-2.5 h-3 overflow-hidden rounded-full bg-[var(--bg)]"
                    role="progressbar" aria-label="挑战进度"
                    aria-valuenow={Math.min(thisYear.length, 3)} aria-valuemin={0} aria-valuemax={3}>
                    <div className="h-full rounded-full transition-all"
                      style={{
                        width: `${Math.min(100, (thisYear.length / 3) * 100)}%`,
                        background: thisYear.length >= 3 ? "#1d7a3a" : "var(--accent)",
                      }} />
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-[var(--dim)]">
                    已参加 {Math.min(thisYear.length, 3)}/3 次
                    {thisYear.length >= 3 ? "，挑战完成 🎉" : `，还差 ${3 - thisYear.length} 次`}
                  </p>
                  {thisYear.length > 0 && (
                    <div className="mt-2.5 space-y-2">
                      {thisYear.map((a) => (
                        <ProfileActRow key={a.id} a={a} past onOpenActivity={onOpenActivity} />
                      ))}
                    </div>
                  )}
                  <button type="button" aria-pressed={challengeJoined}
                    aria-label={challengeJoined ? "退出挑战" : "参加挑战"}
                    onClick={toggleChallenge}
                    className="mt-3 w-full rounded-full py-3 font-black text-white"
                    style={{ background: challengeJoined ? "#1d7a3a" : "var(--accent)" }}>
                    {challengeJoined ? "✅ 已参加挑战（点一下退出）" : "参加挑战"}
                  </button>
                </div>
              )}
            </div>
          </div>

        <div>
          <div className="mt-3 space-y-3">
          <div className="pt-2">
          <p className="text-sm font-black tracking-wide text-[var(--dim)]">即将参加</p>
          <div className="mt-2 space-y-2">
            {upcomingActs.length > 0
              ? upcomingActs.map((a) => (
                <ProfileActRow key={a.id} a={a} past={false} onOpenActivity={onOpenActivity} />
              ))
              : <p className="text-[var(--dim)]">暂时没有即将参加的活动</p>}
          </div>
          <p className="mt-5 text-sm font-black tracking-wide text-[var(--dim)]">参加过</p>
          <div className="mt-2 space-y-2">
            {pastActs.length > 0
              ? pastActs.map((a) => (
                <ProfileActRow key={a.id} a={a} past onOpenActivity={onOpenActivity} />
              ))
              : <p className="text-[var(--dim)]">还没有参加过的活动</p>}
          </div>
          </div>
        </div>
          </div>
        <div>
          {/* 收藏：公园印章、记录本 */}
          <div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-[var(--radius)] bg-[var(--surface)] p-4 shadow-sm">
                <p className="font-black text-[var(--text)]">公园印章 ›</p>
                <p className="mt-3 text-4xl" aria-hidden>🏞️</p>
                <p className="mt-2 font-semibold text-[var(--dim)]">
                  {NATIONAL_PARKS.filter((c) => p.stamps.some((st) => st.includes(c.name))).length} / {NATIONAL_PARKS.length} 个国家公园
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--dim)]">
                  国家公园、州立公园、各州景点，每个都有自己的印章
                </p>
              </div>
              <div className="rounded-[var(--radius)] bg-[var(--surface)] p-4 shadow-sm">
                <p className="font-black text-[var(--text)]">记录本 ›</p>
                <p className="mt-3 text-4xl" aria-hidden>🌿</p>
                <p className="mt-2 font-semibold text-[var(--dim)]">
                  记录沿途的植物和昆虫，已记 {p.uploadedPhotoCount} 张照片
                </p>
              </div>
            </div>
          </div>
        </div>

        </div>
      )}

      {tab === "作品" && (
        <WorksTab p={p} posts={myPosts} isMe={isMe} me={state.me} people={state.people} />
      )}

    </div>
  );
}

// 个人页活动一行：图标、标题、时间人数，点开看活动
function ProfileActRow({ a, past, onOpenActivity }: {
  a: Activity; past: boolean; onOpenActivity?: (a: Activity) => void;
}) {
  const inner = (<>
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--bg)] text-2xl" aria-hidden>
      {catIcon(a.category)}
    </span>
    <span className="min-w-0 flex-1">
      <span className="block truncate font-extrabold text-[var(--text)]">{a.title}</span>
      <span className="block text-sm font-semibold" style={{ color: "var(--accent)" }}>
        🗓️ {fmtTime(a.startsAt)} · {a.memberKeys.length} 人{past ? "参加过" : "一起去"}
      </span>
    </span>
    {onOpenActivity && <span className="text-xl text-[var(--dim)]" aria-hidden>›</span>}
  </>);
  return onOpenActivity ? (
    <button type="button" aria-label={`查看活动 ${a.title}`}
      onClick={() => onOpenActivity(a)}
      className="flex w-full items-center gap-3 rounded-2xl bg-[var(--surface)] p-3.5 text-left shadow-sm">
      {inner}
    </button>
  ) : (
    <div className="flex w-full items-center gap-3 rounded-2xl bg-[var(--surface)] p-3.5 text-left shadow-sm">
      {inner}
    </div>
  );
}

// 作品：个人页作品页签（朋友圈已删，改为作品）。自己页里可以发照片，
// 也可以发攻略（攻略带分类、地点和三项评分，探索里也能看到）；视频暂时不要。
// 作品列表和探索卡片一样：以图片为主，图在上面占主要位置，
// 文字简洁地压在图上，点开才看完整内容，不再是长文字卡片。
function WorksTab({ p, posts, isMe, me, people }: {
  p: Profile; posts: Post[]; isMe: boolean; me: Profile | null; people: Profile[];
}) {
  const invalidate = useInvalidate();
  const [kind] = useState<"照片" | "攻略">("照片");
  // 作品发布只留一个加号：点加号选发照片还是发攻略，再打开表单
  const [composing, setComposing] = useState(false);
  const [text, setText] = useState("");
  const [category, setCategory] = useState("登山");
  const [photos, setPhotos] = useState<{ data: string; type: string; preview: string }[]>([]);
  const [ratings, setRatings] = useState({ scenery: 0, fitness: 0, adventure: 0, danger: 0 });
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const create = useMutation({
    mutationFn: () => api.createPost({
      text: text.trim(),
      place: kind === "攻略" ? placeFromText(text) : "",
      category: kind === "攻略" ? category : "作品",
      imageBase64: photos[0]?.data ?? null,
      imageType: photos[0]?.type ?? null,
      images: photos.map((ph) => ({ imageBase64: ph.data, imageType: ph.type })),
      sceneryRating: kind === "攻略" ? ratings.scenery : 0,
      fitnessRating: kind === "攻略" ? ratings.fitness : 0,
      adventureRating: kind === "攻略" ? ratings.adventure : 0,
      dangerRating: kind === "攻略" ? ratings.danger : 0,
    }),
    onSuccess: () => {
      invalidate();
      setText(""); setPhotos([]);
      setRatings({ scenery: 0, fitness: 0, adventure: 0, danger: 0 }); setError("");
      setComposing(false);
    },
    onError: (e) => setError(e instanceof Error ? e.message : "发布失败"),
  });
  const pickPhoto = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    try {
      const picked: { data: string; type: string; preview: string }[] = [];
      for (const file of Array.from(files).slice(0, 9)) {
        const { data, type } = await fileToJpegBase64(file);
        picked.push({ data, type, preview: `data:${type};base64,${data}` });
      }
      setPhotos((prev) => [...prev, ...picked].slice(0, 9));
    } catch (e) {
      setError(e instanceof Error ? e.message : "这张照片读不出来，换一张试试");
    }
  };
  const ordered = [...posts.filter((x) => x.pinned), ...posts.filter((x) => !x.pinned)];
  const workKind = (post: Post) =>
    (post.category === "作品" || post.category === "朋友圈") ? "照片" : `攻略 · ${postSport(post)}`;
  return (
    <div className="mt-4">
      {isMe && composing && (
        <div className="mt-3 rounded-[var(--radius)] bg-[var(--surface)] p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="font-black text-[var(--text)]">{kind === "攻略" ? "🧭 攻略" : "📷 照片"}</p>
            <button type="button" aria-label="关闭发布" onClick={() => setComposing(false)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg)] font-black text-[var(--dim)]">
              ✕
            </button>
          </div>
          {kind === "攻略" && (
            <div className="mt-3 space-y-3">
              <div>
                <span className={labelCls}>攻略分类</span>
                <Chips options={POST_CATEGORIES} value={[category]}
                  onToggle={(v) => setCategory(v[0] ?? "登山")} multi={false} />
              </div>
            </div>
          )}
          <label className="sr-only" htmlFor="work-text">作品文字</label>
          <textarea id="work-text" {...FIELDS.createPost.text} value={text}
            onChange={(e) => setText(e.target.value)} rows={3}
            placeholder={kind === "攻略" ? "地点和分享内容写一起，第一行写地点和州，比如：熊山州立公园, NY\n再写这条路线怎么走、要注意什么…" : "这一刻的想法…"}
            className="mt-3 w-full resize-none bg-transparent text-base text-[var(--text)] outline-none placeholder:text-[var(--dim)]" />
          <input ref={fileRef} type="file" accept="image/*" multiple className="hidden"
            aria-label="选择作品照片（最多9张）"
            onChange={(e) => { void pickPhoto(e.target.files); e.target.value = ""; }} />
          <>
              {photos.length > 0 && (
                <div className="mt-2 grid max-w-[19rem] grid-cols-3 gap-1">
                  {photos.map((ph, i) => (
                    <span key={i} className="relative">
                      <img src={ph.preview} alt={`待发布的作品照片 ${i + 1}`}
                        className="aspect-square w-full object-cover" />
                      <button type="button" aria-label={`移除第 ${i + 1} 张照片`}
                        onClick={() => setPhotos(photos.filter((_, j) => j !== i))}
                        className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/55 text-xs font-black text-white">
                        ✕
                      </button>
                    </span>
                  ))}
                  {photos.length < 9 && (
                    <button type="button" onClick={() => fileRef.current?.click()}
                      aria-label="再添加照片"
                      className="flex aspect-square items-center justify-center bg-[var(--bg)] text-3xl font-light text-[var(--dim)]">
                      ＋
                    </button>
                  )}
                </div>
              )}
              {photos.length === 0 && (
                <div className="mt-2 flex justify-center">
                  <button type="button" onClick={() => fileRef.current?.click()}
                    aria-label="添加作品照片"
                    className="flex h-24 w-24 items-center justify-center rounded-2xl bg-[var(--bg)] text-5xl font-light text-[var(--dim)]">
                    ＋
                  </button>
                </div>
              )}
            </>
          {kind === "攻略" && (
            <div className="mt-3 space-y-1.5 rounded-[var(--radius)] bg-[var(--bg)] p-3">
              {([
                ["scenery", "风景指数"],
                ["fitness", "体力指数"],
                ["adventure", "探险指数"],
                ["danger", "危险系数"],
              ] as const).map(([k, label]) => (
                <div key={k} className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[var(--text)]">{label}</span>
                  <span className="flex gap-1" role="group" aria-label={`${label}评分`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} type="button" aria-label={`${label} ${n} 星`}
                        aria-pressed={ratings[k] === n}
                        onClick={() => setRatings({ ...ratings, [k]: ratings[k] === n ? 0 : n })}
                        className="text-2xl leading-none"
                        style={{ color: ratings[k] >= n ? "#F59E0B" : "var(--border)" }}>
                        ★
                      </button>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          )}
          {error && <p role="alert" className="mt-2 font-semibold text-red-500">{error}</p>}
          <div className="mt-3 flex items-center justify-end">
            <button type="button" disabled={create.isPending}
              aria-label="发布"
              onClick={() => {
                if (kind === "攻略" && !text.trim()) { setError("写点攻略内容再发布吧"); return; }
                if (kind === "照片" && !text.trim() && photos.length === 0) {
                  setError("写点什么或发张照片再发布吧");
                  return;
                }
                setError("");
                create.mutate();
              }}
              className="rounded-full px-6 py-2 font-extrabold text-white disabled:opacity-60"
              style={{ background: "var(--accent)" }}>
              {create.isPending ? "发布中…" : "发布"}
            </button>
          </div>
        </div>
      )}
      {ordered.length > 0 ? (
        <div className="mt-3 grid grid-cols-2 items-start gap-3">
          {ordered.map((post) => (
            <div key={post.id} className="relative min-w-0">
              <span className="pointer-events-none absolute left-2 top-2 z-10 rounded-full bg-black/45 px-2 py-0.5 text-[11px] font-black text-white backdrop-blur-sm">
                {post.pinned ? "置顶 · " : ""}{workKind(post)}
              </span>
              <PostCard post={post} compact author={p} me={me ?? p} people={people} />
            </div>
          ))}
        </div>
      ) : (
        <p className="py-6 text-center font-semibold text-[var(--dim)]">
          {isMe ? "还没有作品，发照片或攻略吧" : `${p.name}还没有发过作品`}
        </p>
      )}
    </div>
  );
}

// 设置页（完整中文版）：编辑资料、消息权限、拉黑名单、最近看过、举报、
// 兑换码、评分、合作伙伴、创作者、反馈、规范协议、通知与隐私开关、退出/删除
function SettingsPage({ state, onClose, onEdit }: {
  state: State;
  onClose: () => void;
  onEdit?: () => void;
}) {
  const invalidate = useInvalidate();
  const me = state.me;
  const [view, setView] = useState<string>("main");
  const [notice, setNotice] = useState("");
  const [text, setText] = useState("");
  const [stars, setStars] = useState(0);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const update = useMutation({
    mutationFn: (args: Parameters<typeof api.updateSettings>[0]) => api.updateSettings(args),
    onSuccess: invalidate,
    onError: (e) => setNotice(e instanceof Error ? e.message : "没保存成功，再试一次"),
  });
  const setInvisible = useMutation({
    mutationFn: (invisible: boolean) => api.setInvisible({ invisible }),
    onSuccess: (_d, invisible) => {
      invalidate();
      setNotice(invisible ? "已隐身，别人看不到你的定位了" : "已取消隐身");
    },
    onError: (e) => setNotice(e instanceof Error ? e.message : "没改成功，再试一次"),
  });
  const submit = useMutation({
    mutationFn: (kind: "issue" | "feedback" | "partner" | "creator" | "rating" | "redeem") =>
      api.submitSettingsItem({ kind, text: text.trim(), stars }),
    onSuccess: () => {
      setText(""); setStars(0); setView("main");
      setNotice("✓ 已提交，磨坊会认真看");
    },
    onError: (e) => setNotice(e instanceof Error ? e.message : "提交没成功，再试一次"),
  });
  const blocked = useQuery({
    queryKey: ["listBlocked"],
    queryFn: () => api.listBlocked({}),
    enabled: view === "blocked",
  });
  const recent = useQuery({
    queryKey: ["recentlyViewed"],
    queryFn: () => api.recentlyViewed({}),
    enabled: view === "recent",
  });
  const unblock = useMutation({
    mutationFn: (targetKey: string) => api.toggleBlock({ targetKey, block: false }),
    onSuccess: () => { blocked.refetch(); invalidate(); setNotice("已取消拉黑"); },
    onError: (e) => setNotice(e instanceof Error ? e.message : "没成功，再试一次"),
  });
  const report = useMutation({
    mutationFn: (targetKey: string) =>
      api.reportUser({ targetKey, reason: text.trim() || "用户在设置里举报" }),
    onSuccess: () => { setText(""); setView("main"); setNotice("✓ 已举报，磨坊会核查"); },
    onError: (e) => setNotice(e instanceof Error ? e.message : "举报没成功，再试一次"),
  });
  const deleteAccount = useMutation({
    mutationFn: () => api.deleteMyAccount({ confirm: true }),
    onSuccess: () => { invalidate(); onClose(); },
    onError: (e) => setNotice(e instanceof Error ? e.message : "删除没成功，再试一次"),
  });
  if (!me) return null;

  const row = (icon: string, label: string, sub: string, onClick: () => void, danger = false) => (
    <button type="button" aria-label={label} onClick={onClick}
      className="flex w-full items-center gap-3 rounded-2xl bg-[var(--surface)] px-4 py-3.5 text-left shadow-sm">
      <span className="w-7 text-center text-xl" aria-hidden>{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block font-extrabold" style={{ color: danger ? "#dc2626" : "var(--text)" }}>{label}</span>
        {sub && <span className="block text-xs font-semibold text-[var(--dim)]">{sub}</span>}
      </span>
      <span aria-hidden className="font-black text-[var(--dim)]">›</span>
    </button>
  );
  const toggle = (
    icon: string, label: string, sub: string, on: boolean,
    onChange: (v: boolean) => void, pending = false,
  ) => (
    <div className="flex items-center gap-3 rounded-2xl bg-[var(--surface)] px-4 py-3.5 shadow-sm">
      <span className="w-7 text-center text-xl" aria-hidden>{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block font-extrabold text-[var(--text)]">{label}</span>
        <span className="block text-xs font-semibold text-[var(--dim)]">{sub}</span>
      </span>
      <button type="button" role="switch" aria-checked={on} aria-label={`${label}开关`}
        disabled={pending} onClick={() => onChange(!on)}
        className="relative h-8 w-14 shrink-0 rounded-full transition-colors disabled:opacity-60"
        style={{ background: on ? "var(--accent)" : "var(--border)" }}>
        <span className="absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all"
          style={{ left: on ? "1.75rem" : "0.25rem" }} />
      </button>
    </div>
  );
  const section = (title: string) => (
    <h3 className="mt-6 text-sm font-black tracking-wide text-[var(--dim)]">{title}</h3>
  );
  const legalTexts: Record<string, { title: string; body: string }> = {
    community: {
      title: "社区规范",
      body: "磨坊是找户外搭子的地方：说话客气、约了就到、到不了提前说。\n\n• 不发广告、刷屏和与户外无关的推销\n• 不骚扰、不辱骂、不歧视任何搭子\n• 活动信息写真实：路线、难度、集合点别夸大\n• 照片和攻略发自己的，别拿别人的图冒充\n• 涉及钱的拼车、AA 先说清再出发\n\n违规内容会被删，严重或反复违规的账号会被限制使用。",
    },
    terms: {
      title: "用户协议",
      body: "使用磨坊，就表示你同意：\n\n• 资料填真实信息，账号只给自己用\n• 户外活动有风险，参加前看清路线难度和装备要求，量力而行；磨坊只是帮大家约伴，不组织、不带队，也不为活动中的意外负责\n• 你发布的内容归你，但你允许磨坊在 App 内展示它\n• 不利用磨坊做违法、诈骗或伤害他人的事\n\n协议有更新时会在 App 里提示，继续使用即视为同意新版。",
    },
    privacy: {
      title: "隐私政策",
      body: "你的资料只用于帮你找搭子、参加活动和聊天。\n\n• 定位只在你允许后使用，用途是在地图上显示你自己、帮你找附近搭子和活动；精确位置只在你自己的设备上显示，不存到服务器\n• 你可以随时关掉定位、开启隐身、隐藏距离和性别\n• 谁看过你的主页只记人数，会员开通前不向任何人展示访客身份\n• 你可以随时修改资料、拉黑或举报其他用户，也可以删除账号，删除后资料一并清除",
    },
    safety: {
      title: "安全提示",
      body: "线下见面前，先在磨坊里聊清楚：\n\n• 第一次见面约在人多的集合点，别单独去偏僻地方\n• 把行程告诉家人或朋友：去哪、和谁、几点回\n• 活动前看天气，带够水、头灯和保暖衣物\n• 拼车先确认司机和车牌，上车前对一下\n• 感觉不对劲就退出，没人会怪你\n\n遇到骚扰或危险，先保证自己安全，再在磨坊里举报对方。",
    },
  };
  const formMeta: Record<string, { title: string; hint: string; placeholder: string }> = {
    issue: { title: "举报问题", hint: "哪里坏了、哪里不对劲，写下来告诉磨坊", placeholder: "比如：点某个按钮没反应…" },
    feedback: { title: "意见反馈", hint: "想加什么功能、哪里不好用，都可以说", placeholder: "写下你的想法…" },
    partner: { title: "成为合作伙伴", hint: "营地、装备店、户外俱乐部想和磨坊合作，留下介绍和联系方式", placeholder: "你是谁、想怎么合作…" },
    creator: { title: "创作者", hint: "爱发攻略、爱拍户外视频？加入磨坊创作者，攻略会被更多搭子看到", placeholder: "介绍一下你自己和你发的内容…" },
    redeem: { title: "兑换码", hint: "有磨坊的兑换码就填在这里，核对后记到你的账号上", placeholder: "输入兑换码" },
    rating: { title: "给磨坊评分", hint: "点几颗星，再写一句感受", placeholder: "哪里好、哪里想改…" },
  };

  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-[var(--bg)]" role="dialog" aria-label="设置">
      <div className="mx-auto w-full max-w-[430px] px-4 pb-16 pt-safe">
        <div className="sticky top-0 z-10 -mx-4 flex items-center gap-3 bg-[var(--bg)]/95 px-4 py-3 backdrop-blur">
          <button type="button" aria-label={view === "main" ? "返回" : "返回设置"}
            onClick={() => (view === "main" ? onClose() : setView("main"))}
            className="rounded-full bg-[var(--surface)] px-4 py-2 font-black text-[var(--text)] shadow-sm">
            ‹ 返回
          </button>
          <h2 className="text-xl font-black text-[var(--text)]">
            {view === "main" ? "设置"
              : view === "blocked" ? "拉黑名单"
              : view === "recent" ? "最近看过"
              : view === "reportUser" ? "举报用户"
              : view === "delete" ? "删除账号"
              : legalTexts[view]?.title ?? formMeta[view]?.title ?? "设置"}
          </h2>
        </div>
        {notice && (
          <p role="status" className="mt-2 rounded-2xl bg-[var(--surface)] px-4 py-3 text-center font-extrabold text-[var(--text)] shadow-sm">
            {notice}
          </p>
        )}

        {view === "main" && (
          <div className="space-y-2">
            {section("账号")}
            {onEdit && row("✏️", "编辑资料", "名字、照片、城市、关于我、户外运动与兴趣", () => { onClose(); onEdit(); })}
            <div className="rounded-2xl bg-[var(--surface)] px-4 py-3.5 shadow-sm">
              <p className="flex items-center gap-3 font-extrabold text-[var(--text)]">
                <span className="w-7 text-center text-xl" aria-hidden>💬</span>谁能给我发消息
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2" role="group" aria-label="谁能给我发消息">
                {([["everyone", "所有人"], ["friends", "只有好友"]] as const).map(([v, label]) => (
                  <button key={v} type="button" aria-label={`谁能给我发消息：${label}`}
                    aria-pressed={me.messageFrom === v}
                    onClick={() => update.mutate({ messageFrom: v })}
                    className="rounded-full py-2.5 font-extrabold"
                    style={me.messageFrom === v
                      ? { background: "var(--accent)", color: "#fff" }
                      : { background: "var(--bg)", color: "var(--text)" }}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
            {row("🚫", "拉黑名单", "我拉黑的人都在这里，可以取消拉黑", () => setView("blocked"))}
            {row("🕘", "最近看过", "我最近打开过谁的主页", () => setView("recent"))}

            {section("通知")}
            {toggle("👀", "有人看我主页时提醒我", "眼睛图标上会出现小红点",
              me.notifyProfileView, (v) => update.mutate({ notifyProfileView: v }), update.isPending)}
            {toggle("➕", "新好友申请时提醒我", "有人加你好友时提醒",
              me.notifyFriendRequest, (v) => update.mutate({ notifyFriendRequest: v }), update.isPending)}

            {section("隐私")}
            {toggle("🫥", "隐身", "打开后定位关掉，别人附近搭子、地图和摇一摇都看不到你",
              me.invisible, (v) => setInvisible.mutate(v), setInvisible.isPending)}
            {toggle("📏", "隐藏距离", "别人看不到你离他多远",
              me.hideDistance, (v) => update.mutate({ hideDistance: v }), update.isPending)}
            {toggle("🙈", "隐藏性别", "主页上不显示你的性别",
              me.hideGender, (v) => update.mutate({ hideGender: v }), update.isPending)}

            {section("帮助与反馈")}
            {row("⚠️", "举报问题", "功能坏了、显示不对，在这里说", () => setView("issue"))}
            {row("🚩", "举报用户", "骚扰、广告、假资料，举报他", () => setView("reportUser"))}
            {row("🎟️", "兑换码", "有磨坊的兑换码填在这里", () => setView("redeem"))}
            {row("⭐", "给磨坊评分", "打几颗星，写一句感受", () => setView("rating"))}
            {row("🤝", "成为合作伙伴", "营地、装备店、俱乐部合作", () => setView("partner"))}
            {row("🎬", "创作者", "爱发攻略和户外视频的搭子", () => setView("creator"))}
            {row("✉️", "意见反馈", "想加什么、哪里不好用", () => setView("feedback"))}

            {section("规范与协议")}
            {row("📜", "社区规范", "", () => setView("community"))}
            {row("📄", "用户协议", "", () => setView("terms"))}
            {row("🔒", "隐私政策", "", () => setView("privacy"))}
            {row("🛡️", "安全提示", "线下见面和户外活动注意事项", () => setView("safety"))}

            {section("登录")}
            {row("🚪", "退出登录", "下次打开再登录回来", () => {
              try { localStorage.setItem("mofang-logged-out", "1"); } catch { /* 忽略 */ }
              window.location.reload();
            })}
            {row("🗑️", "删除账号", "资料、动态、行程一起删，删了不能恢复",
              () => { setConfirmDelete(false); setView("delete"); }, true)}
          </div>
        )}

        {view === "blocked" && (
          <div className="mt-3 space-y-2">
            {(blocked.data?.people ?? []).map((person) => (
              <div key={person.id} className="flex items-center gap-3 rounded-2xl bg-[var(--surface)] px-4 py-3 shadow-sm">
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-extrabold text-[var(--text)]">{person.name}</span>
                  <span className="block text-xs font-semibold text-[var(--dim)]">{person.city}</span>
                </span>
                <button type="button" aria-label={`取消拉黑 ${person.name}`}
                  disabled={unblock.isPending} onClick={() => unblock.mutate(person.id)}
                  className="shrink-0 rounded-full bg-[var(--bg)] px-4 py-2 font-extrabold disabled:opacity-60"
                  style={{ color: "var(--accent)" }}>
                  取消拉黑
                </button>
              </div>
            ))}
            {blocked.data && blocked.data.people.length === 0 && (
              <p className="py-8 text-center font-bold text-[var(--dim)]">还没有拉黑任何人</p>
            )}
            {blocked.isPending && <p className="py-8 text-center font-bold text-[var(--dim)]">加载中…</p>}
          </div>
        )}

        {view === "recent" && (
          <div className="mt-3 space-y-2">
            {(recent.data?.people ?? []).map((person) => (
              <div key={person.id} className="flex items-center gap-3 rounded-2xl bg-[var(--surface)] px-4 py-3 shadow-sm">
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-extrabold text-[var(--text)]">{person.name}</span>
                  <span className="block text-xs font-semibold text-[var(--dim)]">
                    {person.city} · {ago(new Date(person.viewedAt).toISOString())}看过
                  </span>
                </span>
              </div>
            ))}
            {recent.data && recent.data.people.length === 0 && (
              <p className="py-8 text-center font-bold text-[var(--dim)]">
                还没打开过别人的主页，去看看搭子吧
              </p>
            )}
            {recent.isPending && <p className="py-8 text-center font-bold text-[var(--dim)]">加载中…</p>}
          </div>
        )}

        {view === "reportUser" && (
          <div className="mt-3 space-y-2">
            <label className="block font-extrabold text-[var(--text)]" htmlFor="report-reason">举报原因</label>
            <textarea id="report-reason" value={text} onChange={(e) => setText(e.target.value)}
              rows={3} {...FIELDS.reportUser.reason} placeholder="比如：一直发广告、私信骚扰…"
              className="w-full rounded-2xl bg-[var(--surface)] px-4 py-3 font-semibold text-[var(--text)] shadow-sm" />
            <p className="pt-1 text-sm font-black text-[var(--dim)]">点要举报的人</p>
            {state.people.map((person) => (
              <button key={person.id} type="button" disabled={report.isPending}
                aria-label={`举报 ${person.name}`} onClick={() => report.mutate(person.id)}
                className="flex w-full items-center gap-3 rounded-2xl bg-[var(--surface)] px-4 py-3 text-left shadow-sm disabled:opacity-60">
                <Avatar p={person} size={42} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-extrabold text-[var(--text)]">{person.name}</span>
                  <span className="block truncate text-xs font-semibold text-[var(--dim)]">{person.city}</span>
                </span>
                <span className="shrink-0 font-black text-red-500">举报</span>
              </button>
            ))}
            {state.people.length === 0 && (
              <p className="py-8 text-center font-bold text-[var(--dim)]">现在没有可以举报的搭子</p>
            )}
          </div>
        )}

        {formMeta[view] && (
          <div className="mt-3">
            <p className="font-semibold text-[var(--dim)]">{formMeta[view]?.hint}</p>
            {view === "rating" && (
              <div className="mt-4 flex justify-center gap-2" role="group" aria-label="给磨坊打几颗星">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" aria-label={`${n}颗星`} aria-pressed={stars === n}
                    onClick={() => setStars(n)} className="text-4xl leading-none"
                    style={{ color: n <= stars ? "#f5b301" : "var(--border)" }}>
                    ★
                  </button>
                ))}
              </div>
            )}
            <label className="sr-only" htmlFor="settings-form-text">{formMeta[view]?.title}</label>
            <textarea id="settings-form-text" value={text} onChange={(e) => setText(e.target.value)}
              rows={view === "redeem" ? 1 : 5} {...FIELDS.submitSettingsItem.text}
              placeholder={formMeta[view]?.placeholder}
              className="mt-4 w-full rounded-2xl bg-[var(--surface)] px-4 py-3 font-semibold text-[var(--text)] shadow-sm" />
            <button type="button" disabled={submit.isPending}
              aria-label={`提交${formMeta[view]?.title}`}
              onClick={() => submit.mutate(view as "issue" | "feedback" | "partner" | "creator" | "rating" | "redeem")}
              className="mt-4 w-full rounded-full py-4 text-lg font-black text-white shadow-lg disabled:opacity-70"
              style={{ background: "var(--accent)" }}>
              {submit.isPending ? "提交中…" : "提交"}
            </button>
          </div>
        )}

        {legalTexts[view] && (
          <p className="mt-3 whitespace-pre-wrap rounded-3xl bg-[var(--surface)] px-5 py-5 font-semibold leading-relaxed text-[var(--text)] shadow-sm">
            {legalTexts[view]?.body}
          </p>
        )}

        {view === "delete" && (
          <div className="mt-3 rounded-3xl bg-[var(--surface)] px-5 py-5 shadow-sm">
            <p className="font-extrabold text-[var(--text)]">真的要删除账号吗？</p>
            <p className="mt-2 font-semibold leading-relaxed text-[var(--dim)]">
              你的资料、作品、行程、好友关系和设置都会一起删掉，删了不能恢复。
              只是想休息一下的话，用「隐身」就可以，别人就看不到你了。
            </p>
            {!confirmDelete ? (
              <button type="button" aria-label="我确定要删除账号"
                onClick={() => setConfirmDelete(true)}
                className="mt-5 w-full rounded-full bg-red-500 py-4 text-lg font-black text-white">
                我确定要删除
              </button>
            ) : (
              <button type="button" aria-label="确认删除账号，不能恢复"
                disabled={deleteAccount.isPending}
                onClick={() => deleteAccount.mutate()}
                className="mt-5 w-full rounded-full bg-red-600 py-4 text-lg font-black text-white disabled:opacity-70">
                {deleteAccount.isPending ? "删除中…" : "确认删除，不能恢复"}
              </button>
            )}
            <button type="button" aria-label="先不删了" onClick={() => setView("main")}
              className="mt-3 w-full rounded-full bg-[var(--bg)] py-3.5 font-extrabold text-[var(--text)]">
              先不删了
            </button>
          </div>
        )}
      </div>
    </div>
  );
}


// 点「互相关注」弹出的关系面板（照参考图）：上面四个，下面一列设置
function RelationPanel({
  p, pref, isFriend, following, follower, onClose, onShare, onDm,
  onReport, onBlock, onSetPref, onAddFriend, onRemoveFollower, onUnfollow,
}: {
  p: Profile;
  pref?: { remark: string; special: boolean; groupName: string; hideFrom: boolean; hideThem: boolean };
  isFriend: boolean;
  following: boolean;
  follower: boolean;
  onClose: () => void;
  onShare: () => void;
  onDm: () => void;
  onReport: (reason: string) => void;
  onBlock: () => void;
  onSetPref: (args: { remark?: string; special?: boolean; groupName?: string; hideFrom?: boolean; hideThem?: boolean }) => void;
  onAddFriend: () => void;
  onRemoveFollower: () => void;
  onUnfollow: () => void;
}) {
  const [editing, setEditing] = useState<"remark" | "group" | "report" | null>(null);
  const [draft, setDraft] = useState("");
  const [confirm, setConfirm] = useState<"block" | "removeFollower" | "unfollow" | null>(null);
  const [done, setDone] = useState("");
  const remark = pref?.remark ?? "";
  const groupName = pref?.groupName ?? "";
  const toggle = (label: string, on: boolean, set: (v: boolean) => void, hint?: string) => (
    <div className="flex items-center gap-3 px-4 py-3.5">
      <div className="min-w-0 flex-1">
        <p className="text-[15px] text-[var(--text)]">{label}</p>
        {hint && <p className="mt-0.5 text-xs text-[var(--dim)]">{hint}</p>}
      </div>
      <button type="button" role="switch" aria-checked={on} aria-label={label}
        onClick={() => set(!on)}
        className="relative h-7 w-12 shrink-0 rounded-full transition-colors"
        style={{ background: on ? "var(--green)" : "#c9c4d4" }}>
        <span aria-hidden className="absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all"
          style={{ left: on ? 22 : 2 }} />
      </button>
    </div>
  );
  const row = (label: string, icon: string, onClick: () => void, danger = false) => (
    <button type="button" aria-label={label} onClick={onClick}
      className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
      <span className={`flex-1 text-[15px] ${danger ? "font-semibold text-red-500" : "text-[var(--text)]"}`}>{label}</span>
      <span aria-hidden className="text-base">{icon}</span>
    </button>
  );
  const editor = (label: string, placeholder: string, save: (v: string) => void) => (
    <form className="flex items-center gap-2 px-4 pb-3.5"
      onSubmit={(e) => { e.preventDefault(); save(draft.trim()); setEditing(null); }}>
      <input autoFocus value={draft} onChange={(e) => setDraft(e.target.value)}
        aria-label={label} placeholder={placeholder} maxLength={30}
        className="min-w-0 flex-1 rounded-xl bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none" />
      <button type="submit" aria-label={`保存${label}`}
        className="shrink-0 rounded-xl px-4 py-2 text-sm font-bold text-white"
        style={{ background: "var(--accent)" }}>保存</button>
    </form>
  );
  const confirmRow = (text: string, actionLabel: string, run: () => void) => (
    <div className="px-4 pb-3.5">
      <p className="text-sm text-[var(--dim)]">{text}</p>
      <div className="mt-2 flex gap-2">
        <button type="button" aria-label={actionLabel}
          onClick={() => { run(); setConfirm(null); }}
          className="flex-1 rounded-xl bg-red-500 py-2 text-sm font-bold text-white">{actionLabel}</button>
        <button type="button" aria-label="先不操作" onClick={() => setConfirm(null)}
          className="flex-1 rounded-xl bg-[var(--bg)] py-2 text-sm text-[var(--text)]">先不了</button>
      </div>
    </div>
  );
  return (
    <Sheet title={remark || p.name} onClose={onClose}>
      <p className="-mt-1 text-sm text-[var(--dim)]">
        {remark ? `${p.name} · ` : ""}{p.city || "磨坊搭子"}
        {groupName ? ` · 分组：${groupName}` : ""}
        {pref?.special ? " · ⭐ 特别关注" : ""}
      </p>
      {done && <p role="status" className="mt-2 rounded-xl bg-[var(--surface)] px-3 py-2 text-sm font-bold text-[var(--text)]">{done}</p>}
      {/* 上面四个 */}
      <div className="mt-3 grid grid-cols-4 gap-2">
        {([
          ["分享名片", "📤", onShare],
          ["发私信", "💬", onDm],
          ["举报", "🚩", () => { setEditing(editing === "report" ? null : "report"); setDraft(""); }],
          ["拉黑", "🚫", () => setConfirm(confirm === "block" ? null : "block")],
        ] as const).map(([label, icon, fn]) => (
          <button key={label} type="button" aria-label={`${label}${p.name}`} onClick={fn}
            className="rounded-2xl bg-[var(--surface)] py-3.5 shadow-sm">
            <span aria-hidden className="block text-xl">{icon}</span>
            <span className="mt-1 block text-[13px] text-[var(--text)]">{label}</span>
          </button>
        ))}
      </div>
      {editing === "report" && (
        <div className="mt-2 rounded-2xl bg-[var(--surface)] pt-3 shadow-sm">
          <p className="px-4 pb-2 text-sm text-[var(--dim)]">举报原因（写一句就行）</p>
          {editor("举报原因", "比如：一直发广告、私信骚扰…", (v) => {
            onReport(v || "用户在 App 内举报");
            setDone("已举报，谢谢反馈");
          })}
        </div>
      )}
      {confirm === "block" && (
        <div className="mt-2 rounded-2xl bg-[var(--surface)] pt-3 shadow-sm">
          {confirmRow(`拉黑后你和${p.name}互相看不到对方的活动和动态，确定拉黑？`, "确定拉黑", onBlock)}
        </div>
      )}
      {/* 设置备注 */}
      <div className="mt-2.5 rounded-2xl bg-[var(--surface)] shadow-sm">
        {row(remark ? `设置备注（${remark}）` : "设置备注", "✏️",
          () => { setEditing(editing === "remark" ? null : "remark"); setDraft(remark); })}
        {editing === "remark" && editor("备注", "给他的备注名，清空就是去掉备注", (v) => {
          onSetPref({ remark: v });
          setDone(v ? `备注已设为「${v}」` : "备注已去掉");
        })}
      </div>
      {/* 特别关注 + 设置分组 */}
      <div className="mt-2.5 divide-y divide-[var(--border)] rounded-2xl bg-[var(--surface)] shadow-sm">
        {toggle("特别关注", pref?.special ?? false,
          (v) => { onSetPref({ special: v }); setDone(v ? `已特别关注${p.name}，他的动态优先看` : "已取消特别关注"); },
          "他的动态优先推荐，更新及时提示")}
        <div>
          {row(groupName ? `设置分组（${groupName}）` : "设置分组", "👥",
            () => { setEditing(editing === "group" ? null : "group"); setDraft(groupName); })}
          {editing === "group" && editor("分组", "比如：爬山队、滑雪搭子，清空就是不分组", (v) => {
            onSetPref({ groupName: v });
            setDone(v ? `已把${p.name}放进「${v}」组` : "已移出分组");
          })}
        </div>
      </div>
      {/* 不让他看 / 不看他 */}
      <div className="mt-2.5 divide-y divide-[var(--border)] rounded-2xl bg-[var(--surface)] shadow-sm">
        {toggle("不让他（她）看", pref?.hideFrom ?? false,
          (v) => { onSetPref({ hideFrom: v }); setDone(v ? `已设置：${p.name}看不到你的动态` : "已取消，他能看到你的动态了"); },
          "打开后他看不到你发的动态")}
        {toggle("不看他（她）", pref?.hideThem ?? false,
          (v) => { onSetPref({ hideThem: v }); setDone(v ? `已设置：不再看${p.name}的动态` : "已取消，能看到他的动态了"); },
          "打开后你看不到他发的动态")}
      </div>
      {/* 加朋友 */}
      <div className="mt-2.5 rounded-2xl bg-[var(--surface)] shadow-sm">
        {isFriend
          ? row("已是好友（互关）", "✅", () => setDone(`你和${p.name}已经互关是好友了`))
          : row("加朋友", "➕", () => { onAddFriend(); setDone(`已关注${p.name}，对方回关互关后就是好友`); })}
      </div>
      {/* 移除粉丝 / 取消关注 */}
      {(follower || following) && (
        <div className="mt-2.5 divide-y divide-[var(--border)] rounded-2xl bg-[var(--surface)] shadow-sm">
          {follower && (
            <div>
              {row("移除粉丝", "👤", () => setConfirm(confirm === "removeFollower" ? null : "removeFollower"))}
              {confirm === "removeFollower" && confirmRow(
                `移除后${p.name}就不再关注你了（你关注他的保留），确定？`, "确定移除", onRemoveFollower)}
            </div>
          )}
          {following && (
            <div>
              {row("取消关注", "⛔", () => setConfirm(confirm === "unfollow" ? null : "unfollow"), true)}
              {confirm === "unfollow" && confirmRow(
                `取消关注后就不再是互关好友了，确定取消关注${p.name}？`, "确定取消关注",
                () => { onUnfollow(); onClose(); })}
            </div>
          )}
        </div>
      )}
    </Sheet>
  );
}

function PersonProfileSheet({
  p, state, onClose, onDm, onOpenActivity, embedded, onEdit,
}: {
  p: Profile;
  state: State;
  onClose: () => void;
  onDm: (p: Profile) => void;
  onOpenActivity?: (a: Activity) => void;
  // embedded：「我」页面里直接显示这套资料，不做全屏弹层、没有返回按钮
  embedded?: boolean;
  onEdit?: () => void;
}) {
  const invalidate = useInvalidate();
  const [notice, setNotice] = useState("");
  const [viewingAvatar, setViewingAvatar] = useState(false);
  // 照片顶部一排纯图标：设置、转发、修改、眼睛（谁看过我·会员）
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [viewersOpen, setViewersOpen] = useState(false);
  // 背景下拉看完整：手指往下拉，背景跟着变高露出完整画面；松开弹回原样
  const [coverPull, setCoverPull] = useState(0);
  const [coverPulling, setCoverPulling] = useState(false);
  const coverRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = coverRef.current;
    if (!el) return;
    let startY = 0;
    let engaged = false;
    let canPull = false;
    const scrollTopOf = () => {
      let node: HTMLElement | null = el.parentElement;
      while (node) {
        const oy = getComputedStyle(node).overflowY;
        if ((oy === "auto" || oy === "scroll") && node.scrollHeight > node.clientHeight) {
          return node.scrollTop;
        }
        node = node.parentElement;
      }
      return document.scrollingElement?.scrollTop ?? 0;
    };
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      const target = e.target as HTMLElement | null;
      canPull = !target?.closest("button, label, input, a") && scrollTopOf() <= 2;
      startY = t.clientY;
      engaged = false;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!canPull) return;
      const t = e.touches[0];
      if (!t) return;
      const dy = t.clientY - startY;
      if (dy > 4) {
        engaged = true;
        coverDraggedAt.current = Date.now();
        e.preventDefault();
        setCoverPulling(true);
        setCoverPull(Math.min(360, dy * 0.6));
      } else if (engaged) {
        e.preventDefault();
        setCoverPull(0);
      }
    };
    const onTouchEnd = () => {
      if (engaged) {
        setCoverPulling(false);
        setCoverPull(0);
      }
      engaged = false;
      canPull = false;
    };
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd);
    el.addEventListener("touchcancel", onTouchEnd);
    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
    };
  }, []);
  // 桌面端鼠标也能按住背景往下拉，松开回去
  const mousePull = useRef<{ startY: number } | null>(null);
  // 前面内容浮在背景墙上面，可以上下拖动浮动
  const [sheetFloat, setSheetFloat] = useState(0);
  const sheetDrag = useRef<{ startY: number; startFloat: number } | null>(null);
  // 点背景照片就跳出更换背景（自己的主页）；刚下拉过就不算点
  const coverInputRef = useRef<HTMLInputElement | null>(null);
  const coverDraggedAt = useRef(0);
  const [forwarding, setForwarding] = useState(false);
  const [forwardedTo, setForwardedTo] = useState("");
  const forwardProfile = useMutation({
    mutationFn: (to: Profile) => api.sendMessage({
      kind: "dm",
      ref: to.id,
      text: `📌 个人名片：${p.name}${p.city ? ` · ${p.city}` : ""}${p.destination ? ` · 下一站 ${p.destination}` : ""}`,
    }),
    onSuccess: (_data, to) => { setForwardedTo(to.name); invalidate(); },
    onError: (e) => setNotice(e instanceof Error ? e.message : "转发没成功，再试一次"),
  });
  const me = state.me;
  const isMe = me?.id === p.id;
  const isFriend = state.friendKeys.includes(p.id);
  const pending = state.pendingFriendKeys.includes(p.id);
  const incoming = state.incomingFriendKeys.includes(p.id);
  const addFriend = useMutation({
    // 关注按钮可切换：已关注/已互关再点一下就取关
    mutationFn: async () => (isFriend || pending
      ? { ...(await api.removeFriend({ targetKey: p.id })), mutual: false, removed: true }
      : { ...(await api.addFriend({ targetKey: p.id })), removed: false }),
    onSuccess: (r) => {
      invalidate();
      setNotice(r.removed
        ? `已取消关注${p.name}`
        : r.mutual
          ? `🎉 你和${p.name}已互关，成为好友了，可以正常私信`
          : `已关注${p.name}，可以先发一条私信；对方回关互关后就能正常私信`);
    },
    onError: (e) => setNotice(e instanceof Error ? e.message : "操作失败，请重试"),
  });
  // 点「互相关注」弹出的关系面板：备注/特别关注/分组/不让他看/不看他都存服务端
  const [relationOpen, setRelationOpen] = useState(false);
  const pref = state.personPrefs.find((r) => r.targetKey === p.id);
  const setPref = useMutation({
    mutationFn: (args: { remark?: string; special?: boolean; groupName?: string; hideFrom?: boolean; hideThem?: boolean }) =>
      api.setPersonPref({ targetKey: p.id, ...args }),
    onSuccess: () => invalidate(),
    onError: (e) => setNotice(e instanceof Error ? e.message : "没保存上，再试一次"),
  });
  const removeFollower = useMutation({
    mutationFn: () => api.removeFollower({ targetKey: p.id }),
    onSuccess: () => { invalidate(); setNotice(`已移除粉丝，${p.name}不再关注你了`); },
    onError: (e) => setNotice(e instanceof Error ? e.message : "移除没成功，再试一次"),
  });
  const blockPerson = useMutation({
    mutationFn: () => api.toggleBlock({ targetKey: p.id, block: true }),
    onSuccess: () => { invalidate(); setRelationOpen(false); setNotice(`已拉黑${p.name}，互相看不到对方的活动和动态`); },
    onError: (e) => setNotice(e instanceof Error ? e.message : "拉黑没成功，再试一次"),
  });
  // 运动与兴趣两栏可直接点选：点一下就保存（至少留一个）
  const saveStyle = useMutation({
    mutationFn: (args: { travelerTypes: string[]; interests: string[] }) => {
      if (!me) throw new Error("请先完善资料");
      return api.saveProfile({
        name: me.name, age: me.age ?? 30,
        gender: (me.gender === "女" || me.gender === "非二元" ? me.gender : "男") as "男" | "女" | "非二元",
        home: me.home, city: me.city, languages: me.languages.length ? me.languages : ["中文"],
        interests: args.interests, bio: me.bio, hearFrom: me.hearFrom,
        homeCountry: me.homeCountry, instagram: me.instagram,
        travelerTypes: args.travelerTypes, destination: me.destination,
        emoji: me.emoji, color: me.color,
      });
    },
    onSuccess: () => invalidate(),
    onError: (e) => setNotice(e instanceof Error ? e.message : "没保存上，再试一次"),
  });
  const reportPerson = useMutation({
    mutationFn: (reason: string) => api.reportUser({ targetKey: p.id, reason }),
    onSuccess: () => setNotice("已举报，谢谢反馈，我们会尽快处理"),
    onError: (e) => setNotice(e instanceof Error ? e.message : "举报没提交上，再试一次"),
  });
  // 打开别人的主页记一次访问，对方在会员里能看到谁看过他
  const recordedViewFor = useRef("");
  useEffect(() => {
    if (isMe || !me || recordedViewFor.current === p.id) return;
    recordedViewFor.current = p.id;
    void api.recordProfileView({ targetKey: p.id }).catch(() => undefined);
  }, [isMe, me, p.id]);
  const viewers = useQuery({
    queryKey: ["myProfileViewers"],
    queryFn: () => api.myProfileViewers({}),
    enabled: isMe,
  });
  // 互关/关注/粉丝数字可点：打开对应名单，名单里点人进他的资料页
  const [socialKind, setSocialKind] = useState<"mutual" | "following" | "followers" | null>(null);
  const [nestedPersonId, setNestedPersonId] = useState<string | null>(null);
  const socialQ = useQuery({
    queryKey: ["social", p.id, socialKind],
    queryFn: () => api.listSocial({ profileKey: p.id, kind: socialKind ?? "mutual" }),
    enabled: socialKind !== null,
  });
  const allPeople: Profile[] = state.me ? [state.me, ...state.people] : state.people;
  const nestedPerson = nestedPersonId
    ? (allPeople.find((x) => x.id === nestedPersonId) ?? null)
    : null;
  const [plan, setPlan] = useState<"month" | "year">("year");
  const membership = useMutation({
    mutationFn: () => api.registerMembershipInterest({ plan }),
    onSuccess: () => { viewers.refetch(); setNotice("已登记，会员开通时第一时间告诉你"); },
    onError: (e) => setNotice(e instanceof Error ? e.message : "登记没成功，再试一次"),
  });
  const flag = p.homeCountry ? p.homeCountry.split(" ")[0] : "";
  const ig = p.instagram.replace(/^@/, "").trim();
  const nowMs = Date.now();
  const myActs = state.activities.filter((a) => a.memberKeys.includes(p.id) || a.hostKey === p.id);
  const upcomingActs = myActs
    .filter((a) => new Date(a.startsAt).getTime() >= nowMs - 3 * 3600_000)
    .sort((x, y) => x.startsAt.localeCompare(y.startsAt));
  const pastActs = myActs
    .filter((a) => new Date(a.startsAt).getTime() < nowMs - 3 * 3600_000)
    .sort((x, y) => y.startsAt.localeCompare(x.startsAt));
  return (
    <div className={embedded ? "bg-[var(--bg)]" : "fixed inset-0 z-40 overflow-y-auto bg-[var(--bg)]"}
      role={embedded ? undefined : "dialog"} aria-label={`${p.name}的个人主页`}>
      {/* 个人页顶部背景图：铺满顶部，圆形头像和名字都在背景里面；
          手指（或鼠标）按住背景往下拉能看完整背景，松开弹回原样 */}
      <div ref={coverRef}
        className={embedded ? "relative -mx-4 -mt-4 overflow-hidden" : "relative overflow-hidden"}
        style={{
          height: 320 + coverPull,
          transition: coverPulling ? "none" : "height 0.38s cubic-bezier(0.22, 1, 0.36, 1)",
          cursor: "grab",
        }}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") return;
          if ((e.target as HTMLElement).closest("button, label, input, a")) return;
          mousePull.current = { startY: e.clientY };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!mousePull.current) return;
          const dy = e.clientY - mousePull.current.startY;
          if (dy > 4) {
            coverDraggedAt.current = Date.now();
            setCoverPulling(true);
            setCoverPull(Math.min(360, dy * 0.6));
          } else {
            setCoverPull(0);
          }
        }}
        onPointerUp={() => { mousePull.current = null; setCoverPulling(false); setCoverPull(0); }}
        onPointerCancel={() => { mousePull.current = null; setCoverPulling(false); setCoverPull(0); }}
        onClick={(e) => {
          if (!isMe) return;
          if ((e.target as HTMLElement).closest("button, label, input, a")) return;
          if (Date.now() - coverDraggedAt.current < 350) return;
          coverInputRef.current?.click();
        }}>
        {p.coverUrl ? (
          <>
            <img key={p.coverUrl} src={p.coverUrl} alt={`${p.name}的背景图`}
              onError={(e) => { e.currentTarget.style.display = "none"; }}
              className="absolute inset-0 h-full w-full object-cover" />
            {/* 背景图底部压一层淡淡的黑，名字压在上面才看得清 */}
            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/45 to-transparent" aria-hidden />
          </>
        ) : (
          <div className="absolute inset-0 bg-[var(--surface)]" aria-hidden />
        )}
        {!embedded && (
          <button type="button" aria-label="返回" onClick={onClose}
            className="absolute left-4 top-4 z-10 flex items-center gap-1 rounded-full bg-[var(--surface)]/95 px-4 py-2.5 font-black text-[var(--text)] shadow-lg backdrop-blur">
            ‹ 返回
          </button>
        )}
        {/* 照片顶部一排：设置、转发、修改、眼睛，只留图标、中间留空隙，图标自己画的 */}
        <div className="absolute right-4 top-8 z-10 flex items-center gap-2.5 rounded-full bg-[var(--surface)]/95 px-3 py-2 shadow-lg backdrop-blur"
          role="group" aria-label="设置、转发、修改、谁看过我">
          {isMe && (
            <button type="button" aria-label="设置" onClick={() => setSettingsOpen(true)} className="flex h-10 min-h-0 w-10 items-center justify-center rounded-full bg-[var(--surface)]/95 text-[var(--text)] shadow"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden><rect x="9.7" y="0.7" width="4.6" height="6.6" rx="1.3" transform="rotate(0 12 12)" /><rect x="9.7" y="0.7" width="4.6" height="6.6" rx="1.3" transform="rotate(45 12 12)" /><rect x="9.7" y="0.7" width="4.6" height="6.6" rx="1.3" transform="rotate(90 12 12)" /><rect x="9.7" y="0.7" width="4.6" height="6.6" rx="1.3" transform="rotate(135 12 12)" /><rect x="9.7" y="0.7" width="4.6" height="6.6" rx="1.3" transform="rotate(180 12 12)" /><rect x="9.7" y="0.7" width="4.6" height="6.6" rx="1.3" transform="rotate(225 12 12)" /><rect x="9.7" y="0.7" width="4.6" height="6.6" rx="1.3" transform="rotate(270 12 12)" /><rect x="9.7" y="0.7" width="4.6" height="6.6" rx="1.3" transform="rotate(315 12 12)" /><circle cx="12" cy="12" r="6.1" /><circle cx="12" cy="12" r="2.7" fill="var(--surface)" /></svg></button>
          )}
          <button type="button" aria-label={`转发${p.name}的名片给搭子`}
            onClick={() => { setForwardedTo(""); setForwarding(true); }}
            className="flex min-h-0 items-center justify-center rounded-full p-1.5 text-[var(--text)]">
            <svg width="23" height="23" viewBox="0 0 24 24" aria-hidden fill="none"
              stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13.5 5.5 19 10l-5.5 4.5" />
              <path d="M19 10h-6.5C8 10 5.5 12.6 5 17.5c1.6-2.6 3.8-3.8 7.5-3.8h1" />
            </svg>
          </button>
          {isMe && onEdit && (
            <button type="button" aria-label="修改我的资料" onClick={onEdit}
              className="flex min-h-0 items-center justify-center rounded-full p-1.5 text-[var(--text)]">
              <svg width="23" height="23" viewBox="0 0 24 24" aria-hidden fill="none"
                stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 20c2.5-.4 4.5-1 6-1.6L19.2 9.2a2.1 2.1 0 0 0-3-3L7 15.4C6.2 16.9 5.4 18.6 4 20Z" />
                <path d="m14.5 7.5 2 2" />
                <path d="M3.5 21.5h7" />
              </svg>
            </button>
          )}
          {isMe && (
            <button type="button" aria-label="谁看过我的主页" onClick={() => setViewersOpen(true)}
              className="relative flex min-h-0 items-center justify-center rounded-full p-1.5 text-[var(--text)]">
              {(viewers.data?.count ?? 0) > 0 && me?.notifyProfileView && (
                <span aria-hidden className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" />
              )}
              <svg width="25" height="23" viewBox="0 0 24 24" aria-hidden fill="none"
                stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2.5 12c2.6-4.2 5.8-6.3 9.5-6.3S18.9 7.8 21.5 12c-2.6 4.2-5.8 6.3-9.5 6.3S5.1 16.2 2.5 12Z" />
                <circle cx="12" cy="12" r="3.1" />
                <circle cx="12" cy="12" r="0.6" fill="currentColor" stroke="none" />
                <path d="M6 4.8 5.2 3.4M12 4V2.4M18 4.8l.8-1.4" />
              </svg>
            </button>
          )}
        </div>
        {/* 下拉时中间提示，松开就回去 */}
        {coverPull > 24 && (
          <p role="status"
            className="absolute left-1/2 top-[46%] z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/55 px-4 py-2 text-sm font-extrabold text-white backdrop-blur">
            松开回到原样
          </p>
        )}
        {/* 圆形大头像在左边，名字在头像右边（照参考图排版，资料用磨坊自己的）；
            跟浮动的那一面一起动，下拉背景时也跟着背景一起滑 */}
        <div className="absolute inset-x-5 top-[46%] z-10 flex items-center gap-4"
          style={{ transform: `translateY(${sheetFloat}px)` }}>
          <span className="relative inline-block shrink-0 rounded-full border-[3px] border-white shadow-xl">
            {p.photoUrl ? (
              <button type="button" aria-label={`放大看${p.name}的头像`}
                onClick={() => setViewingAvatar(true)} className="block min-h-0 rounded-full leading-none">
                <Avatar p={p} size={104} />
              </button>
            ) : (
              <Avatar p={p} size={104} />
            )}
            {flag && (
              <span className="absolute -bottom-1 -right-1 rounded-full bg-[var(--surface)] px-1.5 py-0.5 text-xl shadow" aria-label="家乡国旗">
                {flag}
              </span>
            )}
          </span>
          <div className="min-w-0 flex-1">
            <h2 className={`flex items-center gap-1.5 text-3xl font-black ${p.coverUrl ? "text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.55)]" : "text-[var(--text)]"}`}>
              <span className="min-w-0 truncate">{pref?.remark || p.name}</span>
              {!isMe && (isFriend || pending) && (
                <button type="button" aria-label={pref?.remark ? `备注：${pref.remark}，打开关系面板` : `给${p.name}设置备注`}
                  aria-haspopup="dialog"
                  onClick={() => setRelationOpen(true)}
                  className="shrink-0 rounded-full bg-black/25 px-2.5 py-0.5 text-xs font-semibold text-white">
                  {pref?.remark ? p.name : "设置备注"}
                </button>
              )}
              {p.gender && (
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" role="img"
                  aria-label={p.gender === "男" ? "男性" : p.gender === "女" ? "女性" : "性别"}
                  fill={p.gender === "男" ? "#1d9bf0" : p.gender === "女" ? "#f43f5e" : "#8b5cf6"}>
                  <circle cx="12" cy="7" r="4" />
                  <path d="M12 12.5c-4.4 0-8 2.2-8 5v1.5h16V17.5c0-2.8-3.6-5-8-5Z" />
                </svg>
              )}
            </h2>
            {(p.city || p.home) && (
              <p className={`mt-1 truncate text-sm font-bold ${p.coverUrl ? "text-white/85 [text-shadow:0_1px_6px_rgba(0,0,0,0.55)]" : "text-[var(--dim)]"}`}>
                {[p.city, p.home && p.home !== p.city ? `来自${p.home}` : ""].filter(Boolean).join(" · ")}
              </p>
            )}
          </div>
        </div>
        {/* 自己的主页：点背景照片就跳出更换背景，照片自己上传 */}
        {isMe && (
          <input ref={coverInputRef} type="file" accept="image/*" className="sr-only" aria-label="选择背景图"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (!file) return;
              try {
                const { data, type } = await fileToJpegBase64(file);
                await api.setCoverPhoto({ photoBase64: data, photoType: type });
                invalidate();
                setNotice("背景图已更新");
              } catch (e) {
                setNotice(e instanceof Error ? e.message : "这张背景图没传上去，换一张试试");
              }
            }} />
        )}
      </div>

      {/* 背景图下面是白色内容区，顶部圆角压住背景图底部，按参考图那样分割 */}
      <div className={embedded
        ? "relative z-10 -mx-4 -mt-14 rounded-t-[28px] bg-[var(--bg)] px-5 pb-6 pt-2 shadow-[0_-10px_30px_rgba(0,0,0,0.12)]"
        : "relative z-10 -mt-14 rounded-t-[28px] bg-[var(--bg)] px-5 pb-28 pt-2 shadow-[0_-10px_30px_rgba(0,0,0,0.12)]"}
        style={{ transform: `translateY(${sheetFloat}px)` }}>
        {/* 浮动把手：按住上下拖，前面内容在背景墙上上下浮动 */}
        <div role="slider" tabIndex={0} aria-label="上下拖动内容区" aria-valuemin={-56} aria-valuemax={96}
          aria-valuenow={Math.round(sheetFloat)} aria-valuetext={sheetFloat < 0 ? "已往上浮" : sheetFloat > 0 ? "已往下浮" : "原位"}
          className="mx-auto flex h-5 w-24 cursor-grab touch-none items-center justify-center active:cursor-grabbing"
          onPointerDown={(e) => {
            sheetDrag.current = { startY: e.clientY, startFloat: sheetFloat };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (!sheetDrag.current) return;
            const next = sheetDrag.current.startFloat + (e.clientY - sheetDrag.current.startY);
            setSheetFloat(Math.max(-56, Math.min(96, next)));
          }}
          onPointerUp={() => { sheetDrag.current = null; }}
          onPointerCancel={() => { sheetDrag.current = null; }}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp") { e.preventDefault(); setSheetFloat((v) => Math.max(-56, v - 16)); }
            if (e.key === "ArrowDown") { e.preventDefault(); setSheetFloat((v) => Math.min(96, v + 16)); }
          }}>
          <span aria-hidden className="h-1.5 w-12 rounded-full bg-[var(--dim)]/40" />
        </div>
        {/* 头像下面白色区第一排：获赞、互关、关注、粉丝一排，数字在前、标签在后，
            数字和字体全部加粗，字号跟下面运动/各州徽章一般大；
            后面级别数字小牌和合并徽章 */}
        <div className="relative flex flex-wrap items-center gap-x-3 gap-y-2 text-[17px] font-black" aria-label="获赞互关关注粉丝段位各州运动">
          <span className="shrink-0 whitespace-nowrap text-[var(--text)]" aria-label={`获赞 ${p.likeCount}`}>
            {p.likeCount} <span className="text-[var(--dim)]">获赞</span>
          </span>
          {([
            ["互关", p.mutualCount, "mutual"],
            ["关注", p.followingCount, "following"],
            ["粉丝", p.followerCount, "followers"],
          ] as const).map(([label, n, kind]) => (
            <button key={label} type="button"
              aria-label={`看${p.name}的${label}，共 ${n} 人`}
              aria-haspopup="dialog"
              onClick={() => setSocialKind(kind)}
              className="min-h-0 shrink-0 whitespace-nowrap text-[var(--text)]">
              {n} <span className="text-[var(--dim)]">{label}</span>
            </button>
          ))}
          {/* 粉丝后面依次：段位、各州徽章、运动徽章（资料里不放级别） */}
          <MedalBox p={p} />
        </div>
            {ig && (
              <p className="mt-1.5">
                <a href={`https://www.instagram.com/${encodeURIComponent(ig)}/`} target="_blank" rel="noreferrer"
                  aria-label={`${p.name}的 Instagram @${ig}`}
                  className="inline-block rounded-full bg-[var(--surface)] px-3.5 py-1 text-sm font-extrabold text-[var(--text)] shadow-sm">
                  📸 @{ig}
                </a>
              </p>
            )}

        {viewingAvatar && p.photoUrl && (
          <PhotoLightbox src={p.photoUrl} alt={`${p.name}的头像`} caption={p.name}
            onClose={() => setViewingAvatar(false)} />
        )}

        {p.ratingAvg !== null && (
          <div className="mt-4 flex items-stretch rounded-[var(--radius)] bg-[var(--surface)] p-4 shadow-sm">
            <div className="flex-1 text-center">
              <p className="text-2xl font-black text-amber-500">★ {p.ratingAvg}</p>
              <p className="text-sm font-bold text-[var(--dim)]">评分（{p.ratingCount}）</p>
            </div>
          </div>
        )}

        {!isMe && (
          // 下面两个浅色按钮并排（照参考图）：互相关注 / 发私信
          <div className="mt-4 flex gap-3">
            <button type="button"
              aria-label={isFriend ? `和${p.name}互相关注，打开关系面板`
                : pending ? `已关注${p.name}，打开关系面板`
                : incoming ? `回关${p.name}，互关成为好友` : `关注${p.name}`}
              aria-haspopup={isFriend || pending ? "dialog" : undefined}
              disabled={addFriend.isPending}
              onClick={() => {
                if (isFriend || pending) { setRelationOpen(true); return; }
                addFriend.mutate();
              }}
              className="flex-1 rounded-xl bg-[var(--surface)] py-2.5 text-sm text-[var(--text)] shadow-sm disabled:opacity-70"
              style={{ border: "1px solid var(--border)" }}>
              {isFriend ? "互相关注"
                : pending ? "已关注"
                : incoming ? "回关"
                : addFriend.isPending ? "关注中…" : "关注"}
              {pref?.special && <span aria-label="特别关注中"> ⭐</span>}
            </button>
            <button type="button" aria-label={`发私信给${p.name}`}
              onClick={() => {
                // 没关注不能私信；关注了可以先发一条，互关后正常私信
                if (!isFriend && !pending) {
                  setNotice(`先关注${p.name}再私信：关注后可以先发一条，互关成为好友后就能正常私信`);
                  return;
                }
                onDm(p);
              }}
              className="flex-1 rounded-xl bg-[var(--surface)] py-2.5 text-sm text-[var(--text)] shadow-sm"
              style={{ border: "1px solid var(--border)" }}>
              发私信
            </button>
          </div>
        )}
        {notice && <p role="status" className="mt-3 text-center font-bold text-[var(--text)]">{notice}</p>}
        {settingsOpen && createPortal(
          <SettingsPage state={state} onClose={() => setSettingsOpen(false)} onEdit={onEdit} />,
          document.body,
        )}
        {viewersOpen && createPortal(
          <Sheet title="谁看过我的主页" onClose={() => setViewersOpen(false)}>
            <p className="text-center text-4xl" aria-hidden>👀</p>
            <h3 className="mt-2 text-center text-2xl font-black text-[var(--text)]">
              {viewers.data ? `有 ${viewers.data.count} 位搭子看过你` : "正在数看过你的搭子…"}
            </h3>
            <p className="mt-1.5 text-center text-sm font-semibold text-[var(--dim)]">
              磨坊会员能看到是谁、什么时候来的。会员开通前先登记，开通时优先通知你。
            </p>
            {viewers.data && viewers.data.count > 0 && (
              <div className="mt-4 flex justify-center gap-2" aria-label="访客头像（会员可见）">
                {viewers.data.recentAt.slice(0, 6).map((t, i) => (
                  <span key={`${t}-${i}`} aria-hidden
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--bg)] text-lg blur-[2px]">
                    🧑
                  </span>
                ))}
              </div>
            )}
            <div className="mt-5 grid grid-cols-2 gap-3" role="group" aria-label="磨坊会员档位">
              <button type="button" aria-label="磨坊会员按月，5.99美元一个月" aria-pressed={plan === "month"}
                onClick={() => setPlan("month")}
                className="rounded-3xl bg-[var(--bg)] px-4 py-4 text-center"
                style={{ border: plan === "month" ? "2.5px solid var(--accent)" : "2.5px solid transparent" }}>
                <span className="block text-sm font-extrabold text-[var(--dim)]">按月</span>
                <span className="mt-1 block text-2xl font-black text-[var(--text)]">$5.99</span>
                <span className="block text-xs font-semibold text-[var(--dim)]">一个月，想开就开</span>
              </button>
              <button type="button" aria-label="磨坊会员按年，49.99美元一年" aria-pressed={plan === "year"}
                onClick={() => setPlan("year")}
                className="rounded-3xl bg-[var(--bg)] px-4 py-4 text-center"
                style={{ border: plan === "year" ? "2.5px solid var(--accent)" : "2.5px solid transparent" }}>
                <span className="block text-sm font-extrabold" style={{ color: "var(--accent)" }}>按年 · 更划算</span>
                <span className="mt-1 block text-2xl font-black text-[var(--text)]">$49.99</span>
                <span className="block text-xs font-semibold text-[var(--dim)]">一整年，爬山季全包</span>
              </button>
            </div>
            <ul className="mt-4 space-y-1.5 text-sm font-bold text-[var(--text)]">
              <li>👀 看谁看过你的主页、什么时候来的</li>
              <li>🔔 有新搭子看你，第一时间提醒</li>
              <li>⭐ 会员级别挂在主页上</li>
            </ul>
            <button type="button" disabled={membership.isPending}
              aria-label={viewers.data?.interestPlan ? "已登记会员开通意向" : "登记磨坊会员开通意向"}
              onClick={() => membership.mutate()}
              className="mt-5 w-full rounded-full py-4 text-lg font-black text-white shadow-lg disabled:opacity-70"
              style={{ background: "var(--accent)" }}>
              {membership.isPending ? "登记中…"
                : viewers.data?.interestPlan ? "✓ 已登记，开通时通知你"
                : "先登记，开通时通知我"}
            </button>
            <p className="mt-2 text-center text-xs font-semibold text-[var(--dim)]">
              现在不收费，会员正式开通前不会扣任何钱。
            </p>
          </Sheet>,
          document.body,
        )}
        {relationOpen && !isMe && createPortal(
          <RelationPanel
            p={p}
            pref={pref}
            isFriend={isFriend}
            following={isFriend || pending}
            follower={isFriend || incoming}
            onClose={() => setRelationOpen(false)}
            onShare={() => { setRelationOpen(false); setForwardedTo(""); setForwarding(true); }}
            onDm={() => { setRelationOpen(false); onDm(p); }}
            onReport={(reason) => reportPerson.mutate(reason)}
            onBlock={() => blockPerson.mutate()}
            onSetPref={(args) => setPref.mutate(args)}
            onAddFriend={() => addFriend.mutate()}
            onRemoveFollower={() => removeFollower.mutate()}
            onUnfollow={() => addFriend.mutate()}
          />,
          document.body,
        )}
        {forwarding && createPortal(
          <Sheet title="转发名片给搭子" onClose={() => setForwarding(false)}>
            <p className="text-sm font-bold text-[var(--dim)]">把 {p.name} 的个人名片发到和搭子的私信里</p>
            {forwardedTo && (
              <p role="status" className="mt-2 rounded-2xl bg-[var(--bg)] px-3 py-2.5 font-extrabold text-[var(--text)]">
                ✓ 已转发给 {forwardedTo}，在和他的私信里能看到
              </p>
            )}
            <div className="mt-3 space-y-2">
              {state.people.filter((person) => person.id !== me?.id && state.friendKeys.includes(person.id)).map((person) => (
                <button key={person.id} type="button" disabled={forwardProfile.isPending}
                  aria-label={`转发名片给 ${person.name}`}
                  onClick={() => forwardProfile.mutate(person)}
                  className="flex w-full items-center gap-3 rounded-2xl bg-[var(--bg)] px-3 py-2.5 text-left disabled:opacity-60">
                  <Avatar p={person} size={42} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-extrabold text-[var(--text)]">{person.name}</span>
                    <span className="block truncate text-xs font-semibold text-[var(--dim)]">
                      {[person.city, person.home].filter(Boolean).join(" · ")}
                    </span>
                  </span>
                  <span className="shrink-0 font-black text-[var(--accent)]">转发</span>
                </button>
              ))}
              {state.people.filter((person) => person.id !== me?.id && state.friendKeys.includes(person.id)).length === 0 && (
                <p className="py-4 text-center text-sm font-bold text-[var(--dim)]">
                  还没有互关好友，先互关成为好友，再回来转发名片
                </p>
              )}
            </div>
          </Sheet>,
          document.body,
        )}

        <ProfileOverview p={p} state={state} myActs={myActs} isMe={isMe}
          upcomingActs={upcomingActs} pastActs={pastActs} onOpenActivity={onOpenActivity}
          />

        {/* 三个栏：关于我（旅行标签）、运动（户外+城市运动类目全放这栏供选）、
            兴趣（夜生活、吃饭、咖啡这类，只显示自己选的几个，不自动塞一堆） */}
        <h3 className="mt-8 text-sm font-black tracking-widest text-[var(--dim)]">关于我</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {p.travelerTypes.map((t) => {
            const on = p.travelerTypes.includes(t);
            const shared = me?.travelerTypes.includes(t);
            const style = on || shared
              ? { background: "var(--surface)", color: "var(--accent)", border: "2px solid var(--accent)" }
              : { background: "#ffe4ec", color: "var(--text)", border: "2px solid transparent" };
            const inner = (<><span aria-hidden>{TRAVELER_TYPES.find((x) => x.name === t)?.icon ?? "🎒"}</span>{t}</>);
            return isMe ? (
              <button key={t} type="button" aria-pressed={on} aria-label={`关于我 ${t}`}
                disabled={saveStyle.isPending}
                onClick={() => {
                  const next = p.travelerTypes.filter((x) => x !== t);
                  saveStyle.mutate({ travelerTypes: next, interests: p.interests });
                }}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-extrabold disabled:opacity-60" style={style}>
                {inner}
              </button>
            ) : (
              <span key={t} className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-extrabold" style={style}>{inner}</span>
            );
          })}
          {p.travelerTypes.length === 0 && <span className="text-[var(--dim)]">还没选</span>}
        </div>
        <h3 className="mt-8 text-lg font-black text-[var(--text)]">户外运动与兴趣</h3>
        <p className="mt-4 text-sm font-black tracking-widest text-[var(--dim)]">户外运动</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {SPORT_KEYS.filter((k) => p.interests.map(normalizeCat).includes(k)).slice(0, 5).map((i) => {
            const on = p.interests.map(normalizeCat).includes(i);
            const shared = me?.interests.map(normalizeCat).includes(i);
            const style = on || shared
              ? { background: "var(--surface)", color: "var(--accent)", border: "2px solid var(--accent)" }
              : { background: "#ffe4ec", color: "var(--text)", border: "2px solid transparent" };
            const inner = (<><CatGlyph catKey={i} icon={catIcon(i)} size={19} />{i}</>);
            return isMe ? (
              <button key={i} type="button" aria-pressed={on} aria-label={`户外运动 ${i}`}
                disabled={saveStyle.isPending}
                onClick={() => {
                  const cur = [...new Set(p.interests.map(normalizeCat))];
                  const next = cur.filter((x) => x !== i);
                  if (next.length === 0) { setNotice("至少留一个"); return; }
                  saveStyle.mutate({ travelerTypes: p.travelerTypes, interests: next });
                }}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-extrabold disabled:opacity-60" style={style}>
                {inner}
              </button>
            ) : (
              <span key={i} className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-extrabold" style={style}>{inner}</span>
            );
          })}
          {!p.interests.some((i) => SPORT_KEYS.includes(normalizeCat(i))) && <span className="text-[var(--dim)]">还没选</span>}
        </div>
        <p className="mt-6 text-sm font-black tracking-widest text-[var(--dim)]">兴趣</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {[...new Set(p.interests.map(normalizeCat))].filter((i) => !SPORT_KEYS.includes(i)).slice(0, 5).map((i) => {
            const style = { background: "var(--surface)", color: "var(--accent)", border: "2px solid var(--accent)" };
            const inner = (<><CatGlyph catKey={i} icon={catIcon(i)} size={19} />{i}</>);
            return isMe ? (
              <button key={i} type="button" aria-pressed aria-label={`兴趣 ${i}，点按取消`}
                disabled={saveStyle.isPending}
                onClick={() => {
                  const cur = [...new Set(p.interests.map(normalizeCat))];
                  const next = cur.filter((x) => x !== i);
                  if (next.length === 0) { setNotice("至少留一个"); return; }
                  saveStyle.mutate({ travelerTypes: p.travelerTypes, interests: next });
                }}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-extrabold disabled:opacity-60" style={style}>
                {inner}
              </button>
            ) : (
              <span key={i} className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-extrabold" style={style}>{inner}</span>
            );
          })}
          {!p.interests.some((i) => !SPORT_KEYS.includes(normalizeCat(i))) && <span className="text-[var(--dim)]">还没选</span>}
        </div>
        {socialKind && createPortal(
          <Sheet
            title={`${p.name}的${socialKind === "mutual" ? "互关" : socialKind === "following" ? "关注" : "粉丝"}`}
            onClose={() => setSocialKind(null)}>
            {socialQ.isPending ? (
              <p className="py-6 text-center font-bold text-[var(--dim)]">加载中…</p>
            ) : socialQ.error ? (
              <p role="alert" className="py-6 text-center font-bold text-red-500">
                {socialQ.error instanceof Error ? socialQ.error.message : "名单加载失败"}
              </p>
            ) : (() => {
              const people = (socialQ.data?.profileKeys ?? [])
                .map((key) => allPeople.find((x) => x.id === key))
                .filter((x): x is Profile => Boolean(x));
              if (people.length === 0) {
                return (
                  <p className="py-6 text-center font-bold text-[var(--dim)]">
                    {socialKind === "mutual" ? "还没有互关的搭子"
                      : socialKind === "following" ? "还没有关注的搭子" : "还没有粉丝"}
                  </p>
                );
              }
              return (
                <div className="space-y-1">
                  {people.map((person) => (
                    <button key={person.id} type="button"
                      aria-label={`看${person.name}的个人资料`}
                      onClick={() => setNestedPersonId(person.id)}
                      className="flex w-full items-center gap-3 rounded-2xl bg-[var(--surface)] p-3 text-left shadow-sm">
                      <Avatar p={person} size={46} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-extrabold text-[var(--text)]">{person.name}</span>
                        {person.city && (
                          <span className="block truncate text-sm font-semibold text-[var(--dim)]">{person.city}</span>
                        )}
                      </span>
                      <span aria-hidden className="text-lg font-black text-[var(--dim)]">›</span>
                    </button>
                  ))}
                </div>
              );
            })()}
          </Sheet>,
          document.body,
        )}
        {nestedPerson && createPortal(
          <PersonProfileSheet
            p={nestedPerson}
            state={state}
            onClose={() => setNestedPersonId(null)}
            onDm={(pp) => { setNestedPersonId(null); setSocialKind(null); onDm(pp); }}
            onOpenActivity={onOpenActivity}
          />,
          document.body,
        )}
      </div>
    </div>
  );
}

// ---------- 举报活动：活动卡右上角红色感叹号点进来，选原因 + 补充说明（必填）提交 ----------
const REPORT_REASONS = [
  "诈骗", "垃圾信息", "商业推广", "不当或色情内容", "约会意图",
  "虚假活动", "涉及未成年人", "安全问题", "其他",
] as const;

function ReportActivitySheet({
  a, onClose,
}: {
  a: Activity;
  onClose: () => void;
}) {
  const [reasons, setReasons] = useState<string[]>([]);
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const submit = useMutation({
    mutationFn: () => api.reportActivity({
      activityId: a.id,
      reasons: reasons as (typeof REPORT_REASONS)[number][],
      details: details.trim(),
    }),
    onSuccess: () => setDone(true),
    onError: (e) => setError(e instanceof Error ? e.message : "提交失败，请重试"),
  });
  const toggle = (r: string) =>
    setReasons((prev) => (prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r]));
  return (
    <Sheet title="举报活动" onClose={onClose} hideHint>
      {done ? (
        <div className="py-6 text-center">
          <p className="text-5xl" aria-hidden>✅</p>
          <p className="mt-3 text-lg font-black text-[var(--text)]">举报已提交，谢谢你</p>
          <p className="mt-1 text-sm text-[var(--dim)]">我们会核查磨坊活动《{a.title}》，有问题会处理。</p>
          <button type="button" onClick={onClose}
            className="mt-5 w-full rounded-full py-3.5 font-black text-white"
            style={{ background: "var(--accent)" }}>
            知道了
          </button>
        </div>
      ) : (
        <form onSubmit={(e) => {
          e.preventDefault();
          if (reasons.length === 0) return setError("请至少选择一个举报原因");
          if (!details.trim()) return setError("请填写补充说明");
          setError("");
          submit.mutate();
        }}>
          <p className="text-sm font-semibold text-[var(--dim)]">
            你正在举报磨坊活动<span className="font-black text-[var(--text)]">《{a.title}》</span>
          </p>
          <p className="mt-4 font-bold text-[var(--dim)]">选择原因（可多选）</p>
          <div className="mt-1">
            {REPORT_REASONS.map((r) => (
              <label key={r} className="flex cursor-pointer items-center gap-3 px-1 py-2.5">
                <input type="checkbox" checked={reasons.includes(r)} onChange={() => toggle(r)}
                  aria-label={`举报原因 ${r}`} className="h-6 w-6 shrink-0 accent-[#ff4d6d]" />
                <span className="text-lg font-bold text-[var(--text)]">{r}</span>
              </label>
            ))}
          </div>
          <label className="mt-4 block font-bold text-[var(--dim)]" htmlFor="report-details">
            补充说明（必填）
          </label>
          <textarea id="report-details" {...FIELDS.reportActivity.details}
            value={details} onChange={(e) => setDetails(e.target.value)}
            placeholder="补充说明（必填）：请写明具体情况，方便我们核查…"
            className={`${inputCls} mt-2 min-h-28`} />
          {error && <p role="alert" className="mt-2 font-bold text-red-500">{error}</p>}
          <div className="mt-5 flex justify-end gap-3">
            <button type="button" onClick={onClose}
              className="rounded-full bg-[var(--surface)] px-8 py-3 font-black text-[var(--dim)] shadow-sm">
              取消
            </button>
            <button type="submit" disabled={submit.isPending}
              className="rounded-full px-8 py-3 font-black text-white shadow-lg disabled:opacity-60"
              style={{ background: "#ff5a5f" }}>
              {submit.isPending ? "提交中…" : "提交"}
            </button>
          </div>
        </form>
      )}
    </Sheet>
  );
}

// ---------- 地图：我的位置 + 附近的人 + 活动 ----------

function PersonLine({
  p, me, onDm, extra, onProfile, relation = "none",
}: {
  p: Profile;
  me: Profile;
  onDm: (p: Profile) => void;
  extra?: ReactNode;
  onProfile?: (p: Profile) => void;
  // mutual 已互关（好友）/ following 我已关注 / incoming 对方关注了我 / none 没关系
  relation?: "mutual" | "following" | "incoming" | "none";
}) {
  const invalidate = useInvalidate();
  const [menu, setMenu] = useState(false);
  const [notice, setNotice] = useState("");
  const shared = p.interests.filter((i) => me.interests.includes(i));
  const follow = useMutation({
    // 关注按钮可切换：已关注/已互关再点一下就取关
    mutationFn: async () => (relation === "mutual" || relation === "following"
      ? { ...(await api.removeFriend({ targetKey: p.id })), mutual: false, removed: true }
      : { ...(await api.addFriend({ targetKey: p.id })), removed: false }),
    onSuccess: (r) => {
      invalidate();
      setNotice(r.removed
        ? `已取消关注${p.name}`
        : r.mutual
          ? `🎉 你和${p.name}已互关，成为好友了，可以正常私信`
          : `已关注${p.name}，可以先发一条私信；对方回关互关后就能正常私信`);
    },
    onError: (e) => setNotice(e instanceof Error ? e.message : "操作失败，请重试"),
  });
  const block = useMutation({
    mutationFn: () => api.toggleBlock({ targetKey: p.id, block: true }),
    onSuccess: invalidate,
  });
  const report = useMutation({
    mutationFn: () => api.reportUser({ targetKey: p.id, reason: "用户在 App 内举报" }),
    onSuccess: () => setNotice("已举报，谢谢反馈"),
  });
  return (
    <div className="rounded-[var(--radius)] bg-[var(--surface)] p-4 shadow-sm">
      <div className="flex items-start gap-3">
        {onProfile ? (
          <button type="button" aria-label={`查看${p.name}的个人主页`} onClick={() => onProfile(p)} className="shrink-0">
            <Avatar p={p} size={56} />
          </button>
        ) : (
          <Avatar p={p} size={56} />
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-lg font-extrabold text-[var(--text)]">{p.name}</span>
            <span role="img" aria-label={`${p.name}段位${rankOf(p.medalLevel).name}`}
              className="inline-flex shrink-0">
              <RankPlaque level={p.medalLevel} />
            </span>
            {p.ratingAvg !== null && (
              <span className="text-sm font-semibold text-amber-500">
                ★ {p.ratingAvg}（{p.ratingCount}）
              </span>
            )}
          </div>
          <ActivityIconsRow joinedCats={p.joinedCats} />
          {p.destination && (
            <p className="mt-1 text-sm text-[var(--dim)]">下一站 {p.destination}</p>
          )}
          {p.bio && <p className="mt-1 text-sm text-[var(--text)]">{p.bio}</p>}
          <div className="mt-2 flex flex-wrap gap-1.5">
            {p.languages.map((l) => (
              <span key={l} className="rounded-full bg-[var(--bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--dim)]">{l}</span>
            ))}
            {p.interests.map((i) => (
              <span
                key={i}
                className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                style={
                  shared.includes(i)
                    ? { background: "var(--accent)", color: "#fff" }
                    : { background: "var(--bg)", color: "var(--dim)" }
                }
              >
                {i}
              </span>
            ))}
          </div>
          {shared.length > 0 && (
            <p className="mt-2 text-sm font-bold" style={{ color: "var(--accent)" }}>
              和你都喜欢：{shared.join("、")}
            </p>
          )}
          {extra}
          {notice && <p role="status" className="mt-2 text-sm font-semibold text-[var(--green)]">{notice}</p>}
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          aria-label={relation === "mutual" || relation === "following" ? `取消关注${p.name}` : relation === "incoming" ? `回关${p.name}` : `关注${p.name}`}
          disabled={follow.isPending}
          onClick={() => follow.mutate()}
          className="flex-1 rounded-full bg-[var(--bg)] py-2.5 font-extrabold text-[var(--text)] disabled:opacity-70"
          style={{ border: "1.5px solid var(--border)" }}
        >
          {relation === "mutual" ? "✅ 已互关" : relation === "following" ? "已关注" : relation === "incoming" ? "回关" : follow.isPending ? "关注中…" : "＋ 关注"}
        </button>
        <button
          type="button"
          aria-label={`私信${p.name}`}
          onClick={() => {
            // 没关注不能私信；关注了可以先发一条，互关后正常私信
            if (relation !== "mutual" && relation !== "following") {
              setNotice(`先关注${p.name}再私信：关注后可以先发一条，互关成为好友后就能正常私信`);
              return;
            }
            onDm(p);
          }}
          className="flex-1 rounded-full py-2.5 font-extrabold text-white"
          style={{ background: "var(--accent)" }}
        >
          私信
        </button>
        <button
          type="button"
          aria-label={`更多操作 ${p.name}`}
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
          className="w-12 rounded-full bg-[var(--bg)] text-lg text-[var(--text)]"
        >
          ···
        </button>
      </div>
      {menu && (
        <div className="mt-2 flex gap-2">
          <button type="button" onClick={() => report.mutate()} disabled={report.isPending}
            className="flex-1 rounded-full bg-[var(--bg)] py-2 text-sm font-bold text-[var(--text)]">
            举报
          </button>
          <button type="button" onClick={() => block.mutate()} disabled={block.isPending}
            className="flex-1 rounded-full bg-[var(--bg)] py-2 text-sm font-bold text-red-500">
            拉黑
          </button>
        </div>
      )}
    </div>
  );
}

function ActivityCard({
  a, peopleById, onOpen, badge,
}: {
  a: Activity;
  peopleById: Map<string, Profile>;
  onOpen: (a: Activity) => void;
  badge?: string;
}) {
  const host = peopleById.get(a.hostKey);
  // 发起人排第一：就算发起人不在报名名单里，头像也照样按 photoUrl 显示
  const members = [a.hostKey, ...a.memberKeys.filter((k) => k !== a.hostKey)]
    .map((k) => peopleById.get(k))
    .filter((p): p is Profile => Boolean(p));
  return (
    <button
      type="button"
      onClick={() => onOpen(a)}
      className="block w-full rounded-[var(--radius)] bg-[var(--surface)] p-4 text-left shadow-sm"
      aria-label={`活动 ${a.title}`}
    >
      <div className="flex items-start gap-3">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--bg)] text-3xl" aria-hidden>
          {catIcon(a.category)}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-lg font-extrabold text-[var(--text)]">{a.title}</span>
            {badge && (
              <span className="rounded-full px-2 py-0.5 text-xs font-bold text-white" style={{ background: "var(--accent)" }}>
                {badge}
              </span>
            )}
            {a.womenOnly && (
              <span className="rounded-full bg-pink-100 px-2 py-0.5 text-xs font-bold text-pink-600">女生专属</span>
            )}
            {a.joined && (
              <span className="rounded-full px-2 py-0.5 text-xs font-bold text-white" style={{ background: "var(--green)" }}>
                已加入
              </span>
            )}
          </div>
          <p className="mt-0.5 text-sm font-semibold" style={{ color: "var(--accent)" }}>
            {fmtTime(a.startsAt)} · {a.city}{a.place ? ` · ${a.place}` : ""}
          </p>
          <p className="flex items-center gap-1.5 text-sm text-[var(--dim)]">
            {host && <Avatar p={host} size={22} />}
            <span>
              {host ? `${host.name} 发起` : "搭子发起"} · 报名 {a.memberKeys.length}/{a.maxPeople} 人
              {a.memberKeys.length >= a.maxPeople ? " · 已满员" : ""}
            </span>
          </p>
          {(a.routeLength || a.elevation || a.level || a.carpoolFee) && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {a.routeLength && (
                <span className="rounded-full bg-[var(--bg)] px-2.5 py-0.5 text-xs font-bold text-[var(--dim)]">
                  🥾 {a.routeLength}
                </span>
              )}
              {a.elevation && (
                <span className="rounded-full bg-[var(--bg)] px-2.5 py-0.5 text-xs font-bold text-[var(--dim)]">
                  ⬆️ {a.elevation}
                </span>
              )}
              {a.level && (
                <span className="rounded-full bg-[var(--bg)] px-2.5 py-0.5 text-xs font-bold text-[var(--dim)]">
                  {a.level}
                </span>
              )}
              {a.carpoolFee && (
                <span className="rounded-full bg-[var(--bg)] px-2.5 py-0.5 text-xs font-bold text-[var(--dim)]">
                  🚗 拼车费 {a.carpoolFee}
                </span>
              )}
            </div>
          )}
          {members.length > 0 && (
            <div className="mt-2 flex -space-x-2">
              {members.slice(0, 6).map((m) => (
                <span key={m.id} className="rounded-full border-2 border-[var(--surface)]">
                  <Avatar p={m} size={30} />
                </span>
              ))}
            </div>
          )}
        </div>
        <span className="text-xl text-[var(--dim)]" aria-hidden>›</span>
      </div>
    </button>
  );
}

function ActivityDetail({
  a, state, onClose, onChat, onProfile,
}: {
  a: Activity;
  state: State;
  onClose: () => void;
  onChat: (t: Thread) => void;
  onProfile?: (p: Profile) => void;
}) {
  const invalidate = useInvalidate();
  const me = state.me;
  const [error, setError] = useState("");
  const [stars, setStars] = useState<Record<string, number>>({});
  const [showNotice, setShowNotice] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [editing, setEditing] = useState(false);
  const [showTrailNav, setShowTrailNav] = useState(false);
  const mySignup = a.signups.find((s) => s.profileKey === me?.id);
  const [signupName, setSignupName] = useState(mySignup?.signupName || me?.name || "");
  const [fromPlace, setFromPlace] = useState(mySignup?.fromPlace || "");
  const [transport, setTransport] = useState(mySignup?.transport || "自驾");
  // 免责声明同意：之前同意过就预先勾上；活动没写声明时根本不显示、也不要求
  const [waiverOk, setWaiverOk] = useState(mySignup?.agreedWaiver ?? false);
  const peopleById = useMemo(() => {
    const m = new Map<string, Profile>();
    if (state.me) m.set(state.me.id, state.me);
    for (const p of state.people) m.set(p.id, p);
    return m;
  }, [state]);
  const host = peopleById.get(a.hostKey);
  const cityStyle = isCityActivity(a);
  const isPast = new Date(a.startsAt).getTime() < Date.now();
  const full = a.memberKeys.length >= a.maxPeople;

  const join = useMutation({
    mutationFn: () =>
      api.joinActivity({
        activityId: a.id,
        signupName: signupName.trim(),
        fromPlace: fromPlace.trim(),
        transport,
        agreedWaiver: waiverOk,
      }),
    onSuccess: () => { setError(""); invalidate(); },
    onError: (e) => setError(e instanceof Error ? e.message : "报名失败"),
  });
  const leave = useMutation({
    mutationFn: () => api.leaveActivity({ activityId: a.id }),
    onSuccess: () => { invalidate(); onClose(); },
    onError: (e) => setError(e instanceof Error ? e.message : "操作失败"),
  });
  const review = useMutation({
    mutationFn: (toKey: string) =>
      api.addReview({ activityId: a.id, toKey, stars: stars[toKey] ?? 5, text: "" }),
    onSuccess: invalidate,
    onError: (e) => setError(e instanceof Error ? e.message : "评价失败"),
  });

  const submitJoin = () => {
    if (!signupName.trim()) return setError(cityStyle ? "请填你的名字" : "请填接龙名字");
    // 地址只在第一次报名时必填：已报名的人地址只有发起人能看，自己也读不回，
    // 改接龙时留空就是保持原样（服务端同口径）
    if (!cityStyle && !a.joined && !fromPlace.trim()) return setError("请填你的地址");
    // 免责声明只在活动写了声明时才要求同意，没写就不拦
    if (a.disclaimer && !waiverOk) return setError("请先阅读并同意免责声明再报名");
    setError("");
    join.mutate();
  };

  const aCoord = activityCoord(a);
  // 户外活动点进去能开步道导航：先按标题/集合点对上磨坊路线，
  // 对不上再看集合点坐标附近 1 公里内有没有路线
  const trailGuide = (() => {
    if (cityStyle) return null;
    const text = `${a.title} ${a.place} ${a.spots}`;
    const byText = ROUTE_GUIDES.find((g) =>
      (g.meetName.length >= 4 && text.includes(g.meetName))
      || text.includes(guideDisplayTitle(g.title)));
    if (byText) return byText;
    if (!aCoord) return null;
    const near = ROUTE_GUIDES
      .map((g) => ({ g, d: distanceKm(aCoord, g) }))
      .filter((x) => x.d < 1)
      .sort((x, y) => x.d - y.d)[0];
    return near?.g ?? null;
  })();
  const detailRows: [string, string][] = [
    [cityStyle ? "时间" : "集合时间", fmtTime(a.startsAt)],
    [cityStyle ? "地点" : "集合地点", a.place || a.city],
    ...(aCoord
      ? [["GPS", `${aCoord.lat}, ${aCoord.lng}`] as [string, string]]
      : []),
    ...(a.routeLength ? [["路线长度", a.routeLength] as [string, string]] : []),
    ...(a.elevation ? [["上升坡度", a.elevation] as [string, string]] : []),
    ...(a.level ? [["综合等级", a.level] as [string, string]] : []),
    ...(a.radioFreq ? [["对讲机频率", a.radioFreq] as [string, string]] : []),
    ...(a.carpoolFee ? [["拼车费", a.carpoolFee] as [string, string]] : []),
  ];
  const hasRatings = RATING_LABELS.some(([k]) => a.ratings[k] > 0);

  return (
    <Sheet title={`${catIcon(a.category)} ${a.title}`} onClose={onClose}
      titleAction={(
        <button type="button" aria-label={`举报活动 ${a.title}`}
          onClick={() => setShowReport(true)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-base font-black text-red-500"
          style={{ border: "2px solid #e03131" }}>
          <span aria-hidden>!</span>
        </button>
      )}>
      {a.note && <p className="whitespace-pre-wrap text-[var(--text)]">{a.note}</p>}
      {a.spots && (
        <p className="mt-2 whitespace-pre-wrap font-bold leading-relaxed text-[var(--text)]">
          {a.spots}
        </p>
      )}
      <p className="mt-2 text-sm text-[var(--dim)]">
        {host && onProfile ? (
          <button type="button" aria-label={`看${host.name}的个人资料`}
            onClick={() => onProfile(host)}
            className="font-extrabold text-[var(--accent)] underline underline-offset-2">
            {host.name}
          </button>
        ) : host ? host.name : ""} 发起 · {a.city}
        {a.womenOnly ? " · 女生专属" : ""}
      </p>

      <div className="mt-4 space-y-1.5 rounded-[var(--radius)] bg-[var(--surface)] p-4">
        {detailRows.map(([k, v]) => (
          <p key={k} className="text-sm text-[var(--text)]">
            <span className="font-extrabold">{k}：</span>
            <span className={k === "集合时间" || k === "时间" ? "font-bold text-[var(--accent)]" : ""}>{v}</span>
          </p>
        ))}
      </div>

      {hasRatings && (
        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 rounded-[var(--radius)] bg-[var(--surface)] p-4">
          {RATING_LABELS.map(([k, label]) => (
            <p key={k} className="flex items-center justify-between text-sm text-[var(--text)]">
              <span className="font-bold">{label}</span>
              <Stars value={a.ratings[k]} />
            </p>
          ))}
        </div>
      )}

      {a.equipment && (
        <div className="mt-4">
          <h3 className="text-base font-extrabold text-[var(--text)]">装备要求</h3>
          <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-[var(--text)]">
            {a.equipment}
          </p>
        </div>
      )}

      {aCoord && (
        <div className="mt-4">
          <div className="overflow-hidden rounded-[var(--radius)]">
            <MapViewer
              places={[{ label: a.place || a.title, lat: aCoord.lat, lng: aCoord.lng }]}
              marker={(_place, _i, selected) => dotMarker("#e03131", selected)}
              center={aCoord}
              zoom={12}
              className="h-48 w-full"
              onUnavailable={() => undefined}
            />
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {trailGuide && me && (
              <button type="button"
                aria-label={`步道导航 ${guideDisplayTitle(trailGuide.title)}`}
                onClick={() => setShowTrailNav(true)}
                className="rounded-full px-4 py-2 text-sm font-extrabold text-[#10240f]"
                style={{ background: "#7ee787" }}>
                🧭 步道导航（山里小路）
              </button>
            )}
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${aCoord.lat},${aCoord.lng}`}
              target="_blank" rel="noopener"
              className="inline-block rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-extrabold text-[var(--text)]"
            >
              🚗 导航到集合点
            </a>
          </div>
        </div>
      )}

      {!cityStyle && (
      <div className="mt-4 flex gap-2">
        <button type="button" onClick={() => setShowNotice(true)}
          className="flex-1 rounded-full bg-[var(--surface)] py-2.5 text-sm font-extrabold text-[var(--text)]">
          📋 参加活动须知
        </button>
        <button type="button" onClick={() => setShowRules(true)}
          className="flex-1 rounded-full bg-[var(--surface)] py-2.5 text-sm font-extrabold text-[var(--text)]">
          ⛰️ 登山队队规
        </button>
      </div>
      )}

      <h3 className="mt-6 text-base font-extrabold text-[var(--text)]">
        {cityStyle ? "报名" : "报名接龙"}（{a.memberKeys.length}/{a.maxPeople} {cityStyle ? "人" : "名"}{full ? " · 已满员" : ""}）
      </h3>
      {cleanSignupRules(a.signupRules) && (
        <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-[var(--dim)]">
          {cleanSignupRules(a.signupRules)}
        </p>
      )}
      <ol className="mt-3 space-y-2">
        {a.signups.map((s, i) => {
          const person = peopleById.get(s.profileKey);
          const name = s.signupName || person?.name || "搭子";
          const reviewed = state.myReviews.some(
            (r) => r.activityId === a.id && r.toKey === s.profileKey,
          );
          const canReview =
            isPast && a.joined && me && s.profileKey !== me.id && !reviewed;
          return (
            <li key={s.profileKey}
              className="flex items-center gap-3 rounded-2xl bg-[var(--surface)] p-3">
              <span className="w-6 shrink-0 text-center font-black text-[var(--accent)]">
                {i + 1}
              </span>
              {person && onProfile ? (
                <button type="button" aria-label={`看${name}的个人资料`}
                  onClick={() => onProfile(person)} className="shrink-0 rounded-full">
                  <Avatar p={person} size={40} />
                </button>
              ) : person ? <Avatar p={person} size={40} /> : null}
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-x-1.5 font-bold text-[var(--text)]">
                  {person && onProfile ? (
                    <button type="button" aria-label={`看${name}的个人资料`}
                      onClick={() => onProfile(person)}
                      className="min-h-0 font-extrabold text-[var(--accent)] underline underline-offset-2">
                      {name}
                    </button>
                  ) : name}
                  {person && (
                    <span role="img" aria-label={`${name}段位${rankOf(person.medalLevel).name}`}
                      className="inline-flex shrink-0">
                      <RankPlaque level={person.medalLevel} />
                    </span>
                  )}
                  {s.fromPlace ? ` ${s.fromPlace}` : ""}
                  {s.transport ? ` ${s.transport}` : ""}
                  {s.profileKey === a.hostKey ? "（发起人）" : ""}
                </p>
                {canReview && (
                  <div className="mt-1 flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} type="button" aria-label={`给${name}打${n}星`}
                        onClick={() => setStars({ ...stars, [s.profileKey]: n })}
                        className="text-2xl leading-none"
                        style={{ color: (stars[s.profileKey] ?? 5) >= n ? "#F59E0B" : "var(--border)" }}>
                        ★
                      </button>
                    ))}
                    <button type="button" onClick={() => review.mutate(s.profileKey)}
                      disabled={review.isPending}
                      className="ml-2 rounded-full px-3 py-1 text-sm font-bold text-white"
                      style={{ background: "var(--accent)" }}>
                      提交评价
                    </button>
                  </div>
                )}
                {reviewed && <p className="text-sm font-semibold text-[var(--green)]">已评价 ✓</p>}
              </div>
            </li>
          );
        })}
        {a.signups.length === 0 && (
          <li className="rounded-2xl bg-[var(--surface)] p-4 text-sm text-[var(--dim)]">
            还没有人接龙，你来当第一个
          </li>
        )}
      </ol>


      {error && <p role="alert" className="mt-4 font-semibold text-red-500">{error}</p>}

      {a.disclaimer && (
        <div className="mt-6 rounded-[var(--radius)] bg-[var(--surface)] p-4">
          <h3 className="font-extrabold text-[var(--text)]">📜 免责声明</h3>
          <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-[var(--text)]">
            {a.disclaimer}
          </p>
          {a.disclaimerUrl && (
            <a href={a.disclaimerUrl} target="_blank" rel="noopener"
              className="mt-2 inline-block text-sm font-extrabold text-[var(--accent)] underline underline-offset-2">
              查看免责声明原文
            </a>
          )}
          {!isPast && me && (
            <button type="button" role="checkbox" aria-checked={waiverOk}
              aria-label="我已阅读并同意这份免责声明"
              onClick={() => setWaiverOk(!waiverOk)}
              className="mt-3 flex w-full items-center gap-2.5 rounded-2xl bg-[var(--bg)] px-4 py-3 text-left">
              <span aria-hidden
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-sm font-black text-white"
                style={{ background: waiverOk ? "var(--accent)" : "var(--border)" }}>
                {waiverOk ? "✓" : ""}
              </span>
              <span className="font-extrabold text-[var(--text)]">我已阅读并同意这份免责声明</span>
            </button>
          )}
        </div>
      )}

      {!isPast && me && (
        <div className="mt-6 space-y-4 rounded-[var(--radius)] bg-[var(--surface)] p-4">
          <h3 className="font-extrabold text-[var(--text)]">
            {cityStyle
              ? (a.joined ? "我的报名（可修改）" : "报名参加")
              : (a.joined ? "我的接龙（可修改）" : "参与接龙")}
          </h3>
          <div>
            <label className={labelCls} htmlFor="join-name">{cityStyle ? "你的名字" : "名字"}</label>
            <input id="join-name" {...FIELDS.joinActivity.signupName} className={inputCls}
              value={signupName} onChange={(e) => setSignupName(e.target.value)}
              placeholder="你的名字" />
          </div>
          {!cityStyle && (
          <>
          <div>
            <label className={labelCls} htmlFor="join-from">地址</label>
            <input id="join-from" {...FIELDS.joinActivity.fromPlace} className={inputCls}
              value={fromPlace} onChange={(e) => setFromPlace(e.target.value)}
              placeholder={a.joined ? "已保存，只有发起人能看到；要改就重新填" : "比如：NY / Flushing / Edison NJ"} />
          </div>
          <div>
            <span className={labelCls}>自驾还是拼车</span>
            <Chips options={["自驾", "拼车", "自驾可带人"]} value={[transport]}
              onToggle={(v) => setTransport(v[0] ?? "自驾")} multi={false} />
          </div>
          </>
          )}
          <PinkButton onClick={submitJoin} disabled={join.isPending || (!a.joined && full)}>
            {join.isPending
              ? "提交中…"
              : a.joined
                ? (cityStyle ? "保存我的报名" : "保存我的接龙")
                : full
                  ? "已满员"
                  : cityStyle ? "报名参加" : "参与接龙报名"}
          </PinkButton>
        </div>
      )}

      <div className="mt-6 space-y-3">
        {a.joined && (
          <PinkButton
            onClick={() =>
              onChat({
                kind: "activity", ref: String(a.id), title: a.title,
                subtitle: "活动群聊", lastText: "", lastAt: null, category: a.category,
              })
            }
          >
            💬 进活动群聊约集合
          </PinkButton>
        )}
        {a.mine && (
          <button type="button" onClick={() => setEditing(true)}
            className="w-full rounded-full bg-[var(--surface)] py-3 font-extrabold text-[var(--text)]">
            ✏️ 编辑活动
          </button>
        )}
        {a.joined && (
          <button type="button" onClick={() => leave.mutate()} disabled={leave.isPending}
            className="w-full rounded-full bg-[var(--surface)] py-3 font-bold text-red-500">
            {a.mine ? "取消这个活动" : cityStyle ? "退出活动" : "退出活动（请在周五前发消息给发起人）"}
          </button>
        )}
      </div>

      {showReport && <ReportActivitySheet a={a} onClose={() => setShowReport(false)} />}
      {showNotice && <NoticeSheet onClose={() => setShowNotice(false)} />}
      {showRules && <TeamRulesSheet onClose={() => setShowRules(false)} />}
      {editing && me && (cityStyle ? (
        <CityActivityForm me={me} initial={a} onClose={() => setEditing(false)} />
      ) : (
        <ActivityForm me={me} initial={a} onClose={() => setEditing(false)} />
      ))}
      {showTrailNav && trailGuide && me && (
        <ExploreRouteSheet guide={trailGuide} state={state} me={me}
          onClose={() => setShowTrailNav(false)} />
      )}
    </Sheet>
  );
}

function toLocalInput(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

// 发起活动：日期（标题行前面）和集合时间分开选，合起来还是 startsAt。
// 新发起时日期默认明天上午 9 点，填好标题就能发，不用先跟日期选择器较劲。
function useStartDateTime(initial?: Activity) {
  const [startsAt, setStartsAt] = useState(() => {
    if (initial) return toLocalInput(initial.startsAt);
    const d = new Date();
    d.setDate(d.getDate() + 1);
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T09:00`;
  });
  const startDate = startsAt.slice(0, 10);
  const startTime = startsAt.slice(11, 16);
  const setStartDate = (d: string) =>
    setStartsAt(d ? `${d}T${startTime || "09:00"}` : "");
  const setStartTime = (t: string) =>
    setStartsAt(
      t
        ? `${startDate || toLocalInput(new Date().toISOString()).slice(0, 10)}T${t}`
        : startDate
          ? `${startDate}T09:00`
          : "",
    );
  return { startsAt, startDate, startTime, setStartDate, setStartTime };
}

function ActivityForm({
  me, initial, onClose,
}: {
  me: Profile;
  initial?: Activity;
  onClose: () => void;
}) {
  const invalidate = useInvalidate();
  const [title, setTitle] = useState(initial?.title ?? "");
  const [category, setCategory] = useState(initial ? normalizeCat(initial.category) : "徒步");
  const [city, setCity] = useState(initial?.city ?? me.city);
  const [place, setPlace] = useState(
    initial?.place ?? defaultPlaceForCategory("徒步")?.name ?? "",
  );
  const { startsAt, startDate, startTime, setStartDate, setStartTime } = useStartDateTime(initial);
  const [maxPeople, setMaxPeople] = useState(initial?.maxPeople ?? 15);
  const [note, setNote] = useState(initial?.note ?? "");
  const [coord, setCoord] = useState<{ lat: number; lng: number } | null>(
    initial && initial.lat !== null && initial.lng !== null
      ? { lat: initial.lat, lng: initial.lng }
      : initial
        ? activityCoord(initial)
        : defaultPlaceForCategory("徒步"),
  );
  const [spots, setSpots] = useState(initial?.spots ?? "");
  const [routeLength, setRouteLength] = useState(initial?.routeLength ?? "");
  const [elevation, setElevation] = useState(initial?.elevation ?? "");
  const [level, setLevel] = useState(initial?.level ?? "");
  const [ratings, setRatings] = useState<Ratings>(initial?.ratings ?? EMPTY_RATINGS);
  const [equipment, setEquipment] = useState(initial?.equipment ?? "");
  const [radioFreq, setRadioFreq] = useState(initial?.radioFreq ?? "462.750 MHz");
  const [carpoolFee, setCarpoolFee] = useState(initial?.carpoolFee ?? "");
  const [signupRules, setSignupRules] = useState(initial ? cleanSignupRules(initial.signupRules) : DEFAULT_SIGNUP_RULES);
  const [signupName, setSignupName] = useState(me.name);
  const [fromPlace, setFromPlace] = useState("");
  const [transport, setTransport] = useState("自驾");
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState("");

  const payload = () => ({
    title: title.trim(), category, city: city.trim(), place: place.trim(),
    startsAt: new Date(startsAt).toISOString(), maxPeople: Math.min(50, Math.max(2, maxPeople || 2)),
    note: note.trim(), womenOnly: false,
    lat: coord?.lat ?? null, lng: coord?.lng ?? null,
    spots: spots.trim(), routeLength: routeLength.trim(),
    elevation: elevation.trim(), level: level.trim(), ratings,
    equipment: equipment.trim(), radioFreq: radioFreq.trim(),
    carpoolFee: carpoolFee.trim(), signupRules: signupRules.trim(),
    disclaimer: "", disclaimerUrl: "",
  });

  const save = useMutation({
    mutationFn: async () =>
      initial
        ? await api.updateActivity({ activityId: initial.id, ...payload() })
        : await api.createActivity({
            ...payload(),
            signupName: signupName.trim(),
            fromPlace: fromPlace.trim(),
            transport,
          }),
    onSuccess: () => { invalidate(); onClose(); },
    onError: (e) => setError(e instanceof Error ? e.message : "保存失败"),
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return setError("请填活动标题，比如：滨洲最美瀑布群环线徒步");
    if (!city.trim()) return setError("请填城市");
    if (!startsAt) return setError("请选择日期和集合时间");
    setError("");
    save.mutate();
  };

  return (
    <Sheet title={initial ? "编辑活动" : "发起户外活动"} onClose={onClose} hideHint>
      <form onSubmit={submit} noValidate className="space-y-5">
        <CategoryPicker value={category} onChange={(c) => {
          // 换运动类型时地点跟着换到该运动的实际地点（越野公园/山/营地/雪场/沙滩…），
          // 自己手填或选过的地点不覆盖
          const oldDefault = defaultPlaceForCategory(category);
          if (!place.trim() || place === oldDefault?.name) {
            const d = defaultPlaceForCategory(c);
            if (d) { setPlace(d.name); setCoord({ lat: d.lat, lng: d.lng }); }
          }
          setCategory(c);
        }} />
        <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3">
          <div className="min-w-0">
            <label className={labelCls} htmlFor="ca-date">日期</label>
            <input id="ca-date" type="date" aria-label="活动日期，选几月几号"
              className={inputCls} value={startDate}
              onChange={(e) => setStartDate(e.target.value)} />
          </div>
          <div className="min-w-0 flex-1">
            <label className={labelCls} htmlFor="ca-title">标题</label>
            <input id="ca-title" {...FIELDS.createActivity.title} className={inputCls} value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="比如：滨州最美的瀑布" />
          </div>
        </div>
        <div>
          <label className={labelCls} htmlFor="ca-spots">路线景点（可选，一行一个）</label>
          <textarea id="ca-spots" {...FIELDS.createActivity.spots} className={inputCls} rows={3}
            value={spots} onChange={(e) => setSpots(e.target.value)}
            placeholder={"Hackers Falls / Raymondskill Falls\nRiverview Overlook"} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="min-w-0">
            <label className={labelCls} htmlFor="ca-time">集合时间</label>
            <input id="ca-time" type="time" aria-label="集合时间，几点集合"
              className={inputCls} value={startTime}
              onChange={(e) => setStartTime(e.target.value)} />
          </div>
          <div className="min-w-0">
            <label className={labelCls} htmlFor="ca-max">报名人数</label>
            <input id="ca-max" {...FIELDS.createActivity.maxPeople} className={inputCls}
              value={maxPeople} onChange={(e) => setMaxPeople(Number(e.target.value) || 2)} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelCls} htmlFor="ca-city">城市</label>
            <input id="ca-city" {...FIELDS.createActivity.city} className={inputCls} value={city}
              onChange={(e) => setCity(e.target.value)} placeholder="比如：Milford, PA" />
          </div>
          <div>
            <label className={labelCls} htmlFor="ca-fee">拼车费（可选）</label>
            <input id="ca-fee" {...FIELDS.createActivity.carpoolFee} className={inputCls}
              value={carpoolFee} onChange={(e) => setCarpoolFee(e.target.value)}
              placeholder="比如：35" />
          </div>
        </div>
        <div>
          <label className={labelCls} htmlFor="ca-place">集合地点</label>
          {/* 集合地点和展开的通用集合地点合并成一个条目 */}
          <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3">
          <input id="ca-place" {...FIELDS.createActivity.place} className={`${inputCls} border-0 bg-[var(--bg)]`} value={place}
            onChange={(e) => { setPlace(e.target.value); setCoord(coordForPlaceText(e.target.value)); }}
            placeholder="比如：River Rd, Milford, PA 18337" />
          <MeetSpotPicker
            coord={coord}
            chipBg="var(--bg)"
            onPick={(spot) => { setPlace(spot.name); setCoord({ lat: spot.lat, lng: spot.lng }); }}
            sideAction={(
              <button type="button" disabled={locating} aria-label="GPS，用我的当前位置"
                onClick={() => {
                  if (!navigator.geolocation) { setError("这个设备不支持定位，可以选上面的通用集合地点"); return; }
                  setLocating(true);
                  navigator.geolocation.getCurrentPosition(
                    (pos) => {
                      setLocating(false);
                      setCoord({ lat: pos.coords.latitude, lng: pos.coords.longitude });
                      if (!place.trim()) setPlace("我的当前位置");
                    },
                    () => { setLocating(false); setError("定位没成功，可以选上面的通用集合地点，或手动填地点"); },
                    { timeout: 10000 },
                  );
                }}
                className="shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[13px] font-bold text-[var(--text)]"
                style={{ background: "var(--surface)", border: "1.5px solid var(--border)" }}>
                {locating ? "定位中…" : "🎯 GPS"}
              </button>
            )}
          />
          <BoroughPicker
            coord={coord}
            chipBg="var(--bg)"
            onPick={(spot) => { setPlace(spot.name); setCoord({ lat: spot.lat, lng: spot.lng }); setCity("纽约"); }}
          />
          <ExploreRoutePicker
            coord={coord}
            chipBg="var(--bg)"
            onPick={(spot) => { setPlace(spot.name); setCoord({ lat: spot.lat, lng: spot.lng }); }}
          />
          {coord && (
            <p className="mt-2 text-sm font-semibold text-[var(--dim)]">
              📍 已选地点会在地图上打点 · GPS：{coord.lat.toFixed(5)}, {coord.lng.toFixed(5)}
            </p>
          )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className={labelCls} htmlFor="ca-length">路线长度</label>
            <input id="ca-length" {...FIELDS.createActivity.routeLength} className={inputCls}
              value={routeLength} onChange={(e) => setRouteLength(e.target.value)}
              placeholder="6.5 mile" />
          </div>
          <div>
            <label className={labelCls} htmlFor="ca-elev">上升坡度</label>
            <input id="ca-elev" {...FIELDS.createActivity.elevation} className={inputCls}
              value={elevation} onChange={(e) => setElevation(e.target.value)}
              placeholder="800-950 ft" />
          </div>
          <div>
            <label className={labelCls} htmlFor="ca-level">综合等级</label>
            <input id="ca-level" {...FIELDS.createActivity.level} className={inputCls}
              value={level} onChange={(e) => setLevel(e.target.value)}
              placeholder="初级/适合新手" />
          </div>
        </div>

        <div>
          <span className={labelCls}>星级（点星星打分，不打就是不显示）</span>
          <div className="space-y-1.5 rounded-[var(--radius)] bg-[var(--surface)] p-4">
            {RATING_LABELS.map(([k, label]) => (
              <div key={k} className="flex items-center justify-between">
                <span className="text-sm font-bold text-[var(--text)]">{label}</span>
                <span className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} type="button" aria-label={`${label} ${n} 星`}
                      aria-pressed={ratings[k] === n}
                      onClick={() =>
                        setRatings({ ...ratings, [k]: ratings[k] === n ? 0 : n })
                      }
                      className="text-2xl leading-none"
                      style={{ color: ratings[k] >= n ? "#F59E0B" : "var(--border)" }}>
                      ★
                    </button>
                  ))}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <span className={labelCls}>装备要求（点选装备，可多选）</span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="点选装备要求">
            {EQUIPMENT_OPTIONS.map((opt) => {
              const name = opt.split(" ")[1] ?? opt;
              const parts = equipment.split("、").map((x) => x.trim()).filter(Boolean);
              const selected = parts.some((x) => x.replace(/^\*/, "") === name);
              return (
                <button key={opt} type="button" aria-pressed={selected}
                  aria-label={`${selected ? "取消" : "选择"}装备 ${name}`}
                  onClick={() =>
                    setEquipment(
                      selected
                        ? parts.filter((x) => x.replace(/^\*/, "") !== name).join("、")
                        : [...parts, name].join("、"),
                    )
                  }
                  className="rounded-full px-3 py-1.5 text-sm font-bold"
                  style={{
                    background: selected ? "var(--accent)" : "var(--surface)",
                    color: selected ? "#fff" : "var(--text)",
                    border: `1.5px solid ${selected ? "var(--accent)" : "var(--border)"}`,
                  }}>
                  {opt}
                </button>
              );
            })}
          </div>
          <label className={`${labelCls} mt-3`} htmlFor="ca-equip">选好的装备（也可以自己改、补充）</label>
          <textarea id="ca-equip" {...FIELDS.createActivity.equipment} className={inputCls}
            rows={3} value={equipment} onChange={(e) => setEquipment(e.target.value)}
            placeholder="点上面装备就会出现在这里，也可以自己写：*背包、*徒步鞋、*登山杖…" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelCls} htmlFor="ca-radio">对讲机频率</label>
            <input id="ca-radio" {...FIELDS.createActivity.radioFreq} className={inputCls}
              value={radioFreq} onChange={(e) => setRadioFreq(e.target.value)} />
          </div>
          <div>
            <label className={labelCls} htmlFor="ca-note">备注（可选）</label>
            <input id="ca-note" {...FIELDS.createActivity.note} className={inputCls}
              value={note} onChange={(e) => setNote(e.target.value)}
              placeholder="🔥🌤️🚘🚯🚭" />
          </div>
        </div>

        {!initial && (
          <div className="space-y-4 rounded-[var(--radius)] bg-[var(--surface)] p-4">
            <h3 className="font-extrabold text-[var(--text)]">我的接龙（发起人排第1）</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls} htmlFor="ca-signame">名字</label>
                <input id="ca-signame" {...FIELDS.createActivity.signupName} className={inputCls}
                  value={signupName} onChange={(e) => setSignupName(e.target.value)} />
              </div>
              <div>
                <label className={labelCls} htmlFor="ca-from">地址</label>
                <input id="ca-from" {...FIELDS.createActivity.fromPlace} className={inputCls}
                  value={fromPlace} onChange={(e) => setFromPlace(e.target.value)}
                  placeholder="比如：NY" />
              </div>
            </div>
            <Chips options={["自驾", "拼车", "自驾可带人"]} value={[transport]}
              onToggle={(v) => setTransport(v[0] ?? "自驾")} multi={false} />
          </div>
        )}

        <div>
          <label className={labelCls} htmlFor="ca-rules">报名格式说明</label>
          <textarea id="ca-rules" {...FIELDS.createActivity.signupRules} className={inputCls}
            rows={5} value={signupRules} onChange={(e) => setSignupRules(e.target.value)} />
        </div>
        {error && <p role="alert" className="font-semibold text-red-500">{error}</p>}
        <PinkButton type="submit" disabled={save.isPending}>
          {save.isPending ? "保存中…" : initial ? "保存修改" : "开始接龙"}
        </PinkButton>
      </form>
    </Sheet>
  );
}

// ---------- 城市活动（原来那种：约饭/咖啡/逛博物馆/看游行，简单约人） ----------

type CityPreset = {
  title?: string;
  category?: string;
  place?: string;
  lat?: number;
  lng?: number;
  note?: string;
  city?: string;
};

function CityActivityForm({
  me, initial, preset, onClose,
}: {
  me: Profile;
  initial?: Activity;
  preset?: CityPreset;
  onClose: () => void;
}) {
  const invalidate = useInvalidate();
  const [title, setTitle] = useState(initial?.title ?? preset?.title ?? "");
  const [category, setCategory] = useState(
    initial ? normalizeCat(initial.category) : (preset?.category ?? "吃饭"),
  );
  // 新发起时按类型自动带实际场馆地址+坐标（吃饭带唐人街餐厅、酒吧带酒吧、
  // 咖啡带咖啡店、烧烤带烧烤店、健身带健身房、瑜伽带瑜伽馆…），可再改选
  const [place, setPlace] = useState(
    initial?.place ?? preset?.place
      ?? defaultPlaceForCategory(preset?.category ?? "吃饭")?.name ?? "",
  );
  const [coord, setCoord] = useState<{ lat: number; lng: number } | null>(
    initial && initial.lat !== null && initial.lng !== null
      ? { lat: initial.lat, lng: initial.lng }
      : preset?.lat !== undefined && preset?.lng !== undefined
        ? { lat: preset.lat, lng: preset.lng }
        : initial
          ? activityCoord(initial)
          : defaultPlaceForCategory(preset?.category ?? "吃饭"),
  );
  const { startsAt, startDate, startTime, setStartDate, setStartTime } = useStartDateTime(initial);
  const [maxPeople, setMaxPeople] = useState(initial?.maxPeople ?? 6);
  const [note, setNote] = useState(initial?.note ?? preset?.note ?? "");
  const [womenOnly, setWomenOnly] = useState(initial?.womenOnly ?? false);
  const [error, setError] = useState("");

  const payload = () => ({
    title: title.trim(), category, city: initial?.city ?? preset?.city ?? "纽约", place: place.trim(),
    startsAt: new Date(startsAt).toISOString(), maxPeople: Math.min(50, Math.max(2, maxPeople || 2)),
    note: note.trim(), womenOnly,
    lat: coord?.lat ?? null, lng: coord?.lng ?? null,
    spots: "", routeLength: "", elevation: "", level: "", ratings: EMPTY_RATINGS,
    equipment: "", radioFreq: "", carpoolFee: "", signupRules: "",
    disclaimer: "", disclaimerUrl: "",
  });

  const save = useMutation({
    mutationFn: async () =>
      initial
        ? await api.updateActivity({ activityId: initial.id, ...payload() })
        : await api.createActivity({
            ...payload(),
            signupName: me.name,
            fromPlace: "",
            transport: "",
          }),
    onSuccess: () => { invalidate(); onClose(); },
    onError: (e) => setError(e instanceof Error ? e.message : "保存失败"),
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return setError("请填活动标题，比如：周六去大都会看展");
    if (!startsAt) return setError("请选择日期和时间");
    if (!place.trim()) return setError("请填集合地点，或从下面选一个纽约地点");
    setError("");
    save.mutate();
  };

  return (
    <Sheet title={initial ? "编辑活动" : "🎉 发起活动"} onClose={onClose} hideHint>
      <form onSubmit={submit} noValidate className="space-y-5">
        <div>
          <span className={labelCls}>活动类型</span>
          {CITY_CATEGORY_GROUPS.map((g) => (
          <div key={g.name} className="mb-3">
            <p className="mb-1.5 text-sm font-black text-[var(--dim)]">{g.name}</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label={`选择城市活动类型：${g.name}`}>
            {g.keys.map((k) => CITY_CATEGORIES.find((c) => c.key === k)).filter((c): c is { key: string; icon: string } => !!c).map((c) => (
              <button key={c.key} type="button" aria-pressed={category === c.key}
                onClick={() => {
                  // 换类型时地点跟着换到新类型的实际场馆（酒吧→酒吧地址、咖啡→咖啡店、
                  // 烧烤→烧烤店、健身→健身房、瑜伽→瑜伽馆），手填的地点不覆盖
                  const wasVenue = coord && NY_VENUES[category]?.venues.some(
                    (v) => v.lat === coord.lat && v.lng === coord.lng);
                  if (c.key !== category && (!place.trim() || wasVenue)) {
                    const d = defaultPlaceForCategory(c.key);
                    if (d) { setPlace(d.name); setCoord({ lat: d.lat, lng: d.lng }); }
                  }
                  setCategory(c.key);
                }}
                className="rounded-full px-3.5 py-1.5 text-sm font-bold"
                style={{
                  background: category === c.key ? "var(--accent)" : "var(--surface)",
                  color: category === c.key ? "#fff" : "var(--text)",
                  border: `1.5px solid ${category === c.key ? "var(--accent)" : "var(--border)"}`,
                }}>
                {c.key}
              </button>
            ))}
            </div>
          </div>
          ))}
        </div>
        <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3">
          <div className="min-w-0">
            <label className={labelCls} htmlFor="city-date">日期</label>
            <input id="city-date" type="date" aria-label="活动日期，选几月几号"
              className={inputCls} value={startDate}
              onChange={(e) => setStartDate(e.target.value)} />
          </div>
          <div className="min-w-0 flex-1">
            <label className={labelCls} htmlFor="city-title">标题</label>
            <input id="city-title" {...FIELDS.createActivity.title} className={inputCls} value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="比如：周六去大都会看展 / 法拉盛约火锅" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="min-w-0">
            <label className={labelCls} htmlFor="city-time">时间</label>
            <input id="city-time" type="time" aria-label="集合时间，几点集合"
              className={inputCls} value={startTime}
              onChange={(e) => setStartTime(e.target.value)} />
          </div>
          <div className="min-w-0">
            <label className={labelCls} htmlFor="city-max">人数上限</label>
            <input id="city-max" {...FIELDS.createActivity.maxPeople} className={inputCls}
              value={maxPeople} onChange={(e) => setMaxPeople(Number(e.target.value) || 2)} />
          </div>
        </div>
        <div>
          <label className={labelCls} htmlFor="city-place">集合地点</label>
          {/* 集合地点和展开的地点合并成一个条目 */}
          <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3">
          <input id="city-place" {...FIELDS.createActivity.place} className={`${inputCls} border-0 bg-[var(--bg)]`} value={place}
            onChange={(e) => { setPlace(e.target.value); setCoord(coordForPlaceText(e.target.value)); }}
            placeholder="比如：大都会博物馆门口 / 法拉盛 Main St 地铁站" />
          <BoroughPicker
            coord={coord}
            chipBg="var(--bg)"
            onPick={(spot) => { setPlace(spot.name); setCoord({ lat: spot.lat, lng: spot.lng }); }}
          />
          {/* 按活动类型选真实场地地址：攀岩选攀岩馆、吃饭选唐人街餐厅、射击选打枪场地、
              高空绳索选 Skyline 场地……选了存地址+坐标，地图上打点 */}
          {NY_VENUES[category] && (
            <div className="mt-2">
              <p className="px-1 text-sm font-black text-[var(--text)]">
                {NY_VENUES[category].label}
                <span className="ml-2 text-xs font-bold text-[var(--dim)]">上下滚动选一个</span>
              </p>
              <div className="mt-1.5 max-h-56 touch-pan-y overflow-y-auto overscroll-contain rounded-2xl bg-[var(--bg)] p-1.5"
                role="group" aria-label={`${category}场地，上下滚动选择`}>
                {NY_VENUES[category].venues.map((v) => {
                  const on = coord?.lat === v.lat && coord?.lng === v.lng;
                  return (
                    <button key={`${v.name}-${v.address}`} type="button" aria-pressed={on}
                      aria-label={`集合地点选 ${v.name}，${v.address}`}
                      onClick={() => { setPlace(`${v.name}（${v.address}）`); setCoord({ lat: v.lat, lng: v.lng }); }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left"
                      style={{ background: on ? "var(--accent)" : "transparent" }}>
                      <span aria-hidden>{on ? "✅" : "📍"}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-extrabold" style={{ color: on ? "#fff" : "var(--text)" }}>{v.name}</span>
                        <span className="block truncate text-xs font-semibold" style={{ color: on ? "#ffe4ec" : "var(--dim)" }}>{v.address}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          {coord && (
            <p className="mt-2 text-sm font-semibold text-[var(--dim)]">
              📍 已选地点会在地图上打点 · GPS：{coord.lat.toFixed(5)}, {coord.lng.toFixed(5)}
            </p>
          )}
          </div>
        </div>
        <div>
          <label className={labelCls} htmlFor="city-note">备注（可选）</label>
          <textarea id="city-note" {...FIELDS.createActivity.note} className={inputCls} rows={3}
            value={note} onChange={(e) => setNote(e.target.value)}
            placeholder="比如：费用 AA，门口集合，迟到先点菜；带相机拍照" />
        </div>
        <label className="flex items-center gap-3 font-bold text-[var(--text)]">
          <input type="checkbox" checked={womenOnly}
            onChange={(e) => setWomenOnly(e.target.checked)} className="h-6 w-6 accent-[#FF4D6D]" />
          女生专属活动
        </label>
        {error && <p role="alert" className="font-semibold text-red-500">{error}</p>}
        <PinkButton type="submit" disabled={save.isPending}>
          {save.isPending ? "保存中…" : initial ? "保存修改" : "🎉 发起活动"}
        </PinkButton>
      </form>
    </Sheet>
  );
}


function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

// 记录用时：实际走的时间，0:00 起，满一小时 1:02:03
function fmtTrackTime(secs: number) {
  const t = Math.max(0, Math.floor(secs));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const sec = t % 60;
  const mm = h > 0 ? String(m).padStart(2, "0") : String(m);
  return `${h > 0 ? `${h}:` : ""}${mm}:${String(sec).padStart(2, "0")}`;
}

// 地图活动日期筛选：任意日期 / 今天 / 明天 / 本周末 / 未来7天
function actMatchesDate(startsAt: string, filter: string) {
  if (filter === "任意日期") return true;
  const d = new Date(startsAt);
  if (Number.isNaN(d.getTime())) return false;
  const day = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const t = new Date();
  const today = new Date(t.getFullYear(), t.getMonth(), t.getDate()).getTime();
  const DAY = 86400_000;
  if (filter === "今天") return day === today;
  if (filter === "明天") return day === today + DAY;
  if (filter === "未来7天") return day >= today && day < today + 7 * DAY;
  if (filter === "本周末") {
    const dow = t.getDay(); // 0周日 6周六
    const sat = today + ((6 - dow + 7) % 7) * DAY;
    return day === sat || day === sat + DAY;
  }
  return true;
}

// 首页地图中文区域标注：底图语言跟随手机系统，这里叠一层中文地名，放大缩小都跟着地图走
const ZH_MAP_LABELS = [{
  id: "zh-area-labels",
  data: {
    type: "FeatureCollection",
    features: ([
      ["曼哈顿", 40.7831, -73.9712], ["布鲁克林", 40.6500, -73.9496],
      ["皇后区", 40.7282, -73.7949], ["布朗克斯", 40.8448, -73.8648],
      ["史丹顿岛", 40.5795, -74.1502], ["新泽西", 40.7282, -74.0776],
      ["长岛", 40.7891, -73.1350], ["中央公园", 40.7851, -73.9683],
      ["时代广场", 40.7580, -73.9855], ["唐人街", 40.7158, -73.9970],
      ["法拉盛", 40.7675, -73.8331], ["华尔街", 40.7075, -74.0113],
      ["哈莱姆", 40.8116, -73.9465], ["威廉斯堡", 40.7081, -73.9571],
      ["自由女神像", 40.6892, -74.0445], ["泽西市", 40.7178, -74.0431],
      ["霍博肯", 40.7433, -74.0324], ["纽瓦克", 40.7357, -74.1724],
      ["扬克斯", 40.9312, -73.8987], ["白原", 41.0340, -73.7751],
      ["巴约纳", 40.6687, -74.1143],
      ["伊丽莎白", 40.6639, -74.2107], ["林登", 40.6220, -74.2446],
      ["卡特雷特", 40.5776, -74.2282], ["上纽约湾", 40.6600, -74.0500],
      ["下纽约湾", 40.5000, -74.0500], ["肯斯堡", 40.4415, -74.1276],
      ["西考克斯", 40.7765, -74.0783], ["东奥兰治", 40.7674, -74.2049],
      ["纽瓦克机场", 40.6895, -74.1745], ["布鲁克林大桥", 40.7061, -73.9969],
    ] as const).map(([label, lat, lng]) => ({
      type: "Feature", properties: { label },
      geometry: { type: "Point", coordinates: [lng, lat] },
    })),
  },
  layers: [
    { id: "zh-area-label", type: "symbol",
      layout: {
        "text-field": ["get", "label"],
        "text-size": 14,
        "text-allow-overlap": false,
      },
      paint: {
        "text-color": "#4a4a55",
        "text-halo-color": "rgba(255,255,255,0.92)",
        "text-halo-width": 1.6,
      } },
  ],
}];

// 日历小图标自己画，显示今天的月份和日期（不用 📅，它在苹果上固定显示 July 17）
function TodayCalendarIcon() {
  const now = new Date();
  return (
    <span aria-hidden className="flex h-6 w-6 shrink-0 flex-col overflow-hidden rounded-[5px] bg-white shadow-sm"
      style={{ border: "1.5px solid var(--border)" }}>
      <span className="block text-center text-[7px] font-black leading-[9px] text-white"
        style={{ background: "#e63a2e" }}>
        {now.getMonth() + 1}月
      </span>
      <span className="block text-center text-[11px] font-black leading-[13px] text-[var(--text)]">
        {now.getDate()}
      </span>
    </span>
  );
}

function Discover({
  state, onDm, onChat, onGoTab, onPublishGuide, wantRequest, onWantConsumed,
}: {
  state: State;
  onDm: (p: Profile) => void;
  onChat: (t: Thread) => void;
  onGoTab: (t: Tab) => void;
  onPublishGuide: () => void;
  wantRequest?: number;
  onWantConsumed?: () => void;
}) {
  const me = state.me;
  const [cat, setCat] = useState("全部");
  // 夜生活藏在左侧侧框里：平时只露一条边，点一下才跳出来
  const [nightOpen, setNightOpen] = useState(false);
  const [scope, setScope] = useState<"city" | "all">("city");
  const [openId, setOpenId] = useState<number | null>(null);
  const [mapOk, setMapOk] = useState(true);
  const [pinPersonId, setPinPersonId] = useState<string | null>(null);
  const [pinActId, setPinActId] = useState<number | null>(null);
  const [dateFilter, setDateFilter] = useState("任意日期");
  const [fitNonce, setFitNonce] = useState(0);
  const [joinError, setJoinError] = useState("");
  const [shareMsg, setShareMsg] = useState("");
  const [translatedAct, setTranslatedAct] = useState<{ id: number; text: string } | null>(null);
  const [showTranslatedAct, setShowTranslatedAct] = useState(false);
  const [profilePersonId, setProfilePersonId] = useState<string | null>(null);
  const [reportActId, setReportActId] = useState<number | null>(null);
  const invalidate = useInvalidate();
  const [panel, setPanel] = useState<null | "nearby" | "search" | "notice" | "recommend" | "friends">(null);
  // 首页加号只弹「我想…」：填想做的事，下一步发起活动或找搭子，不跳探索
  const [wantOpen, setWantOpen] = useState(false);
  const [wantText, setWantText] = useState("");
  const [wantStep, setWantStep] = useState<1 | 2>(1);
  const [wantForm, setWantForm] = useState(false);
  // 底部导航中间加号在地图页打开「我想去哪里」
  useEffect(() => {
    if (wantRequest) {
      setWantStep(1);
      setWantOpen(true);
      onWantConsumed?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wantRequest]);
  const [nearbyFilterOpen, setNearbyFilterOpen] = useState(false);
  const [friendQuery, setFriendQuery] = useState("");
  const [friendSort, setFriendSort] = useState<"added" | "name">("added");
  const [areaOpen, setAreaOpen] = useState(false);
  const [areaGone, setAreaGone] = useState(false);
  const [areaDragPx, setAreaDragPx] = useState(0);
  const [nearbyArea, setNearbyArea] = useState<string | null>(null);
  // 地图底部只留小标「🎉 N 个活动」，不要大卡；点小标才展开活动列表。
  // N 是当前地图视野里的活动数，拖动/缩放实时变；视野里没活动小标直接消失
  useEffect(() => { setAreaGone(false); }, [cat, dateFilter]);
  const areaDragY = useRef<number | null>(null);
  const areaDragMoved = useRef(false);
  // 地图视角：near 先看同城这一片（活动图标不挤成一团、点得准），
  // all 把周边远活动也框进来（点「🎉 N活动」路牌切换）
  const [mapView, setMapView] = useState<"near" | "all">("near");
  const nearCenterRef = useRef<{ lat: number; lng: number } | null>(null);
  // 点活动图标后地图有时紧接着又报一次「点到空白」，把刚弹出的卡片关掉
  // （看起来就是点进去跳出来/什么都没有）；刚选中 800ms 内的空白点击不算数
  const lastPinSelectAt = useRef(0);
  // 活动详情/个人页打开后留一份快照：数据刷新或筛选变化不能把已打开的页面冲掉
  const openSnapshotRef = useRef<Activity | null>(null);
  const profileSnapshotRef = useRef<Profile | null>(null);
  const [query, setQuery] = useState("");
  const [myPos, setMyPos] = useState<{ lat: number; lng: number } | null>(null);
  const [heading, setHeading] = useState<number | null>(null);
  const [locMsg, setLocMsg] = useState("");
  const [routeMode] = useState(false);
  const [routeKey, setRouteKey] = useState<string | null>(null);
  const [tracking, setTracking] = useState(false);
  const [walkedKm, setWalkedKm] = useState(0);
  const [gainFt, setGainFt] = useState(0);
  const [trackPts, setTrackPts] = useState<{ lat: number; lng: number }[]>([]);
  const [trackSecs, setTrackSecs] = useState(0);
  const [trackPaused, setTrackPaused] = useState(false);
  const trackStartRef = useRef<number | null>(null);
  const trackBaseSecsRef = useRef(0);
  const [showRouteList, setShowRouteList] = useState(false);
  // 路线照片上传/删除放在开始页里（中间卡片层已删）
  const guidePhotoFileRef = useRef<HTMLInputElement>(null);
  const [guidePhotoUploading, setGuidePhotoUploading] = useState(0);
  const [guidePhotoError, setGuidePhotoError] = useState("");
  const deleteGuidePhoto = useMutation({
    mutationFn: (photoId: number) => api.deleteGuidePhoto({ photoId }),
    onSuccess: invalidate,
    onError: (e) => setGuidePhotoError(e instanceof Error ? e.message : "删除失败，请重试"),
  });
  const pickGuidePhotos = async (guideKey: string, files: FileList | null) => {
    const list = Array.from(files ?? []).slice(0, 9);
    if (list.length === 0) return;
    setGuidePhotoError("");
    setGuidePhotoUploading(list.length);
    try {
      for (const file of list) {
        const { data, type } = await fileToJpegBase64(file);
        await api.setGuidePhoto({ guideKey, imageBase64: data, imageType: type });
        setGuidePhotoUploading((n) => n - 1);
      }
      invalidate();
    } catch (e) {
      setGuidePhotoError(e instanceof Error ? e.message : "有照片上传失败，换一张试试");
    } finally {
      setGuidePhotoUploading(0);
    }
  };
  const [centerOverride, setCenterOverride] = useState<{ lat: number; lng: number } | null>(null);
  // 当前地图视野里的活动和搭子：地图组件不报视野范围，就数图钉现在落在
  // 屏幕里的有哪些——拖动、放大（变少）、缩小（变多）都实时跟着变。
  // null = 图钉还没画出来（地图加载中），先按全部显示，不闪没。
  const [viewActIds, setViewActIds] = useState<number[] | null>(null);
  const [viewPersonIds, setViewPersonIds] = useState<string[] | null>(null);
  const viewActKeyRef = useRef<string | null>(null);
  const viewPersonKeyRef = useRef<string | null>(null);
  // 用户当前地图视角（由图钉在屏幕上的位置反推）：数据刷新让地图重挂时
  // 按这个视角恢复，翻到哪停在哪，不跳回原位
  const pinCoordRef = useRef(new Map<string, { lat: number; lng: number }>());
  const cameraRef = useRef<{ lat: number; lng: number; zoom: number } | null>(null);
  const homeCameraRef = useRef<{
    nonce: number;
    center: { lat: number; lng: number } | undefined;
    zoom: number;
    placesKey: string;
  } | null>(null);
  const noPinStreakRef = useRef({ act: 0, person: 0 });
  useEffect(() => {
    if (routeMode || !mapOk) return;
    const collect = (selector: string, attr: string): string[] | null => {
      const pins = document.querySelectorAll<HTMLElement>(selector);
      if (pins.length === 0) return null;
      const ids = new Set<string>();
      pins.forEach((el) => {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        if (cx >= 0 && cx <= window.innerWidth && cy >= 0 && cy <= window.innerHeight) {
          const id = el.dataset[attr];
          if (id) ids.add(id);
        }
      });
      return [...ids];
    };
    const measure = () => {
      // 一个图钉都没有：可能地图还没画好或筛选后确实没有。
      // 从没量到过就先不动；量到过就等几拍确认，别一闪就把数量弄没
      const acts = collect("[data-act-pin]", "actPin");
      if (acts === null) {
        if (viewActKeyRef.current !== null) {
          noPinStreakRef.current.act += 1;
          if (noPinStreakRef.current.act >= 3 && viewActKeyRef.current !== "") {
            viewActKeyRef.current = "";
            setViewActIds([]);
          }
        }
      } else {
        noPinStreakRef.current.act = 0;
        const list = acts.map(Number).filter(Boolean);
        const key = list.join(",");
        if (key !== viewActKeyRef.current) {
          viewActKeyRef.current = key;
          setViewActIds(list);
        }
      }
      const people = collect("[data-person-pin]", "personPin");
      if (people === null) {
        if (viewPersonKeyRef.current !== null) {
          noPinStreakRef.current.person += 1;
          if (noPinStreakRef.current.person >= 3 && viewPersonKeyRef.current !== "") {
            viewPersonKeyRef.current = "";
            setViewPersonIds([]);
          }
        }
      } else {
        noPinStreakRef.current.person = 0;
        const key = people.join(",");
        if (key !== viewPersonKeyRef.current) {
          viewPersonKeyRef.current = key;
          setViewPersonIds(people);
        }
      }
      // 反推当前视角：已知坐标的图钉在屏幕上的位置做线性拟合，
      // 得到屏幕中心对应的经纬度和缩放，地图重挂时按它恢复
      const pts: { x: number; y: number; lat: number; lng: number }[] = [];
      document.querySelectorAll<HTMLElement>("[data-act-pin], [data-person-pin]").forEach((el) => {
        const key = el.dataset.actPin ? `act:${el.dataset.actPin}` : `person:${el.dataset.personPin ?? ""}`;
        const coord = pinCoordRef.current.get(key);
        if (!coord) return;
        const r = el.getBoundingClientRect();
        pts.push({ x: r.left + r.width / 2, y: r.top + r.height / 2, lat: coord.lat, lng: coord.lng });
      });
      if (pts.length >= 2) {
        const fit = (get: (p: typeof pts[number]) => number, val: (p: typeof pts[number]) => number) => {
          const n = pts.length;
          const mx = pts.reduce((a, p) => a + get(p), 0) / n;
          const mv = pts.reduce((a, p) => a + val(p), 0) / n;
          let num = 0;
          let den = 0;
          for (const p of pts) { num += (get(p) - mx) * (val(p) - mv); den += (get(p) - mx) ** 2; }
          if (den < 2500) return null;
          const slope = num / den;
          return { slope, at: (t: number) => mv + slope * (t - mx) };
        };
        const lngFit = fit((p) => p.x, (p) => p.lng);
        const latFit = fit((p) => p.y, (p) => p.lat);
        if (lngFit && latFit && lngFit.slope > 0 && latFit.slope < 0) {
          const zoom = Math.max(2, Math.min(18,
            Math.log2(360 / (512 * lngFit.slope))));
          cameraRef.current = {
            lng: lngFit.at(window.innerWidth / 2),
            lat: latFit.at(window.innerHeight / 2),
            zoom,
          };
        }
      }
    };
    measure();
    const t = window.setInterval(measure, 200);
    return () => window.clearInterval(t);
  }, [routeMode, mapOk]);
  const lastAltRef = useRef<number | null>(null);
  const watchRef = useRef<number | null>(null);
  const lastPosRef = useRef<{ lat: number; lng: number } | null>(null);
  useEffect(() => () => {
    if (watchRef.current !== null) navigator.geolocation?.clearWatch(watchRef.current);
  }, []);
  // 记录中时间一秒一秒走（分:秒）；暂停时时间停住，继续时接着走
  useEffect(() => {
    if (!tracking) return;
    const id = window.setInterval(() => {
      if (trackStartRef.current !== null) {
        setTrackSecs(trackBaseSecsRef.current + Math.floor((Date.now() - trackStartRef.current) / 1000));
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [tracking]);
  // 打开地图就把我的定位体现出来：没给过权限就直接问一次；隐身时定位关掉、不问
  const invisible = state.me?.invisible ?? false;
  useEffect(() => {
    if (invisible) { setMyPos(null); return; }
    if (!navigator.geolocation) return;
    let cancelled = false;
    const ask = () => {
      navigator.geolocation.getCurrentPosition(
        (pos) => { if (!cancelled) { setMyPos({ lat: pos.coords.latitude, lng: pos.coords.longitude }); if (pos.coords.heading !== null && !Number.isNaN(pos.coords.heading)) setHeading(pos.coords.heading); setLocMsg(""); } },
        () => { if (!cancelled) setLocMsg("还没拿到你的定位，点右下角 ◎ 就能在地图上看到自己"); },
        { timeout: 10000 },
      );
    };
    if (navigator.permissions?.query) {
      navigator.permissions.query({ name: "geolocation" }).then((st) => {
        if (cancelled) return;
        if (st.state === "denied") {
          setLocMsg("定位权限没开，在手机设置里打开定位权限就能在地图上看到自己");
          return;
        }
        ask();
      }).catch(() => { if (!cancelled) ask(); });
    } else {
      ask();
    }
    return () => { cancelled = true; };
  }, [invisible]);
  // 手机朝向：定位蓝点的方向阴影跟着转
  useEffect(() => {
    const onOrient = (e: DeviceOrientationEvent) => {
      const compass = (e as DeviceOrientationEvent & { webkitCompassHeading?: number }).webkitCompassHeading;
      if (typeof compass === "number" && !Number.isNaN(compass)) setHeading(compass);
      else if (e.alpha !== null) setHeading((360 - e.alpha) % 360);
    };
    window.addEventListener("deviceorientation", onOrient);
    return () => window.removeEventListener("deviceorientation", onOrient);
  }, []);
  const peopleById = useMemo(() => {
    const m = new Map<string, Profile>();
    if (me) m.set(me.id, me);
    for (const p of state.people) m.set(p.id, p);
    return m;
  }, [state, me]);
  if (!me) return null;

  const now = Date.now();
  // 地图活动全国都上图，不按同城范围过滤：地图移到哪个州，就能看到那个州的
  // 活动（比如移到 Arkansas 就看到那边的活动）。只受分类和日期筛选影响；
  // 数量牌只数当前视野，所以远处活动不会把本地数量撑大。
  const upcoming = state.activities
    .filter((a) => new Date(a.startsAt).getTime() > now - 3 * 3600_000)
    // 「受欢迎的」是吃饭+夜生活合并的一个入口
    .filter((a) => cat === "全部"
      || (cat === "受欢迎的"
        ? ["吃饭", "夜生活"].includes(normalizeCat(a.category))
        : normalizeCat(a.category) === cat));
  const mapActs = upcoming.filter((a) => actMatchesDate(a.startsAt, dateFilter));
  // 数量牌和区域列表只算当前视野里的活动，不报固定总数；
  // 视野里一个都没有时数量牌直接消失，不显示 0
  const viewActs = viewActIds === null
    ? mapActs
    : mapActs.filter((a) => viewActIds.includes(a.id));
  const viewActCount = viewActs.length;
  const allActsCount = state.activities.filter(
    (a) => new Date(a.startsAt).getTime() > now - 3 * 3600_000
      && actMatchesDate(a.startsAt, dateFilter),
  ).length;
  const actCatCounts = new Map<string, number>();
  for (const a of state.activities) {
    if (new Date(a.startsAt).getTime() <= now - 3 * 3600_000) continue;
    if (!actMatchesDate(a.startsAt, dateFilter)) continue;
    const k = normalizeCat(a.category);
    actCatCounts.set(k, (actCatCounts.get(k) ?? 0) + 1);
  }
  // 首页分类行只留「受欢迎的」（吃饭+夜生活合并，没活动也显示）；
  // 夜生活单独藏在左侧侧框里，点一下才跳出来，不在首页分类行出现
  const nightCount = actCatCounts.get("夜生活") ?? 0;
  const popularCount = (actCatCounts.get("吃饭") ?? 0) + nightCount;
  const catChips: [string, number][] = [
    ["受欢迎的", popularCount],
    ...[...actCatCounts.entries()].filter(([k]) => k !== "吃饭" && k !== "夜生活"),
  ];
  // 弹出的活动卡从全部活动里找，不跟当前筛选绑死：筛选/刷新把活动筛出
  // mapActs 时卡片也不会自己消失，要关只能点卡片右上角的 ✕
  const pinAct = state.activities.find((a) => a.id === pinActId) ?? null;
  const profileFound = profilePersonId
    ? (peopleById.get(profilePersonId) ?? null)
    : null;
  if (profileFound) profileSnapshotRef.current = profileFound;
  const profilePerson = profilePersonId
    ? (profileFound ?? profileSnapshotRef.current)
    : null;
  const reportAct = state.activities.find((a) => a.id === reportActId) ?? null;
  const joinChatMut = useMutation({
    mutationFn: (a: Activity) => api.joinActivity({
      activityId: a.id, signupName: me.name, fromPlace: me.city,
      transport: "自驾", agreedWaiver: false,
    }),
    onSuccess: (_r, a) => {
      setJoinError("");
      invalidate();
      onChat({ kind: "activity", ref: String(a.id), title: a.title, subtitle: "活动群聊", lastText: "", lastAt: null, category: a.category });
    },
    onError: (e) => setJoinError(e instanceof Error ? e.message : "加入失败，请重试"),
  });
  const invisibleMut = useMutation({
    mutationFn: (v: boolean) => api.setInvisible({ invisible: v }),
    onSuccess: (_r, v) => {
      invalidate();
      if (v) {
        // 点上隐身就把定位关掉
        setMyPos(null);
        if (watchRef.current !== null) {
          navigator.geolocation?.clearWatch(watchRef.current);
          watchRef.current = null;
        }
        if (trackStartRef.current !== null) {
          trackBaseSecsRef.current += Math.floor((Date.now() - trackStartRef.current) / 1000);
          setTrackSecs(trackBaseSecsRef.current);
          trackStartRef.current = null;
          setTrackPaused(true);
        }
        setTracking(false);
        setLocMsg("已隐身，定位已关，别人附近搭子和地图上看不到你");
      } else {
        setLocMsg("");
        locate();
      }
    },
    onError: (e) => setLocMsg(e instanceof Error ? e.message : "隐身切换失败，请重试"),
  });
  // 绿色「加入聊天」：已加入直接进群；没加入先报名再进群；带免责声明的先去详情同意再报名
  // 参加活动不能隐身：隐身时先关掉隐身、打开定位，再参加
  const joinChat = async (a: Activity) => {
    setJoinError("");
    if (a.joined) {
      onChat({ kind: "activity", ref: String(a.id), title: a.title, subtitle: "活动群聊", lastText: "", lastAt: null, category: a.category });
      return;
    }
    if (a.memberKeys.length >= a.maxPeople) { setJoinError("这个活动已经满员了"); return; }
    if (a.disclaimer) { setPinActId(null); setOpenId(a.id); return; }
    if (me.invisible) {
      try {
        await api.setInvisible({ invisible: false });
        invalidate();
        setLocMsg("参加活动不能隐身，已关掉隐身并打开定位");
        locate();
      } catch (e) {
        setJoinError(e instanceof Error ? e.message : "关掉隐身失败，请重试");
        return;
      }
    }
    joinChatMut.mutate(a);
  };
  const translateActMut = useMutation({
    mutationFn: (a: Activity) => api.translateText({
      text: [a.title, a.note].filter(Boolean).join("\n"),
    }),
    onSuccess: (r, a) => {
      setTranslatedAct({ id: a.id, text: r.translated });
      setShowTranslatedAct(true);
    },
    onError: () => setShareMsg("翻译失败，请重试"),
  });
  const shareAct = async (a: Activity) => {
    const host = peopleById.get(a.hostKey);
    const text = `${host?.name ?? "搭子"}想${normalizeCat(a.category)}：${a.title} · ${fmtTime(a.startsAt)} · ${a.city}${a.place ? ` · ${a.place}` : ""}（磨坊）`;
    try {
      if (navigator.share) {
        await navigator.share({ title: a.title, text });
        return;
      }
      throw new Error("no share");
    } catch {
      try {
        await navigator.clipboard.writeText(text);
        setShareMsg("活动介绍已复制，可以粘贴发给朋友");
      } catch {
        setShareMsg(text);
      }
    }
  };
  const bySharedInterests = (x: Profile, y: Profile) => {
    const sx = x.interests.filter((i) => me.interests.includes(i)).length;
    const sy = y.interests.filter((i) => me.interests.includes(i)).length;
    return sy - sx;
  };
  const nearby = state.people
    .filter((p) => (scope === "all" || cityScopeKey(p.city) === cityScopeKey(me.city)))
    .sort(bySharedInterests);
  // 点搭子弹出的列表只看当前地图视野里的搭子：地图移到哪，数量和名单就跟到哪。
  // 图钉还没量到（地图加载中）时先按同城搭子显示。
  const viewNearby = viewPersonIds === null
    ? nearby
    : state.people.filter((p) => viewPersonIds.includes(p.id)).sort(bySharedInterests);
  // 搭子按区/社区（邮编区域）分开数，点某个区只看那个区
  const nearbyAreas = [...viewNearby.reduce((m, p) => {
    const a = areaOfPerson(p);
    m.set(a, (m.get(a) ?? 0) + 1);
    return m;
  }, new Map<string, number>()).entries()].sort((a, b) => b[1] - a[1]);
  const shownNearby = nearbyArea
    ? viewNearby.filter((p) => areaOfPerson(p) === nearbyArea)
    : viewNearby;

  // 附近搭子列表：重叠天数按双方行程同城重叠算，距离按城市坐标算，不编造在线状态
  const myTrips = state.trips.filter((t) => t.profileKey === me.id);
  const overlapDays = (pid: string) => {
    let days = 0;
    for (const t of state.trips) {
      if (t.profileKey !== pid) continue;
      for (const m of myTrips) {
        if (t.city !== m.city) continue;
        const st = Math.max(Date.parse(t.startDate), Date.parse(m.startDate));
        const en = Math.min(Date.parse(t.endDate), Date.parse(m.endDate));
        if (en >= st) days += Math.round((en - st) / 86400000) + 1;
      }
    }
    return days;
  };
  const distLabel = (person: Profile) => {
    if (person.hideDistance) return person.city;
    if (cityScopeKey(person.city) === cityScopeKey(me.city)) return "同城";
    const c = cityCoord(person.city);
    const o = cityCoord(me.city);
    if (!c || !o) return person.city;
    const rad = Math.PI / 180;
    const dLat = (c.lat - o.lat) * rad;
    const dLng = (c.lng - o.lng) * rad;
    const h = Math.sin(dLat / 2) ** 2
      + Math.cos(o.lat * rad) * Math.cos(c.lat * rad) * Math.sin(dLng / 2) ** 2;
    const mi = 3959 * 2 * Math.asin(Math.sqrt(h));
    return `约 ${Math.round(mi)} 迈外`;
  };
  const activeKeys = new Set<string>();
  for (const a of upcoming) for (const k of a.memberKeys) activeKeys.add(k);
  // 好友页：好友、待接受申请、通过好友覆盖的国家数
  const friendPeople = state.friendKeys
    .map((k) => peopleById.get(k))
    .filter((x): x is Profile => Boolean(x));
  const incomingPeople = state.incomingFriendKeys
    .map((k) => peopleById.get(k))
    .filter((x): x is Profile => Boolean(x));
  const friendCountries = new Set(
    friendPeople.map((x) => x.homeCountry).filter(Boolean),
  );
  const worldPct = ((friendCountries.size / 195) * 100).toFixed(1);
  const shownFriends = friendPeople
    .filter((x) => !friendQuery.trim()
      || x.name.includes(friendQuery.trim()) || x.city.includes(friendQuery.trim()))
    .sort((x, y) => (friendSort === "name" ? x.name.localeCompare(y.name, "zh") : 0));
  const acceptFriendMut = useMutation({
    mutationFn: (targetKey: string) => api.addFriend({ targetKey }),
    onSuccess: () => invalidate(),
  });
  // 搭子列表前 10 位清楚显示，后面的开通磨坊会员再看
  const [memberSheetOpen, setMemberSheetOpen] = useState(false);
  const [memberNotice, setMemberNotice] = useState("");
  const [memberPlan, setMemberPlan] = useState<"year" | "month" | "week" | "pass">("year");
  const memberInterest = useMutation({
    mutationFn: () => api.registerMembershipInterest({ plan: memberPlan }),
    onSuccess: () => setMemberNotice("已登记，会员开通时第一时间告诉你，到时这片区域的搭子就能全部看清了"),
    onError: (e) => setMemberNotice(e instanceof Error ? e.message : "登记没成功，再试一次"),
  });
  const openFound = state.activities.find((a) => a.id === openId) ?? null;
  if (openFound) openSnapshotRef.current = openFound;
  const open = openId ? (openFound ?? openSnapshotRef.current) : null;
  const joinedUpcoming = state.activities.filter(
    (a) => a.joined && new Date(a.startsAt).getTime() > now - 3 * 3600_000,
  );
  // 资料完整度（头像旁的百分比）
  const completeness = Math.round(
    ([
      Boolean(me.name), Boolean(me.city), Boolean(me.age), Boolean(me.home),
      Boolean(me.bio), me.languages.length > 0, me.interests.length > 0,
      me.photoUrls.length > 0,
    ].filter(Boolean).length / 8) * 100,
  );

  // 地图栏体现我、附近搭子和活动图标的位置；公园、沙滩这些在「本地」栏的地图上体现。
  const myCoord = cityCoord(me.city);
  const selfCoord = invisible ? null : (myPos ?? myCoord);
  const pinTargets: ({ kind: "person"; id: string } | { kind: "self" } | { kind: "activity"; id: number })[] = [];
  const pins: { label: string; lat: number; lng: number }[] = [];
  const citySeen = new Map<string, number>();
  // state.people 已由服务端过滤掉隐身者（getState 查询层排除 invisible=1 的别人），
  // 这里钉的都是没隐身的人；本人隐身时 selfCoord 为 null，自己也不钉。
  for (const person of state.people) {
    const c = cityCoord(person.city);
    if (!c) continue;
    const seen = citySeen.get(person.city) ?? 0;
    citySeen.set(person.city, seen + 1);
    const ring = Math.floor(seen / 6) + 1;
    const ang = (seen % 6) * (Math.PI / 3) + 0.5;
    const off = seen === 0 ? 0 : 0.014 * ring;
    pins.push({
      label: person.name,
      lat: c.lat + Math.sin(ang) * off,
      lng: c.lng + Math.cos(ang) * off,
    });
    pinTargets.push({ kind: "person", id: person.id });
  }
  // 活动图标钉在实际集合点：存了坐标用坐标，没存按地点文字推导（老活动也上图），
  // 分散在各自地点，不都挤在曼哈顿；同一地点的几个活动错开一点不重叠
  const actCoords = mapActs.map((a) => activityCoord(a));
  const coordSeen = new Map<string, number>();
  // 倒序钉：越早开始的活动越晚钉、压在上面，先点到的就是最近的活动；
  // 同一地点/紧挨着的几个活动按圈错开，图标中心分得开、点得准，
  // 不然几十个活动挤在纽约一个点上，点哪个都像没反应（蝶彩的也埋在底下）
  [...mapActs].reverse().forEach((a) => {
    const base = activityCoord(a);
    if (!base) return;
    const k = `${base.lat.toFixed(3)},${base.lng.toFixed(3)}`;
    const seen = coordSeen.get(k) ?? 0;
    coordSeen.set(k, seen + 1);
    const ring = Math.floor(seen / 6) + 1;
    const ang = (seen % 6) * (Math.PI / 3) + 0.4;
    const off = seen === 0 ? 0 : 0.0022 * ring;
    pins.push({
      label: `${catIcon(a.category)} ${normalizeCat(a.category)}`,
      lat: base.lat + Math.sin(ang) * off,
      lng: base.lng + Math.cos(ang) * off,
    });
    pinTargets.push({ kind: "activity", id: a.id });
  });
  // 我的定位最后放，压在最上面，不会被活动图标挡住；隐身时不显示
  if (selfCoord) {
    pins.push({ label: "我", lat: selfCoord.lat, lng: selfCoord.lng });
    pinTargets.push({ kind: "self" });
  }
  // 首页地图自动缩放/平移到能包含所有活动点（蝶彩的滑雪在 Hunter、露营在哈里曼、
  // 钓鱼在海上、冲浪在长岛，视野只盯纽约市中心就看不到远的活动）
  const fitPts = actCoords.filter((c): c is { lat: number; lng: number } => !!c);
  if (selfCoord) fitPts.push(selfCoord);
  const fitCenter = fitPts.length
    ? {
        lat: (Math.min(...fitPts.map((c) => c.lat)) + Math.max(...fitPts.map((c) => c.lat))) / 2,
        lng: (Math.min(...fitPts.map((c) => c.lng)) + Math.max(...fitPts.map((c) => c.lng))) / 2,
      }
    : undefined;
  const fitSpan = fitPts.length
    ? Math.max(
        (Math.max(...fitPts.map((c) => c.lat)) - Math.min(...fitPts.map((c) => c.lat))) * 1.35,
        Math.max(...fitPts.map((c) => c.lng)) - Math.min(...fitPts.map((c) => c.lng)),
      )
    : 0;
  const fitZoom = fitSpan > 20 ? 3 : fitSpan > 10 ? 4 : fitSpan > 5 ? 5
    : fitSpan > 3.2 ? 7 : fitSpan > 1.9 ? 8 : fitSpan > 1.0 ? 9
    : fitSpan > 0.5 ? 10 : fitSpan > 0.25 ? 11 : 12;
  // 默认视角先盯同城这一片：把 Hunter 滑雪、钓鱼这些远活动也框进来时
  // 缩放太小，纽约几十个活动图标全叠在一起，谁的都点不进去、也看不见。
  // 远活动还在图上，点「🎉 N活动」路牌切到 all 就全部框进来。
  if (!nearCenterRef.current) {
    nearCenterRef.current = myCoord ?? selfCoord ?? fitCenter ?? null;
  }
  const nearCenter = nearCenterRef.current ?? fitCenter;
  // 图钉坐标表（给视角反推用）
  pinCoordRef.current = new Map(
    pinTargets.flatMap((t, i) => {
      const pin = pins[i];
      if (!pin || t.kind === "self") return [];
      return [[t.kind === "activity" ? `act:${t.id}` : `person:${t.id}`,
        { lat: pin.lat, lng: pin.lng }] as const];
    }),
  );
  // 首页地图视角快照：平时不随数据刷新变（拖到哪停在哪）；图钉数据变了
  // 地图必须重挂时，按用户当前视角恢复；只有点定位（fitNonce 变）才重置
  const homePlacesKey = JSON.stringify(pins.map((p) => [p.label, p.lat, p.lng]));
  if (!homeCameraRef.current || homeCameraRef.current.nonce !== fitNonce) {
    homeCameraRef.current = {
      nonce: fitNonce,
      center: mapView === "all" ? (fitCenter ?? nearCenter) : (nearCenter ?? fitCenter),
      zoom: mapView === "all" ? fitZoom : 10,
      placesKey: homePlacesKey,
    };
    cameraRef.current = null;
  } else if (homeCameraRef.current.placesKey !== homePlacesKey) {
    if (cameraRef.current) {
      homeCameraRef.current = {
        ...homeCameraRef.current,
        center: { lat: cameraRef.current.lat, lng: cameraRef.current.lng },
        zoom: cameraRef.current.zoom,
        placesKey: homePlacesKey,
      };
    } else {
      homeCameraRef.current = { ...homeCameraRef.current, placesKey: homePlacesKey };
    }
  }
  // 选中哪个图标由这里说了算：数据刷新让地图重画时，高亮和卡片都还在
  const selectedPinIndex = (() => {
    const idx = pinTargets.findIndex((t) =>
      (t.kind === "activity" && t.id === pinActId)
      || (t.kind === "person" && t.id === profilePersonId));
    return idx >= 0 ? idx : null;
  })();
  const pinPerson = nearby.find((person) => person.id === pinPersonId) ?? null;
  const selectedRoute = ROUTE_GUIDES.find((g) => g.key === routeKey) ?? null;
  const routePins = ROUTE_GUIDES.map((g) => ({
    label: `🥾 ${g.meetName}`, lat: g.lat, lng: g.lng,
  }));
  // 等高线高度：标出路线附近山峰的海拔（英尺）
  if (selectedRoute) {
    for (const peak of TRAIL_PEAKS[selectedRoute.key] ?? []) {
      routePins.push({
        label: `⛰️ ${peak.name}${peak.ft ? ` ${peak.ft} ft` : ""}`,
        lat: peak.lat, lng: peak.lng,
      });
    }
  }
  if (myPos) routePins.push({ label: "🔵 我", lat: myPos.lat, lng: myPos.lng });
  // 绿色路线轨迹线 + 深绿圆点（参考截图的绿色轨迹）
  const blueDots = (() => {
    if (!selectedRoute) return [];
    const fc = TRAIL_LINES[selectedRoute.key] as {
      features?: { geometry?: { coordinates?: [number, number][] } }[];
    } | undefined;
    const feats = (fc?.features ?? []).filter((f) => (f.geometry?.coordinates?.length ?? 0) > 4);
    const step = Math.max(1, Math.floor(feats.length / 10));
    const dots: [number, number][] = [];
    for (let i = 0; i < feats.length && dots.length < 12; i += step) {
      const coords = feats[i]?.geometry?.coordinates ?? [];
      const mid = coords[Math.floor(coords.length / 2)];
      if (mid) dots.push(mid);
    }
    return dots;
  })();
  const trailOverlays = selectedRoute
    ? [
        // 地形底：淡绿山地底色 + 等高线（每 50 ft 一条，200 ft 粗线带高度数字）
        {
          id: `terrain-wash-${selectedRoute.key}`,
          data: {
            type: "FeatureCollection",
            features: [{
              type: "Feature", properties: {},
              geometry: {
                type: "Polygon",
                coordinates: [[
                  [selectedRoute.lng - 0.058, selectedRoute.lat - 0.045],
                  [selectedRoute.lng + 0.058, selectedRoute.lat - 0.045],
                  [selectedRoute.lng + 0.058, selectedRoute.lat + 0.045],
                  [selectedRoute.lng - 0.058, selectedRoute.lat + 0.045],
                  [selectedRoute.lng - 0.058, selectedRoute.lat - 0.045],
                ]],
              },
            }],
          },
          layers: [
            { id: "terrain-wash", type: "fill",
              paint: { "fill-color": "#86b06a", "fill-opacity": 0.16 } },
          ],
        },
        {
          id: `contours-minor-${selectedRoute.key}`,
          data: CONTOUR_LINES[selectedRoute.key]?.minor,
          layers: [
            { id: "contour-minor", type: "line",
              layout: { "line-cap": "round", "line-join": "round" },
              paint: { "line-color": "#b08954", "line-width": 1, "line-opacity": 0.55 } },
          ],
        },
        {
          id: `contours-index-${selectedRoute.key}`,
          data: CONTOUR_LINES[selectedRoute.key]?.index,
          layers: [
            { id: "contour-index", type: "line",
              layout: { "line-cap": "round", "line-join": "round" },
              paint: { "line-color": "#96682f", "line-width": 1.9, "line-opacity": 0.85 } },
          ],
        },
        {
          id: `contour-labels-${selectedRoute.key}`,
          data: CONTOUR_LABELS[selectedRoute.key],
          layers: [
            { id: "contour-label", type: "symbol",
              layout: {
                "text-field": ["get", "label"],
                "text-size": 11,
                "text-allow-overlap": false,
              },
              paint: {
                "text-color": "#7a5225",
                "text-halo-color": "rgba(255,255,255,0.85)",
                "text-halo-width": 1.4,
              } },
          ],
        },
        {
          id: `trails-${selectedRoute.key}`,
          data: TRAIL_LINES[selectedRoute.key],
          layers: [
            { id: "trail-casing", type: "line",
              layout: { "line-cap": "round", "line-join": "round" },
              paint: { "line-color": "#14532d", "line-width": 7, "line-opacity": 0.9 } },
            { id: "trail-line", type: "line",
              layout: { "line-cap": "round", "line-join": "round" },
              paint: { "line-color": "#5fd63a", "line-width": 4 } },
          ],
        },
        {
          id: `dots-${selectedRoute.key}`,
          data: {
            type: "FeatureCollection",
            features: blueDots.map((c) => ({
              type: "Feature", properties: {},
              geometry: { type: "Point", coordinates: c },
            })),
          },
          layers: [
            { id: "route-dots", type: "circle",
              paint: {
                "circle-radius": 7, "circle-color": "#14532d",
                "circle-stroke-color": "#ffffff", "circle-stroke-width": 2.5,
              } },
          ],
        },
        ...(trackPts.length > 1
          ? [{
              id: "my-track",
              data: {
                type: "FeatureCollection",
                features: [{
                  type: "Feature", properties: {},
                  geometry: {
                    type: "LineString",
                    coordinates: trackPts.map((pt) => [pt.lng, pt.lat]),
                  },
                }],
              },
              layers: [
                { id: "my-track-casing", type: "line",
                  layout: { "line-cap": "round", "line-join": "round" },
                  paint: { "line-color": "#ffffff", "line-width": 7 } },
                { id: "my-track-line", type: "line",
                  layout: { "line-cap": "round", "line-join": "round" },
                  paint: { "line-color": "#00d5e8", "line-width": 4.5 } },
              ],
            }]
          : []),
      ]
    : [];
  const toggleTracking = () => {
    if (tracking) {
      // 暂停：时间停住，距离/爬升也停在实际数上；再点继续接着走
      if (watchRef.current !== null) navigator.geolocation.clearWatch(watchRef.current);
      watchRef.current = null;
      if (trackStartRef.current !== null) {
        trackBaseSecsRef.current += Math.floor((Date.now() - trackStartRef.current) / 1000);
        setTrackSecs(trackBaseSecsRef.current);
        trackStartRef.current = null;
      }
      setTrackPaused(true);
      setTracking(false);
      return;
    }
    if (!navigator.geolocation) { setLocMsg("这个设备不支持定位"); return; }
    if (!trackPaused) {
      // 全新开始：实际距离/爬升/时间都从 0 走
      setWalkedKm(0);
      setGainFt(0);
      setTrackPts([]);
      setTrackSecs(0);
      trackBaseSecsRef.current = 0;
    }
    setTrackPaused(false);
    trackStartRef.current = Date.now();
    lastAltRef.current = null;
    lastPosRef.current = null;
    setTracking(true);
    watchRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        const cur = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        const last = lastPosRef.current;
        if (last) {
          const d = distanceKm(last, cur);
          if (d > 0.003 && d < 0.2) setWalkedKm((v) => v + d);
        }
        lastPosRef.current = cur;
        setTrackPts((pts) => [...pts.slice(-2000), cur]);
        const alt = pos.coords.altitude;
        if (alt !== null && lastAltRef.current !== null) {
          const up = alt - lastAltRef.current;
          if (up > 1 && up < 60) setGainFt((v) => v + up * 3.28084);
        }
        if (alt !== null) lastAltRef.current = alt;
        setMyPos(cur);
        if (pos.coords.heading !== null && !Number.isNaN(pos.coords.heading)) setHeading(pos.coords.heading);
        setLocMsg("");
      },
      () => {
        setLocMsg("没拿到定位权限，检查一下手机定位设置");
        if (trackStartRef.current !== null) {
          trackBaseSecsRef.current += Math.floor((Date.now() - trackStartRef.current) / 1000);
          setTrackSecs(trackBaseSecsRef.current);
          trackStartRef.current = null;
        }
        setTrackPaused(true);
        setTracking(false);
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 15000 },
    );
  };

  // 下载这条路线的 GPX：真实步道线坐标，集合点做路点
  const downloadRouteGpx = () => {
    if (!selectedRoute) return;
    const esc = (x: string) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const fc = TRAIL_LINES[selectedRoute.key] as {
      features?: { geometry?: { coordinates?: [number, number][] } }[];
    } | undefined;
    const segs = (fc?.features ?? [])
      .map((f) => f.geometry?.coordinates ?? [])
      .filter((c) => c.length > 1)
      .map((coords) => `    <trkseg>\n${coords.map(([lng, lat]) => `      <trkpt lat="${lat}" lon="${lng}"></trkpt>`).join("\n")}\n    </trkseg>`)
      .join("\n");
    const gpx = `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="磨坊" xmlns="http://www.topografix.com/GPX/1/1">\n  <metadata><name>${esc(guideDisplayTitle(selectedRoute.title))}</name></metadata>\n  <wpt lat="${selectedRoute.lat}" lon="${selectedRoute.lng}"><name>${esc(selectedRoute.meetName)}</name><desc>${esc(selectedRoute.meetPlace)}</desc></wpt>\n  <trk><name>${esc(guideDisplayTitle(selectedRoute.title))}</name>\n${segs}\n  </trk>\n</gpx>\n`;
    const url = URL.createObjectURL(new Blob([gpx], { type: "application/gpx+xml" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `磨坊-${selectedRoute.key}.gpx`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  const locate = (recenter = false) => {
    if (me.invisible) {
      setLocMsg("你已隐身，定位是关着的；关掉隐身才能显示定位");
      return;
    }
    if (!navigator.geolocation) {
      setLocMsg("这个设备不支持定位，先按你的城市显示");
      return;
    }
    const orient = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
    if (typeof orient.requestPermission === "function") void orient.requestPermission().catch(() => undefined);
    setLocMsg("定位中…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const here = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setMyPos(here);
        if (recenter) {
          nearCenterRef.current = here;
          setMapView("near");
          setFitNonce((n) => n + 1);
        }
        if (pos.coords.heading !== null && !Number.isNaN(pos.coords.heading)) setHeading(pos.coords.heading);
        setLocMsg("");
      },
      () => setLocMsg("没拿到定位权限，先按你的城市显示"),
      { timeout: 10000 },
    );
  };

  const q = query.trim().toLowerCase();
  const searchPeople = q
    ? state.people.filter(
        (p) =>
          (
          p.name.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          p.interests.some((i) => i.includes(query.trim()))),
      )
    : [];
  const searchActs = q
    ? state.activities.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.city.toLowerCase().includes(q) ||
          a.place.toLowerCase().includes(q),
      )
    : [];

  return (
    <div className="relative overflow-hidden" style={{ height: "100dvh" }}>
      {mapOk ? (
        <MapViewer
          key={routeMode ? "route" : `home-${fitNonce}`}
          places={routeMode ? routePins : pins}
          marker={(_place, i, selected) => {
            if (routeMode) {
              if (myPos && i === routePins.length - 1) return blueDotMarker(heading);
              return dotMarker(i < ROUTE_GUIDES.length ? "#2f9e44" : "#1971c2", selected);
            }
            const t = pinTargets[i];
            const esc = (x: string) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
            if (t?.kind === "activity") {
              const a = state.activities.find((x) => x.id === t.id);
              const host = a ? peopleById.get(a.hostKey) : undefined;
              const size = selected ? 58 : 50;
              const hostPhoto = host?.photoUrl ?? host?.photoUrls[0];
              // 发起人小头像：有照片用照片，没照片用名字首字
              // （测试账号的 🧪 顶在图标下看着像一支笔，不再显示）
              // 首字垫在照片底下：照片加载失败时把图撤掉露出首字，不出破图图标
              const hostInner = `<span style="font-size:13px;font-weight:900;color:#fff;line-height:1;pointer-events:none">${esc(host?.name.trim().charAt(0) || "搭")}</span>`
                + (hostPhoto
                  ? `<img src="${esc(hostPhoto)}" alt="" draggable="false" onerror="this.remove()" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:50%;pointer-events:none" />`
                  : "");
              const count = a?.memberKeys.length ?? 0;
              return `<div data-act-pin="${a?.id ?? ""}" style="position:relative;width:${size + 10}px;height:${size + 10}px">`
                + `<div style="position:absolute;left:0;top:0;width:${size}px;height:${size}px;border-radius:50%;background:#fff;border:3px solid ${selected ? "#ff4d6d" : "#fff"};box-shadow:0 6px 18px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;font-size:${selected ? 32 : 28}px;line-height:1;pointer-events:none">${esc(a ? catIcon(a.category) : "🎉")}</div>`
                + (count > 0
                  ? `<div style="position:absolute;right:8px;top:0;min-width:22px;height:22px;padding:0 5px;border-radius:999px;background:rgba(60,60,67,.85);color:#fff;font-size:13px;font-weight:800;display:flex;align-items:center;justify-content:center;border:2px solid #fff">${count}</div>`
                  : "")
                + `<div style="position:absolute;right:0;bottom:0;width:26px;height:26px;border-radius:50%;background:${esc(host?.color ?? "#ff4d6d")};border:2.5px solid #fff;box-shadow:0 3px 10px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;overflow:hidden">${hostInner}</div>`
                + `</div>`;
            }
            if (t?.kind === "person") {
              const person = peopleById.get(t.id);
              const size = selected ? 48 : 40;
              const photo = person?.photoUrl ?? person?.photoUrls[0];
              // 首字垫在照片底下：照片加载失败时把图撤掉露出首字，不出破图图标
              const inner = `<span style="font-size:19px;font-weight:900;color:#fff;line-height:1;pointer-events:none">${esc(person?.name.trim().charAt(0) || "搭")}</span>`
                + (photo
                  ? `<img src="${esc(photo)}" alt="" draggable="false" onerror="this.remove()" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:50%;pointer-events:none" />`
                  : "");
              return `<div data-person-pin="${esc(person?.id ?? "")}" style="position:relative;width:${size}px;height:${size}px;border-radius:50%;background:${esc(person?.color ?? "#2f9e44")};border:3px solid ${selected ? "#ff4d6d" : "#fff"};box-shadow:0 4px 14px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;overflow:hidden">${inner}</div>`;
            }
            return blueDotMarker(heading, "我");
          }}
          overlays={routeMode ? trailOverlays : ZH_MAP_LABELS}
          selectedIndex={routeMode ? null : selectedPinIndex}
          center={routeMode
            ? (centerOverride ?? (selectedRoute ? { lat: selectedRoute.lat, lng: selectedRoute.lng } : { lat: 41.42, lng: -74.42 }))
            : homeCameraRef.current?.center}
          zoom={routeMode ? (selectedRoute ? 13 : 8) : homeCameraRef.current?.zoom ?? 10}
          className="absolute inset-0 h-full w-full"
          onUnavailable={() => { setMapOk(false); setAreaOpen(true); }}
          onSelectPlace={(i) => {
            if (routeMode) {
              if (i !== null && i < ROUTE_GUIDES.length) {
                const g = ROUTE_GUIDES[i];
                if (g) { setRouteKey(g.key); setCenterOverride(null); }
              }
              return;
            }
            if (i === null) {
              // 刚点开活动/搭子就紧跟着来的「点到空白」是同一次点击的尾巴，
              // 不能把刚弹出的卡片关掉；真点空白处才收起
              if (Date.now() - lastPinSelectAt.current < 800) return;
              setPinPersonId(null); setPinActId(null); return;
            }
            const t = pinTargets[i];
            if (!t) return;
            if (t.kind === "activity") {
              lastPinSelectAt.current = Date.now();
              setPinPersonId(null); setPinActId(t.id); setJoinError("");
              setAreaOpen(false); setPanel(null);
            } else if (t.kind === "person") {
              lastPinSelectAt.current = Date.now();
              setPinActId(null); setPinPersonId(null); setProfilePersonId(t.id);
              setAreaOpen(false); setPanel(null);
            }
            // 点自己的头像标记不弹地址/经纬度，也不关已打开的活动卡
          }}
        />
      ) : (
        <div className="absolute inset-0 overflow-y-auto bg-[var(--bg)] px-4 pb-32 pt-44">
          <p className="text-center font-black text-[var(--text)]" role="status">
            🗺️ 地图暂时打不开，已自动切到列表
          </p>
          <p className="mt-1 text-center text-sm font-semibold text-[var(--dim)]">
            活动和搭子都在下面，点活动卡看详情报名。
          </p>
          <div className="mt-4 space-y-3">
            {mapActs.map((a) => (
              <ActivityCard key={a.id} a={a} peopleById={peopleById}
                onOpen={(x) => { setPinPersonId(null); setPinActId(x.id); setJoinError(""); }} />
            ))}
            {mapActs.length === 0 && (
              <div className="rounded-[var(--radius)] bg-[var(--surface)] p-6 text-center" role="status">
                <p className="font-black text-[var(--text)]">暂时没有可参加的活动</p>
                <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[var(--dim)]">
                  {state.activities.length > 0
                    ? "不是没数据：最近的活动都结束了，或被上面的日期/分类筛选挡住了。看看全部城市，或发起一个新的。"
                    : "附近暂时没人发起活动，看看其他城市，或者你来发起第一个。"}
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <button type="button" aria-label="看全部城市的全部活动"
                    onClick={() => { setScope("all"); setCat("全部"); setDateFilter("任意日期"); }}
                    className="w-full rounded-full py-2.5 font-black text-white shadow"
                    style={{ background: "var(--accent)" }}>
                    🗺️ 看全部城市活动
                  </button>
                  <button type="button" aria-label="发起第一个活动"
                    onClick={() => { setWantStep(1); setWantOpen(true); }}
                    className="w-full rounded-full bg-[var(--bg)] py-2.5 font-black text-[var(--text)]">
                    🎉 发起第一个活动
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 顶部功能条：头像（资料完整度）· 磨坊 · 通知 / 找人 */}
      {!routeMode && (
      <div className="absolute inset-x-0 top-0 z-20 px-4 pt-safe">
        <div className="flex items-start justify-between gap-2 pt-3">
          <button type="button" aria-label={`我的资料，资料完整度 ${completeness}%`} onClick={() => onGoTab("mine")}
            className="relative z-30 shrink-0 touch-manipulation p-1">
            <Avatar p={me} size={52} />
            <span className="absolute -bottom-1 -right-2 rounded-full px-1.5 py-0.5 text-[11px] font-black text-white"
              style={{ background: "var(--accent)" }}>
              资料 {completeness}%
            </span>
          </button>
          <span className="mt-1 rounded-2xl bg-[var(--surface)]/95 px-3 py-1 shadow-lg backdrop-blur">
            <MofangLogo size={26} />
          </span>
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-[var(--surface)]/95 px-2 py-1.5 shadow-lg backdrop-blur">
            <button type="button" aria-label="通知" onClick={() => setPanel("notice")}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-xl">
              <span aria-hidden>🔔</span>
            </button>
            <button type="button" aria-label="好友" onClick={() => setPanel("friends")}
              className="flex h-10 w-10 items-center justify-center rounded-full text-xl">
              <span aria-hidden>👥</span>
            </button>
          </span>
        </div>

        {/* 搭子横条：左边搜索圆钮，右边横条显示当前视野搭子数，点开搭子列表 */}
        <div className="mt-3 flex items-center justify-between gap-2">
          <button type="button" aria-label="搜索搭子和活动" onClick={() => setPanel("search")}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--surface)]/95 text-xl shadow-lg backdrop-blur">
            🔍
          </button>
          <button type="button" aria-label={`搭子，当前视野 ${viewNearby.length} 位，点开看搭子列表`}
            onClick={() => setPanel("nearby")}
            className="flex min-w-0 items-center gap-2 rounded-full bg-[var(--surface)]/95 py-1.5 pl-1.5 pr-4 shadow-lg backdrop-blur">
            <span className="relative flex shrink-0 -space-x-2.5">
              {viewNearby.slice(0, 3).map((person) => (
                <span key={person.id} className="rounded-full border-2 border-white">
                  <Avatar p={person} size={34} />
                </span>
              ))}
              {viewNearby.length === 0 && (
                <span aria-hidden className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[var(--bg)] text-lg">👥</span>
              )}
              {viewNearby.length > 0 && (
                <span className="absolute -right-3 -top-2 rounded-full px-1.5 py-0.5 text-[11px] font-black text-white shadow"
                  style={{ background: "var(--accent)" }}>
                  {viewNearby.length > 99 ? "99+" : viewNearby.length}
                </span>
              )}
            </span>
            <span className="whitespace-nowrap pl-2 text-[17px] font-black text-[var(--text)]">
              搭子 <span aria-hidden className="text-[var(--dim)]">›</span>
            </span>
          </button>
        </div>

        {/* 活动筛选：全部 / 日期 / 分类带数量横滑，地图上的活动图标跟着变 */}
        <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1" role="group" aria-label="活动筛选">
          <button type="button" aria-label={`全部活动 ${allActsCount} 个`} aria-pressed={cat === "全部"}
            onClick={() => { setCat("全部"); setPinActId(null); }}
            className="shrink-0 rounded-full px-4 py-2.5 font-black shadow-lg backdrop-blur"
            style={cat === "全部"
              ? { background: "var(--accent)", color: "#fff" }
              : { background: "var(--surface)", color: "var(--text)" }}>
            全部 ({allActsCount})
          </button>
          <label className="flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--surface)]/95 py-1 pl-3 pr-1 shadow-lg backdrop-blur">
            <TodayCalendarIcon />
            <select aria-label="按日期筛选活动" value={dateFilter}
              onChange={(e) => { setDateFilter(e.target.value); setPinActId(null); }}
              className="bg-transparent py-1.5 pr-2 font-black text-[var(--text)]">
              {["任意日期", "今天", "明天", "本周末", "未来7天"].map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </label>
          {catChips.map(([k, n]) => (
            <button key={k} type="button" aria-label={k === "受欢迎的" ? `只看受欢迎的活动 ${n} 个` : `只看${k}活动 ${n} 个`} aria-pressed={cat === k}
              onClick={() => { setCat(cat === k ? "全部" : k); setPinActId(null); }}
              className="shrink-0 rounded-full px-4 py-2.5 font-black shadow-lg backdrop-blur"
              style={cat === k
                ? { background: "var(--accent)", color: "#fff" }
                : { background: "var(--surface)", color: "var(--text)" }}>
              {k === "受欢迎的" ? `受欢迎的 (${n})` : `${catIcon(k)} ${k} (${n})`}
            </button>
          ))}
        </div>

        {joinError && !pinAct && (
          <p role="alert" className="mt-1 rounded-2xl bg-[var(--surface)]/95 px-4 py-2 text-sm font-bold text-red-500 shadow-lg backdrop-blur">
            {joinError}
          </p>
        )}
      </div>
      )}

      {/* 导航上面那排：时间 · 距离 · 爬升。左边原来红色圆圈的位置就是时间计时，
          上面不用开始，底下绿色开始按钮点了一开始，上面时间就开始计时，暂停时停住；
          距离和爬升都是实际走出来的。整条不超出右边 */}
      {routeMode && (
        <div className="absolute inset-x-4 top-0 z-20 pt-safe">
          <div className="mt-3 flex max-w-full items-stretch overflow-hidden rounded-full bg-[var(--surface)]/92 shadow-xl backdrop-blur">
            <div className="flex min-w-0 flex-1 flex-col items-center justify-center px-1 py-2">
              <span className="flex items-center gap-1 whitespace-nowrap text-sm font-bold text-[var(--dim)]">
                {(tracking || trackPaused) && (
                  <span aria-hidden style={{ color: "#e63a2e" }}>{tracking ? "●" : "❚❚"}</span>
                )}
                时间{trackPaused ? "（已暂停）" : ""}
              </span>
              <span className="whitespace-nowrap text-lg font-black leading-tight" role="timer"
                aria-label={`实际用时 ${fmtTrackTime(trackSecs)}`}
                style={{ color: tracking ? "#e63a2e" : "var(--text)" }}>
                {fmtTrackTime(trackSecs)}
              </span>
            </div>
            <div className="flex min-w-0 flex-1 flex-col items-center justify-center border-l border-[var(--border)] px-1 py-2">
              <span className="whitespace-nowrap text-sm font-bold text-[var(--dim)]">距离</span>
              <span className="whitespace-nowrap text-lg font-black leading-tight text-[var(--text)]">
                {(walkedKm * 0.621371).toFixed(2)} 迈
              </span>
            </div>
            <div className="flex min-w-0 flex-1 flex-col items-center justify-center border-l border-[var(--border)] px-1 py-2">
              <span className="whitespace-nowrap text-sm font-bold text-[var(--dim)]">爬升</span>
              <span className="whitespace-nowrap text-lg font-black leading-tight text-[var(--text)]">
                {Math.round(gainFt)} ft
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 空状态：0 活动 0 搭子时说明原因（没数据还是定位没开）+ 下一步按钮 */}
      {!routeMode && !panel && allActsCount === 0 && mapOk && (
        <div className="absolute left-4 top-[10.75rem] z-20 w-[62%] max-w-[17rem] rounded-[24px] bg-[var(--surface)]/97 p-4 shadow-xl backdrop-blur"
          role="status" aria-label="附近暂时没有活动和搭子">
          <p className="text-base font-black text-[var(--text)]">
            {nearby.length === 0 ? "附近暂时还没有活动和搭子" : "附近暂时还没有活动"}
          </p>
          <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[var(--dim)]">
            {me.invisible
              ? "你开着隐身，定位关着，别人也看不到你。关掉隐身，或者先发起一个活动喊人。"
              : dateFilter !== "任意日期" && state.activities.length > 0
                ? "不是没数据：是日期筛选把活动都筛掉了，点「扩大范围」看全部活动。"
                : state.activities.length > 0
                  ? "不是没数据：最近的活动都已经结束了。发起一个新的，或者看看其他城市有没有正在招人的。"
                  : myPos
                    ? "定位已经开着了，不是定位的问题——是这附近暂时没人发起活动。你来当第一个吧。"
                    : "定位还没拿到，先按你的城市在找。打开定位能看得更准，也可以先发起一个活动。"}
          </p>
          <div className="mt-3 flex flex-col gap-2">
            <button type="button" aria-label="发起第一个活动"
              onClick={() => { setWantStep(1); setWantOpen(true); }}
              className="w-full rounded-full py-2.5 font-black text-white shadow"
              style={{ background: "var(--accent)" }}>
              🎉 发起第一个活动
            </button>
            <button type="button" aria-label="扩大范围看全部城市"
              onClick={() => { setScope("all"); setCat("全部"); setDateFilter("任意日期"); if (!myPos && !me.invisible) locate(); }}
              className="w-full rounded-full bg-[var(--bg)] py-2.5 font-black text-[var(--text)]">
              🗺️ 扩大范围（全部城市）
            </button>
            <button type="button" aria-label="完善我的资料"
              onClick={() => onGoTab("mine")}
              className="w-full rounded-full bg-[var(--bg)] py-2.5 font-black text-[var(--text)]">
              ✏️ 完善资料
            </button>
          </div>
        </div>
      )}

      {/* 首页右侧：星星+定位竖条（活动卡弹出时让开）；加号统一在底部导航中间 */}
      {!routeMode && !pinAct && (
      <div className="absolute bottom-safe-offset-40 right-3 z-20 flex flex-col items-center gap-3">
        <div className="flex flex-col items-center rounded-full bg-[var(--surface)]/95 px-1.5 py-2 shadow-lg backdrop-blur">
          <button type="button" aria-label="搭子" onClick={() => setPanel("recommend")}
            className="flex h-11 w-11 items-center justify-center rounded-full text-[22px] leading-none">
            <span aria-hidden style={{ color: "#8b5cf6" }}>✨</span>
          </button>
          <span aria-hidden className="my-1 h-px w-7 bg-[var(--border)]" />
          <button type="button" aria-label="定位到我的位置" onClick={() => locate(true)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-[22px] leading-none text-[var(--text)]">
            <span aria-hidden>◎</span>
          </button>
        </div>
      </div>
      )}

      {/* 夜生活藏在左侧侧框里：平时只露一条边，点一下才跳出来 */}
      {!routeMode && (
        <div className="absolute left-0 top-[42%] z-30 flex items-center"
          style={{
            transform: nightOpen ? "translateX(0)" : "translateX(calc(-100% + 26px))",
            transition: "transform .28s ease",
          }}>
          <div className="flex items-center gap-1 rounded-r-[20px] bg-[var(--surface)]/97 py-2 pl-2 pr-1 shadow-xl backdrop-blur">
            <button type="button" aria-pressed={cat === "夜生活"} tabIndex={nightOpen ? 0 : -1}
              aria-hidden={!nightOpen || undefined}
              aria-label={cat === "夜生活" ? "取消只看夜生活活动" : `只看夜生活活动 ${nightCount} 个`}
              onClick={() => {
                setCat(cat === "夜生活" ? "全部" : "夜生活");
                setPinActId(null);
                setNightOpen(false);
              }}
              className="whitespace-nowrap rounded-full px-3.5 py-2 font-black"
              style={cat === "夜生活"
                ? { background: "var(--accent)", color: "#fff" }
                : { background: "var(--bg)", color: "var(--text)" }}>
              🌃 夜生活 ({nightCount})
            </button>
          </div>
          <button type="button" aria-expanded={nightOpen}
            aria-label={nightOpen ? "收起夜生活" : "打开夜生活"}
            onClick={() => setNightOpen(!nightOpen)}
            className="flex w-[26px] shrink-0 flex-col items-center gap-1 rounded-r-2xl bg-[var(--surface)]/95 py-2.5 shadow-lg backdrop-blur"
            style={cat === "夜生活" ? { color: "var(--accent)" } : { color: "var(--text)" }}>
            <span aria-hidden className="text-[13px] leading-none">🌃</span>
            <span aria-hidden className="text-[11px] font-black leading-tight"
              style={{ writingMode: "vertical-rl" }}>夜生活</span>
            <span aria-hidden className="text-[10px] leading-none text-[var(--dim)]">
              {nightOpen ? "‹" : "›"}
            </span>
          </button>
        </div>
      )}

      {/* 导航右下：定位 / 搜索路线 / 加号（参考图） */}
      {routeMode && (
        <div className="absolute bottom-safe-offset-112 right-4 z-20 flex flex-col items-center gap-3">
          <button type="button" aria-label="定位到我的位置"
            onClick={() => {
              locate();
              if (myPos) setCenterOverride(myPos);
            }}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--surface)]/95 text-[var(--text)] shadow-lg backdrop-blur">
            <span aria-hidden className="text-2xl leading-none">◎</span>
          </button>
          <button type="button" aria-pressed={showRouteList} aria-label="搜索和切换路线"
            onClick={() => setShowRouteList(!showRouteList)}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--surface)]/95 text-2xl shadow-lg backdrop-blur">
            🔍
          </button>
          </div>
      )}

      {/* 底下白卡（参考截图）：路线名、距离/爬升/下降/时间、海拔图，底下下载和开始 */}
      {routeMode && (
        <div className="absolute inset-x-0 bottom-safe-offset-20 z-20 max-h-[58%] overflow-y-auto rounded-t-[28px] bg-[var(--surface)] px-5 pb-4 pt-2 shadow-[0_-8px_30px_rgba(0,0,0,.18)]"
          role="region" aria-label={selectedRoute ? `路线 ${guideDisplayTitle(selectedRoute.title)}` : "选择路线"}>
          <div aria-hidden className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-[var(--border)]" />
          {showRouteList ? (
            <div className="space-y-2">
              <p className="text-lg font-black text-[var(--text)]">选一条磨坊路线</p>
              {ROUTE_GUIDES.map((g) => {
                const on = routeKey === g.key;
                return (
                  <button key={g.key} type="button" aria-pressed={on}
                    aria-label={`查看路线 ${g.title}`}
                    onClick={() => { setRouteKey(on ? null : g.key); setCenterOverride(null); setShowRouteList(false); }}
                    className="w-full rounded-2xl p-3 text-left"
                    style={on
                      ? { background: "var(--bg)", border: "2px solid #2f9e44" }
                      : { background: "var(--bg)", border: "2px solid transparent" }}>
                    <span className="block font-extrabold leading-snug text-[var(--text)]">{guideDisplayTitle(g.title)}</span>
                    <span className="mt-0.5 block text-sm text-[var(--dim)]">
                      {[g.routeLength && `距离 ${g.routeLength}`, g.elevation && `爬升 ${g.elevation}`, g.level].filter(Boolean).join(" · ")}
                      {` · 集合 ${g.meetName}`}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : selectedRoute ? (
            <>
              <div className="flex items-start justify-between gap-3">
                <h3 className="min-w-0 text-[26px] font-black leading-tight text-[var(--text)]">
                  {guideDisplayTitle(selectedRoute.title)} <span aria-hidden className="text-[var(--dim)]">›</span>
                </h3>
                <span className="flex shrink-0 items-center gap-1.5">
                  {/* 车和笔保留：开车去集合点、发布攻略 */}
                  <a href={`https://www.google.com/maps/dir/?api=1&destination=${selectedRoute.lat},${selectedRoute.lng}&travelmode=driving`}
                    target="_blank" rel="noreferrer"
                    aria-label={`开车导航到集合点 ${selectedRoute.meetName}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg)] text-[var(--text)]">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M5.2 11 6.8 6.8A2 2 0 0 1 8.7 5.5h6.6a2 2 0 0 1 1.9 1.3L18.8 11" />
                      <path d="M12 5.5V11" />
                      <path d="M4 11h16a1 1 0 0 1 1 1v4h-2.4M3 16v-4a1 1 0 0 1 1-1M3 16h2.4M9.6 16h4.8" />
                      <circle cx="7.5" cy="16.5" r="1.9" />
                      <circle cx="16.5" cy="16.5" r="1.9" />
                      <path d="M6.3 13.4h.01M17.7 13.4h.01" />
                    </svg>
                  </a>
                  <button type="button" aria-label="发布作品" onClick={onPublishGuide}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg)] text-[var(--text)]">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                    </svg>
                  </button>
                  <button type="button" aria-label="关闭路线卡"
                    onClick={() => { setRouteKey(null); setShowRouteList(true); }}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg)] text-lg font-bold text-[var(--text)]">
                    ✕
                  </button>
                </span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[var(--dim)]">
                集合点 {selectedRoute.meetPlace}
                {selectedRoute.level ? ` · ${selectedRoute.level}` : ""}
              </p>
              {/* 路线信息合并到这一页中间：GPS、对讲机频率、拼车费、路线景点、
                  星级、装备要求、路线照片，不再分两页；距离爬升上面已有，不重复 */}
              <div className="mt-3 space-y-3 border-t border-[var(--border)] pt-3">
                <h4 className="text-lg font-black text-[var(--text)]">路线信息</h4>
                <div className="space-y-1">
                  {selectedRoute.gps && (
                    <p className="text-sm text-[var(--text)]"><span className="font-extrabold">GPS：</span>{selectedRoute.gps}</p>
                  )}
                  <p className="text-sm text-[var(--text)]"><span className="font-extrabold">对讲机频率：</span>{selectedRoute.radioFreq}</p>
                  <p className="text-sm text-[var(--text)]"><span className="font-extrabold">拼车费：</span>{selectedRoute.carpoolFee}</p>
                  {selectedRoute.allTrails && (
                    <p className="text-sm text-[var(--text)]"><span className="font-extrabold">AllTrails 搜索：</span>{selectedRoute.allTrails}</p>
                  )}
                </div>
                {selectedRoute.spots && (
                  <div>
                    <p className="text-sm font-extrabold text-[var(--text)]">路线景点</p>
                    <p className="mt-1 whitespace-pre-wrap text-sm text-[var(--text)]">{selectedRoute.spots}</p>
                  </div>
                )}
                {(selectedRoute.ratings ?? []).length > 0 && (
                  <div className="space-y-1">
                    {(selectedRoute.ratings ?? []).map((r) => (
                      <p key={r.label} className="flex items-center gap-2 text-sm text-[var(--text)]">
                        <span className="w-20 shrink-0 font-extrabold">{r.label}</span>
                        <Stars value={r.value} />
                      </p>
                    ))}
                  </div>
                )}
                {selectedRoute.equipment && (
                  <div>
                    <p className="text-sm font-extrabold text-[var(--text)]">装备要求</p>
                    <p className="mt-1 whitespace-pre-wrap text-sm text-[var(--text)]">{selectedRoute.equipment}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm font-extrabold text-[var(--text)]">
                    路线照片{state.guidePhotos.filter((g) => g.guideKey === selectedRoute.key).length > 0
                      ? `（${state.guidePhotos.filter((g) => g.guideKey === selectedRoute.key).length}张）` : ""}
                  </p>
                  <input ref={guidePhotoFileRef} type="file" accept="image/*" multiple className="hidden"
                    aria-label={`上传照片：${selectedRoute.title}`}
                    onChange={(e) => {
                      void pickGuidePhotos(selectedRoute.key, e.target.files);
                      e.target.value = "";
                    }} />
                  {guidePhotoError && <p role="alert" className="mt-1.5 font-semibold text-red-500">{guidePhotoError}</p>}
                  {state.guidePhotos.filter((g) => g.guideKey === selectedRoute.key).length > 0 ? (
                    <div className="mt-2 grid grid-cols-3 gap-1.5">
                      {state.guidePhotos.filter((g) => g.guideKey === selectedRoute.key).map((ph) => (
                        <span key={ph.id} className="relative block aspect-square overflow-hidden rounded-xl">
                          {ph.imageUrl && (
                            <img src={ph.imageUrl} alt={`${guideDisplayTitle(selectedRoute.title)}的路线照片`} loading="lazy"
                              className="h-full w-full object-cover" />
                          )}
                          {ph.mine && (
                            <button type="button" aria-label="删除这张路线照片"
                              onClick={() => deleteGuidePhoto.mutate(ph.id)}
                              className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/55 text-xs font-black text-white">
                              ✕
                            </button>
                          )}
                        </span>
                      ))}
                      <button type="button" disabled={guidePhotoUploading > 0}
                        aria-label={`上传照片：${selectedRoute.title}`}
                        onClick={() => guidePhotoFileRef.current?.click()}
                        className="flex aspect-square items-center justify-center rounded-xl border-2 border-dashed border-[var(--border)] bg-[var(--bg)] text-4xl font-light text-[var(--dim)] disabled:opacity-60">
                        {guidePhotoUploading > 0 ? <span className="text-sm font-bold">上传中…</span> : <span aria-hidden>＋</span>}
                      </button>
                    </div>
                  ) : (
                    <>
                      {GUIDE_COVER[selectedRoute.key] && (
                        <img src={GUIDE_COVER[selectedRoute.key]} alt={`${guideDisplayTitle(selectedRoute.title)}路线图`} loading="lazy"
                          className="mt-2 aspect-[16/9] w-full rounded-2xl object-cover" />
                      )}
                      <button type="button" disabled={guidePhotoUploading > 0}
                        aria-label={`上传照片：${selectedRoute.title}`}
                        onClick={() => guidePhotoFileRef.current?.click()}
                        className="mt-2 flex min-h-[88px] w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[var(--border)] bg-[var(--bg)] px-4 py-4 text-center disabled:opacity-60">
                        <span className="text-4xl font-light leading-none text-[var(--dim)]" aria-hidden>＋</span>
                        <span className="mt-1.5 text-sm font-bold text-[var(--dim)]">
                          {guidePhotoUploading > 0 ? `上传中…还剩${guidePhotoUploading}张` : "还没有这条路线的照片，点这里上传照片"}
                        </span>
                      </button>
                    </>
                  )}
                  <div className="mt-2">
                    <ImageUrlForm
                      addLabel={`用图片链接给${guideDisplayTitle(selectedRoute.title)}补图`}
                      submitLabel="用链接添加路线照片"
                      onAdd={async (u) => {
                        await api.setGuidePhotoFromUrl({ guideKey: selectedRoute.key, imageUrl: u });
                        invalidate();
                      }}
                    />
                  </div>
                </div>
              </div>
              <ElevationProfile guide={selectedRoute} />
              {tracking || trackPaused || walkedKm > 0 ? (
                <p className="mt-2 font-extrabold text-[var(--text)]" role="status">
                  🚶 已走 {(walkedKm * 0.621371).toFixed(2)} 迈（{walkedKm.toFixed(2)} km）· 爬升 {Math.round(gainFt)} ft · 用时 {fmtTrackTime(trackSecs)}
                  {myPos ? ` · 离集合点 ${distanceKm(myPos, selectedRoute).toFixed(1)} km` : ""}
                </p>
              ) : null}
              {locMsg && <p role="status" className="mt-1 text-sm font-semibold text-[var(--dim)]">{locMsg}</p>}
              {/* 底下两个按钮：下载（GPX）和开始（开始记录，暂停时停住） */}
              <div className="sticky bottom-0 mt-3 grid grid-cols-2 gap-3 bg-[var(--surface)] pb-1 pt-2">
                <button type="button" aria-label={`下载路线 ${guideDisplayTitle(selectedRoute.title)} 的 GPX`}
                  onClick={downloadRouteGpx}
                  className="flex items-center justify-center gap-2 rounded-full bg-[var(--bg)] py-3.5 text-lg font-black text-[var(--text)]">
                  <span aria-hidden>⤓</span> 下载
                </button>
                <button type="button" aria-pressed={tracking}
                  aria-label={tracking ? "暂停记录" : trackPaused ? "继续记录" : `开始走 ${guideDisplayTitle(selectedRoute.title)}`}
                  onClick={toggleTracking}
                  className="flex items-center justify-center gap-2 rounded-full py-3.5 text-lg font-black text-[#10240f]"
                  style={{ background: "#7ee787" }}>
                  {tracking ? "暂停" : trackPaused ? "继续" : "开始"}
                </button>
              </div>
              <p className="mt-1.5 text-right text-[11px] font-semibold text-[var(--dim)]">
                磨坊路线 · 步道线 © OpenStreetMap · 等高线高程 USGS
              </p>
            </>
          ) : (
            <>
              <p className="text-lg font-black text-[var(--text)]">选一条磨坊路线</p>
              <p className="mt-1 text-sm text-[var(--dim)]">点右边的 🔍 选路线，地图上就画出绿色轨迹，跟着走。</p>
            </>
          )}
        </div>
      )}

      {/* 点活动图标从底部弹出的卡片（照参考截图排版，文案用磨坊自己的）：
          左举报/分享/翻译，中间活动图标，右关闭；谁想做什么、哪天、几个人、
          头像排，底下绿色大按钮进活动群。先弹卡，再点按钮进详情/群聊。 */}
      {pinAct && !routeMode && (() => {
        const host = peopleById.get(pinAct.hostKey);
        // 发起人排第一，头像按各自 photoUrl 显示照片，加载失败才文字兜底
        const members = [pinAct.hostKey, ...pinAct.memberKeys.filter((k) => k !== pinAct.hostKey)]
          .map((k) => peopleById.get(k))
          .filter((pp): pp is Profile => Boolean(pp));
        const full = pinAct.memberKeys.length >= pinAct.maxPeople;
        return (
          <div className="absolute inset-x-3 bottom-safe-offset-24 z-30 max-h-[64%] overflow-y-auto rounded-[28px] bg-[var(--surface)]/98 p-4 shadow-2xl backdrop-blur"
            role="dialog" aria-label={`活动 ${pinAct.title}`}>
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
              <span className="flex shrink-0 items-center gap-0.5 justify-self-start">
                <button type="button" aria-label={`举报活动 ${pinAct.title}`}
                  onClick={() => setReportActId(pinAct.id)}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-lg font-black text-red-500"
                  style={{ border: "2px solid #e03131" }}>
                  <span aria-hidden>!</span>
                </button>
                <button type="button" aria-label={`分享活动 ${pinAct.title}`}
                  onClick={() => { setShareMsg(""); void shareAct(pinAct); }}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-lg text-[var(--text)]">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <circle cx="6" cy="12" r="3" /><circle cx="18" cy="6" r="3" /><circle cx="18" cy="18" r="3" />
                    <path d="M8.6 10.6 15.4 7.4M8.6 13.4l6.8 3.2" />
                  </svg>
                </button>
                <button type="button" aria-label={showTranslatedAct && translatedAct?.id === pinAct.id ? "看活动原文" : "翻译活动介绍"}
                  aria-pressed={showTranslatedAct && translatedAct?.id === pinAct.id}
                  disabled={translateActMut.isPending}
                  onClick={() => {
                    setShareMsg("");
                    if (translatedAct?.id === pinAct.id) setShowTranslatedAct(!showTranslatedAct);
                    else translateActMut.mutate(pinAct);
                  }}
                  className="flex h-10 items-center justify-center rounded-full px-1 text-base font-black text-[var(--text)] disabled:opacity-60">
                  <span aria-hidden>{translateActMut.isPending ? "…" : "文A"}</span>
                </button>
              </span>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center justify-self-center rounded-full bg-[var(--bg)] text-[26px] shadow" aria-hidden>
                {catIcon(pinAct.category)}
              </span>
              <button type="button" aria-label="关闭活动卡片"
                onClick={() => setPinActId(null)}
                className="flex h-10 w-10 shrink-0 items-center justify-center justify-self-end rounded-full text-xl font-black text-[var(--text)]">
                <span aria-hidden>✕</span>
              </button>
            </div>
            {shareMsg && (
              <p role="status" className="mt-1 text-center text-sm font-bold text-[var(--dim)]">{shareMsg}</p>
            )}
            <p className="mt-2 text-center text-[22px] font-black leading-snug text-[var(--text)]">
              <span style={{ color: "#1971c2" }}>{host?.name ?? "搭子"}</span>
              {host && (
                <span role="img" aria-label={`${host.name}段位${rankOf(host.medalLevel).name}`}
                  className="ml-1.5 inline-flex shrink-0 align-middle">
                  <RankPlaque level={host.medalLevel} />
                </span>
              )}
              {" "}想{normalizeCat(pinAct.category)}
              <span className="mt-1 block text-base font-extrabold leading-snug">{pinAct.title}</span>
            </p>
            <p className="mt-2 text-center font-bold text-[var(--dim)]">
              {fmtTime(pinAct.startsAt)} · {pinAct.city}{pinAct.place ? ` · ${pinAct.place}` : ""}
            </p>
            {showTranslatedAct && translatedAct?.id === pinAct.id ? (
              <p className="mt-2 whitespace-pre-wrap text-center leading-relaxed text-[var(--text)]">{translatedAct.text}</p>
            ) : pinAct.note ? (
              <p className="mt-2 whitespace-pre-wrap text-center leading-relaxed text-[var(--text)]">{pinAct.note}</p>
            ) : null}
            {(pinAct.spots || pinAct.routeLength || pinAct.elevation || pinAct.level) && (
              <p className="mt-2 text-center text-sm font-semibold text-[var(--dim)]">
                {[pinAct.spots, pinAct.routeLength, pinAct.elevation && `爬升 ${pinAct.elevation}`, pinAct.level]
                  .filter(Boolean).join(" · ")}
              </p>
            )}
            <p className="mt-2 text-center text-base font-extrabold text-[var(--text)]">
              {pinAct.memberKeys.length} 个人一起 {catIcon(pinAct.category)}
              <span className="ml-1 text-sm font-bold text-[var(--dim)]">/ 最多 {pinAct.maxPeople} 人{full ? " · 已满员" : ""}</span>
            </p>
            {members.length > 0 ? (
              <div className="mt-3 flex gap-x-4 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {members.map((m) => (
                  <button key={m.id} type="button" aria-label={`查看${m.name}的个人主页`}
                    onClick={() => setProfilePersonId(m.id)}
                    className="flex w-14 shrink-0 flex-col items-center text-center">
                    <Avatar p={m} size={48} />
                    <span className="mt-1 w-full truncate text-sm font-bold text-[var(--text)]">{m.name}</span>
                    <span role="img" aria-label={`${m.name}级别${m.level}级，段位${rankOf(m.medalLevel).name}`}
                      className="mt-0.5 flex flex-col items-center gap-0.5">
                      <MedalCountPlaque level={m.level} />
                      <RankPlaque level={m.medalLevel} />
                    </span>
                    {m.id === pinAct.hostKey && (
                      <span className="text-xs font-bold" style={{ color: "var(--accent)" }}>👑 发起人</span>
                    )}
                  </button>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-center text-sm text-[var(--dim)]">还没有人报名，来当第一个吧</p>
            )}
            {joinError && (
              <p role="alert" className="mt-3 text-center text-sm font-bold text-red-500">{joinError}</p>
            )}
            <button type="button" aria-label={`加入活动 ${pinAct.title} 的聊天`}
              disabled={joinChatMut.isPending || (!pinAct.joined && full)}
              onClick={() => joinChat(pinAct)}
              className="mt-3 w-full rounded-full py-3.5 text-lg font-black text-white shadow-lg disabled:opacity-60"
              style={{ background: "var(--green)" }}>
              {joinChatMut.isPending ? "加入中…" : pinAct.joined ? "💬 进活动群" : full ? "已满员" : "加入聊天"}
            </button>
            <button type="button" aria-label={`查看活动详情 ${pinAct.title}`}
              onClick={() => { setPinActId(null); setOpenId(pinAct.id); }}
              className="mt-1.5 w-full rounded-full py-2 text-sm font-extrabold text-[var(--dim)]">
              查看活动详情 ›
            </button>
          </div>
        );
      })()}

      {/* 底部抽屉：本区域活动数，上滑展开列表，下滑收成小标；视野里没活动就消失 */}
      {!routeMode && !pinAct && !pinPerson && !areaOpen && areaGone && viewActCount > 0 && (
        <button type="button"
          aria-label={`本区域有 ${viewActCount} 个活动，点开抽屉`}
          onClick={() => {
            if (areaDragMoved.current) { areaDragMoved.current = false; return; }
            setAreaGone(false);
          }}
          onPointerDown={(e) => { areaDragY.current = e.clientY; areaDragMoved.current = false; }}
          onPointerMove={(e) => {
            if (areaDragY.current !== null && e.clientY - areaDragY.current < -24) {
              areaDragMoved.current = true;
              setAreaGone(false);
              setAreaOpen(true);
            }
          }}
          onPointerUp={() => { areaDragY.current = null; }}
          className="absolute bottom-safe-offset-20 left-1/2 z-20 flex min-h-11 -translate-x-1/2 touch-none items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--surface)]/95 px-4 py-2.5 font-black text-[var(--text)] shadow-lg backdrop-blur">
          🎉 {viewActCount} 个活动 <span aria-hidden>⌃</span>
        </button>
      )}
      {!routeMode && !pinAct && !pinPerson && !areaOpen && !areaGone && viewActCount > 0 && (
        <button type="button"
          aria-label={`本区域有 ${viewActCount} 个活动，上滑展开浏览和筛选，下滑收小`}
          onClick={() => {
            if (areaDragMoved.current) { areaDragMoved.current = false; return; }
            setAreaOpen(true);
          }}
          onPointerDown={(e) => { areaDragY.current = e.clientY; areaDragMoved.current = false; }}
          onPointerMove={(e) => {
            if (areaDragY.current === null) return;
            const dy = e.clientY - areaDragY.current;
            if (dy < -24) {
              areaDragMoved.current = true;
              setAreaOpen(true);
            } else if (dy > 24) {
              areaDragMoved.current = true;
              setAreaGone(true);
            }
          }}
          onPointerUp={() => { areaDragY.current = null; }}
          onPointerCancel={() => { areaDragY.current = null; }}
          className="absolute inset-x-2 bottom-safe-offset-20 z-20 touch-none rounded-[28px] bg-[var(--surface)]/97 px-4 pb-4 pt-2.5 text-center shadow-[0_-8px_30px_rgba(0,0,0,.18)] backdrop-blur">
          <span aria-hidden className="mx-auto block h-1.5 w-12 rounded-full bg-[var(--border)]" />
          <span className="mt-2 block text-[22px] font-black leading-tight text-[var(--text)]">
            本区域有 {viewActCount} 个活动
          </span>
          <span className="mt-0.5 block text-sm font-semibold text-[var(--dim)]">
            ⌃ 上滑浏览和筛选
          </span>
        </button>
      )}
      {!routeMode && !pinAct && !pinPerson && areaOpen && !areaGone && (
        <div className="absolute inset-x-2 bottom-safe-offset-20 z-20 rounded-[28px] bg-[var(--surface)]/97 shadow-[0_-8px_30px_rgba(0,0,0,.18)] backdrop-blur"
          role="region" aria-label="这个区域的活动"
          style={{
            transform: areaDragPx ? `translateY(${areaDragPx}px)` : undefined,
            transition: areaDragY.current !== null ? "none" : "transform .25s ease",
          }}>
          <button type="button" aria-expanded={areaOpen}
            aria-label="收起这个区域的活动"
            onClick={() => {
              if (areaDragMoved.current) { areaDragMoved.current = false; return; }
              setAreaOpen(!areaOpen);
            }}
            onPointerDown={(e) => {
              areaDragY.current = e.clientY;
              areaDragMoved.current = false;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (areaDragY.current === null) return;
              const dy = e.clientY - areaDragY.current;
              if (Math.abs(dy) > 8) areaDragMoved.current = true;
              // 跟着手指走：展开时只能往下拉，收起时上拉超过一点就展开
              if (areaOpen) setAreaDragPx(Math.max(0, dy));
              else if (dy < -24) { setAreaOpen(true); }
              else setAreaDragPx(Math.min(0, dy));
            }}
            onPointerUp={(e) => {
              if (areaDragY.current === null) return;
              const dy = e.clientY - areaDragY.current;
              areaDragY.current = null;
              setAreaDragPx(0);
              if (areaOpen && dy > 70) setAreaOpen(false);
              else if (!areaOpen && dy > 50) { setAreaOpen(false); }
            }}
            onPointerCancel={() => { areaDragY.current = null; setAreaDragPx(0); }}
            className="block w-full touch-none px-4 pb-2 pt-2 text-center">
            <span className="mx-auto block h-1.5 w-12 rounded-full bg-[var(--border)]" aria-hidden />
            <span className="mt-1.5 block font-black text-[var(--text)]">
              {viewActCount > 0 ? `本区域有 ${viewActCount} 个活动` : "当前视野里没有活动"} <span aria-hidden>⌄</span>
            </span>
          </button>
          {areaOpen && (
            <div className="max-h-[46dvh] overflow-y-auto px-4 pb-4">
              <div className="flex items-center gap-2 overflow-x-auto pb-1" role="group" aria-label="活动筛选">
                <button type="button" aria-label={`全部活动 ${allActsCount} 个`} aria-pressed={cat === "全部"}
                  onClick={() => setCat("全部")}
                  className="shrink-0 rounded-full px-4 py-2 font-black"
                  style={cat === "全部"
                    ? { background: "var(--accent)", color: "#fff" }
                    : { background: "var(--bg)", color: "var(--text)" }}>
                  全部 ({allActsCount})
                </button>
                <label className="flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--bg)] py-0.5 pl-3 pr-1">
                  <TodayCalendarIcon />
                  <select aria-label="按日期筛选活动" value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    className="bg-transparent py-1.5 pr-2 font-black text-[var(--text)]">
                    {["任意日期", "今天", "明天", "本周末", "未来7天"].map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </label>
                {catChips.map(([k, n]) => (
                  <button key={k} type="button" aria-label={k === "受欢迎的" ? `只看受欢迎的活动 ${n} 个` : `只看${k}活动 ${n} 个`} aria-pressed={cat === k}
                    onClick={() => setCat(cat === k ? "全部" : k)}
                    className="shrink-0 rounded-full px-4 py-2 font-black"
                    style={cat === k
                      ? { background: "var(--accent)", color: "#fff" }
                      : { background: "var(--bg)", color: "var(--text)" }}>
                    {k === "受欢迎的" ? `受欢迎的 (${n})` : `${catIcon(k)} ${k} (${n})`}
                  </button>
                ))}
              </div>
              <div className="mt-3 space-y-3">
                {viewActs.map((a) => (
                  <ActivityCard key={a.id} a={a} peopleById={peopleById}
                    onOpen={(x) => { setAreaOpen(false); setPinPersonId(null); setPinActId(x.id); setJoinError(""); }} />
                ))}
                {viewActs.length === 0 && (
                  <p className="rounded-[var(--radius)] bg-[var(--bg)] p-6 text-center text-sm text-[var(--dim)]">
                    {mapActs.length === 0
                      ? "这个区域暂时没有活动，换个分类或日期看看"
                      : "当前地图视野里没有活动，移动地图或缩小看看"}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {pinPerson && !routeMode && (
        <div className="absolute inset-x-4 bottom-safe-offset-52 z-20">
          <PersonLine p={pinPerson} me={me} onDm={onDm} relation={state.friendKeys.includes(pinPerson.id) ? "mutual" : state.pendingFriendKeys.includes(pinPerson.id) ? "following" : state.incomingFriendKeys.includes(pinPerson.id) ? "incoming" : "none"} onProfile={(pp) => setProfilePersonId(pp.id)} />
        </div>
      )}

      {panel === "nearby" && (
        <div className="absolute inset-x-0 bottom-0 z-40 flex max-h-[82%] flex-col rounded-t-[28px] bg-[var(--bg)] shadow-2xl">
          <div className="mx-auto mt-2.5 h-1.5 w-11 shrink-0 rounded-full bg-[var(--border)]" aria-hidden />
          <div className="flex shrink-0 items-start gap-2 px-4 pb-3 pt-2">
            <button type="button" aria-label="关闭附近搭子" onClick={() => setPanel(null)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-2xl font-light text-[var(--text)]">
              ✕
            </button>
            <div className="min-w-0 flex-1 text-center">
              <div className="flex items-center justify-center gap-2">
                <h2 className="truncate text-[26px] font-black leading-tight text-[var(--text)]">
                  这片区域有 {viewNearby.length} 位搭子
                </h2>
                <button type="button" aria-pressed={me.invisible}
                  aria-label={me.invisible ? "已隐身，点这里关掉隐身并打开定位" : "隐身，点上就把定位关掉"}
                  disabled={invisibleMut.isPending}
                  onClick={() => invisibleMut.mutate(!me.invisible)}
                  className="shrink-0 rounded-full px-3 py-1.5 text-sm font-black shadow-sm disabled:opacity-60"
                  style={me.invisible
                    ? { background: "#141114", color: "#fff" }
                    : { background: "var(--surface)", color: "var(--text)", border: "1.5px solid var(--border)" }}>
                  👻 {me.invisible ? "已隐身" : "隐身"}
                </button>
              </div>
              <p className="mt-0.5 text-[15px] font-semibold text-[var(--dim)]">
                {me.invisible
                  ? "你已隐身，定位关着，别人看不到你"
                  : `显示 ${shownNearby.length} / ${viewNearby.length} 位（当前地图视野）`}
              </p>
            </div>
            <button type="button" aria-label="筛选附近搭子" aria-expanded={nearbyFilterOpen}
              onClick={() => setNearbyFilterOpen((v) => !v)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-lg text-[var(--text)]">
              ⏚
            </button>
          </div>
          {nearbyAreas.length > 0 && (
            <div className="flex shrink-0 flex-wrap gap-2 px-4 pb-3" role="group" aria-label="按区和社区看搭子">
              <button type="button" aria-pressed={nearbyArea === null}
                aria-label={`全部区域 ${viewNearby.length} 位`}
                onClick={() => setNearbyArea(null)}
                className="rounded-full px-3.5 py-1.5 text-sm font-extrabold"
                style={nearbyArea === null
                  ? { background: "var(--text)", color: "var(--bg)" }
                  : { background: "var(--surface)", color: "var(--text)", border: "1.5px solid var(--border)" }}>
                全部 {viewNearby.length} 位
              </button>
              {nearbyAreas.map(([area, n]) => (
                <button key={area} type="button" aria-pressed={nearbyArea === area}
                  aria-label={`${area} ${n} 位搭子`}
                  onClick={() => setNearbyArea(nearbyArea === area ? null : area)}
                  className="rounded-full px-3.5 py-1.5 text-sm font-extrabold"
                  style={nearbyArea === area
                    ? { background: "var(--accent)", color: "#fff" }
                    : { background: "var(--surface)", color: "var(--text)", border: "1.5px solid var(--border)" }}>
                  {area} {n} 位
                </button>
              ))}
            </div>
          )}
          {nearbyFilterOpen && (
            <div className="shrink-0 border-t border-[var(--border)] px-4 py-3">
              <div className="flex gap-2" role="group" aria-label="范围">
                {([["city", `同城 · ${me.city}`], ["all", "全部城市"]] as const).map(([k, label]) => (
                  <button key={k} type="button" aria-pressed={scope === k} onClick={() => setScope(k)}
                    className="rounded-full px-4 py-2 text-sm font-extrabold"
                    style={{
                      background: scope === k ? "var(--text)" : "var(--surface)",
                      color: scope === k ? "var(--bg)" : "var(--text)",
                    }}>
                    {label}
                  </button>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="兴趣筛选">
                {["全部", ...CATEGORIES.map((c) => c.key)].map((c) => (
                  <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}
                    className="rounded-full px-3.5 py-1.5 text-sm font-bold"
                    style={{
                      background: cat === c ? "var(--accent)" : "var(--surface)",
                      color: cat === c ? "#fff" : "var(--text)",
                      border: `1.5px solid ${cat === c ? "var(--accent)" : "var(--border)"}`,
                    }}>
                    {c === "全部" ? "全部" : <span className="inline-flex items-center gap-1.5"><CatGlyph catKey={c} icon={catIcon(c)} size={19} />{c}</span>}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-safe">
            <div className="space-y-3 pb-4">
              {shownNearby.length === 0 && (
                <p className="rounded-[var(--radius)] bg-[var(--surface)] p-6 text-center text-sm font-semibold text-[var(--dim)]">
                  {nearbyArea ? `${nearbyArea}暂时没有搭子，换个区看看` : "当前地图视野里暂时没有搭子，移动地图或缩小看看"}
                </p>
              )}
              {shownNearby.map((person, idx) => {
                const shared = person.interests.filter((i) => me.interests.includes(i));
                const overlap = overlapDays(person.id);
                const flag = person.homeCountry ? person.homeCountry.split(" ")[0] : "";
                const active = overlap > 0 || activeKeys.has(person.id);
                // 前 10 位清楚显示；后面的先模糊，开通磨坊会员再看全部
                const blurred = idx >= 10;
                return (
                  <button key={person.id} type="button"
                    aria-label={blurred ? "开通磨坊会员后查看这位搭子" : `查看${person.name}的个人主页`}
                    aria-hidden={blurred || undefined}
                    tabIndex={blurred ? -1 : undefined}
                    onClick={() => { if (!blurred) { setPanel(null); setProfilePersonId(person.id); } }}
                    className={`flex w-full items-center gap-3.5 rounded-[24px] bg-[var(--surface)] p-4 text-left shadow-sm${blurred ? " pointer-events-none select-none blur-[6px]" : ""}`}>
                    <span className="relative shrink-0">
                      <Avatar p={person} size={62} />
                      {flag && (
                        <span aria-hidden
                          className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--surface)] text-[15px] shadow">
                          {flag}
                        </span>
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5">
                        <span className="truncate text-[22px] font-black leading-tight text-[var(--text)]">
                          {person.name}
                        </span>
                        <RankPlaque level={person.medalLevel} />
                        {active && (
                          <span aria-label="近期有活动或行程重叠"
                            className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: "var(--green)" }} />
                        )}
                      </span>
                      <span className="mt-0.5 block truncate text-[17px] font-semibold text-[var(--dim)]">
                        📍 {areaOfPerson(person)}
                        {overlap > 0
                          ? ` · 重叠 ${overlap} 天 · ${distLabel(person)}`
                          : ` · ${person.homeCountry || person.city} · ${distLabel(person)}`}
                      </span>
                      <span className="mt-0.5 block truncate text-[17px] font-semibold text-[var(--dim)]">
                        {shared.length > 0
                          ? `◎ ${shared.length} 个共同兴趣： ${shared.map((i) => catIcon(i)).join(" ")}`
                          : `◎ 暂无共同兴趣${person.interests.length ? ` · TA 喜欢 ${person.interests.slice(0, 3).map((i) => catIcon(i)).join(" ")}` : ""}`}
                      </span>
                    </span>
                    <span aria-hidden className="shrink-0 text-2xl font-light text-[var(--dim)]">›</span>
                  </button>
                );
              })}
              {state.people.length === 0 && (
                <p className="rounded-[24px] bg-[var(--surface)] p-6 text-center text-sm text-[var(--dim)]">
                  还没有其他搭子加入。把磨坊分享给朋友，他们完善资料后就会出现在这里。
                </p>
              )}
              {shownNearby.length > 10 && (
                <div className="pb-6 pt-1 text-center">
                  <button type="button" aria-label="开通磨坊会员，看这片区域全部搭子"
                    onClick={() => { setMemberNotice(""); setMemberSheetOpen(true); }}
                    className="w-full rounded-full py-3.5 text-lg font-black text-white shadow-lg"
                    style={{ background: "var(--accent)" }}>
                    开通磨坊会员，看全部 {shownNearby.length} 位搭子
                  </button>
                  <p className="mt-2 text-sm font-semibold text-[var(--dim)]">
                    前 10 位先看清，后面的开通会员就能全部看清、挨个打招呼
                  </p>
                </div>
              )}
            </div>
            {/* 点搭子进来只看搭子，不再在下面挂附近的活动 */}
          </div>
          {memberSheetOpen && (
            <Sheet title="磨坊会员" onClose={() => setMemberSheetOpen(false)}>
              <div className="flex justify-center"><MofangLogo size={44} /></div>
              <h3 className="mt-3 text-center text-[28px] font-black leading-tight text-[var(--text)]">
                解锁附近全部搭子
              </h3>
              <p className="mt-1 text-center text-[15px] font-semibold text-[var(--dim)]">
                升级磨坊会员，这片区域 {viewNearby.length} 位搭子全部看清
              </p>
              {/* 价格先占位，等定价后再改 */}
              <div className="mt-5 grid grid-cols-3 gap-2.5" role="group" aria-label="磨坊会员档位">
                {([
                  { key: "year", label: "1 年", desc: "常出门的人最划算", price: "US$89.99", unit: "每年", badge: "最受欢迎", off: "省 50%" },
                  { key: "month", label: "1 个月", desc: "最灵活，想开就开", price: "US$19.99", unit: "每月", badge: "", off: "省 30%" },
                  { key: "week", label: "1 周", desc: "短途出行正合适", price: "US$8.99", unit: "每周", badge: "", off: "" },
                ] as const).map((t) => (
                  <button key={t.key} type="button" aria-pressed={memberPlan === t.key}
                    aria-label={`磨坊会员${t.label}，${t.price}${t.unit}`}
                    onClick={() => setMemberPlan(t.key)}
                    className="relative overflow-hidden rounded-3xl bg-[var(--surface)] px-2 pb-4 pt-0 text-center shadow-sm"
                    style={{ border: memberPlan === t.key ? "2.5px solid var(--accent)" : "1.5px solid var(--border)" }}>
                    {t.badge ? (
                      <span className="mx-[-0.5rem] block py-1.5 text-[13px] font-black text-white"
                        style={{ background: "var(--accent)" }}>{t.badge}</span>
                    ) : (
                      <span className="block py-1.5 text-[13px] font-black" aria-hidden>&nbsp;</span>
                    )}
                    <span className="mt-1 block text-xl font-black text-[var(--text)]">{t.label}</span>
                    <span className="mt-1 block min-h-10 text-[13px] font-semibold leading-snug text-[var(--dim)]">{t.desc}</span>
                    <span className="mt-1 block text-[19px] font-black leading-tight text-[var(--text)]">{t.price}</span>
                    <span className="block text-[13px] font-semibold text-[var(--dim)]">{t.unit}</span>
                    {t.off && (
                      <span className="mt-2.5 inline-block rounded-lg px-2 py-0.5 text-[13px] font-black text-white"
                        style={{ background: "#22a355" }}>{t.off}</span>
                    )}
                  </button>
                ))}
              </div>
              <button type="button" aria-pressed={memberPlan === "pass"}
                aria-label="一周通行，一次付清 US$11.99，不自动续费"
                onClick={() => setMemberPlan("pass")}
                className="mt-3 flex w-full items-center gap-3 rounded-3xl bg-[var(--surface)] px-4 py-4 text-left shadow-sm"
                style={{ border: memberPlan === "pass" ? "2.5px solid var(--accent)" : "1.5px dashed var(--border)" }}>
                <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xl"
                  style={{ background: "rgba(255,77,109,.14)" }}>🥾</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-black leading-snug text-[var(--text)]">
                    一周通行 · 会员体验一周
                  </span>
                  <span className="block text-sm font-semibold text-[var(--dim)]">
                    一次付清 · 不自动续费
                  </span>
                </span>
                <span className="shrink-0 text-xl font-black text-[var(--text)]">US$11.99</span>
              </button>
              <div className="mt-5 rounded-3xl bg-[var(--bg)] px-4 py-3.5">
                <p className="text-center text-sm font-black text-[var(--dim)]">磨坊会员包含</p>
                <ul className="mt-2 space-y-1.5 text-sm font-bold text-[var(--text)]">
                  <li>👥 附近搭子列表全部解锁，不再模糊</li>
                  <li>👀 看谁看过你的主页、什么时候来的</li>
                  <li>⭐ 会员级别挂在主页上</li>
                </ul>
              </div>
              {memberNotice && (
                <p role="status" className="mt-3 text-center font-bold text-[var(--text)]">{memberNotice}</p>
              )}
              <button type="button" aria-label="继续开通磨坊会员"
                disabled={memberInterest.isPending}
                onClick={() => memberInterest.mutate()}
                className="mt-5 w-full rounded-full py-4 text-lg font-black text-white shadow-lg disabled:opacity-60"
                style={{ background: "var(--accent)" }}>
                {memberInterest.isPending ? "登记中…"
                  : memberPlan === "year" ? "继续 · US$89.99/年"
                  : memberPlan === "month" ? "继续 · US$19.99/月"
                  : memberPlan === "week" ? "继续 · US$8.99/周"
                  : "继续 · US$11.99 一次付清"}
              </button>
              <p className="mt-2.5 text-center text-[13px] font-semibold leading-relaxed text-[var(--dim)]">
                会员正在准备开通，现在点继续只是登记意向，不会扣钱；
                正式开通后按所选档位同价续费，随时可以取消。
              </p>
            </Sheet>
          )}
        </div>
      )}

      {panel === "friends" && (
        <div className="absolute inset-0 z-40 flex flex-col overflow-hidden"
          style={{ background: "linear-gradient(180deg,#dceeff 0%,#eef6ff 55%,var(--bg) 100%)" }}>
          <div className="flex shrink-0 items-center justify-between px-4 pt-safe">
            <button type="button" aria-label="返回地图" onClick={() => setPanel(null)}
              className="mt-3 flex items-center gap-1 rounded-full bg-white/95 py-2.5 pl-3 pr-5 text-lg font-black text-[#141114] shadow-lg">
              <span aria-hidden className="text-2xl leading-none">‹</span> 返回
            </button>
            <button type="button" aria-label="添加好友，去附近搭子找人"
              onClick={() => setPanel("nearby")}
              className="mt-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-xl shadow-lg">
              <span aria-hidden style={{ color: "var(--accent)" }}>＋👤</span>
            </button>
          </div>
          <div className="relative mx-auto mt-2 aspect-square w-[min(92vw,46vh)] shrink-0 overflow-hidden rounded-full shadow-2xl">
            <MapViewer
              places={friendPeople.flatMap((person) => {
                const c = cityCoord(person.city);
                return c ? [{ label: `${person.emoji} ${person.name} · ${person.city}`, lat: c.lat, lng: c.lng }] : [];
              })}
              center={{ lat: 22, lng: -32 }}
              zoom={2}
              className="absolute inset-0 h-full w-full"
              onUnavailable={() => {}}
              onSelectPlace={(i) => {
                if (i === null) return;
                const withCoord = friendPeople.filter((person) => cityCoord(person.city));
                const person = withCoord[i];
                if (person) { setPanel(null); setProfilePersonId(person.id); }
              }}
            />
          </div>
          <div className="mt-3 flex min-h-0 flex-1 flex-col rounded-t-[28px] bg-[var(--surface)] shadow-2xl">
            <div className="mx-auto mt-2.5 h-1.5 w-11 shrink-0 rounded-full bg-[var(--border)]" aria-hidden />
            <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-safe">
              <h2 className="mt-2 text-[34px] font-black leading-tight text-[var(--text)]">好友</h2>
              <div className="mt-1 flex items-center gap-3">
                <span className="text-[44px] font-black leading-none" style={{ color: "var(--accent)" }}>
                  {worldPct}%
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-lg font-extrabold text-[var(--text)]">
                    通过好友探索了世界
                  </span>
                  <span className="block text-base font-semibold text-[var(--dim)]">
                    {friendCountries.size} 个国家
                  </span>
                </span>
              </div>
              <label className="mt-4 flex items-center gap-2 rounded-full bg-[var(--bg)] px-4 py-1">
                <span aria-hidden>🔍</span>
                <input aria-label="搜索好友" value={friendQuery}
                  onChange={(e) => setFriendQuery(e.target.value)}
                  placeholder="搜索好友…"
                  className="min-w-0 flex-1 bg-transparent py-2.5 text-lg font-semibold text-[var(--text)] outline-none" />
              </label>
              {incomingPeople.length > 0 && (
                <>
                  <h3 className="mt-5 text-lg font-black text-[var(--text)]">
                    好友申请（{incomingPeople.length}）
                  </h3>
                  <div className="mt-2 space-y-2">
                    {incomingPeople.map((person) => (
                      <div key={person.id}
                        className="flex items-center gap-3 rounded-[20px] bg-[var(--bg)] p-3">
                        <Avatar p={person} size={48} />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-extrabold text-[var(--text)]">{person.name}</span>
                          <span className="block truncate text-sm text-[var(--dim)]">
                            {person.homeCountry || person.city}
                          </span>
                        </span>
                        <button type="button" aria-label={`接受${person.name}的好友申请`}
                          disabled={acceptFriendMut.isPending}
                          onClick={() => acceptFriendMut.mutate(person.id)}
                          className="shrink-0 rounded-full px-4 py-2 font-black text-white disabled:opacity-60"
                          style={{ background: "var(--green)" }}>
                          接受
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}
              <div className="mt-5 flex items-center justify-between gap-2">
                <h3 className="text-[26px] font-black text-[var(--text)]">
                  {friendPeople.length} 位好友
                </h3>
                <button type="button"
                  aria-label={friendSort === "added" ? "当前按添加排序，点按改按名字排序" : "当前按名字排序，点按改按添加排序"}
                  onClick={() => setFriendSort((v) => (v === "added" ? "name" : "added"))}
                  className="flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2 font-extrabold text-[var(--text)]">
                  🗓️ {friendSort === "added" ? "按添加" : "按名字"} <span aria-hidden>⇅</span>
                </button>
              </div>
              <div className="mt-3 space-y-2 pb-6">
                {shownFriends.map((person) => {
                  const flag = person.homeCountry ? person.homeCountry.split(" ")[0] : "";
                  return (
                    <button key={person.id} type="button"
                      aria-label={`查看好友${person.name}的个人主页`}
                      onClick={() => { setPanel(null); setProfilePersonId(person.id); }}
                      className="flex w-full items-center gap-3 rounded-[20px] bg-[var(--bg)] p-3 text-left">
                      <span className="relative shrink-0">
                        <Avatar p={person} size={52} />
                        {flag && (
                          <span aria-hidden
                            className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--surface)] text-[12px] shadow">
                            {flag}
                          </span>
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-lg font-extrabold text-[var(--text)]">{person.name}</span>
                        <span className="block truncate text-sm font-semibold text-[var(--dim)]">
                          {person.homeCountry || person.city} · {person.city}
                        </span>
                      </span>
                      <span aria-hidden className="shrink-0 text-2xl font-light text-[var(--dim)]">›</span>
                    </button>
                  );
                })}
                {friendPeople.length === 0 && (
                  <p className="py-6 text-center font-semibold text-[var(--dim)]">
                    还没有好友。点右上角＋，去附近搭子里加人，
                    <br />一起通过好友探索世界。
                  </p>
                )}
                {friendPeople.length > 0 && shownFriends.length === 0 && (
                  <p className="py-6 text-center font-semibold text-[var(--dim)]">
                    没搜到这个好友，换个名字试试
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {panel === "search" && (
        <div className="absolute inset-0 z-40 flex flex-col bg-[var(--bg)]">
          <div className="shrink-0 px-4 pt-safe">
            <div className="flex items-center gap-2 pt-3">
              <button type="button" aria-label="返回地图" onClick={() => setPanel(null)}
                className="flex shrink-0 items-center gap-1 rounded-full bg-[var(--surface)] py-2.5 pl-3 pr-5 text-lg font-black text-[var(--text)] shadow">
                <span aria-hidden className="text-2xl leading-none">‹</span> 返回
              </button>
              <h2 className="text-[26px] font-black text-[var(--text)]">搜索</h2>
            </div>
            <label className="mt-3 flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-1 shadow">
              <span aria-hidden>🔍</span>
              <input
                aria-label="搜索搭子或活动"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜名字、城市、兴趣或活动…"
                autoFocus
                className="min-w-0 flex-1 bg-transparent py-3 text-lg font-semibold text-[var(--text)] outline-none"
              />
              {query && (
                <button type="button" aria-label="清空搜索" onClick={() => setQuery("")}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg text-[var(--dim)]">
                  ✕
                </button>
              )}
            </label>
            {!q && (
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="热门搜索">
                {CATEGORIES.slice(0, 8).map((c) => (
                  <button key={c.key} type="button" aria-label={`搜索${c.key}`}
                    onClick={() => setQuery(c.key)}
                    className="rounded-full bg-[var(--surface)] px-3.5 py-1.5 text-sm font-bold text-[var(--text)] shadow-sm">
                    {c.icon} {c.key}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-safe">
            {q && searchPeople.length === 0 && searchActs.length === 0 && (
              <p className="mt-10 text-center font-semibold text-[var(--dim)]">没找到，换个词试试</p>
            )}
            {searchPeople.length > 0 && (
              <>
                <h3 className="mt-5 text-lg font-black text-[var(--text)]">搭子（{searchPeople.length}）</h3>
                <div className="mt-2 space-y-3">
                  {searchPeople.map((person) => (
                    <PersonLine key={person.id} p={person} me={me} onDm={onDm} relation={state.friendKeys.includes(person.id) ? "mutual" : state.pendingFriendKeys.includes(person.id) ? "following" : state.incomingFriendKeys.includes(person.id) ? "incoming" : "none"} onProfile={(pp) => { setPanel(null); setProfilePersonId(pp.id); }} />
                  ))}
                </div>
              </>
            )}
            {searchActs.length > 0 && (
              <>
                <h3 className="mt-6 text-lg font-black text-[var(--text)]">活动（{searchActs.length}）</h3>
                <div className="mt-2 space-y-3 pb-6">
                  {searchActs.map((a) => (
                    <ActivityCard key={a.id} a={a} peopleById={peopleById}
                      onOpen={(x) => { setPanel(null); setOpenId(x.id); }} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {panel === "notice" && (
        <Sheet title="通知" onClose={() => setPanel(null)}>
          <h3 className="text-base font-black text-[var(--text)]">我参加的活动</h3>
          <div className="mt-2 space-y-3">
            {joinedUpcoming.map((a) => (
              <ActivityCard key={a.id} a={a} peopleById={peopleById}
                onOpen={(x) => { setPanel(null); setOpenId(x.id); }} />
            ))}
            {joinedUpcoming.length === 0 && (
              <p className="text-sm text-[var(--dim)]">还没有参加活动，去地图上看看搭子吧</p>
            )}
          </div>
          <h3 className="mt-6 text-base font-black text-[var(--text)]">最新攻略</h3>
          <div className="mt-2 space-y-2">
            {state.posts.slice(0, 3).map((post) => (
              <button key={post.id} type="button"
                aria-label="打开攻略"
                onClick={() => { setPanel(null); onGoTab("share"); }}
                className="block w-full rounded-[var(--radius)] bg-[var(--surface)] p-4 text-left shadow-sm">
                <span className="block truncate font-bold text-[var(--text)]">{post.text}</span>
                <span className="mt-0.5 block text-xs text-[var(--dim)]">
                  {post.place ? `📍 ${post.place} · ` : ""}{ago(post.createdAt)}
                </span>
              </button>
            ))}
            {state.posts.length === 0 && (
              <p className="text-sm text-[var(--dim)]">还没有人发攻略</p>
            )}
          </div>
        </Sheet>
      )}

      {panel === "recommend" && (
        <Sheet title="搭子" hideHint noSticky onClose={() => setPanel(null)}>
          <div className="space-y-3">
            {nearby.slice(0, 10).map((p) => (
              <PersonLine key={p.id} p={p} me={me} onDm={onDm} relation={state.friendKeys.includes(p.id) ? "mutual" : state.pendingFriendKeys.includes(p.id) ? "following" : state.incomingFriendKeys.includes(p.id) ? "incoming" : "none"} onProfile={(pp) => { setPanel(null); setProfilePersonId(pp.id); }} />
            ))}
            {nearby.length === 0 && (
              <p className="rounded-[var(--radius)] bg-[var(--surface)] p-6 text-center text-sm text-[var(--dim)]">
                附近暂时还没有人
              </p>
            )}
          </div>
        </Sheet>
      )}

      {wantOpen && (
        <Sheet title="我想去哪里" hideHint onClose={() => setWantOpen(false)}>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--bg)] text-3xl" aria-hidden>✨</div>
          {wantStep === 1 ? (
            <>
              <p className="mt-5 text-3xl font-black text-[var(--text)]">我想去哪里</p>
              <label className="sr-only" htmlFor="want-input">我想做的事</label>
              <input id="want-input" autoFocus value={wantText} maxLength={60}
                onChange={(e) => setWantText(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && wantText.trim()) setWantStep(2); }}
                placeholder="喝咖啡、去公园坐坐…"
                className="mt-3 w-full border-b-2 bg-transparent pb-2 text-xl font-bold text-[var(--text)] outline-none placeholder:font-semibold placeholder:text-[var(--dim)]"
                style={{ borderColor: "var(--accent)" }} />
              <button type="button" aria-label="下一步" disabled={!wantText.trim()}
                onClick={() => setWantStep(2)}
                className="mt-6 w-full rounded-full py-4 text-lg font-black text-white disabled:opacity-40"
                style={{ background: "var(--accent)" }}>
                下一步 →
              </button>
            </>
          ) : (
            <>
              <p className="mt-5 text-2xl font-black text-[var(--text)]">想「{wantText.trim()}」</p>
              <p className="mt-1 font-bold text-[var(--dim)]">接下来想怎么弄？</p>
              <button type="button" aria-label="用这个想法发起活动"
                onClick={() => { setWantOpen(false); setWantForm(true); }}
                className="mt-5 w-full rounded-full py-4 text-lg font-black text-white"
                style={{ background: "var(--accent)" }}>
                🎉 发起活动，喊搭子一起来
              </button>
              <button type="button" aria-label="找附近搭子"
                onClick={() => { setWantOpen(false); setPanel("nearby"); }}
                className="mt-3 w-full rounded-full bg-[var(--bg)] py-4 text-lg font-black text-[var(--text)]">
                👥 先看看附近搭子
              </button>
              <button type="button" aria-label="返回修改想做的事" onClick={() => setWantStep(1)}
                className="mt-3 w-full py-2 font-black text-[var(--dim)]">
                ← 返回修改
              </button>
            </>
          )}
        </Sheet>
      )}
      {wantForm && me && (
        <CityActivityForm me={me}
          preset={{ title: wantText.trim(), city: me.city }}
          onClose={() => setWantForm(false)} />
      )}
      {profilePerson && (
        <PersonProfileSheet
          p={profilePerson}
          state={state}
          onClose={() => setProfilePersonId(null)}
          onDm={(pp) => { setProfilePersonId(null); onDm(pp); }}
          onOpenActivity={(a) => { setProfilePersonId(null); setOpenId(a.id); }}
        />
      )}
      {reportAct && (
        <ReportActivitySheet a={reportAct} onClose={() => setReportActId(null)} />
      )}
      {open && (
        <ActivityDetail
          a={open}
          state={state}
          onClose={() => setOpenId(null)}
          onChat={(t) => { setOpenId(null); onChat(t); }}
          onProfile={(pp) => { setOpenId(null); setProfilePersonId(pp.id); }}
        />
      )}
    </div>
  );
}

// ---------- 户外分享 ----------

// 坏图拦截：上传前先验文件结构（JPEG 要有完整的段和结尾标记、
// PNG 要有 IEND、WebP 长度要对得上），再真解码一遍；
// 损坏的直接拦下提示重新上传，不让破图进系统、更不显示破图。
const BROKEN_IMAGE_MSG = "这张照片已损坏，请重新上传一张";
function assertImageBytesOk(bytes: Uint8Array) {
  const isJpeg = bytes.length > 4 && bytes[0] === 0xff && bytes[1] === 0xd8;
  const isPng = bytes.length > 8 && bytes[0] === 0x89 && bytes[1] === 0x50
    && bytes[2] === 0x4e && bytes[3] === 0x47;
  const isWebp = bytes.length > 12
    && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46
    && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50;
  if (isJpeg) {
    // 逐段走 JPEG 标记：段长不能越界，要有帧头（SOF）和扫描段（SOS），
    // 文件必须以 EOI（FF D9）结尾，截断的坏图在这里被拦下
    let i = 2;
    let sawSof = false;
    let sawSos = false;
    while (i + 1 < bytes.length) {
      if (bytes[i] !== 0xff) throw new Error(BROKEN_IMAGE_MSG);
      let marker = bytes[i + 1] ?? 0;
      while (marker === 0xff && i + 2 < bytes.length) { i += 1; marker = bytes[i + 1] ?? 0; }
      if (marker === 0xd9) break;
      if (marker === 0xda) { sawSos = true; break; }
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        sawSof = true;
      }
      if (i + 3 >= bytes.length) throw new Error(BROKEN_IMAGE_MSG);
      const segLen = ((bytes[i + 2] ?? 0) << 8) | (bytes[i + 3] ?? 0);
      if (segLen < 2 || i + 2 + segLen > bytes.length) throw new Error(BROKEN_IMAGE_MSG);
      i += 2 + segLen;
    }
    const endsWithEoi = bytes[bytes.length - 2] === 0xff && bytes[bytes.length - 1] === 0xd9;
    if (!sawSof || !sawSos || !endsWithEoi) throw new Error(BROKEN_IMAGE_MSG);
    return;
  }
  if (isPng) {
    const n = bytes.length;
    const hasIend = bytes[n - 8] === 0x49 && bytes[n - 7] === 0x45
      && bytes[n - 6] === 0x4e && bytes[n - 5] === 0x44;
    if (!hasIend) throw new Error(BROKEN_IMAGE_MSG);
    return;
  }
  if (isWebp) {
    const riffSize = (bytes[4] ?? 0) | ((bytes[5] ?? 0) << 8)
      | ((bytes[6] ?? 0) << 16) | ((bytes[7] ?? 0) << 24);
    if (riffSize + 8 > bytes.length) throw new Error(BROKEN_IMAGE_MSG);
    return;
  }
  // 其它格式（HEIC 等）靠下面的真解码把关，解不出来一样拦
}

async function fileToJpegBase64(file: File): Promise<{ data: string; type: string }> {
  assertImageBytesOk(new Uint8Array(await file.arrayBuffer()));
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = () => reject(new Error(BROKEN_IMAGE_MSG));
      i.src = url;
    });
    if (!img.naturalWidth || !img.naturalHeight) throw new Error(BROKEN_IMAGE_MSG);
    // 高清优先：最长边 2560、JPEG 质量 0.92（之前 1280/0.82 压得太糊）。
    // 只有编码后超过服务端单图上限时才逐级降一点，正常照片一次到位。
    const attempts: { edge: number; quality: number }[] = [
      { edge: 2560, quality: 0.92 },
      { edge: 2560, quality: 0.88 },
      { edge: 2048, quality: 0.88 },
      { edge: 2048, quality: 0.84 },
      { edge: 1600, quality: 0.84 },
    ];
    let data = "";
    for (const a of attempts) {
      const scale = Math.min(1, a.edge / Math.max(img.naturalWidth, img.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const cx = canvas.getContext("2d");
      if (!cx) throw new Error("照片处理失败，请重新上传一张");
      cx.imageSmoothingEnabled = true;
      cx.imageSmoothingQuality = "high";
      cx.drawImage(img, 0, 0, canvas.width, canvas.height);
      data = canvas.toDataURL("image/jpeg", a.quality).split(",")[1] ?? "";
      if (data && data.length <= 11_000_000) break;
    }
    if (!data) throw new Error(BROKEN_IMAGE_MSG);
    return { data, type: "image/jpeg" };
  } finally {
    URL.revokeObjectURL(url);
  }
}

function PostComments({ kind = "post", refKey, me }: { kind?: "post" | "guide"; refKey: string; me: Profile }) {
  const invalidate = useInvalidate();
  const [text, setText] = useState("");
  const q = useQuery({
    queryKey: ["messages", kind, refKey],
    queryFn: () => api.listMessages({ kind, ref: refKey }),
  });
  const send = useMutation({
    mutationFn: () => api.sendMessage({ kind, ref: refKey, text: text.trim() }),
    onSuccess: () => { setText(""); invalidate(); },
  });
  return (
    <div className="mt-3 border-t border-[var(--border)] pt-3">
      <div className="space-y-2.5">
        {(q.data?.messages ?? []).map((m) => (
          <p key={m.id} className="text-sm text-[var(--text)]">
            <span className="font-extrabold">{m.mine ? me.name : m.senderName}</span>
            <span className="ml-1 text-xs text-[var(--dim)]">{ago(m.createdAt)}</span>
            <span className="block">{m.text}</span>
          </p>
        ))}
        {q.data && q.data.messages.length === 0 && (
          <p className="text-sm text-[var(--dim)]">还没有评论，来说点什么吧</p>
        )}
      </div>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => { e.preventDefault(); if (text.trim()) send.mutate(); }}
      >
        <input
          aria-label="写评论"
          {...FIELDS.sendMessage.text}
          className={inputCls}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="写评论…"
        />
        <button type="submit" disabled={send.isPending || !text.trim()}
          className="shrink-0 rounded-full px-5 font-extrabold text-white disabled:opacity-50"
          style={{ background: "var(--accent)" }}>
          发送
        </button>
      </form>
    </div>
  );
}

// 点赞+数量、评论+数量、星星收藏+数量、转发箭头+数量。
// 照片右边竖排小号：头像、点赞、留言、星星、转发，数字在图标下面。
// row=true 是横排版，给没照片的卡片用。
function ActionRail({
  targetKey, title, people, likeCount, liked, onLike, likePending,
  commentCount, onComment, favoriteCount, favorited, shareCount, row = false, avatar,
}: {
  targetKey: string;
  title: string;
  people: Profile[];
  likeCount: number;
  liked: boolean;
  onLike: () => void;
  likePending?: boolean;
  commentCount: number;
  onComment: () => void;
  favoriteCount: number;
  favorited: boolean;
  shareCount: number;
  row?: boolean;
  avatar?: ReactNode;
}) {
  const invalidate = useInvalidate();
  const [sharing, setSharing] = useState(false);
  const [sharedTo, setSharedTo] = useState("");
  const [error, setError] = useState("");
  const favorite = useMutation({
    mutationFn: () => api.toggleFavorite({ targetKey }),
    onSuccess: invalidate,
    onError: (e) => setError(e instanceof Error ? e.message : "收藏没成功，再试一次"),
  });
  const share = useMutation({
    mutationFn: (to: Profile) => api.shareContent({ targetKey, title: title.slice(0, 160), toKey: to.id }),
    onSuccess: (_data, to) => { setSharedTo(to.name); setError(""); invalidate(); },
    onError: (e) => setError(e instanceof Error ? e.message : "转发没成功，再试一次"),
  });
  const item = (
    label: string, count: number, pressed: boolean, onClick: () => void,
    icon: ReactNode, pending = false,
  ) => (
    <button type="button" aria-label={`${label}，${count}个`} aria-pressed={pressed}
      disabled={pending} onClick={onClick}
      className={row
        ? "flex min-h-0 items-center gap-1 disabled:opacity-60"
        : "flex flex-col items-center gap-0.5 disabled:opacity-60"}>
      <span className={row
        ? "flex h-7 w-7 items-center justify-center rounded-full bg-[var(--bg)]"
        : "flex h-7 w-7 items-center justify-center rounded-full bg-black/35 backdrop-blur-sm"}>
        {icon}
      </span>
      <span className={row
        ? "text-[11px] font-black leading-tight text-[var(--dim)]"
        : "rounded-full bg-black/35 px-1 text-[9px] font-black leading-tight text-white"}>
        {count}
      </span>
    </button>
  );
  const heart = (
    <svg width={row ? 15 : 14} height={row ? 15 : 14} viewBox="0 0 24 24" aria-hidden
      fill={liked ? "#fe2c55" : row ? "#6f6a75" : "#ffffff"}>
      <path d="M12 20.7C6.4 16.9 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.3.9 4.4 2.4C13.1 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7-9 10.8z" />
    </svg>
  );
  const comment = (
    <svg width={row ? 15 : 14} height={row ? 15 : 14} viewBox="0 0 24 24" aria-hidden fill={row ? "#6f6a75" : "#ffffff"}>
      <path d="M12 3C6.5 3 2 6.9 2 11.7c0 2.7 1.5 5.1 3.8 6.6-.2 1.2-.7 2.6-1.6 3.7 2-.3 3.9-1.2 5.2-2.2.8.2 1.7.3 2.6.3 5.5 0 10-3.9 10-8.7S17.5 3 12 3z" />
      <circle cx="7.5" cy="11.7" r="1.4" fill={row ? "#ffffff" : "#333"} />
      <circle cx="12" cy="11.7" r="1.4" fill={row ? "#ffffff" : "#333"} />
      <circle cx="16.5" cy="11.7" r="1.4" fill={row ? "#ffffff" : "#333"} />
    </svg>
  );
  const star = (
    <svg width={row ? 15 : 14} height={row ? 15 : 14} viewBox="0 0 24 24" aria-hidden
      fill={favorited ? "#f5b301" : row ? "#6f6a75" : "#ffffff"}>
      <path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z" />
    </svg>
  );
  const arrow = (
    <svg width={row ? 15 : 14} height={row ? 15 : 14} viewBox="0 0 24 24" aria-hidden fill={row ? "#6f6a75" : "#ffffff"}>
      <path d="M21 12l-8-7v4C7 9 4 12 3 17c2-3.5 5-5 10-5v4z" />
    </svg>
  );
  return (
    <>
      <div className={row ? "flex items-center gap-3" : "flex flex-col items-center gap-0.5"} role="group" aria-label="点赞评论收藏转发">
        {!row && avatar}
        {item(liked ? "取消点赞" : "点赞", likeCount, liked, onLike, heart, likePending)}
        {item("评论", commentCount, false, onComment, comment)}
        {item(favorited ? "取消收藏" : "收藏", favoriteCount, favorited, () => favorite.mutate(), star, favorite.isPending)}
        {item("转发", shareCount, false, () => { setSharedTo(""); setSharing(true); }, arrow)}
      </div>
      {error && !sharing && (
        <p role="alert" className="mt-1 rounded-full bg-black/55 px-2 py-0.5 text-center text-xs font-bold text-white">{error}</p>
      )}
      {sharing && createPortal(
        <Sheet title="转发给搭子" onClose={() => setSharing(false)}>
          <p className="text-sm font-bold text-[var(--dim)]">转发这条路线攻略：{title}</p>
          {sharedTo && (
            <p role="status" className="mt-2 rounded-2xl bg-[var(--bg)] px-3 py-2.5 font-extrabold text-[var(--text)]">
              ✓ 已转发给 {sharedTo}，在和他的私信里能看到
            </p>
          )}
          {error && <p role="alert" className="mt-2 font-semibold text-red-500">{error}</p>}
          <div className="mt-3 space-y-2">
            {people.map((person) => (
              <button key={person.id} type="button" disabled={share.isPending}
                aria-label={`转发给 ${person.name}`}
                onClick={() => share.mutate(person)}
                className="flex w-full items-center gap-3 rounded-2xl bg-[var(--bg)] px-3 py-2.5 text-left disabled:opacity-60">
                <Avatar p={person} size={42} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-extrabold text-[var(--text)]">{person.name}</span>
                  <span className="block truncate text-xs font-semibold text-[var(--dim)]">
                    {[person.city, person.home].filter(Boolean).join(" · ")}
                  </span>
                </span>
                <span className="shrink-0 font-black text-[var(--accent)]">转发</span>
              </button>
            ))}
            {people.length === 0 && (
              <p className="py-4 text-center text-sm font-bold text-[var(--dim)]">
                还没有搭子，先去找搭子加好友，再回来转发
              </p>
            )}
          </div>
        </Sheet>,
        document.body,
      )}
    </>
  );
}

// 点开看大图
function PhotoLightbox({ src, alt, caption, onClose, onDelete, deleting }: {
  src: string; alt: string; caption?: string; onClose: () => void;
  onDelete?: () => void; deleting?: boolean;
}) {
  const [confirming, setConfirming] = useState(false);
  const [broken, setBroken] = useState(false);
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/92" role="dialog" aria-label="查看大图">
      <div className="flex items-center justify-between gap-2 px-4 pt-safe">
        <p className="min-w-0 flex-1 truncate py-3 font-bold text-white">{caption ?? ""}</p>
        {onDelete && (
          <button type="button" disabled={deleting}
            aria-label={confirming ? "确认删除这张照片" : "删除这张照片"}
            onClick={() => (confirming ? onDelete() : setConfirming(true))}
            className="shrink-0 rounded-full px-4 py-2 font-extrabold text-white disabled:opacity-60"
            style={{ background: confirming ? "#dc2626" : "rgba(255,255,255,0.15)" }}>
            {deleting ? "删除中…" : confirming ? "确认删除？" : "🗑 删除"}
          </button>
        )}
        <button type="button" aria-label="关闭大图" onClick={onClose}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-xl font-black text-white">
          ✕
        </button>
      </div>
      <button type="button" aria-label="关闭大图" onClick={onClose}
        className="flex min-h-0 flex-1 items-center justify-center px-2 pb-safe">
        {broken ? (
          <span className="px-6 text-center font-bold text-white">
            这张照片已损坏，请重新上传一张
          </span>
        ) : (
          <img src={src} alt={alt} onError={() => setBroken(true)}
            className="max-h-full max-w-full rounded-xl object-contain" />
        )}
      </button>
    </div>
  );
}

// 卡片照片：竖版，多张时左右滑动看，下面小圆点指示第几张；点照片打开
function PhotoCarousel({ images, alt, label, onOpen, fallback }: {
  images: string[];
  alt: string;
  label: string;
  onOpen: () => void;
  fallback?: ReactNode;
}) {
  const [idx, setIdx] = useState(0);
  if (images.length === 0) {
    return (
      <button type="button" aria-label={label} onClick={onOpen}
        className="block w-full overflow-hidden rounded-[24px] bg-[var(--surface)] text-left shadow-md">
        <span className="flex aspect-[3/4] w-full items-center justify-center text-6xl" aria-hidden>
          {fallback ?? "⛰️"}
        </span>
      </button>
    );
  }
  return (
    <div className="relative overflow-hidden rounded-[24px] bg-[var(--surface)] shadow-md">
      <div data-hscroll
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="group" aria-label={`${alt}，共 ${images.length} 张，左右滑动看`}
        onScroll={(e) => {
          const el = e.currentTarget;
          if (el.clientWidth > 0) setIdx(Math.round(el.scrollLeft / el.clientWidth));
        }}>
        {images.map((src, i) => (
          <button key={`${src}-${i}`} type="button" aria-label={label} onClick={onOpen}
            className="block w-full shrink-0 snap-center">
            <img src={src} alt={`${alt} ${i + 1}`} loading="lazy"
              className="aspect-[3/4] w-full object-cover" draggable={false} />
          </button>
        ))}
      </div>
      {images.length > 1 && (
        <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center gap-1">
          {images.map((src, i) => (
            <span key={`${src}-dot-${i}`}
              className="h-1.5 rounded-full transition-all"
              style={{
                width: i === idx ? 14 : 6,
                background: i === idx ? "var(--accent)" : "rgba(255,255,255,.75)",
              }} />
          ))}
        </span>
      )}
    </div>
  );
}

// ---------- 动态卡片（朋友圈已于 2026-12-24 删除，备份在 backups/moments-2026-12-24） ----------

// 攻略短标题：卡片上只露一行名字，完整文字隐藏在图片后面，点图片进第二页看
function postTitle(post: { place: string; text: string }): string {
  const first = (post.text.split("\n")[0] ?? "").trim();
  let t = first.split(/[。；;]/)[0] ?? first;
  const colon = t.search(/[：:]/);
  if (colon >= 6) t = t.slice(0, colon);
  t = t.trim();
  if (!t) t = post.place || "攻略";
  return t.length > 24 ? `${t.slice(0, 24)}…` : t;
}

function postFallbackCover(post: { place: string; text: string }): string | null {
  const hay = `${post.place} ${post.text}`;
  for (const sp of NY_SPOTS) {
    const name = sp.name.replace(/^[^\p{L}\p{N}]+/u, "");
    if ((name && hay.includes(name)) || (sp.en && hay.includes(sp.en.split("·")[0]?.trim() ?? "\0"))) {
      const cover = SPOT_COVER[sp.name] ?? PARK_COVER[sp.name] ?? SPOT_PHOTO[sp.name];
      if (cover) return cover;
    }
  }
  for (const g of ROUTE_GUIDES) {
    if (hay.includes(guideDisplayTitle(g.title)) && GUIDE_COVER[g.key]) return GUIDE_COVER[g.key] ?? null;
  }
  return null;
}

// 用图片链接补图：和「选文件上传」并列的入口。粘贴图片的 http/https
// 链接，服务端抓取、验真身后存图——文件传不了、base64 会损坏时走这条。
function ImageUrlForm({ addLabel, submitLabel, onAdd }: {
  addLabel: string;
  submitLabel: string;
  onAdd: (url: string) => Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  if (!open) {
    return (
      <button type="button" aria-label={addLabel} onClick={() => setOpen(true)}
        className="rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-black text-[var(--accent)] shadow-sm ring-1 ring-[var(--border)]">
        🔗 用图片链接补图
      </button>
    );
  }
  const submit = async () => {
    const u = url.trim();
    if (!u) {
      setErr("先粘贴图片链接再点添加");
      return;
    }
    setBusy(true);
    setErr("");
    try {
      await onAdd(u);
      setUrl("");
      setOpen(false);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "图片没加上，再试一次");
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="w-full">
      <div className="flex items-center gap-2">
        <input {...FIELDS.setGuidePhotoFromUrl.imageUrl} type="url" inputMode="url"
          aria-label="图片链接" placeholder="粘贴图片链接（http/https）"
          value={url} onChange={(e) => setUrl(e.target.value)}
          className="min-w-0 flex-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm text-[var(--text)]" />
        <button type="button" disabled={busy} aria-label={submitLabel} onClick={() => void submit()}
          className="shrink-0 rounded-full px-4 py-2 text-sm font-black text-white disabled:opacity-50"
          style={{ background: "var(--accent)" }}>
          {busy ? "取图中…" : "添加"}
        </button>
        <button type="button" aria-label="取消用链接补图"
          onClick={() => { setOpen(false); setErr(""); }}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--dim)] ring-1 ring-[var(--border)]">
          ✕
        </button>
      </div>
      {err && <p role="alert" className="mt-1.5 text-sm font-semibold text-red-500">{err}</p>}
    </div>
  );
}

function PostCard({
  post, author, me, people, compact = false, onOpen,
}: {
  post: Post;
  author: Profile | undefined;
  me: Profile;
  people: Profile[];
  // 探索卡片：只显示真实图片和名字，点图片进全屏竖滑流看完整内容
  compact?: boolean;
  // 探索里传入：点开进一层全屏、上下滑到下一条，不再套底部弹窗
  onOpen?: () => void;
}) {
  const invalidate = useInvalidate();
  const [showComments, setShowComments] = useState(false);
  const [detail, setDetail] = useState(false);
  const [viewingPhoto, setViewingPhoto] = useState(false);
  const [imgErr, setImgErr] = useState("");
  const imgFileRef = useRef<HTMLInputElement>(null);
  const like = useMutation({
    mutationFn: () => api.toggleLike({ postId: post.id }),
    onSuccess: invalidate,
  });
  const del = useMutation({
    mutationFn: () => api.deletePost({ postId: post.id }),
    onSuccess: invalidate,
  });
  // 没图片的攻略，作者自己补一张真实地点照片
  const addImage = useMutation({
    mutationFn: async (file: File) => {
      const { data, type } = await fileToJpegBase64(file);
      return api.setPostImage({ postId: post.id, imageBase64: data, imageType: type });
    },
    onSuccess: () => { invalidate(); setImgErr(""); },
    onError: (e) => setImgErr(e instanceof Error ? e.message : "图片没加上，再试一次"),
  });
  // 攻略图片直接显示：imageUrls 有就用它，没有用 imageUrl，图在文字上面
  const ownImages = post.imageUrls.length > 0 ? post.imageUrls
    : post.imageUrl ? [post.imageUrl] : [];
  const fallbackCover = ownImages.length === 0 && !post.videoUrl ? postFallbackCover(post) : null;
  const images = ownImages.length > 0 ? ownImages : fallbackCover ? [fallbackCover] : [];
  const cover = images[0] ?? null;
  const rail = (row: boolean) => (
    <ActionRail row={row}
      avatar={!row && author ? (
        <span aria-hidden className="mb-0.5 block rounded-full"
          style={{ border: "1.5px solid rgba(255,255,255,.85)" }}>
          <Avatar p={author} size={28} />
        </span>
      ) : undefined}
      targetKey={`post:${post.id}`}
      title={post.place ? `${post.place} · ${post.text}` : post.text}
      people={people}
      likeCount={post.likeCount}
      liked={post.liked}
      onLike={() => like.mutate()}
      likePending={like.isPending}
      commentCount={post.commentCount}
      onComment={() => { if (compact && onOpen) onOpen(); else if (compact) { setDetail(true); setShowComments(true); } else setShowComments((v) => !v); }}
      favoriteCount={post.favoriteCount}
      favorited={post.favorited}
      shareCount={post.shareCount}
    />
  );
  if (compact) {
    const title = postTitle(post);
    const isPhotoWork = post.category === "作品" || post.category === "朋友圈";
    return (
      <>
        <article className="relative min-w-0 overflow-hidden rounded-[24px] bg-[var(--surface)] shadow-sm">
          <button type="button" aria-label={isPhotoWork ? `看作品 ${title}` : `看攻略 ${title}`} onClick={() => (onOpen ? onOpen() : setDetail(true))}
            className="relative block w-full text-left">
            {cover ? (
              <img src={cover} alt={post.place ? `${post.place}的户外照片` : `${title}照片`}
                loading="lazy" className="aspect-[3/4] w-full object-cover" draggable={false} />
            ) : post.videoUrl ? (
              <video src={post.videoUrl} muted playsInline preload="metadata"
                aria-label={post.place ? `${post.place}的视频` : `${title}视频`}
                className="pointer-events-none aspect-[3/4] w-full bg-black object-cover" />
            ) : (
              <span className="flex aspect-[3/4] w-full flex-col items-center justify-center gap-2 bg-[var(--bg)] px-3 text-center" aria-hidden>
                <span className="text-5xl">{isPhotoWork ? "📷" : catIcon(postSport(post))}</span>
                {!isPhotoWork && (
                  <span className="text-sm font-black text-[var(--dim)]">📷 待补真实照片</span>
                )}
              </span>
            )}
            <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 pb-2.5 pl-3 pr-12 pt-10"
              style={{ background: "linear-gradient(to top, rgba(0,0,0,.55), transparent)" }}>
              <span className="block truncate text-base font-black leading-snug text-white"
                style={{ textShadow: "0 1px 6px rgba(0,0,0,.6)" }}>
                {title}
              </span>
            </span>
          </button>
          <div className="absolute right-1.5 top-[52%]">
            {rail(false)}
          </div>
        </article>
        {detail && (
          <Sheet title={title} onClose={() => setDetail(false)}>
            <PostCard post={post} author={author} me={me} people={people} />
          </Sheet>
        )}
      </>
    );
  }
  return (
    <article className="overflow-hidden rounded-[var(--radius)] bg-[var(--surface)] shadow-sm">
      <div className="flex items-center gap-3 p-4 pb-0">
        {author && <Avatar p={author} size={46} />}
        <div className="min-w-0 flex-1">
          <p className="font-extrabold text-[var(--text)]">{author?.name ?? "搭子"}</p>
          <p className="text-xs text-[var(--dim)]">
            {ago(post.createdAt)}
            {post.place ? ` · 📍 ${post.place}` : ""} · {postSport(post)}
          </p>
        </div>
        {post.mine && (
          <button type="button" aria-label="删除这条分享" onClick={() => del.mutate()}
            className="rounded-full bg-[var(--bg)] px-3 py-1.5 text-sm font-bold text-red-500">
            删除
          </button>
        )}
      </div>
      {cover && (
        <div className="relative mt-3 px-3">
          <PhotoCarousel
            images={images}
            alt={post.place ? `${post.place}的户外照片` : "户外分享照片"}
            label="点开看大图" onOpen={() => setViewingPhoto(true)} />
          <div className="absolute right-[18px] top-[52%]">
            {rail(false)}
          </div>
        </div>
      )}
      {!cover && post.videoUrl && (
        <div className="relative mt-3 px-3">
          <video src={post.videoUrl} controls playsInline
            aria-label={post.place ? `${post.place}的视频` : "户外分享视频"}
            className="aspect-[3/4] w-full rounded-[24px] bg-black object-cover" />
        </div>
      )}
      <div className="px-4 pt-2.5">
        <p className="whitespace-pre-wrap text-[var(--text)]">{post.text}</p>
        {!cover && (
          <div className="mt-2">{rail(true)}</div>
        )}
        {post.mine && ownImages.length === 0 && (
          <div className="mt-2 pb-1">
            <input ref={imgFileRef} type="file" accept="image/*" className="hidden"
              aria-label="选一张真实地点照片补到这条攻略"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) addImage.mutate(f);
                e.target.value = "";
              }} />
            <button type="button" disabled={addImage.isPending}
              aria-label="给这条攻略补一张真实地点照片"
              onClick={() => imgFileRef.current?.click()}
              className="rounded-full px-4 py-2 text-sm font-black text-white disabled:opacity-50"
              style={{ background: "var(--accent)" }}>
              {addImage.isPending ? "上传中…" : "📷 补一张真实照片"}
            </button>
            {imgErr && <p role="alert" className="mt-1.5 text-sm font-semibold text-red-500">{imgErr}</p>}
            <div className="mt-2">
              <ImageUrlForm
                addLabel="用图片链接给这条攻略补图"
                submitLabel="用链接添加攻略照片"
                onAdd={async (u) => {
                  await api.setPostImageFromUrl({ postId: post.id, imageUrl: u });
                  invalidate();
                }}
              />
            </div>
          </div>
        )}
      </div>
      {(post.sceneryRating > 0 || post.fitnessRating > 0 || post.adventureRating > 0 || post.dangerRating > 0) && (
        <div className="flex flex-wrap gap-x-4 gap-y-1 px-4 pt-3" aria-label="攻略评分">
          {([
            ["风景指数", post.sceneryRating],
            ["体力指数", post.fitnessRating],
            ["探险指数", post.adventureRating],
            ["危险系数", post.dangerRating],
          ] as const).filter(([, v]) => v > 0).map(([label, v]) => (
            <span key={label} className="flex items-center gap-1.5 text-sm font-bold text-[var(--text)]">
              {label} <Stars value={v} />
            </span>
          ))}
        </div>
      )}
      {viewingPhoto && cover && (
        <PhotoLightbox src={cover}
          alt={post.place ? `${post.place}的户外照片` : "户外分享照片"}
          caption={`${author?.name ?? "搭子"}${post.place ? ` · 📍 ${post.place}` : ""}`}
          onClose={() => setViewingPhoto(false)} />
      )}
      {showComments && (
        <div className="px-4 pb-4 pt-1">
          <PostComments refKey={String(post.id)} me={me} />
        </div>
      )}
    </article>
  );
}

// ---------- 路线攻略（队里活动帖整理，地址另抽到通用集合地点） ----------

type RouteGuide = {
  key: string;
  title: string;
  categories: string[];
  icons?: string;
  meetName: string;
  meetPlace: string;
  gps?: string;
  lat: number;
  lng: number;
  spots?: string;
  routeLength?: string;
  elevation?: string;
  level?: string;
  ratings?: { label: string; value: number }[];
  equipment: string;
  radioFreq: string;
  carpoolFee: string;
  allTrails?: string;
};

const GUIDE_COVER: Record<string, string> = {
  "rosendale-trestle": rosendaleTrestleImg,
  "peekamoose-blue-hole": peekamooseBlueHoleImg,
  "pennsylvania-waterfalls": raymondskillFallsImg,
  "fire-island-coast": fireIslandImg,
  "black-rock-forest": blackRockForestImg,
  "skylands-garden": skylandsGardenImg,
  "devils-path-twin": devilsPathImg,
  "nj-coppermine-maple": coppermineImg,
  "minnewaska-maple": minnewaskaImg,
  "mohonk-labyrinth": mohonkImg,
  "ice-cave-sams-point": samsPointIceCavesImg,
  "shepherd-lake-flowers": shepherdLakeImg,
  "fahnestock-ten-lakes": fahnestockImg,
  "breakneck-ridge-loop": breakneckImg,
  "pa-waterfalls-3": tumblingWatersImg,
  "shingle-gully": shingleGullyImg,
  "schunnemunk-loop": schunnemunkImg,
  "giant-stairs-palisades": giantStairsImg,
  "sterling-lake-loop": sterlingLakeImg,
  "raymondskill-creek-loop": raymondskillCreekImg,
  "mohonk-coxing-trailhead": coxingTrailheadImg,
  "macedonia-brook-cobble-loop": macedoniaBrookImg,
  "blue-lake-loop": blueLakeSterlingImg,
  "seven-lakes-southeast-loop": sevenLakesSoutheastImg,
  "seven-lakes-central-loop": sevenLakesCentralImg,
  "seven-lakes-red-meadow-loop": sevenLakesRedMeadowImg,
  "pa-waterfalls-maple": paWaterfallsMapleImg,
  "delaware-waterfalls-2": delawareWaterfalls2Img,
  "nj-sunrise-mountain-at": sunriseMountainNjImg,
  "bonticou-crag-eagle": bonticouCragImg,
  "watergate-creek-loop": watergateCreekImg,
  "neversink-gorge-adventure": neversinkGorge2Img,
  "devils-path-twin-indian-head": devilsPath2Img,
  "letchworth-genesee-maple": letchworthGorgeImg,
  "beacon-overlook-loop": beaconOverlookImg,
  "bear-mountain-northwest-loop": bearMountainNorthwestImg,
  "hawk-river-of-rocks-loop": hawkRiverOfRocksImg,
  "anthonys-nose": anthonysNoseImg,
  "bear-mountain-major-welch": bearMountainImg,
  "kaaterskill-falls": kaaterskillFallsImg,
  "lemon-squeezer": lemonSqueezerImg,
  "storm-king": stormKingImg,
  "mount-tammany": mountTammanyImg,
};

// 经典路线卡片封面：每个地方自己的真实照片
// 国家公园详细介绍：景点观景点/徒步路线/营地/住宿/交通
const PARK_COVER: Record<string, string> = {
  "黄石": parkYELLImg,
  "大峡谷": parkGRCAImg,
  "优胜美地": parkYOSEImg,
  "锡安": parkZIONImg,
  "大提顿": parkGRTEImg,
  "冰川": parkGLACImg,
  "落基山": parkROMOImg,
  "拱门": parkARCHImg,
  "布莱斯峡谷": parkBRCAImg,
  "约书亚树": parkJOTRImg,
  "死亡谷": parkDEVAImg,
  "红杉": parkSEKIImg,
  "奥林匹克": parkOLYMImg,
  "雷尼尔山": parkMORAImg,
  "大雾山": parkGRSMImg,
  "阿卡迪亚": parkACADImg,
  "沼泽地": parkEVERImg,
  "仙人掌": parkSAGUImg,
  "峡谷地": parkCANYImg,
  "圆顶礁": parkCAREImg,
  "大沙丘": parkGRSAImg,
  "梅萨维德": parkMEVEImg,
  "火山口湖": parkCRLAImg,
  "北瀑布": parkNOCAImg,
  "红木": parkREDWImg,
  "海峡群岛": parkCHISImg,
  "德纳利": parkDENAImg,
  "基奈峡湾": parkKEFJImg,
  "夏威夷火山": parkHAVOImg,
  "哈雷阿卡拉": parkHALEImg,
  "白沙": parkWHSAImg,
  "卡尔斯巴德洞窟": parkCAVEImg,
  "风洞": parkWICAImg,
  "恶地": parkBADLImg,
  "大本德": parkBIBEImg,
  "瓜达卢佩山": parkGUMOImg,
  "温泉": parkHOSPImg,
  "猛犸洞": parkMACAImg,
  "谢南多厄": parkSHENImg,
  "印第安纳沙丘": parkINDUImg,
  "皇家岛": parkISROImg,
  "航行者": parkVOYAImg,
  "西奥多罗斯福": parkTHROImg,
  "化石森林": parkPEFOImg,
  "大盆地": parkGRBAImg,
  "尖顶": parkPINNImg,
  "拉森火山": parkLAVOImg,
  "干龟岛": parkDRTOImg,
  "美属萨摩亚": parkNPSAImg,
  "维尔京群岛": parkVIISImg,
  "比斯坎": parkBISCImg, "黑峡谷": parkBLCAImg, "康加里": parkCONGImg,
  "凯霍加谷": parkCUVAImg, "北极之门": parkGAARImg, "冰川湾": parkGLBAImg,
  "卡特迈": parkKATMImg, "国王峡谷": parkKICAImg,
  "科伯克谷": parkKOVAImg, "克拉克湖": parkLACLImg, "新河峡谷": parkNERIImg,
  "兰格尔圣伊利亚斯": parkWRSTImg,
};
const SPOT_COVER: Record<string, string> = {
  "⛰️ Breakneck Ridge 断脖子环线": breakneckImg,
  "⛰️ Anthony's Nose": anthonysNoseImg,
  "⛰️ 熊山 Major Welch 环线": bearMountainImg,
  "⛰️ Giant Stairs 巨石阵（Palisades）": giantStairsImg,
  "⛰️ Schunnemunk 徒步环线": schunnemunkImg,
  "⛰️ 州立斯特林湖环线徒步": sterlingLakeImg,
  "⛰️ 丛林密溪环线徒步": raymondskillCreekImg,
  "⛰️ Mohonk Preserve Coxing Trailhead 路线": coxingTrailheadImg,
  "⛰️ 康州鹅卵石环线": macedoniaBrookImg,
  "⛰️ 蓝湖环线": blueLakeSterlingImg,
  "⛰️ 七星湖东南环线拼车表": sevenLakesSoutheastImg,
  "⛰️ 七星中部大环线": sevenLakesCentralImg,
  "⛰️ 七星湖红色草甸环线": sevenLakesRedMeadowImg,
  "⛰️ 滨州最美瀑布群看枫叶": paWaterfallsMapleImg,
  "⛰️ 特拉华瀑布群环线徒步-后半段": delawareWaterfalls2Img,
  "⛰️ NJ日出岩AT环线徒步": sunriseMountainNjImg,
  "⛰️ 水门溪环线徒步+泡水": watergateCreekImg,
  "⛰️ 谷溯溪探险徒步": neversinkGorge2Img,
  "⛰️ 最难魔鬼谷第二环Twin Mountain and Iadain Head Mountain": devilsPath2Img,
  "⛰️ 杰纳西大峡谷赏枫叶": letchworthGorgeImg,
  "⛰️ 灯塔观景台环线徒步": beaconOverlookImg,
  "⛰️ 熊山西北大环线拉练": bearMountainNorthwestImg,
  "⛰️ Hawk老鹰涧-石头河环线": hawkRiverOfRocksImg,
  "⛰️ Kaaterskill Falls 瀑布线": kaaterskillFallsImg,
  "⛰️ Sam's Point 冰洞环线": samsPointIceCavesImg,
  "⛰️ Lemon Squeezer 柠檬挤环线": lemonSqueezerImg,
  "⛰️ Storm King 山环线": stormKingImg,
  "⛰️ Mount Tammany 环线": mountTammanyImg,
  "⛰️ Gertrude's Nose 悬崖环线": gertrudesNoseImg,
  "⛰️ Rosendale高架桥石灰窑环线": rosendaleTrestleImg,
  "⛰️ 大蓝洞 Peekamoose Blue Hole": peekamooseBlueHoleImg,
  "⛰️ 宾州最美瀑布群环线": raymondskillFallsImg,
  "⛰️ 长岛徒步海岸线 Fire Island": fireIslandImg,
  "⛰️ 黑岩森林环湖徒步": blackRockForestImg,
  "⛰️ 天空之城看花环线": skylandsGardenImg,
  "⛰️ 魔鬼谷双包胎A环线": devilsPathImg,
  "⛰️ NJ铜矿区看枫叶环线": coppermineImg,
  "⛰️ 天鹅堡一线天看枫叶 Mohonk": mohonkImg,
  "⛰️ 牧羊小道看花环线": shepherdLakeImg,
  "⛰️ 州立公园环十湖看枫叶": fahnestockImg,
  "⛰️ 宾州3号瀑布环线+玩水": tumblingWatersImg,
};

const ROUTE_GUIDES: RouteGuide[] = [
  {
    key: "shingle-gully",
    title: "Shingle Gully 冰洞裂缝探险",
    categories: ["徒步", "登山"],
    meetName: "Berme Road Park 停车场",
    meetPlace: "Berme Rd, Ellenville, NY 12428",
    gps: "41.72, -74.35",
    lat: 41.72, lng: -74.35,
    spots: "Shingle Gully Ice Caves / Ellenville Fault 裂缝群 / 矮松林 / Sam's Point。⚠️要许可跟授权导览团，联系Sam's Point Visitor Center 845-647-7989",
    routeLength: "约5-7 mi",
    elevation: "上升约800-1200 ft",
    level: "中-难 / 探险线",
    ratings: [
      { label: "灵活平衡", value: 5 },
      { label: "耐力系数", value: 4 },
      { label: "体力指数", value: 4 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 5 },
    ],
    equipment: "背包、防滑徒步鞋、头灯、保暖层、水和食物（具体装备以活动通知为准）",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  },
  {
    key: "elk-pen-qi-xing-hu",
    title: "打卡七星湖网红徒步环线",
    categories: ["徒步", "登山"],
    icons: "🔥🌤️🚘🚯🚭🔞 🚸🈲🐕‍🦺",
    meetName: "Elk Pen Parking lot",
    meetPlace: "Tuxedo, NY 10975",
    gps: "41.2646873, -74.1543446",
    lat: 41.2646873, lng: -74.1543446,
    routeLength: "6.5 迈",
    elevation: "600-900 ft",
    level: "初级 / 适合所有人",
    ratings: [
      { label: "灵活平衡", value: 1 },
      { label: "耐力系数", value: 2 },
      { label: "体力指数", value: 3 },
      { label: "风景指数", value: 4 },
      { label: "探险指数", value: 2 },
    ],
    equipment:
      "*背包、*登山鞋、驱蚊液、*登山杖、头灯、袜子、眼镜、毛巾、太阳帽子、防晒霜、速干衣裤、1L以上水和2000+卡食物与水果。\n*车上备用：毛巾/换洗衣服/拖鞋",
    radioFreq: "462.750 MHz",
    carpoolFee: "30",
    allTrails: "Elk Pen and Island Pond Mountain Loop Trail",
  },
  {
    key: "pennsylvania-waterfalls",
    title: "宾州最美瀑布群环线徒步",
    categories: ["徒步", "登山"],
    icons: "🔥🌤️🚘🚯🚭🔞 🚸🈲🐕‍🦺",
    meetName: "瀑布群集合点",
    meetPlace: "River Rd, Milford, PA 18337",
    gps: "41.30376, -74.83289",
    lat: 41.30376, lng: -74.83289,
    spots: "Hackers Falls / Raymondskill Falls\nRiverview Overlook\nMinisink Overlook\n夏天可瀑布泡水（B队6.5迈）",
    routeLength: "6.5 迈",
    elevation: "800-950 ft",
    level: "初级 / 适合新手",
    ratings: [
      { label: "灵活平衡", value: 1 },
      { label: "耐力系数", value: 2 },
      { label: "体力指数", value: 3 },
      { label: "风景指数", value: 4 },
      { label: "探险指数", value: 2 },
      { label: "清凉避暑", value: 5 },
    ],
    equipment:
      "*背包、*徒步鞋、*登山杖、厚袜子、防蚊喷雾、眼镜、太阳帽子、防晒霜、防晒衣物、1L+水和3000+卡食物/水果。\n*游泳装备/浴巾/吊床\n*车上备用：毛巾/换洗衣服/拖鞋",
    radioFreq: "462.750 MHz",
    carpoolFee: "35",
  },
  {
    key: "ice-cave-sams-point",
    title: "Sam's Point 冰洞环线",
    categories: ["徒步", "登山"],
    meetName: "Sam's Point",
    meetPlace: "400 Sam's Point Road, Cragsmoor, NY 12420",
    lat: 41.67124, lng: -74.4331,
    spots: "Sam's Point Trailhead / Ice Caves Trail冰洞（窄岩石裂缝、梯子）/ Verkeerder Kill Falls / Lake Maratanza。长线版冰洞穿越7.8迈+1小时探洞、上升600-2244ft、二级/中等",
    routeLength: "冰洞环线约3.3迈往返（延瀑布5.5迈）/ 长线7.8迈+1小时探洞",
    elevation: "约530 ft（长线上升600-2244 ft）",
    level: "易-中（长线二级 / 中等）",
    ratings: [
      { label: "灵活平衡", value: 3 },
      { label: "耐力系数", value: 4 },
      { label: "体力指数", value: 4 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 5 },
    ],
    allTrails: "Sam's Point, Ice Caves, and Indian Rock Loop",
    equipment: "背包、防滑徒步鞋、头灯（探洞）、水和食物；*车上备用：毛巾/换洗衣服/拖鞋",
    radioFreq: "462.750 MHz",
    carpoolFee: "35",
  },  {
    key: "rosendale-trestle",
    title: "经典路线-Rosendale高架桥石灰窑环线",
    categories: ["徒步", "登山"],
    meetName: "Binnewater Rd 停车场（Lime Kiln）",
    meetPlace: "750 Binnewater Rd, Rosendale, NY 12472",
    gps: "41.84686, -74.08823",
    lat: 41.84686, lng: -74.08823,
    spots: "Binnewater 石灰窑遗迹 / Rosendale Trestle 高架桥（940英尺长、150英尺高）/ Williams Lake 湖边 / Wallkill Valley Rail Trail 铁路步道",
    routeLength: "约5迈往返（可延长）",
    elevation: "约100 ft（平坦铁路道）",
    level: "初级 / 适合所有人",
    ratings: [
      { label: "灵活平衡", value: 1 },
      { label: "耐力系数", value: 2 },
      { label: "体力指数", value: 2 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 3 },
    ],
    equipment:
      "*背包、*徒步鞋、驱蚊液、太阳帽子、防晒霜、速干衣裤、1L以上水和2000+卡食物与水果。\n*车上备用：毛巾/换洗衣服/拖鞋",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
    allTrails: "Wallkill Valley Rail Trail Rosendale Trestle",
  },
  {
    key: "peekamoose-blue-hole",
    title: "大蓝洞溯溪徒步探险 Peekamoose Blue Hole",
    categories: ["徒步", "登山"],
    meetName: "Peekamoose Blue Hole 集合点",
    meetPlace: "Peekamoose Rd, Sundown, NY 12740",
    gps: "41.92294, -74.41485",
    lat: 41.92294, lng: -74.41485,
    spots: "A队登顶徒步最高峰，上下8.5mi，上升200-3300ft；B队全程溯溪玩水3-4mi，上升50ft，初级适合新手；C队后勤保障休闲玩水",
    routeLength: "A队8.5迈 / B队3-4迈",
    elevation: "A队200-3300 ft / B队50 ft",
    level: "综合等级中等 / 三级",
    ratings: [
      { label: "灵活平衡", value: 5 },
      { label: "耐力系数", value: 5 },
      { label: "体力指数", value: 5 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 5 },
    ],
    equipment:
      "背包、防水袋、A队徒步鞋、B队溯溪鞋、登山杖、两双厚袜子、手套眼镜、驱蚊、太阳帽子、防晒霜、防晒衣物、1L+热水和3000+卡食物/水果，游泳装备/浴巾/换洗/拖鞋",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  },
  {
    key: "fire-island-coast",
    title: "长岛徒步海岸线",
    categories: ["徒步", "登山"],
    meetName: "Fire Island 海岸线集合点",
    meetPlace: "Ocean Beach, Fire Island, NY",
    gps: "40.6284123, -73.2304722",
    lat: 40.6284123, lng: -73.2304722,
    spots: "Ocean Beach / Robert Moses Boardwalk / Kismet Beach / Fire Island Lighthouse 灯塔 / 大南湾 Great South Bay",
    routeLength: "7.8 miles",
    elevation: "上升10 ft",
    level: "初级 / 适合所有人",
    ratings: [
      { label: "灵活平衡", value: 1 },
      { label: "耐力系数", value: 3 },
      { label: "体力指数", value: 3 },
      { label: "风景指数", value: 4 },
      { label: "探险指数", value: 1 },
    ],
    equipment:
      "背包、徒步沙滩鞋、2双袜子、眼镜、太阳帽子、防晒霜、防晒袖等衣物、1L+热水和3000+卡食物/水果",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  },
  {
    key: "black-rock-forest",
    title: "黑岩森林环湖徒步",
    categories: ["徒步", "登山"],
    meetName: "Black Rock Forest 集合点",
    meetPlace: "Black Rock Forest, Cornwall, NY 12518",
    gps: "41.42281, -74.02934",
    lat: 41.42281, lng: -74.02934,
    spots: "黑岩森林水库环湖 / Hudson Highlands 山脊",
    routeLength: "6.7 miles",
    elevation: "上升800-1200 ft",
    level: "初级 / 适合所有人",
    ratings: [
      { label: "灵活平衡", value: 1 },
      { label: "耐力系数", value: 3 },
      { label: "爆发力", value: 3 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 1 },
    ],
    equipment:
      "背包、徒步鞋、登山杖、驱蚊喷雾、厚袜子、眼镜、太阳帽子、1L+热水和3000+卡食物/水果",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  },  {
    key: "skylands-garden",
    title: "天空之城看花环线徒步",
    categories: ["徒步", "登山"],
    meetName: "天空之城集合点",
    meetPlace: "Unnamed Road, Ringwood, NJ 07456",
    gps: "41.1395726, -74.2530949",
    lat: 41.1395726, lng: -74.2530949,
    spots: "Skylands 庄园花园 / 新泽西植物园看花环线",
    routeLength: "7.1 mi",
    elevation: "上升400-800 ft",
    level: "初级 / 适合新手",
    ratings: [
      { label: "灵活平衡", value: 1 },
      { label: "耐力系数", value: 2 },
      { label: "体力指数", value: 3 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 3 },
    ],
    equipment: "背包、徒步鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  },  {
    key: "devils-path-twin",
    title: "魔鬼谷双包胎A环线",
    categories: ["徒步", "登山"],
    meetName: "魔鬼谷集合点",
    meetPlace: "Elka Park Rd, Elka Park, NY 12427",
    gps: "42.1511076, -74.1310859",
    lat: 42.1511076, lng: -74.1310859,
    spots: "Devil's Path Trail / Twin Mountain / Roaring Kill Trail / Sugarloaf Mountain",
    routeLength: "7.2 mi",
    elevation: "上升650-1160 ft",
    level: "二级 / 中等",
    ratings: [
      { label: "灵活平衡", value: 1 },
      { label: "耐力系数", value: 3 },
      { label: "体力指数", value: 4 },
      { label: "风景指数", value: 4 },
      { label: "探险指数", value: 3 },
    ],
    equipment: "背包、徒步鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  },  {
    key: "nj-coppermine-maple",
    title: "NJ铜矿区看枫叶环线",
    categories: ["徒步", "登山"],
    meetName: "铜矿区集合点",
    meetPlace: "Hardwick Township, NJ 07825",
    gps: "41.0382039, -75.0277525",
    lat: 41.0382039, lng: -75.0277525,
    spots: "Upper Spur Trail Head / Coppermine Trail / Lower Yards Creek reservoir lookout / Catfish Fire Tower。枫叶指数95%峰值",
    routeLength: "6.8 mi",
    elevation: "上升100-450 ft",
    level: "初级 / 适合新手",
    ratings: [
      { label: "灵活平衡", value: 5 },
      { label: "耐力系数", value: 3 },
      { label: "体力指数", value: 3 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 5 },
    ],
    equipment: "背包、徒步鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  },
  {
    key: "minnewaska-maple",
    title: "Gertrude's Nose 悬崖环线（Minnewaska看枫叶）",
    categories: ["徒步", "登山"],
    meetName: "Minnewaska 集合点（买票进入后左转去山顶）",
    meetPlace: "PQH7+G3, Kerhonkson, NY 12525",
    gps: "41.735, -74.23904",
    lat: 41.735, lng: -74.23904,
    spots: "Gertrude's Nose / Awosting Falls / Millbrook Mountain / Sunset Carriage Road Trailhead。买票进入后左转去山顶",
    routeLength: "7.2 mi",
    elevation: "上升800-1400 ft",
    level: "初级 / 适合新手",
    ratings: [
      { label: "灵活平衡", value: 5 },
      { label: "耐力系数", value: 3 },
      { label: "体力指数", value: 3 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 5 },
    ],
    equipment: "背包、徒步鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  },  {
    key: "mohonk-labyrinth",
    title: "天鹅堡一线天看枫叶",
    categories: ["徒步", "登山"],
    meetName: "天鹅堡集合点",
    meetPlace: "3213 US-44, Gardiner, NY 12525",
    gps: "41.73739, -74.18362",
    lat: 41.73739, lng: -74.18362,
    spots: "Mohonk Sky Top / Labyrinth Trailhead 一线天 / Cope's Lookout / Mohonk Preserve",
    routeLength: "6-8 mi 混合型",
    elevation: "上升800-1400 ft",
    level: "二级 / 中等",
    ratings: [
      { label: "灵活平衡", value: 5 },
      { label: "耐力系数", value: 4 },
      { label: "体力指数", value: 3 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 5 },
    ],
    equipment: "背包、徒步鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  },
  {
    key: "shepherd-lake-flowers",
    title: "牧羊小道看花环线",
    categories: ["徒步", "登山"],
    meetName: "牧羊湖集合点",
    meetPlace: "Shepherd Lake Rd, Ringwood, NJ 07456",
    gps: "41.1385296, -74.2322389",
    lat: 41.1385296, lng: -74.2322389,
    spots: "Shepherd Lake 牧羊湖环湖看花小道",
    routeLength: "7.2 miles",
    elevation: "上升400-800 ft",
    level: "初级 / 适合所有人",
    ratings: [
      { label: "灵活平衡", value: 1 },
      { label: "耐力系数", value: 3 },
      { label: "爆发力", value: 3 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 1 },
    ],
    equipment: "背包、徒步鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  },  {
    key: "fahnestock-ten-lakes",
    title: "州立公园环十湖看枫叶",
    categories: ["徒步", "登山"],
    meetName: "Fahnestock State Park 集合点",
    meetPlace: "Fahnestock State Park, Carmel, NY",
    gps: "41.4626130, -73.8285645",
    lat: 41.462613, lng: -73.8285645,
    spots: "Fahnestock State Park 环十湖看枫叶",
    routeLength: "7.2 miles",
    elevation: "上升400-600 ft",
    level: "初级 / 适合新手",
    ratings: [
      { label: "灵活平衡", value: 2 },
      { label: "耐力系数", value: 2 },
      { label: "体力指数", value: 3 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 3 },
    ],
    equipment: "背包、登山鞋、登山杖、眼镜、帽子、2L+水和3000+卡食物/水果",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  },  {
    key: "breakneck-ridge-loop",
    title: "断脖子山环线 Breakneck Ridge",
    categories: ["徒步", "登山"],
    meetName: "Breakneck Ridge Trailhead 集合点",
    meetPlace: "472 Bear Mountain-Beacon Hwy, Cold Spring, NY 10516",
    gps: "41.4502, -73.9825",
    lat: 41.4502, lng: -73.9825,
    spots: "Breakneck Ridge 山脊岩攀 / 哈德逊河景。⚠️登山口2025年4月起关闭约两年到2027年，出发前先查parks.ny.gov",
    routeLength: "7.6 mile",
    elevation: "上升100-1260 ft",
    level: "初级 / 新手入门",
    ratings: [
      { label: "耐力系数", value: 3 },
      { label: "体力指数", value: 3 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 5 },
    ],
    equipment: "背包、徒步鞋、手套（岩攀）、水和食物（具体装备以活动通知为准）",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  },  {
    key: "pa-waterfalls-3",
    title: "宾州3号瀑布环线+玩水",
    categories: ["徒步", "登山"],
    meetName: "3号瀑布集合点",
    meetPlace: "538 Emery Rd, Dingmans Ferry, PA 18328",
    gps: "41.17127, -74.91468",
    lat: 41.17127, lng: -74.91468,
    spots: "Indian Falls Lookout / Tumbling Waters Falls / 瀑布玩水",
    routeLength: "6.2 mile",
    elevation: "上升600-800 ft",
    level: "初级 / 适合新手",
    ratings: [
      { label: "灵活平衡", value: 1 },
      { label: "耐力系数", value: 3 },
      { label: "体力指数", value: 3 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 3 },
    ],
    equipment: "背包、徒步鞋、游泳装备/浴巾/换洗、水和食物（具体装备以活动通知为准）",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  }, {
    key: "schunnemunk-loop",
    title: "Schunnemunk 徒步环线",
    categories: ["徒步", "登山"],
    icons: "🔥🌤️🚘🚯🚭🔞 🚸🈲🐕‍🦺🆕",
    meetName: "Schunemunk State Park 集合点",
    meetPlace: "340-400 Otterkill Rd, New Windsor, NY 12553",
    gps: "41.4257776, -74.1018820",
    lat: 41.4257776, lng: -74.1018820,
    spots: "Schunemunk State Park 山脊环线。集合时间：9:30；结束时间：PM4点前结束",
    routeLength: "8.9 迈",
    elevation: "上升400-1663 ft",
    level: "三级 / 中等",
    ratings: [
      { label: "灵活平衡", value: 2 },
      { label: "耐力系数", value: 4 },
      { label: "体力指数", value: 3 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 5 },
    ],
    equipment: "*背包、*登山鞋，*登山杖、厚袜子、手套/眼镜、毛巾、太阳帽子、防晒霜、速干衣裤、1L以上水和2000+卡食物与水果。",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  }, {
    key: "giant-stairs-palisades",
    title: "Giant Stairs 巨石阵环线（Palisades）",
    categories: ["徒步", "登山"],
    icons: "🪜🌊🧗🚯🚭🐕‍🦺🆕",
    meetName: "State Line Lookout 停车场",
    meetPlace: "State Line Lookout, Palisades Interstate Pkwy, Alpine, NJ（北行2号出口以北约2迈无编号出口）",
    gps: "40.98849, -73.90704",
    lat: 40.98849, lng: -73.90704,
    spots: "Palisades悬崖脚下哈德逊河边约1迈巨石堆手脚并用，是全公园最难也最经典的一条。走法（环线）：State Line Lookout停车场西北角出发→Long Path（蓝绿色标记）沿崖顶走→陡石阶下到河边→Forest View Trail（蓝/白标记）→左转Shore Trail（白标记）往北→Giant Stairs巨石阵约1迈爬巨石（头顶悬崖、脚边哈德逊河）→Peanut Leap Cascade瀑布和Italian Garden遗迹→Long Path陡石阶爬回崖顶→State Line Lookout。官方约4迈/3小时，实走约4.3迈。⚠️2026年1月9日大落石曾关闭，2026年11月底已重开，出发前再查PIPC官网njpalisades.org状态；雨天/结冰别走，狗和小孩不适合，天黑前走完。🅿️停车全年计时收费周末$2.50/小时、平日$1.50/小时（App或车牌缴费）；公园开放4-10月6:00-21:00、11-3月6:00-19:00；State Line Cafe约9:30-16:30有厕所",
    routeLength: "约4.3 迈环线",
    elevation: "上升约1290 ft",
    level: "难 · 巨石手脚并用",
    ratings: [
      { label: "灵活平衡", value: 5 },
      { label: "耐力系数", value: 3 },
      { label: "体力指数", value: 4 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 5 },
    ],
    equipment: "*防滑橡胶底登山鞋（最重要）、*手套（爬巨石护手）、背包、速干衣裤、1L以上水和食物、防晒帽；登山杖在巨石段碍事可收起来。雨天结冰取消。",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  }, {
    key: "sterling-lake-loop",
    title: "州立斯特林湖环线徒步",
    categories: ["徒步", "登山"],
    icons: "🔥🌤️🚘🚯🚭🔞 🚸🈲🐕‍🦺",
    meetName: "Sterling Forest 州立公园集合点",
    meetPlace: "115 Old Forge Rd, Tuxedo Park, NY 10987",
    gps: "41.19902, -74.25694",
    lat: 41.19902, lng: -74.25694,
    spots: "Sterling Forest State Park 斯特林湖环线徒步。集合时间：10:00",
    routeLength: "6.3 miles",
    elevation: "上升800-1000 ft",
    level: "初级 / 适合所有人",
    ratings: [
      { label: "灵活平衡", value: 1 },
      { label: "耐力系数", value: 2 },
      { label: "体力指数", value: 2 },
      { label: "风景指数", value: 4 },
      { label: "探险指数", value: 2 },
    ],
    equipment: "背包、登山鞋、登山丈、手套、眼镜、帽子、厚袜、御寒衣物、1L+热水和3000+卡食物/水果。车上备用：毛巾/换洗衣服/拖鞋",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  }, {
    key: "raymondskill-creek-loop",
    title: "丛林密溪环线徒步",
    categories: ["徒步", "登山"],
    meetName: "Raymondskill Falls 集合点",
    meetPlace: "GPS：41.29027, -74.84014",
    gps: "41.29027, -74.84014",
    lat: 41.29027, lng: -74.84014,
    spots: "Raymondskill Falls 丛林密溪环线徒步。集合时间：10:00",
    routeLength: "8.2 mile",
    elevation: "上升10 ft",
    level: "中级 / 适合新手",
    ratings: [
      { label: "灵活平衡", value: 2 },
      { label: "耐力系数", value: 3 },
      { label: "体力指数", value: 3 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 5 },
    ],
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  }, {
    key: "mohonk-coxing-trailhead",
    title: "Mohonk Preserve Coxing Trailhead 路线",
    categories: ["徒步", "登山"],
    meetName: "Mohonk Preserve Coxing Trailhead 集合点",
    meetPlace: "800 Clove Rd, Gardiner, NY 12525 · GPS：41.74485, -74.19735",
    gps: "41.74485, -74.19735",
    lat: 41.74485, lng: -74.19735,
    spots: "集合时间：10:00。Coxing Trailhead是Mohonk Preserve最小的停车场（800 Clove Rd, Gardiner），过马路走一小段就是Split Rock溪潭（Coxing Kill溪流、旧Enderly锯木厂遗址，夏天可戏水）；沿溪穿铁杉林接Valley View Loop/Overcliff Carriage Road看Clove山谷和Catskills，也可走Old Minnewaska Trail、High Peter's Kill Trail往Millbrook Ridge一带。⚠️进Preserve要会员或日票（徒步日票约$15/人，停车场或游客中心买），开放日出到日落；停车场很小，旺季周末很早满，早点到。手机信号弱，提前下好地图。",
    equipment: "背包、登山鞋、水和食物；夏天戏水带泳衣毛巾（具体装备以活动通知为准）",
    radioFreq: "462.700 MHz",
    carpoolFee: "30",
  }, {
    key: "macedonia-brook-cobble-loop",
    title: "康州鹅卵石环线",
    categories: ["徒步", "登山"],
    meetName: "Macedonia Brook 集合点",
    meetPlace: "Macedonia Brook Rd, Kent, CT 06757",
    gps: "41.7846000, -73.4920600",
    lat: 41.7846, lng: -73.49206,
    spots: "Macedonia Brook State Park 鹅卵石环线（Cobble Mountain 一线）。集合时间：10:00",
    routeLength: "6.8 mile",
    elevation: "上升1424 ft",
    level: "初级 / 中等",
    ratings: [
      { label: "耐力系数", value: 3 },
      { label: "体力指数", value: 3 },
      { label: "风景指数", value: 4 },
      { label: "探险指数", value: 4 },
    ],
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "待定",
    carpoolFee: "待定",
  }, {
    key: "blue-lake-loop",
    title: "蓝湖环线",
    categories: ["徒步", "登山"],
    meetName: "Sterling Lake Corp 集合点",
    meetPlace: "GPS：41.1869908, -74.3079581",
    gps: "41.1869908, -74.3079581",
    lat: 41.1869908, lng: -74.3079581,
    spots: "Sterling Lake Corp 蓝湖环线。集合时间：10:00",
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "待定",
    carpoolFee: "待定",
  }, {
    key: "seven-lakes-southeast-loop",
    title: "七星湖东南环线拼车表",
    categories: ["徒步", "登山"],
    meetName: "七星湖东南环线集合点",
    meetPlace: "Ramapo, NY 10970",
    gps: "41.1851211, -74.0741587",
    lat: 41.1851211, lng: -74.0741587,
    spots: "七星湖东南环线拼车表。集合时间：10:00，集合地点 Ramapo, NY 10970",
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "待定",
    carpoolFee: "待定",
  }, {
    key: "seven-lakes-central-loop",
    title: "七星中部大环线",
    categories: ["徒步", "登山"],
    meetName: "七星中部大环线集合点",
    meetPlace: "Southfields, NY 10975",
    gps: "41.2334654, -74.1170039",
    lat: 41.2334654, lng: -74.1170039,
    spots: "七星中部大环线。集合时间：10:00",
    routeLength: "7.2 mile",
    elevation: "上升400-800",
    level: "初级 / 入门",
    ratings: [
      { label: "耐力系数", value: 2 },
      { label: "体力指数", value: 2 },
      { label: "风景指数", value: 3 },
      { label: "探险指数", value: 3 },
    ],
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "待定",
    carpoolFee: "待定",
  }, {
    key: "seven-lakes-red-meadow-loop",
    title: "七星湖红色草甸环线",
    categories: ["徒步", "登山"],
    meetName: "七星湖红色草甸环线集合点",
    meetPlace: "7 Seven Lakes Dr, Southfields, NY 10975",
    gps: "41.23224, -74.11341",
    lat: 41.23224, lng: -74.11341,
    spots: "七星湖红色草甸环线。集合时间：10:00",
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "待定",
    carpoolFee: "待定",
  }, {
    key: "pa-waterfalls-maple",
    title: "滨州最美瀑布群看枫叶",
    categories: ["徒步", "登山"],
    meetName: "滨州最美瀑布群看枫叶集合点",
    meetPlace: "Dingmans Ferry, PA 18328",
    gps: "41.3106466, -74.7966019",
    lat: 41.3106466, lng: -74.7966019,
    spots: "滨州最美瀑布群看枫叶。集合时间：9:30（逾时不候）",
    routeLength: "8.2 mile",
    elevation: "上升600-800",
    level: "初级 / 中等",
    ratings: [
      { label: "耐力系数", value: 3 },
      { label: "体力指数", value: 3 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 5 },
    ],
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "待定",
    carpoolFee: "待定",
  }, {
    key: "delaware-waterfalls-2",
    title: "特拉华瀑布群环线徒步-后半段",
    categories: ["徒步", "登山"],
    meetName: "特拉华瀑布群环线徒步-后半段集合点",
    meetPlace: "Dingmans Ferry, PA 18328",
    gps: "41.18725, -74.88490",
    lat: 41.18725, lng: -74.8849,
    spots: "特拉华瀑布群环线徒步-后半段。集合时间：9:30（逾时不候）",
    routeLength: "9.2 mile",
    elevation: "上升600-800",
    level: "2级 / 中等",
    ratings: [
      { label: "耐力系数", value: 4 },
      { label: "体力指数", value: 3 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 5 },
    ],
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "待定",
    carpoolFee: "待定",

  }, {
    key: "nj-sunrise-mountain-at",
    title: "NJ日出岩AT环线徒步",
    categories: ["徒步", "登山"],
    meetName: "NJ日出岩AT环线徒步集合点",
    meetPlace: "Sandyston NJ 07826",
    gps: "41.2035445, -74.7725466",
    lat: 41.2035445, lng: -74.7725466,
    spots: "NJ日出岩AT环线徒步，参考：Sunrise Mountain。集合时间：9:30（逾时不候）",
    routeLength: "8.6 mile",
    elevation: "上升1000ft-1400ft",
    level: "二级 / 中等",
    ratings: [
      { label: "体力指数", value: 3 },
      { label: "耐力系数", value: 4 },
      { label: "风景指数", value: 5 },
    ],
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "待定",
    carpoolFee: "待定",

  }, {
    key: "bonticou-crag-eagle",
    title: "春天牧场 Spring Farm 环线（鹰嘴岩）",
    categories: ["徒步", "登山"],
    meetName: "Spring Farm Trailhead parking 集合点",
    meetPlace: "Spring Farm Trailhead parking",
    gps: "41.7956574, -74.1274369",
    lat: 41.7956574, lng: -74.1274369,
    spots: "鹰嘴岩徒步探险，参考：Bonticou Crag。集合时间：10:00（逾时不候）",
    routeLength: "6.5 mile",
    elevation: "上升400-1233ft",
    level: "初级 / 中等",
    ratings: [
      { label: "耐力系数", value: 3 },
      { label: "体力指数", value: 3 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 5 },
    ],
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "待定",
    carpoolFee: "待定",
  }, {
    key: "watergate-creek-loop",
    title: "水门溪环线徒步+泡水",
    categories: ["徒步", "登山"],
    meetName: "水门溪环线徒步+泡水集合点",
    meetPlace: "Old Mine Rd, Hardwick Township, NJ 07825",
    gps: "41.07356, -74.96371",
    lat: 41.07356, lng: -74.96371,
    spots: "水门溪环线徒步+泡水，参考：Watergate Recreation。集合时间：10:00（逾时不候），GPS：见拼车表（Watergate Recreation Site 坐标 41.07356, -74.96371）",
    routeLength: "6.8 mile",
    elevation: "上升400-800",
    level: "初级 / 中等",
    ratings: [
      { label: "耐力系数", value: 3 },
      { label: "体力指数", value: 3 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 4 },
    ],
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "待定",
    carpoolFee: "待定",

  }, {
    key: "neversink-gorge-adventure",
    title: "谷溯溪探险徒步",
    categories: ["徒步", "登山"],
    meetName: "谷溯溪探险徒步集合点",
    meetPlace: "754 Katrina Falls Rd, Rock Hill, NY 12775",
    gps: "41.5835444, -74.6217504",
    lat: 41.5835444, lng: -74.6217504,
    spots: "谷溯溪探险徒步，参考：Neversink Gorge Trails。集合时间：10:00（逾时不候）。路线介绍：7.2mile /1400ft；可选路程：3mile；初级溯溪：4.2mile。同集合点丹顿峡谷溯溪线6.2迈、上升50ft、清凉避暑5星",
    routeLength: "7.2 mile",
    elevation: "1400ft",
    level: "二级 / 中等",
    ratings: [
      { label: "耐力系数", value: 3 },
      { label: "体力指数", value: 3 },
      { label: "攀爬溯溪", value: 3 },
      { label: "风景指数", value: 4 },
      { label: "探险指数", value: 5 },
    ],
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "待定",
    carpoolFee: "待定",
  }, {
    key: "devils-path-twin-indian-head",
    title: "最难魔鬼谷第二环Twin Mountain and Iadain Head Mountain",
    categories: ["徒步", "登山"],
    meetName: "最难魔鬼谷第二环集合点",
    meetPlace: "Prediger Trail Head Road, Elka Park, NY 12427",
    gps: "42.1342838, -74.1041129",
    lat: 42.1342838, lng: -74.1041129,
    spots: "最难魔鬼谷第二环 Twin Mountain and Iadain Head Mountain。集合时间：AM10:00-逾时不候。介绍：路线等级四级/高一，上升高度2346ft，长度7.9mile，高度3739ft",
    routeLength: "7.9 mile",
    elevation: "上升2346ft · 高度3739ft",
    level: "四级 / 高一",
    ratings: [
      { label: "风景指数", value: 5 },
      { label: "耐力指数", value: 4 },
      { label: "难度系数", value: 4 },
      { label: "体能挑战", value: 4 },
    ],
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "待定",
    carpoolFee: "待定",

  }, {
    key: "letchworth-genesee-maple",
    title: "杰纳西大峡谷赏枫叶",
    categories: ["徒步", "登山"],
    meetName: "Letchworth State Park 集合点",
    meetPlace: "Letchworth State Park · Inspiration Point",
    gps: "42.58431, -78.04508",
    lat: 42.58431, lng: -78.04508,
    spots: "🔥🌤️🚘🚯🚭🔞 🚸🈲🐕‍🦺 杰纳西大峡谷赏枫叶：Letchworth State Park、Inspiration Point、Eddy's Overlook、Watkins Glen Gorge Trail、Rainbow Falls、Cavern Cascade。活动时间：周六周日周一，活动区域：Letchworth State Park，费用：AA",
    routeLength: "9 mile",
    elevation: "上升250-350ft",
    level: "初级 / 中等",
    ratings: [
      { label: "灵活平衡", value: 2 },
      { label: "耐力系数", value: 3 },
      { label: "爆发力", value: 3 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 2 },
    ],
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "待定",
    carpoolFee: "AA",
  }, {
    key: "beacon-overlook-loop",
    title: "灯塔观景台环线徒步",
    categories: ["徒步", "登山"],
    meetName: "灯塔观景台环线徒步集合点",
    meetPlace: "788 Wolcott Ave, Beacon, NY 12508",
    gps: "41.49286, -73.95871",
    lat: 41.49286, lng: -73.95871,
    spots: "🔥🌤️🚘🚯🚭🔞 🚸🈲🐕‍🦺 灯塔观景台环线徒步：Beacon Overlook、Mount Beacon Fire Tower。集合时间：9:30",
    routeLength: "7.1 mi",
    elevation: "上升400-1200ft",
    level: "初级休闲 / 适合所有人",
    ratings: [
      { label: "灵活平衡", value: 1 },
      { label: "耐力系数", value: 3 },
      { label: "体力指数", value: 3 },
      { label: "风景指数", value: 4 },
      { label: "探险指数", value: 1 },
    ],
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "待定",
    carpoolFee: "待定",

  }, {
    key: "bear-mountain-northwest-loop",
    title: "熊山西北大环线拉练",
    categories: ["徒步", "登山"],
    meetName: "Anthony Wayne Loop Trailhead 集合点",
    meetPlace: "Anthony Wayne Loop Trailhead",
    gps: "41.23333, -74.02176",
    lat: 41.23333, lng: -74.02176,
    spots: "🔥🌤️🚘🚯🚭🔞 🚸🈲🐕‍🦺 熊山西北大环线拉练：Timp-Torne/AT Trails Junction Lookout (near border of Harriman and Bear Mountain State Parks)、The Timp, NYC View。集合时间：10:00【逾时不候】，结束时间：PM4点前结束，GPS：（原帖未写，卡片坐标为 Anthony Wayne Recreation Area 地理编码）",
    routeLength: "超过10 mi",
    elevation: "上升600-1253ft",
    level: "二级 / 中等",
    ratings: [
      { label: "耐力系数", value: 4 },
      { label: "体力指数", value: 4 },
      { label: "风景指数", value: 4 },
      { label: "探险指数", value: 3 },
      { label: "灵活平衡", value: 2 },
    ],
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "待定",
    carpoolFee: "待定",

  }, {
    key: "hawk-river-of-rocks-loop",
    title: "Hawk老鹰涧-石头河环线",
    categories: ["徒步", "登山"],
    meetName: "Hawk老鹰涧-石头河环线集合点",
    meetPlace: "1700 Hawk Mountain Rd, Kempton, PA 19529",
    gps: "40.6339114, -75.9878461",
    lat: 40.6339114, lng: -75.9878461,
    spots: "Hawk老鹰涧-石头河环线：Hawk Mountain Sanctuary、River of Rocks。集合时间：10:00（遇时不候）。门票成人$10、老人$7、儿童6-12岁$5，会员免费；9:00-17:00，禁带狗",
    routeLength: "7.2 miles",
    elevation: "上升600-800ft",
    level: "初级 / 中等",
    ratings: [
      { label: "耐力系数", value: 3 },
      { label: "体力指数", value: 3 },
      { label: "风景指数", value: 5 },
      { label: "探险指数", value: 5 },
    ],
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "待定",
    carpoolFee: "待定",
  },
  {
    key: "anthonys-nose",
    title: "Anthony's Nose",
    categories: ["徒步", "登山"],
    meetName: "Anthony's Nose 登山口集合点",
    meetPlace: "Rt 9D / US-202, Cortlandt, NY",
    gps: "41.31947, -73.9792",
    lat: 41.31947, lng: -73.9792,
    spots: "短而美的经典线：山顶正对熊山大桥和哈德逊河弯道。🅿️Rt 9D路边平行停（无停车场）或202/6 Camp Smith小停车场，免费",
    routeLength: "往返2.4 mi",
    elevation: "爬升约700 ft",
    level: "中等",
    ratings: [{ label: "灵活平衡", value: 2 }, { label: "耐力系数", value: 3 }, { label: "体力指数", value: 3 }, { label: "风景指数", value: 5 }, { label: "探险指数", value: 3 }],
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  },
  {
    key: "bear-mountain-major-welch",
    title: "熊山 Major Welch 环线",
    categories: ["徒步", "登山"],
    meetName: "熊山旅馆/Hessian Lake停车场集合点",
    meetPlace: "Seven Lakes Dr, Bear Mountain, NY",
    gps: "41.31074, -73.9888",
    lat: 41.31074, lng: -73.9888,
    spots: "熊山经典环线：Major Welch上山、AT下山，Perkins塔看哈德逊河和曼哈顿方向。🅿️1号/2号停车场，停车费$10/车（冬季非假日平日免费）",
    routeLength: "约4 mi",
    elevation: "爬升约1040 ft",
    level: "中-难",
    ratings: [{ label: "灵活平衡", value: 3 }, { label: "耐力系数", value: 4 }, { label: "体力指数", value: 4 }, { label: "风景指数", value: 5 }, { label: "探险指数", value: 3 }],
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  },
  {
    key: "kaaterskill-falls",
    title: "Kaaterskill Falls 瀑布线",
    categories: ["徒步", "登山"],
    meetName: "Laurel House Rd 停车场集合点",
    meetPlace: "Laurel House Rd, Haines Falls, NY · Catskills",
    gps: "42.19987, -74.06558",
    lat: 42.19987, lng: -74.06558,
    spots: "纽约州最有名的瀑布：两级共约260英尺。观景台单程0.3迈易，下到瀑布池台阶陡。🅿️Laurel House Rd停车场免费，满了停Scutt Rd/South Lake；23A路边5-10月禁停",
    routeLength: "往返约1.2-1.4 mi",
    elevation: "爬升约400 ft",
    level: "中等",
    ratings: [{ label: "灵活平衡", value: 3 }, { label: "耐力系数", value: 2 }, { label: "体力指数", value: 3 }, { label: "风景指数", value: 5 }, { label: "探险指数", value: 4 }],
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  },
  {
    key: "lemon-squeezer",
    title: "Lemon Squeezer 柠檬挤环线",
    categories: ["徒步", "登山"],
    meetName: "Elk Pen 停车场集合点",
    meetPlace: "Arden Valley Rd, Harriman State Park, NY",
    gps: "41.2646873, -74.1543446",
    lat: 41.2646873, lng: -74.1543446,
    spots: "哈里曼经典线：从岩石缝里挤过去，Island Pond湖边休息。🅿️Elk Pen停车场免费（Arden Valley Rd冬季封路）",
    routeLength: "环线约5 mi（大环7.2 mi）",
    elevation: "爬升约900-1509 ft",
    level: "中-难",
    ratings: [{ label: "灵活平衡", value: 4 }, { label: "耐力系数", value: 4 }, { label: "体力指数", value: 4 }, { label: "风景指数", value: 4 }, { label: "探险指数", value: 5 }],
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  },
  {
    key: "storm-king",
    title: "Storm King 山环线",
    categories: ["徒步", "登山"],
    meetName: "Rt 9W 路边停车场集合点",
    meetPlace: "Rt 9W, Cornwall, NY",
    gps: "41.4324, -73.9874",
    lat: 41.4324, lng: -73.9874,
    spots: "哈德逊河西岸山峰环线：山顶看河湾和西点军校方向。🅿️Rt 9W路边小停车场约20车位，免费，备选Stowell登山口（Bayview Ave）",
    routeLength: "2.6-3.5 mi",
    elevation: "爬升约740-1125 ft",
    level: "中-难",
    ratings: [{ label: "灵活平衡", value: 3 }, { label: "耐力系数", value: 3 }, { label: "体力指数", value: 4 }, { label: "风景指数", value: 5 }, { label: "探险指数", value: 3 }],
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  },
  {
    key: "mount-tammany",
    title: "Mount Tammany 环线",
    categories: ["徒步", "登山"],
    meetName: "Dunnfield Creek 停车场集合点",
    meetPlace: "I-80 Exit 1, NJ · Delaware Water Gap",
    gps: "40.96959, -75.11053",
    lat: 40.96959, lng: -75.11053,
    spots: "Delaware Water Gap经典线：Red Dot陡上山顶看河湾，Pahaquarry道下山。🅿️Dunnfield Creek停车场免费，周末9点前就满",
    routeLength: "环线约3-3.5 mi",
    elevation: "爬升约1201 ft",
    level: "难",
    ratings: [{ label: "灵活平衡", value: 3 }, { label: "耐力系数", value: 4 }, { label: "体力指数", value: 4 }, { label: "风景指数", value: 5 }, { label: "探险指数", value: 4 }],
    equipment: "背包、登山鞋、水和食物（具体装备以活动通知为准）",
    radioFreq: "462.750 MHz",
    carpoolFee: "待定",
  },
];

function TripsSection({ state, addRequest, onAddConsumed }: {
  state: State;
  addRequest?: number;
  onAddConsumed?: () => void;
}) {
  const invalidate = useInvalidate();
  const [openCity, setOpenCity] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  // 行程里的加号：先选发什么——发起户外活动（以前探索里爬山那套）
  // 步道导航或发布我的行程，都在加号里面
  const [plusOpen, setPlusOpen] = useState(false);
  const [outdoorForm, setOutdoorForm] = useState(false);
  // 步道导航：选一条山里路线，点进去就是地图导航（绿色步道线+我的定位，
  // 像 AllTrails 那种），开始后记录距离/爬升/时间
  const [navListOpen, setNavListOpen] = useState(false);
  const [navGuide, setNavGuide] = useState<RouteGuide | null>(null);
  // 底部导航中间加号在行程页打开这个选择
  useEffect(() => {
    if (addRequest) {
      setPlusOpen(true);
      onAddConsumed?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [addRequest]);
  const [city, setCity] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [err, setErr] = useState("");
  const [mapOk, setMapOk] = useState(true);
  // 我的攻略：探索里点过红心的攻略（路线攻略 + 作品）都收在这里，左右滑动一排
  const [openFavGuide, setOpenFavGuide] = useState<RouteGuide | null>(null);
  const [openFavPostId, setOpenFavPostId] = useState<number | null>(null);
  const [favErr, setFavErr] = useState("");
  const addTrip = useMutation({
    mutationFn: (c: string) =>
      api.addTrip({ city: c, startDate: start, endDate: end || start, note: "" }),
    onSuccess: () => { invalidate(); setAdding(false); setOpenCity(null); setErr(""); },
    onError: (e) => setErr(e instanceof Error ? e.message : "没加上，再试一次"),
  });
  // 收藏卡上的红心再点一下就取消点赞，从我的攻略里移走
  const unlikeGuide = useMutation({
    mutationFn: (guideKey: string) => api.toggleGuideLike({ guideKey }),
    onSuccess: () => { invalidate(); setFavErr(""); },
    onError: (e) => setFavErr(e instanceof Error ? e.message : "没取消成，再试一次"),
  });
  const unlikePost = useMutation({
    mutationFn: (postId: number) => api.toggleLike({ postId }),
    onSuccess: () => { invalidate(); setFavErr(""); },
    onError: (e) => setFavErr(e instanceof Error ? e.message : "没取消成，再试一次"),
  });
  const byCity = new Map<string, { count: number; people: Set<string>; min: string; max: string }>();
  for (const t of state.trips) {
    const cur = byCity.get(t.city) ?? { count: 0, people: new Set(), min: t.startDate, max: t.endDate };
    cur.count += 1; cur.people.add(t.profileKey);
    if (t.startDate < cur.min) cur.min = t.startDate;
    if (t.endDate > cur.max) cur.max = t.endDate;
    byCity.set(t.city, cur);
  }
  const trending = [...byCity.entries()].sort((a, b) => b[1].people.size - a[1].people.size).slice(0, 10);
  const myTrips = state.trips.filter((t) => t.mine);
  // 即将去的旅行 + 旅行（住的城市、护照印章、公园印章）从个人页搬到
  // 行程「我的行程」下面，看的是自己的
  const me = state.me;
  const upcomingTrips = myTrips
    .filter((t) => new Date(`${t.endDate}T23:59:59`).getTime() >= Date.now())
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
  const myActs = me
    ? state.activities.filter((a) => a.memberKeys.includes(me.id) || a.hostKey === me.id)
    : [];
  const peopleById = new Map(state.people.map((x) => [x.id, x]));
  const fmt = (d: string) => d.replace(/-/g, "/");
  // 探索里点过赞（红心）的攻略：路线攻略按 guideStats.liked，作品按 post.liked
  const favGuides = ROUTE_GUIDES.filter((g) =>
    state.guideStats.some((st) => st.guideKey === g.key && st.liked));
  const favPosts = state.posts.filter((post) => post.liked);
  const favCount = favGuides.length + favPosts.length;
  const openFavPost = openFavPostId !== null
    ? state.posts.find((post) => post.id === openFavPostId) ?? null
    : null;
  const places = trending
    .map(([c]) => { const co = cityCoord(c); return co ? { label: c, lat: co.lat, lng: co.lng } : null; })
    .filter((x): x is { label: string; lat: number; lng: number } => !!x);
  const open = openCity ? byCity.get(openCity) : undefined;
  const meetups30 = openCity
    ? state.activities.filter((a) =>
        cityScopeKey(a.city) === cityScopeKey(openCity) &&
        Date.now() - new Date(a.startsAt).getTime() < 30 * 86400000 &&
        new Date(a.startsAt).getTime() > Date.now() - 30 * 86400000).length
    : 0;
  const activePeople = openCity
    ? state.people.filter((x) => cityScopeKey(x.city) === cityScopeKey(openCity)).length + (open?.people.size ?? 0)
    : 0;
  return (
    <section aria-label="行程" className="mt-4">
      <div className="relative h-64 overflow-hidden rounded-[var(--radius)] shadow-sm">
        {mapOk ? (
          <MapViewer places={places} center={{ lat: 25, lng: -40 }} zoom={1}
            className="absolute inset-0 h-full w-full"
            onSelectPlace={(i) => { if (i !== null && places[i]) setOpenCity(places[i].label); }}
            onUnavailable={() => setMapOk(false)} />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[var(--surface)] text-6xl" aria-hidden>🌍</div>
        )}
      </div>
      <h4 className="mt-4 text-2xl font-black text-[var(--text)]">热门活动</h4>
      {/* 热门活动里面一个框框 */}
      <div className="mt-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3 shadow-sm">
        {trending.length > 0 ? (
          <div data-hscroll className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {trending.map(([c, info], i) => (
              <button key={c} type="button" aria-label={`看 ${c} 的行程`} onClick={() => setOpenCity(c)}
                className="w-44 shrink-0 rounded-[var(--radius)] bg-[var(--bg)] p-3.5 text-left">
                <span className="rounded-full px-2 py-0.5 text-xs font-black" style={{ background: "#ffe3ec", color: "var(--accent)" }}>
                  🔥 #{i + 1}
                </span>
                <span className="mt-2 block truncate text-lg font-black text-[var(--text)]">{c}</span>
                <span className="mt-1 block text-xs font-bold text-[var(--dim)]">🗓️ {fmt(info.min)} - {fmt(info.max)}</span>
                <span className="mt-2 flex items-center gap-1.5">
                  {[...info.people].slice(0, 3).map((k) => {
                    const person = peopleById.get(k);
                    return person ? <Avatar key={k} p={person} size={22} /> : null;
                  })}
                  <span className="text-sm font-black" style={{ color: "var(--accent)" }}>{info.people.size} 人去</span>
                </span>
              </button>
            ))}
          </div>
        ) : (
          <p className="p-2 font-semibold text-[var(--dim)]">
            还没有人发过行程，在下面加一段你的行程，这里就会热闹起来。
          </p>
        )}
      </div>
      {/* 我的攻略：放在我的行程上面。探索里只要点个赞（红心），
          那篇攻略就会出现在这里；点卡片打开攻略，点红心取消收藏 */}
      <h4 className="mt-4 text-2xl font-black text-[var(--text)]">
        我的攻略
        {favCount > 0 && (
          <span className="ml-2 text-base font-black" style={{ color: "var(--accent)" }}>
            ❤️ {favCount}
          </span>
        )}
      </h4>
      <div className="mt-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3 shadow-sm">
        {favCount > 0 ? (
          <div data-hscroll className="-mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {favGuides.map((guide) => {
              const cover = state.guidePhotos.find((g) => g.guideKey === guide.key)?.imageUrl
                ?? GUIDE_COVER[guide.key];
              const title = guideDisplayTitle(guide.title);
              return (
                <div key={`fav-guide-${guide.key}`} className="relative w-[42%] shrink-0 snap-start">
                  <button type="button" aria-label={`看收藏攻略 ${title}`}
                    onClick={() => setOpenFavGuide(guide)}
                    className="relative block w-full overflow-hidden rounded-[24px] bg-[var(--bg)] text-left">
                    {cover ? (
                      <img src={cover} alt={`${title}照片`} loading="lazy"
                        className="aspect-[4/5] w-full object-cover" />
                    ) : (
                      <span className="flex aspect-[4/5] w-full items-center justify-center text-6xl" aria-hidden>⛰️</span>
                    )}
                    <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 pb-2.5 pl-3 pr-3 pt-10"
                      style={{ background: "linear-gradient(to top, rgba(0,0,0,.55), transparent)" }}>
                      <span className="block truncate text-base font-black leading-snug text-white"
                        style={{ textShadow: "0 1px 6px rgba(0,0,0,.6)" }}>
                        {title}
                      </span>
                      <span className="block truncate text-xs font-bold text-white/85">
                        {guide.categories.join(" · ")}{guide.meetPlace ? ` · ${guide.meetPlace}` : ""}
                      </span>
                    </span>
                  </button>
                  <button type="button" disabled={unlikeGuide.isPending}
                    aria-label={`取消点赞，移出我的攻略：${title}`}
                    onClick={() => unlikeGuide.mutate(guide.key)}
                    className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-black/35 text-base backdrop-blur-sm disabled:opacity-50">
                    <span aria-hidden>❤️</span>
                  </button>
                </div>
              );
            })}
            {favPosts.map((post) => {
              const author = peopleById.get(post.authorKey) ?? (me && post.authorKey === me.id ? me : undefined);
              const title = post.place || post.text.split("\n")[0] || "攻略";
              return (
                <div key={`fav-post-${post.id}`} className="relative w-[42%] shrink-0 snap-start">
                  <button type="button" aria-label={`看收藏攻略 ${title}`}
                    onClick={() => setOpenFavPostId(post.id)}
                    className="relative block w-full overflow-hidden rounded-[24px] bg-[var(--bg)] text-left">
                    {(post.imageUrl ?? post.imageUrls[0]) ? (
                      <img src={post.imageUrl ?? post.imageUrls[0]} alt={`${title}照片`} loading="lazy"
                        className="aspect-[4/5] w-full object-cover" />
                    ) : (
                      <span className="flex aspect-[4/5] w-full items-center justify-center px-3 text-center text-sm font-bold leading-relaxed text-[var(--dim)]">
                        {post.text.slice(0, 60)}
                      </span>
                    )}
                    <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 pb-2.5 pl-3 pr-3 pt-10"
                      style={{ background: "linear-gradient(to top, rgba(0,0,0,.55), transparent)" }}>
                      <span className="block truncate text-base font-black leading-snug text-white"
                        style={{ textShadow: "0 1px 6px rgba(0,0,0,.6)" }}>
                        {title}
                      </span>
                      <span className="block truncate text-xs font-bold text-white/85">
                        {author?.name ?? "搭子"} · {postSport(post)}
                      </span>
                    </span>
                  </button>
                  <button type="button" disabled={unlikePost.isPending}
                    aria-label={`取消点赞，移出我的攻略：${title}`}
                    onClick={() => unlikePost.mutate(post.id)}
                    className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-black/35 text-base backdrop-blur-sm disabled:opacity-50">
                    <span aria-hidden>❤️</span>
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="p-2 font-semibold text-[var(--dim)]">
            ❤️ 还没有攻略。在探索里给攻略点个红心，就会到这里。
          </p>
        )}
        {favErr && <p role="alert" className="mt-2 font-semibold text-red-500">{favErr}</p>}
      </div>
      <h4 className="mt-4 text-2xl font-black text-[var(--text)]">我的行程</h4>
      {/* 我的行程下面一个白色框框 */}
      <div className="mt-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3 shadow-sm">
        {myTrips.length > 0 ? (
          <div className="space-y-2">
            {myTrips.map((t) => (
              <div key={t.id} className="flex items-center gap-3 rounded-[var(--radius)] bg-[var(--bg)] p-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-xl" aria-hidden>🇺🇸</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-black text-[var(--text)]">{t.city}</span>
                  <span className="block text-xs font-bold text-[var(--dim)]">🗓️ {fmt(t.startDate)} - {fmt(t.endDate)}</span>
                </span>
              </div>
            ))}
          </div>
        ) : null}
        {/* 白色框中间只留一个白色加号，点进去选发起户外活动或发布行程 */}
        <button type="button" aria-label="发起户外活动或发布行程" onClick={() => setPlusOpen(true)}
          className={`flex w-full items-center justify-center ${myTrips.length > 0 ? "mt-2 py-2" : "py-7"}`}>
          <span aria-hidden className="flex h-14 w-14 items-center justify-center rounded-full text-4xl font-light text-white shadow-lg"
            style={{ background: "var(--accent)" }}>
            ＋
          </span>
        </button>
      </div>
      {/* 即将去的旅行 + 旅行：放在我的行程下面 */}
      {me && (
        <>
          {(upcomingTrips.length > 0 || me.destination) && (
            <>
              <h4 className="mt-6 text-2xl font-black text-[var(--text)]">即将去的旅行</h4>
              <div className="mt-3 space-y-2">
                {upcomingTrips.map((t) => (
                  <p key={t.id} className="rounded-2xl bg-[var(--surface)] p-3.5 font-bold text-[var(--text)] shadow-sm">
                    ✈️ {t.city}
                    <span className="ml-2 text-sm font-semibold text-[var(--dim)]">
                      {t.startDate} ~ {t.endDate}{t.note ? ` · ${t.note}` : ""}
                    </span>
                  </p>
                ))}
                {upcomingTrips.length === 0 && me.destination && (
                  <p className="rounded-2xl bg-[var(--surface)] p-3.5 font-bold text-[var(--text)] shadow-sm">
                    ✈️ 下一站 {me.destination}
                  </p>
                )}
              </div>
            </>
          )}
          <h4 className="mt-6 text-2xl font-black text-[var(--text)]">旅行</h4>
          <div className="mt-3 flex items-center gap-3 rounded-2xl bg-[var(--surface)] p-4 shadow-sm">
            <span className="text-3xl" aria-hidden>
              {me.homeCountry ? me.homeCountry.split(" ")[0] : "🏠"}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-lg font-extrabold text-[var(--text)]">{me.city}</span>
              <span className="block text-sm font-semibold text-[var(--dim)]">
                🏠 住在这里{me.home && me.home !== me.city ? ` · 来自${me.home}` : ""}
              </span>
            </span>
          </div>
          <p className="mt-5 text-sm font-black tracking-wide text-[var(--dim)]">护照印章</p>
          {me.stamps.length > 0 ? (
            <>
              <div className="mt-2 flex flex-wrap gap-2">
                {me.stamps.map((st) => {
                  const lm = CITY_LANDMARKS.find((c) => st.includes(c.city) || c.city.includes(st));
                  const count = myActs.filter((a) => a.city.includes(st) || st.includes(a.city)).length;
                  return (
                    <span key={st} className="relative inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-black"
                      style={{ border: "2px dashed #c2703d", color: "#b45309", background: "#fff7ed" }}>
                      <span aria-hidden>{lm?.icon ?? "📍"}</span> {st}
                      {count > 1 && (
                        <span className="absolute -right-2 -top-2 rounded-full px-1.5 py-0.5 text-[11px] font-black text-white"
                          style={{ background: "#c2703d" }}>
                          ×{count}
                        </span>
                      )}
                    </span>
                  );
                })}
              </div>
              <p className="mt-2 text-sm font-semibold text-[var(--dim)]">
                {visitedStates(me.stamps).size} 个州的印章，参加活动点亮
              </p>
            </>
          ) : (
            <p className="mt-2 text-[var(--dim)]">还没有护照印章，参加一次活动就点亮一个城市</p>
          )}
          <p className="mt-5 text-sm font-black tracking-wide text-[var(--dim)]">公园印章</p>
          <ParkStampsWall p={me} />
        </>
      )}
      {plusOpen && (
        <Sheet title="发布" hideHint onClose={() => setPlusOpen(false)}>
          <div className="space-y-3 pb-2">
            <button type="button" aria-label="发起户外活动"
              onClick={() => { setPlusOpen(false); setOutdoorForm(true); }}
              className="flex w-full items-center gap-4 rounded-[var(--radius)] bg-[var(--surface)] p-4 text-left shadow-sm">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-3xl"
                style={{ background: "#ffe3ec" }} aria-hidden>⛰️</span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-black text-[var(--text)]">发起户外活动</span>
                <span className="mt-0.5 block text-sm font-semibold text-[var(--dim)]">
                  爬山、徒步、越野、露营…喊搭子一起来
                </span>
              </span>
              <span className="shrink-0 text-xl font-black text-[var(--dim)]" aria-hidden>›</span>
            </button>
            <button type="button" aria-label="步道导航"
              onClick={() => { setPlusOpen(false); setNavListOpen(true); }}
              className="flex w-full items-center gap-4 rounded-[var(--radius)] bg-[var(--surface)] p-4 text-left shadow-sm">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-3xl"
                style={{ background: "#e3f2e7" }} aria-hidden>🧭</span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-black text-[var(--text)]">步道导航</span>
                <span className="mt-0.5 block text-sm font-semibold text-[var(--dim)]">
                  选一条山里小路，地图上跟着绿色步道线走
                </span>
              </span>
              <span className="shrink-0 text-xl font-black text-[var(--dim)]" aria-hidden>›</span>
            </button>
            <button type="button" aria-label="发布我的行程"
              onClick={() => { setPlusOpen(false); setAdding(true); }}
              className="flex w-full items-center gap-4 rounded-[var(--radius)] bg-[var(--surface)] p-4 text-left shadow-sm">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-3xl"
                style={{ background: "#e7f5e9" }} aria-hidden>🗓️</span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-black text-[var(--text)]">发布我的行程</span>
                <span className="mt-0.5 block text-sm font-semibold text-[var(--dim)]">
                  去哪个城市、哪几天
                </span>
              </span>
              <span className="shrink-0 text-xl font-black text-[var(--dim)]" aria-hidden>›</span>
            </button>
          </div>
        </Sheet>
      )}
      {outdoorForm && me && (
        <ActivityForm me={me} onClose={() => setOutdoorForm(false)} />
      )}
      {navListOpen && (
        <Sheet title="🧭 步道导航" hideHint onClose={() => setNavListOpen(false)}>
          <p className="mb-3 text-sm font-semibold text-[var(--dim)]">
            点一条路线进去就是地图导航：在山里走小路时，跟着绿色步道线和你的定位走。
          </p>
          <div className="space-y-2 pb-2">
            {ROUTE_GUIDES.map((g) => {
              const cover = state.guidePhotos.find((x) => x.guideKey === g.key)?.imageUrl
                ?? GUIDE_COVER[g.key];
              const hasTrail = Boolean(TRAIL_LINES[g.key]);
              return (
                <button key={g.key} type="button"
                  aria-label={`步道导航 ${guideDisplayTitle(g.title)}`}
                  onClick={() => { setNavListOpen(false); setNavGuide(g); }}
                  className="flex w-full items-center gap-3 rounded-[var(--radius)] bg-[var(--surface)] p-3 text-left shadow-sm">
                  {cover ? (
                    <img src={cover} alt="" loading="lazy"
                      className="h-14 w-14 shrink-0 rounded-2xl object-cover" />
                  ) : (
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--bg)] text-3xl" aria-hidden>⛰️</span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-black text-[var(--text)]">
                      {guideDisplayTitle(g.title)}
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-semibold text-[var(--dim)]">
                      {[g.routeLength && `距离 ${g.routeLength}`, g.elevation && `爬升 ${g.elevation}`, g.level]
                        .filter(Boolean).join(" · ")}
                    </span>
                    <span className="mt-0.5 block truncate text-xs font-bold"
                      style={{ color: hasTrail ? "#2f9e44" : "var(--dim)" }}>
                      {hasTrail ? "🧭 有步道线，地图上跟着走" : `📍 集合点 ${g.meetName}`}
                    </span>
                  </span>
                  <span className="shrink-0 text-xl font-black text-[var(--dim)]" aria-hidden>›</span>
                </button>
              );
            })}
          </div>
        </Sheet>
      )}
      {navGuide && me && (
        <ExploreRouteSheet guide={navGuide} state={state} me={me}
          onClose={() => setNavGuide(null)} />
      )}
      {adding && (
        <Sheet title="行程" onClose={() => setAdding(false)}>
          <label className={labelCls} htmlFor="trip-city">目的地城市</label>
          <input id="trip-city" {...FIELDS.addTrip.city} className={inputCls} value={city}
            onChange={(e) => setCity(e.target.value)} placeholder="比如：纽约" />
          <div className="mt-3 grid grid-cols-2 gap-2">
            <span>
              <label className={labelCls} htmlFor="trip-start">出发日期</label>
              <input id="trip-start" type="date" className={inputCls} value={start} onChange={(e) => setStart(e.target.value)} />
            </span>
            <span>
              <label className={labelCls} htmlFor="trip-end">结束日期</label>
              <input id="trip-end" type="date" className={inputCls} value={end} onChange={(e) => setEnd(e.target.value)} />
            </span>
          </div>
          {err && <p role="alert" className="mt-2 font-semibold text-red-500">{err}</p>}
          <div className="mt-4">
            <PinkButton disabled={addTrip.isPending || !city.trim() || !start}
              onClick={() => addTrip.mutate(city.trim())}>
              {addTrip.isPending ? "加入中…" : "加入行程"}
            </PinkButton>
          </div>
        </Sheet>
      )}
      {openCity && open && (
        <Sheet title={openCity} onClose={() => setOpenCity(null)}>
          <p className="text-lg font-black text-[var(--text)]">🇺🇸 {openCity}</p>
          <p className="mt-1 font-bold text-[var(--dim)]">🗓️ {fmt(open.min)} - {fmt(open.max)}</p>
          <p className="mt-1 text-sm font-bold text-[var(--dim)]">最近30天</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-2xl bg-[var(--bg)] p-3">
              <p className="text-2xl font-black text-[var(--text)]">✅ {meetups30}</p>
              <p className="text-xs font-bold text-[var(--dim)]">场聚会活动</p>
            </div>
            <div className="rounded-2xl bg-[var(--bg)] p-3">
              <p className="text-2xl font-black text-[var(--text)]">👥 {activePeople}</p>
              <p className="text-xs font-bold text-[var(--dim)]">位活跃搭子</p>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <span>
              <label className={labelCls} htmlFor="join-start">出发日期</label>
              <input id="join-start" type="date" className={inputCls} value={start} onChange={(e) => setStart(e.target.value)} />
            </span>
            <span>
              <label className={labelCls} htmlFor="join-end">结束日期</label>
              <input id="join-end" type="date" className={inputCls} value={end} onChange={(e) => setEnd(e.target.value)} />
            </span>
          </div>
          {err && <p role="alert" className="mt-2 font-semibold text-red-500">{err}</p>}
          <button type="button" disabled={addTrip.isPending || !start} aria-label={`加入${openCity}行程`}
            onClick={() => addTrip.mutate(openCity)}
            className="mt-4 w-full rounded-full py-4 text-lg font-black text-white disabled:opacity-50"
            style={{ background: "var(--accent)" }}>
            {addTrip.isPending ? "加入中…" : start ? "加入行程" : "先选出发日期，再加入行程"}
          </button>
        </Sheet>
      )}
      {openFavGuide && me && (
        <ExploreRouteSheet guide={openFavGuide} state={state} me={me}
          onClose={() => setOpenFavGuide(null)} />
      )}
      {openFavPost && me && (
        <Sheet title="我的攻略" onClose={() => setOpenFavPostId(null)}>
          <PostCard post={openFavPost}
            author={peopleById.get(openFavPost.authorKey) ?? (openFavPost.authorKey === me.id ? me : undefined)}
            me={me} people={state.people} />
        </Sheet>
      )}
    </section>
  );
}

// 探索里点路线（开始）：路线页就开在探索里，不切换到地图页。
// 开始记录、暂停、继续、下载 GPX 都在这张路线页里完成。
function ExploreRouteSheet({ guide, state, me, onClose }: {
  guide: RouteGuide;
  state: State;
  me: Profile;
  onClose: () => void;
}) {
  const [tracking, setTracking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [walkedKm, setWalkedKm] = useState(0);
  const [gainFt, setGainFt] = useState(0);
  const [secs, setSecs] = useState(0);
  const [locMsg, setLocMsg] = useState("");
  const [myPos, setMyPos] = useState<{ lat: number; lng: number } | null>(null);
  // 步道导航地图：绿色步道线 + 等高线 + 我的定位 + 走过的轨迹线，
  // 点「开始」后地图跟着我的位置走（像 AllTrails 那种）
  const [mapOk, setMapOk] = useState(true);
  const [trackPts, setTrackPts] = useState<{ lat: number; lng: number }[]>([]);
  const [followMe, setFollowMe] = useState(false);
  const watchRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const baseSecsRef = useRef(0);
  const lastPosRef = useRef<{ lat: number; lng: number } | null>(null);
  const lastAltRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (watchRef.current !== null) navigator.geolocation?.clearWatch(watchRef.current);
  }, []);
  useEffect(() => {
    if (!tracking) return;
    const t = window.setInterval(() => {
      if (startRef.current !== null) {
        setSecs(baseSecsRef.current + Math.floor((Date.now() - startRef.current) / 1000));
      }
    }, 1000);
    return () => window.clearInterval(t);
  }, [tracking]);

  const toggleTracking = () => {
    if (tracking) {
      if (watchRef.current !== null) navigator.geolocation.clearWatch(watchRef.current);
      watchRef.current = null;
      if (startRef.current !== null) {
        baseSecsRef.current += Math.floor((Date.now() - startRef.current) / 1000);
        setSecs(baseSecsRef.current);
        startRef.current = null;
      }
      setPaused(true);
      setTracking(false);
      return;
    }
    if (!navigator.geolocation) { setLocMsg("这个设备不支持定位"); return; }
    if (!paused) {
      setWalkedKm(0);
      setGainFt(0);
      setSecs(0);
      setTrackPts([]);
      baseSecsRef.current = 0;
    }
    setFollowMe(true);
    setPaused(false);
    startRef.current = Date.now();
    lastAltRef.current = null;
    lastPosRef.current = null;
    setTracking(true);
    watchRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        const cur = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        const last = lastPosRef.current;
        if (last) {
          const d = distanceKm(last, cur);
          if (d > 0.003 && d < 0.2) setWalkedKm((v) => v + d);
        }
        lastPosRef.current = cur;
        setTrackPts((pts) => [...pts.slice(-2000), cur]);
        const alt = pos.coords.altitude;
        if (alt !== null && lastAltRef.current !== null) {
          const up = alt - lastAltRef.current;
          if (up > 1 && up < 60) setGainFt((v) => v + up * 3.28084);
        }
        if (alt !== null) lastAltRef.current = alt;
        setMyPos(cur);
        setLocMsg("");
      },
      () => {
        setLocMsg("没拿到定位权限，检查一下手机定位设置");
        if (startRef.current !== null) {
          baseSecsRef.current += Math.floor((Date.now() - startRef.current) / 1000);
          setSecs(baseSecsRef.current);
          startRef.current = null;
        }
        setPaused(true);
        setTracking(false);
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 15000 },
    );
  };

  const downloadGpx = () => {
    const esc = (x: string) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const fc = TRAIL_LINES[guide.key] as {
      features?: { geometry?: { coordinates?: [number, number][] } }[];
    } | undefined;
    const segs = (fc?.features ?? [])
      .map((f) => f.geometry?.coordinates ?? [])
      .filter((c) => c.length > 1)
      .map((coords) => `    <trkseg>\n${coords.map(([lng, lat]) => `      <trkpt lat="${lat}" lon="${lng}"></trkpt>`).join("\n")}\n    </trkseg>`)
      .join("\n");
    const gpx = `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="磨坊" xmlns="http://www.topografix.com/GPX/1/1">\n  <metadata><name>${esc(guideDisplayTitle(guide.title))}</name></metadata>\n  <wpt lat="${guide.lat}" lon="${guide.lng}"><name>${esc(guide.meetName)}</name><desc>${esc(guide.meetPlace)}</desc></wpt>\n  <trk><name>${esc(guideDisplayTitle(guide.title))}</name>\n${segs}\n  </trk>\n</gpx>\n`;
    const url = URL.createObjectURL(new Blob([gpx], { type: "application/gpx+xml" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `磨坊-${guide.key}.gpx`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  const cover = state.guidePhotos.find((g) => g.guideKey === guide.key)?.imageUrl ?? GUIDE_COVER[guide.key];
  const photos = state.guidePhotos.filter((g) => g.guideKey === guide.key);
  const est = guideEstTime(guide);
  const hasTrail = Boolean(TRAIL_LINES[guide.key]);
  const navPlaces = [
    { label: `🥾 ${guide.meetName}`, lat: guide.lat, lng: guide.lng },
    ...(TRAIL_PEAKS[guide.key] ?? []).map((peak) => ({
      label: `⛰️ ${peak.name}${peak.ft ? ` ${peak.ft} ft` : ""}`,
      lat: peak.lat, lng: peak.lng,
    })),
    ...(myPos ? [{ label: "🔵 我", lat: myPos.lat, lng: myPos.lng }] : []),
  ];
  const navOverlays = [
    ...(CONTOUR_LINES[guide.key]?.minor ? [{
      id: `contours-minor-${guide.key}`,
      data: CONTOUR_LINES[guide.key]?.minor,
      layers: [{
        id: "contour-minor", type: "line",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": "#b08954", "line-width": 1, "line-opacity": 0.55 },
      }],
    }] : []),
    ...(CONTOUR_LINES[guide.key]?.index ? [{
      id: `contours-index-${guide.key}`,
      data: CONTOUR_LINES[guide.key]?.index,
      layers: [{
        id: "contour-index", type: "line",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": "#96682f", "line-width": 1.9, "line-opacity": 0.85 },
      }],
    }] : []),
    ...(CONTOUR_LABELS[guide.key] ? [{
      id: `contour-labels-${guide.key}`,
      data: CONTOUR_LABELS[guide.key],
      layers: [{
        id: "contour-label", type: "symbol",
        layout: {
          "text-field": ["get", "label"],
          "text-size": 11,
          "text-allow-overlap": false,
        },
        paint: {
          "text-color": "#7a5225",
          "text-halo-color": "rgba(255,255,255,0.85)",
          "text-halo-width": 1.4,
        },
      }],
    }] : []),
    ...(hasTrail ? [{
      id: `trails-${guide.key}`,
      data: TRAIL_LINES[guide.key],
      layers: [
        { id: "trail-casing", type: "line",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: { "line-color": "#14532d", "line-width": 7, "line-opacity": 0.9 } },
        { id: "trail-line", type: "line",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: { "line-color": "#5fd63a", "line-width": 4 } },
      ],
    }] : []),
    ...(trackPts.length > 1 ? [{
      id: "my-track",
      data: {
        type: "FeatureCollection",
        features: [{
          type: "Feature", properties: {},
          geometry: {
            type: "LineString",
            coordinates: trackPts.map((pt) => [pt.lng, pt.lat]),
          },
        }],
      },
      layers: [
        { id: "my-track-casing", type: "line",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: { "line-color": "#ffffff", "line-width": 7 } },
        { id: "my-track-line", type: "line",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: { "line-color": "#00d5e8", "line-width": 4.5 } },
      ],
    }] : []),
  ];
  const locateMe = () => {
    if (!navigator.geolocation) { setLocMsg("这个设备不支持定位"); return; }
    setLocMsg("定位中…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setMyPos({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setFollowMe(true);
        setLocMsg("");
      },
      () => setLocMsg("没拿到定位权限，检查一下手机定位设置"),
      { enableHighAccuracy: true, timeout: 15000 },
    );
  };
  return (
    <Sheet title={guideDisplayTitle(guide.title)} onClose={onClose}>
      {/* 步道导航地图：点进路线先看到地图，山里走小路跟着绿色步道线走 */}
      <div className="relative overflow-hidden rounded-2xl" role="region"
        aria-label={`步道导航地图 ${guideDisplayTitle(guide.title)}`}>
        {mapOk ? (
          <MapViewer
            places={navPlaces}
            marker={(_place, i, selected) => {
              if (myPos && i === navPlaces.length - 1) return blueDotMarker(null);
              return dotMarker(i === 0 ? "#2f9e44" : "#1971c2", selected);
            }}
            overlays={navOverlays}
            center={followMe && myPos ? myPos : { lat: guide.lat, lng: guide.lng }}
            zoom={13}
            className="h-80 w-full"
            onUnavailable={() => setMapOk(false)}
          />
        ) : (
          <div className="flex h-40 items-center justify-center bg-[var(--surface)] px-4 text-center font-bold text-[var(--dim)]" role="status">
            🗺️ 地图暂时打不开，先按下面集合点和 GPS 走
          </div>
        )}
        <button type="button" aria-label="定位到我的位置"
          aria-pressed={followMe}
          onClick={locateMe}
          className="absolute bottom-3 right-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-2xl text-[var(--text)] shadow-lg">
          <span aria-hidden>◎</span>
        </button>
      </div>
      <div className="mt-2 flex items-stretch overflow-hidden rounded-full bg-[var(--surface)] shadow-sm"
        role="status" aria-label="导航记录">
        <span className="flex min-w-0 flex-1 flex-col items-center px-1 py-2">
          <span className="whitespace-nowrap text-xs font-bold text-[var(--dim)]">
            {tracking ? "● 时间" : paused ? "❚❚ 时间（已暂停）" : "时间"}
          </span>
          <span className="whitespace-nowrap text-base font-black text-[var(--text)]">{fmtTrackTime(secs)}</span>
        </span>
        <span className="flex min-w-0 flex-1 flex-col items-center border-l border-[var(--border)] px-1 py-2">
          <span className="whitespace-nowrap text-xs font-bold text-[var(--dim)]">距离</span>
          <span className="whitespace-nowrap text-base font-black text-[var(--text)]">{(walkedKm * 0.621371).toFixed(2)} 迈</span>
        </span>
        <span className="flex min-w-0 flex-1 flex-col items-center border-l border-[var(--border)] px-1 py-2">
          <span className="whitespace-nowrap text-xs font-bold text-[var(--dim)]">爬升</span>
          <span className="whitespace-nowrap text-base font-black text-[var(--text)]">{Math.round(gainFt)} ft</span>
        </span>
      </div>
      <p className="mt-2 text-sm font-semibold text-[var(--dim)]">
        {hasTrail
          ? "🧭 绿色线是山里的步道，蓝点是你。点下面「开始」，地图就跟着你走。"
          : "📍 这条路线还没有步道线，先按集合点和你的定位走；点下面「开始」记录你走的轨迹。"}
        {myPos ? ` 离集合点 ${distanceKm(myPos, guide).toFixed(1)} km。` : ""}
      </p>
      {cover && (
        <img src={cover} alt={`${guideDisplayTitle(guide.title)}照片`} loading="lazy"
          className="mt-3 aspect-[16/10] w-full rounded-2xl object-cover" />
      )}
      <p className="mt-3 text-sm font-semibold text-[var(--dim)]">
        集合点 {guide.meetPlace}
        {guide.level ? ` · ${guide.level}` : ""}
      </p>
      <p className="mt-1 flex flex-wrap gap-x-2 font-bold text-[var(--text)]">
        {guide.routeLength && <span>距离 {guide.routeLength}</span>}
        {guide.elevation && <span>· 爬升 {guide.elevation}</span>}
        {est && <span>· {est}</span>}
      </p>
      <div className="mt-3 space-y-3 border-t border-[var(--border)] pt-3">
        <h4 className="text-lg font-black text-[var(--text)]">路线信息</h4>
        <div className="space-y-1">
          {guide.gps && (
            <p className="text-sm text-[var(--text)]"><span className="font-extrabold">GPS：</span>{guide.gps}</p>
          )}
          <p className="text-sm text-[var(--text)]"><span className="font-extrabold">对讲机频率：</span>{guide.radioFreq}</p>
          <p className="text-sm text-[var(--text)]"><span className="font-extrabold">拼车费：</span>{guide.carpoolFee}</p>
          {guide.allTrails && (
            <p className="text-sm text-[var(--text)]"><span className="font-extrabold">AllTrails 搜索：</span>{guide.allTrails}</p>
          )}
        </div>
        {guide.spots && (
          <div>
            <p className="text-sm font-extrabold text-[var(--text)]">路线景点</p>
            <p className="mt-1 whitespace-pre-wrap text-sm text-[var(--text)]">{guide.spots}</p>
          </div>
        )}
        {(guide.ratings ?? []).length > 0 && (
          <div className="space-y-1">
            {(guide.ratings ?? []).map((r) => (
              <p key={r.label} className="flex items-center gap-2 text-sm text-[var(--text)]">
                <span className="w-20 shrink-0 font-extrabold">{r.label}</span>
                <Stars value={r.value} />
              </p>
            ))}
          </div>
        )}
        {guide.equipment && (
          <div>
            <p className="text-sm font-extrabold text-[var(--text)]">装备要求</p>
            <p className="mt-1 whitespace-pre-wrap text-sm text-[var(--text)]">{guide.equipment}</p>
          </div>
        )}
        {photos.length > 0 && (
          <div>
            <p className="text-sm font-extrabold text-[var(--text)]">路线照片（{photos.length}张）</p>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {photos.map((ph) => (
                <span key={ph.id} className="block aspect-square overflow-hidden rounded-xl">
                  {ph.imageUrl && (
                    <img src={ph.imageUrl} alt={`${guideDisplayTitle(guide.title)}的路线照片`} loading="lazy"
                      className="h-full w-full object-cover" />
                  )}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
      <ElevationProfile guide={guide} />
      {tracking || paused || walkedKm > 0 ? (
        <p className="mt-2 font-extrabold text-[var(--text)]" role="status">
          🚶 已走 {(walkedKm * 0.621371).toFixed(2)} 迈（{walkedKm.toFixed(2)} km）· 爬升 {Math.round(gainFt)} ft · 用时 {fmtTrackTime(secs)}
          {myPos ? ` · 离集合点 ${distanceKm(myPos, guide).toFixed(1)} km` : ""}
        </p>
      ) : null}
      {locMsg && <p role="status" className="mt-1 text-sm font-semibold text-[var(--dim)]">{locMsg}</p>}
      <div className="sticky bottom-0 mt-3 grid grid-cols-2 gap-3 bg-[var(--bg)] pb-1 pt-2">
        <button type="button" aria-label={`下载路线 ${guideDisplayTitle(guide.title)} 的 GPX`}
          onClick={downloadGpx}
          className="flex items-center justify-center gap-2 rounded-full bg-[var(--surface)] py-3.5 text-lg font-black text-[var(--text)] shadow-sm">
          <span aria-hidden>⤓</span> 下载
        </button>
        <button type="button" aria-pressed={tracking}
          aria-label={tracking ? "暂停记录" : paused ? "继续记录" : `开始走 ${guideDisplayTitle(guide.title)}`}
          onClick={toggleTracking}
          className="flex items-center justify-center gap-2 rounded-full py-3.5 text-lg font-black text-[#10240f]"
          style={{ background: "#7ee787" }}>
          {tracking ? "暂停" : paused ? "继续" : "开始"}
        </button>
      </div>
      <PostComments kind="guide" refKey={guide.key} me={me} />
    </Sheet>
  );
}

// ---------- 探索加号发布作品：三步（选照片 → 编辑 → 发布页） ----------
// 照参考图流程：第一步大图预览+选择+一键成片/下一步；第二步编辑大图，
// 顶部选择音乐，底部滤镜/文字/贴纸/裁切/消除/标记/调节；第三步发布页，
// 缩略图+标题+正文+话题/@用户/投票+标记地点+分类+风景/体力/探险指数+
// 公开可见+高级选项。磨坊自己的运动分类和地点保留，不带别家品牌字样。

type WorkPhoto = { data: string; type: string; preview: string };

async function bakeWorkPhoto(
  photo: WorkPhoto,
  draw: (ctx: CanvasRenderingContext2D, img: HTMLImageElement, canvas: HTMLCanvasElement) => void,
): Promise<WorkPhoto> {
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const i = new Image();
    i.onload = () => resolve(i);
    i.onerror = () => reject(new Error("照片读不出来"));
    i.src = photo.preview;
  });
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) return photo;
  draw(ctx, img, canvas);
  const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
  return { data: dataUrl.split(",")[1] ?? photo.data, type: "image/jpeg", preview: dataUrl };
}

const WORK_FILTERS: { name: string; css: string }[] = [
  { name: "原图", css: "none" },
  { name: "鲜明", css: "saturate(1.35) contrast(1.08)" },
  { name: "暖阳", css: "sepia(0.35) saturate(1.2) brightness(1.05)" },
  { name: "森系", css: "hue-rotate(-12deg) saturate(1.25)" },
  { name: "胶片", css: "contrast(1.12) sepia(0.22) brightness(0.98)" },
  { name: "黑白", css: "grayscale(1) contrast(1.05)" },
  { name: "冷蓝", css: "hue-rotate(12deg) saturate(1.1) brightness(1.03)" },
];
const WORK_STICKERS = ["🏔️", "🌲", "☀️", "❄️", "🔥", "⭐", "❤️", "🧭", "🥾", "🎒"];
const WORK_MUSIC = ["", "山野清风", "公路旅行", "星空夜话", "热血登山", "海边日落"];

function PublishWorkFlow({ people, exploreState, onClose, onPublished }: {
  people: Profile[];
  exploreState: string;
  onClose: () => void;
  onPublished: (category: string) => void;
}) {
  const invalidate = useInvalidate();
  const draft = (() => {
    try {
      const raw = localStorage.getItem("mofang-work-draft");
      return raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    } catch { return {}; }
  })();
  const dstr = (k: string) => (typeof draft[k] === "string" ? (draft[k] as string) : "");
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [photos, setPhotos] = useState<WorkPhoto[]>([]);
  const [sel, setSel] = useState(0);
  const [history, setHistory] = useState<WorkPhoto[][]>([]);
  const [tool, setTool] = useState<string | null>(null);
  const [eraseMode, setEraseMode] = useState(false);
  const [adjust, setAdjust] = useState({ brightness: 100, contrast: 100, saturate: 100 });
  const [textInput, setTextInput] = useState("");
  const [markInput, setMarkInput] = useState("");
  const [music, setMusic] = useState(dstr("music"));
  const [musicOpen, setMusicOpen] = useState(false);
  const [title, setTitle] = useState(dstr("title"));
  const [body, setBody] = useState(dstr("body"));
  const [place, setPlace] = useState(dstr("place"));
  const [category, setCategory] = useState(dstr("category") || "登山");
  const [catOpen, setCatOpen] = useState(false);
  const [ratings, setRatings] = useState({ scenery: 0, fitness: 0, adventure: 0, danger: 0 });
  const [visibility, setVisibility] = useState<"公开" | "仅朋友可见" | "仅自己可见">("公开");
  const [visOpen, setVisOpen] = useState(false);
  const [advOpen, setAdvOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [panel, setPanel] = useState<"topic" | "at" | "vote" | null>(null);
  const [topicInput, setTopicInput] = useState("");
  const [voteA, setVoteA] = useState("");
  const [voteB, setVoteB] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const cur = photos[sel] ?? null;

  const pickPhoto = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    try {
      const picked: WorkPhoto[] = [];
      for (const file of Array.from(files).slice(0, 9)) {
        const { data, type } = await fileToJpegBase64(file);
        picked.push({ data, type, preview: `data:${type};base64,${data}` });
      }
      setPhotos((prev) => [...prev, ...picked].slice(0, 9));
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "这张照片读不出来，换一张试试");
    }
  };

  const applyEdit = async (
    draw: (ctx: CanvasRenderingContext2D, img: HTMLImageElement, canvas: HTMLCanvasElement) => void,
  ) => {
    if (!cur) return;
    try {
      setHistory((h) => [...h.slice(-9), photos]);
      const next = await bakeWorkPhoto(cur, draw);
      setPhotos((ps) => ps.map((p, i) => (i === sel ? next : p)));
    } catch {
      setError("照片处理失败，再试一次");
    }
  };
  const undo = () => {
    const prev = history[history.length - 1];
    if (!prev) return;
    setPhotos(prev);
    setHistory((h) => h.slice(0, -1));
  };
  const applyFilter = (css: string) => {
    if (css === "none") return;
    void applyEdit((ctx, img) => {
      ctx.filter = css;
      ctx.drawImage(img, 0, 0);
      ctx.filter = "none";
    });
  };
  const oneTap = async () => {
    if (photos.length === 0) { setError("先选一张照片"); return; }
    try {
      setHistory((h) => [...h.slice(-9), photos]);
      const done: WorkPhoto[] = [];
      for (const ph of photos) {
        done.push(await bakeWorkPhoto(ph, (ctx, img) => {
          ctx.filter = "saturate(1.3) contrast(1.08) brightness(1.04)";
          ctx.drawImage(img, 0, 0);
          ctx.filter = "none";
        }));
      }
      setPhotos(done);
      setError("");
      setStep(3);
    } catch {
      setError("一键成片失败，再试一次");
    }
  };
  const eraseAt = (e: ReactMouseEvent<HTMLImageElement>) => {
    if (!eraseMode || !cur) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    void applyEdit((ctx, img) => {
      ctx.drawImage(img, 0, 0);
      const cx = rx * img.naturalWidth;
      const cy = ry * img.naturalHeight;
      const r = Math.min(img.naturalWidth, img.naturalHeight) * 0.13;
      const small = document.createElement("canvas");
      small.width = 18; small.height = 18;
      const sctx = small.getContext("2d");
      if (!sctx) return;
      sctx.drawImage(img, cx - r, cy - r, r * 2, r * 2, 0, 0, 18, 18);
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(small, cx - r, cy - r, r * 2, r * 2);
      ctx.restore();
    });
  };

  const fullText = [title.trim(), body.trim(), music ? `🎵 ${music}` : ""]
    .filter(Boolean).join("\n");
  const create = useMutation({
    mutationFn: () => api.createPost({
      text: fullText,
      place: place.trim() || placeFromText(fullText)
        || (exploreState === "全部" ? "" : exploreState),
      category,
      imageBase64: photos[0]?.data ?? null,
      imageType: photos[0]?.type ?? null,
      images: photos.map((ph) => ({ imageBase64: ph.data, imageType: ph.type })),
      sceneryRating: ratings.scenery,
      fitnessRating: ratings.fitness,
      adventureRating: ratings.adventure,
      dangerRating: ratings.danger,
      visibility,
      pinned,
    }),
    onSuccess: () => {
      invalidate();
      try { localStorage.removeItem("mofang-work-draft"); } catch { /* 忽略 */ }
      onPublished(category);
      onClose();
    },
    onError: (e) => setError(e instanceof Error ? e.message : "发布失败"),
  });
  const publish = () => {
    if (!fullText && photos.length === 0) { setError("写点什么或发张照片再发布吧"); return; }
    if (fullText.length > 500) { setError("标题和正文加起来太长了，删一点再发"); return; }
    setError("");
    create.mutate();
  };
  const saveDraft = () => {
    try {
      localStorage.setItem("mofang-work-draft", JSON.stringify({
        title, body, place, category, music,
      }));
      setNotice("草稿已存，下次打开还在");
    } catch {
      setNotice("草稿没存上");
    }
  };
  const appendBody = (s: string) =>
    setBody((b) => (b.trim() ? `${b.trim()}\n${s}` : s));

  const darkBtn = "rounded-full bg-white/10 px-4 py-2 font-bold text-white";
  const rowCls = "flex w-full items-center justify-between border-b border-white/10 py-4 text-left";
  const toolBtn = (name: string, glyph: string) => (
    <button key={name} type="button" aria-pressed={tool === name}
      aria-label={name}
      onClick={() => { setTool(tool === name ? null : name); setEraseMode(name === "消除" && tool !== name); }}
      className="flex shrink-0 flex-col items-center gap-1 px-1 py-1"
      style={{ color: tool === name ? "var(--accent)" : "#fff" }}>
      <span aria-hidden className="text-[22px] leading-none">{glyph}</span>
      <span className="text-xs font-bold">{name}</span>
    </button>
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#101014] text-white" role="dialog" aria-label="发布作品">
      <div className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col px-4 pb-safe">
        <input ref={fileRef} type="file" accept="image/*" multiple className="hidden"
          aria-label="选择照片（最多9张）"
          onChange={(e) => { void pickPhoto(e.target.files); e.target.value = ""; }} />
        {/* 顶栏：返回 · 第几步/选择音乐 · 选择/存草稿 */}
        <div className="flex items-center justify-between pt-safe">
          <div className="flex items-center pt-3">
            <button type="button" aria-label={step === 1 ? "关闭发布" : "上一步"}
              onClick={() => (step === 1 ? onClose() : setStep((step - 1) as 1 | 2))}
              className="flex h-11 w-11 items-center justify-center text-3xl font-light">
              ‹
            </button>
            <span className="text-sm font-bold text-white/60">{step} / 3</span>
          </div>
          {step === 2 && (
            <button type="button" aria-expanded={musicOpen}
              aria-label={music ? `已选音乐 ${music}，点开换一首` : "选择音乐"}
              onClick={() => setMusicOpen(!musicOpen)}
              className="mt-3 rounded-full bg-white/10 px-4 py-2 font-bold">
              ♪ {music || "选择音乐"}
            </button>
          )}
          <div className="pt-3">
            {step === 1 && (
              <button type="button" aria-label="选择照片" onClick={() => fileRef.current?.click()}
                className="flex items-center gap-1.5 font-bold">
                <span aria-hidden className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white/70 text-sm">✓</span>
                选择
              </button>
            )}
            {step === 3 && (
              <button type="button" aria-label="存草稿" onClick={saveDraft}
                className="rounded-full border border-white/30 px-4 py-2 font-bold">
                存草稿
              </button>
            )}
            {step === 2 && history.length > 0 && (
              <button type="button" aria-label="撤销上一步编辑" onClick={undo} className={darkBtn}>
                撤销
              </button>
            )}
          </div>
        </div>
        {step === 2 && musicOpen && (
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="音乐列表">
            {WORK_MUSIC.map((m) => (
              <button key={m || "none"} type="button" aria-pressed={music === m}
                aria-label={m ? `选音乐 ${m}` : "不选音乐"}
                onClick={() => { setMusic(m); setMusicOpen(false); }}
                className="rounded-full px-4 py-2 font-bold"
                style={music === m
                  ? { background: "var(--accent)", color: "#fff" }
                  : { background: "rgba(255,255,255,.1)", color: "#fff" }}>
                {m ? `♪ ${m}` : "无音乐"}
              </button>
            ))}
          </div>
        )}
        {error && <p role="alert" className="mt-3 font-semibold text-red-400">{error}</p>}
        {notice && <p role="status" className="mt-3 font-semibold text-emerald-400">{notice}</p>}

        {step === 1 && (
          <>
            <div className="mt-4 flex-1">
              {cur ? (
                <img src={cur.preview} alt="选中的照片大图预览"
                  className="max-h-[58dvh] w-full rounded-[4px] object-contain" />
              ) : (
                <button type="button" aria-label="选照片" onClick={() => fileRef.current?.click()}
                  className="flex aspect-[3/4] w-full flex-col items-center justify-center gap-3 rounded-[20px] border-2 border-dashed border-white/25 text-white/70">
                  <span aria-hidden className="text-6xl">📷</span>
                  <span className="font-black">选照片（最多9张）</span>
                  <span className="text-sm">以图片为主，图越清楚越好</span>
                </button>
              )}
              {photos.length > 0 && (
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {photos.map((ph, i) => (
                    <span key={i} className="relative shrink-0">
                      <button type="button" aria-label={`预览第 ${i + 1} 张照片`}
                        aria-pressed={sel === i} onClick={() => setSel(i)}
                        className="block overflow-hidden rounded-xl"
                        style={{ outline: sel === i ? "3px solid var(--accent)" : "none" }}>
                        <img src={ph.preview} alt="" className="h-16 w-16 object-cover" />
                      </button>
                      <button type="button" aria-label={`移除第 ${i + 1} 张照片`}
                        onClick={() => {
                          setPhotos(photos.filter((_, j) => j !== i));
                          setSel(0);
                        }}
                        className="absolute right-0.5 top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-xs font-black">
                        ✕
                      </button>
                    </span>
                  ))}
                  {photos.length < 9 && (
                    <button type="button" aria-label="再加照片" onClick={() => fileRef.current?.click()}
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white/10 text-3xl font-light">
                      ＋
                    </button>
                  )}
                </div>
              )}
            </div>
            <div className="flex gap-3 py-5">
              <button type="button" aria-label="一键成片，自动修图后直接去发布"
                onClick={() => void oneTap()}
                className="flex-1 rounded-full border border-sky-400/60 bg-sky-950/60 py-3.5 text-lg font-black">
                一键成片
              </button>
              <button type="button" aria-label="下一步，编辑照片"
                onClick={() => { setError(""); setStep(2); }}
                className="flex-1 rounded-full py-3.5 text-lg font-black text-white"
                style={{ background: "var(--accent)" }}>
                下一步
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="mt-4 flex-1">
              {cur ? (
                <img src={cur.preview} alt={eraseMode ? "点照片上要消除的位置" : "编辑中的照片大图"}
                  onClick={eraseAt}
                  className="max-h-[52dvh] w-full rounded-[4px] object-contain"
                  style={tool === "调节"
                    ? { filter: `brightness(${adjust.brightness}%) contrast(${adjust.contrast}%) saturate(${adjust.saturate}%)` }
                    : undefined} />
              ) : (
                <div className="flex aspect-[3/4] w-full flex-col items-center justify-center gap-3 rounded-[20px] bg-white/5 text-white/60">
                  <span aria-hidden className="text-6xl">🖼️</span>
                  <p className="font-bold">还没选照片</p>
                  <button type="button" aria-label="选照片" onClick={() => fileRef.current?.click()} className={darkBtn}>
                    选照片
                  </button>
                </div>
              )}
              {eraseMode && cur && (
                <p className="mt-2 text-center text-sm font-bold text-white/70">
                  点照片上要消除的位置，那一块会打上马赛克
                </p>
              )}
              {photos.length > 0 && (
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {photos.map((ph, i) => (
                    <button key={i} type="button" aria-label={`编辑第 ${i + 1} 张照片`}
                      aria-pressed={sel === i} onClick={() => setSel(i)}
                      className="shrink-0 overflow-hidden rounded-xl"
                      style={{ outline: sel === i ? "3px solid #fff" : "none" }}>
                      <img src={ph.preview} alt="" className="h-14 w-14 object-cover" />
                    </button>
                  ))}
                  {photos.length < 9 && (
                    <button type="button" aria-label="再加照片" onClick={() => fileRef.current?.click()}
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/10 text-3xl font-light">
                      ＋
                    </button>
                  )}
                </div>
              )}
              {tool === "滤镜" && cur && (
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="滤镜列表">
                  {WORK_FILTERS.map((f) => (
                    <button key={f.name} type="button" aria-label={`滤镜 ${f.name}`}
                      onClick={() => applyFilter(f.css)}
                      className="shrink-0 text-center">
                      <img src={cur.preview} alt="" className="h-16 w-16 rounded-xl object-cover"
                        style={{ filter: f.css }} />
                      <span className="mt-1 block text-xs font-bold">{f.name}</span>
                    </button>
                  ))}
                </div>
              )}
              {tool === "文字" && cur && (
                <div className="mt-3 flex gap-2">
                  <input aria-label="要加到图上的文字" value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    placeholder="写在图上的文字"
                    className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-2.5 font-bold text-white outline-none placeholder:text-white/40" />
                  <button type="button" aria-label="把文字加到图上"
                    onClick={() => {
                      const t = textInput.trim();
                      if (!t) return;
                      void applyEdit((ctx, img) => {
                        ctx.drawImage(img, 0, 0);
                        const size = Math.max(28, Math.round(img.naturalWidth / 16));
                        ctx.font = `900 ${size}px sans-serif`;
                        ctx.textAlign = "center";
                        ctx.shadowColor = "rgba(0,0,0,.65)";
                        ctx.shadowBlur = 12;
                        ctx.fillStyle = "#fff";
                        ctx.fillText(t, img.naturalWidth / 2, img.naturalHeight - size, img.naturalWidth * 0.92);
                      });
                      setTextInput("");
                    }}
                    className="shrink-0 rounded-full px-4 font-black text-white"
                    style={{ background: "var(--accent)" }}>
                    加到图上
                  </button>
                </div>
              )}
              {tool === "贴纸" && cur && (
                <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="贴纸列表">
                  {WORK_STICKERS.map((s) => (
                    <button key={s} type="button" aria-label={`贴纸 ${s}`}
                      onClick={() => void applyEdit((ctx, img) => {
                        ctx.drawImage(img, 0, 0);
                        const size = Math.round(Math.min(img.naturalWidth, img.naturalHeight) / 6);
                        ctx.font = `${size}px sans-serif`;
                        ctx.textAlign = "right";
                        ctx.fillText(s, img.naturalWidth - size * 0.25, img.naturalHeight - size * 0.35);
                      })}
                      className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-2xl">
                      {s}
                    </button>
                  ))}
                </div>
              )}
              {tool === "裁切" && cur && (
                <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="裁切比例">
                  {([["3:4 竖版", 3 / 4], ["1:1 方图", 1], ["4:3 横版", 4 / 3], ["16:9 宽屏", 16 / 9]] as const).map(([label, ratio]) => (
                    <button key={label} type="button" aria-label={`裁切成 ${label}`}
                      onClick={() => void applyEdit((ctx, img, canvas) => {
                        const curRatio = img.naturalWidth / img.naturalHeight;
                        let sw = img.naturalWidth;
                        let sh = img.naturalHeight;
                        if (curRatio > ratio) sw = Math.round(img.naturalHeight * ratio);
                        else sh = Math.round(img.naturalWidth / ratio);
                        const sx = Math.round((img.naturalWidth - sw) / 2);
                        const sy = Math.round((img.naturalHeight - sh) / 2);
                        canvas.width = sw;
                        canvas.height = sh;
                        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
                      })}
                      className={darkBtn}>
                      {label}
                    </button>
                  ))}
                </div>
              )}
              {tool === "标记" && cur && (
                <div className="mt-3 flex gap-2">
                  <input aria-label="标记文字" value={markInput}
                    onChange={(e) => setMarkInput(e.target.value)}
                    placeholder="标记地点或名字"
                    className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-2.5 font-bold text-white outline-none placeholder:text-white/40" />
                  <button type="button" aria-label="把标记加到图上"
                    onClick={() => {
                      const t = markInput.trim();
                      if (!t) return;
                      void applyEdit((ctx, img) => {
                        ctx.drawImage(img, 0, 0);
                        const size = Math.max(24, Math.round(img.naturalWidth / 22));
                        ctx.font = `800 ${size}px sans-serif`;
                        const label = `📍 ${t}`;
                        const w = Math.min(ctx.measureText(label).width + size * 1.2, img.naturalWidth * 0.92);
                        const x = size * 0.6;
                        const y = img.naturalHeight - size * 2.1;
                        ctx.fillStyle = "rgba(0,0,0,.55)";
                        ctx.beginPath();
                        ctx.roundRect(x, y, w, size * 1.6, size * 0.8);
                        ctx.fill();
                        ctx.fillStyle = "#fff";
                        ctx.textAlign = "left";
                        ctx.fillText(label, x + size * 0.6, y + size * 1.12, w - size);
                      });
                      setMarkInput("");
                    }}
                    className="shrink-0 rounded-full px-4 font-black text-white"
                    style={{ background: "var(--accent)" }}>
                    加标记
                  </button>
                </div>
              )}
              {tool === "调节" && cur && (
                <div className="mt-3 space-y-2 rounded-[20px] bg-white/5 p-4">
                  {(([["brightness", "亮度"], ["contrast", "对比"], ["saturate", "饱和"]] as const)).map(([k, label]) => (
                    <label key={k} className="flex items-center gap-3 font-bold">
                      <span className="w-10 shrink-0">{label}</span>
                      <input type="range" min={50} max={150} value={adjust[k]}
                        aria-label={label}
                        onChange={(e) => setAdjust({ ...adjust, [k]: Number(e.target.value) })}
                        className="min-w-0 flex-1" />
                      <span className="w-10 shrink-0 text-right text-white/60">{adjust[k]}</span>
                    </label>
                  ))}
                  <div className="flex gap-2 pt-1">
                    <button type="button" aria-label="应用调节"
                      onClick={() => {
                        void applyEdit((ctx, img) => {
                          ctx.filter = `brightness(${adjust.brightness}%) contrast(${adjust.contrast}%) saturate(${adjust.saturate}%)`;
                          ctx.drawImage(img, 0, 0);
                          ctx.filter = "none";
                        });
                        setAdjust({ brightness: 100, contrast: 100, saturate: 100 });
                      }}
                      className="flex-1 rounded-full py-2.5 font-black text-white"
                      style={{ background: "var(--accent)" }}>
                      应用调节
                    </button>
                    <button type="button" aria-label="重置调节"
                      onClick={() => setAdjust({ brightness: 100, contrast: 100, saturate: 100 })}
                      className={darkBtn}>
                      重置
                    </button>
                  </div>
                </div>
              )}
            </div>
            <div className="flex items-end gap-1 overflow-x-auto py-4">
              {toolBtn("滤镜", "◎")}
              {toolBtn("文字", "T")}
              {toolBtn("贴纸", "☺")}
              {toolBtn("裁切", "⧉")}
              {toolBtn("消除", "⌫")}
              {toolBtn("标记", "⚑")}
              {toolBtn("调节", "≡")}
              <button type="button" aria-label="下一步，去发布页"
                onClick={() => { setError(""); setTool(null); setEraseMode(false); setStep(3); }}
                className="ml-auto shrink-0 rounded-full px-7 py-3 text-lg font-black text-white"
                style={{ background: "var(--accent)" }}>
                下一步
              </button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="mt-4 flex-1">
              <div className="flex gap-2 overflow-x-auto pb-1">
                {photos.map((ph, i) => (
                  <span key={i} className="relative shrink-0">
                    <img src={ph.preview} alt={`待发布的照片 ${i + 1}`}
                      className="h-24 w-24 rounded-2xl object-cover" />
                    <button type="button" aria-label={`移除第 ${i + 1} 张照片`}
                      onClick={() => setPhotos(photos.filter((_, j) => j !== i))}
                      className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-xs font-black">
                      ✕
                    </button>
                  </span>
                ))}
                {photos.length < 9 && (
                  <button type="button" aria-label="加照片" onClick={() => fileRef.current?.click()}
                    className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-white/5 text-4xl font-light text-white/70">
                    ＋
                  </button>
                )}
              </div>
              <label className="sr-only" htmlFor="work-title">添加标题</label>
              <input id="work-title" value={title} onChange={(e) => setTitle(e.target.value)}
                placeholder="添加标题"
                className="mt-5 w-full bg-transparent text-[22px] font-black text-white outline-none placeholder:text-white/35" />
              <label className="sr-only" htmlFor="work-body">添加正文</label>
              <textarea id="work-body" {...FIELDS.createPost.text} value={body}
                onChange={(e) => setBody(e.target.value)} rows={4}
                placeholder="添加正文：地点、怎么走、要注意什么…"
                className="mt-3 w-full resize-none bg-transparent text-base leading-relaxed text-white outline-none placeholder:text-white/35" />
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" aria-expanded={panel === "topic"} aria-label="话题"
                  onClick={() => setPanel(panel === "topic" ? null : "topic")} className={darkBtn}>
                  # 话题
                </button>
                <button type="button" aria-expanded={panel === "at"} aria-label="@用户"
                  onClick={() => setPanel(panel === "at" ? null : "at")} className={darkBtn}>
                  @ 用户
                </button>
                <button type="button" aria-expanded={panel === "vote"} aria-label="投票"
                  onClick={() => setPanel(panel === "vote" ? null : "vote")} className={darkBtn}>
                  投票
                </button>
                {music && <span className="rounded-full bg-white/10 px-4 py-2 font-bold">♪ {music}</span>}
              </div>
              {panel === "topic" && (
                <div className="mt-3 flex gap-2">
                  <input aria-label="话题名" value={topicInput}
                    onChange={(e) => setTopicInput(e.target.value)}
                    placeholder="比如：纽约爬山"
                    className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-2.5 font-bold text-white outline-none placeholder:text-white/40" />
                  <button type="button" aria-label="加上话题"
                    onClick={() => {
                      const t = topicInput.trim().replace(/^#/, "");
                      if (t) appendBody(`#${t}`);
                      setTopicInput("");
                      setPanel(null);
                    }}
                    className="shrink-0 rounded-full px-4 font-black text-white"
                    style={{ background: "var(--accent)" }}>
                    加上
                  </button>
                </div>
              )}
              {panel === "at" && (
                <div className="mt-3 flex max-h-44 flex-wrap gap-2 overflow-y-auto" role="group" aria-label="选要@的搭子">
                  {people.slice(0, 30).map((p) => (
                    <button key={p.id} type="button" aria-label={`@${p.name}`}
                      onClick={() => { appendBody(`@${p.name}`); setPanel(null); }}
                      className={darkBtn}>
                      @{p.name}
                    </button>
                  ))}
                  {people.length === 0 && <p className="font-bold text-white/50">还没有搭子可以@</p>}
                </div>
              )}
              {panel === "vote" && (
                <div className="mt-3 space-y-2">
                  <input aria-label="投票选项一" value={voteA}
                    onChange={(e) => setVoteA(e.target.value)} placeholder="选项一，比如：周六去"
                    className="w-full rounded-full bg-white/10 px-4 py-2.5 font-bold text-white outline-none placeholder:text-white/40" />
                  <input aria-label="投票选项二" value={voteB}
                    onChange={(e) => setVoteB(e.target.value)} placeholder="选项二，比如：周日去"
                    className="w-full rounded-full bg-white/10 px-4 py-2.5 font-bold text-white outline-none placeholder:text-white/40" />
                  <button type="button" aria-label="加上投票"
                    onClick={() => {
                      if (voteA.trim() && voteB.trim()) {
                        appendBody(`🗳️ 投票：${voteA.trim()} / ${voteB.trim()}（评论里选）`);
                      }
                      setVoteA(""); setVoteB("");
                      setPanel(null);
                    }}
                    className="rounded-full px-5 py-2.5 font-black text-white"
                    style={{ background: "var(--accent)" }}>
                    加上投票
                  </button>
                </div>
              )}
              <div className="mt-4">
                <label className="flex items-center gap-2 border-b border-white/10 py-4">
                  <span aria-hidden>📍</span>
                  <span className="font-black">标记地点</span>
                  <input aria-label="标记地点" {...FIELDS.createPost.place} value={place}
                    onChange={(e) => setPlace(e.target.value)}
                    placeholder="比如：熊山州立公园, NY"
                    className="min-w-0 flex-1 bg-transparent text-right font-bold text-white outline-none placeholder:text-white/35" />
                </label>
                <button type="button" aria-expanded={catOpen}
                  aria-label={catOpen ? "收起分类" : `分类，当前 ${category}，点开选`}
                  onClick={() => setCatOpen(!catOpen)} className={rowCls}>
                  <span className="font-black">🧭 分类</span>
                  <span className="font-bold text-white/60">{category} {catOpen ? "▴" : "›"}</span>
                </button>
                {catOpen && (
                  <div className="py-3">
                    <Chips options={POST_CATEGORIES} value={[category]}
                      onToggle={(v) => { setCategory(v[0] ?? "登山"); setCatOpen(false); }}
                      multi={false} />
                  </div>
                )}
                <div className="border-b border-white/10 py-4">
                  <p className="font-black">⭐ 指数</p>
                  <div className="mt-2 space-y-1.5">
                    {(([["scenery", "风景指数"], ["fitness", "体力指数"], ["adventure", "探险指数"], ["danger", "危险系数"]] as const)).map(([k, label]) => (
                      <div key={k} className="flex items-center justify-between">
                        <span className="font-bold text-white/80">{label}</span>
                        <span className="flex gap-1" role="group" aria-label={`${label}评分`}>
                          {[1, 2, 3, 4, 5].map((n) => (
                            <button key={n} type="button" aria-label={`${label} ${n} 星`}
                              aria-pressed={ratings[k] === n}
                              onClick={() => setRatings({ ...ratings, [k]: ratings[k] === n ? 0 : n })}
                              className="text-2xl leading-none"
                              style={{ color: ratings[k] >= n ? "#F59E0B" : "rgba(255,255,255,.25)" }}>
                              ★
                            </button>
                          ))}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <button type="button" aria-expanded={visOpen}
                  aria-label={visOpen ? "收起可见范围" : `可见范围，当前${visibility}，点开选`}
                  onClick={() => setVisOpen(!visOpen)} className={rowCls}>
                  <span className="font-black">🔓 {visibility === "公开" ? "公开可见" : visibility}</span>
                  <span aria-hidden className="text-white/50">{visOpen ? "▴" : "›"}</span>
                </button>
                {visOpen && (
                  <div className="flex flex-wrap gap-2 py-3" role="group" aria-label="可见范围">
                    {(["公开", "仅朋友可见", "仅自己可见"] as const).map((v) => (
                      <button key={v} type="button" aria-pressed={visibility === v}
                        aria-label={v === "公开" ? "公开可见" : v}
                        onClick={() => { setVisibility(v); setVisOpen(false); }}
                        className="rounded-full px-4 py-2 font-bold"
                        style={visibility === v
                          ? { background: "var(--accent)", color: "#fff" }
                          : { background: "rgba(255,255,255,.1)", color: "#fff" }}>
                        {v === "公开" ? "公开可见" : v}
                      </button>
                    ))}
                  </div>
                )}
                <button type="button" aria-expanded={advOpen}
                  aria-label={advOpen ? "收起高级选项" : "高级选项"}
                  onClick={() => setAdvOpen(!advOpen)} className={rowCls}>
                  <span className="font-black">⚙️ 高级选项</span>
                  <span aria-hidden className="text-white/50">{advOpen ? "▴" : "›"}</span>
                </button>
                {advOpen && (
                  <div className="space-y-3 py-3">
                    <label className="flex items-center justify-between font-bold">
                      置顶这篇作品
                      <input type="checkbox" checked={pinned} aria-label="置顶这篇作品"
                        onChange={(e) => setPinned(e.target.checked)}
                        className="h-6 w-6 accent-[#ff4d6d]" />
                    </label>
                    <button type="button" aria-label="存草稿" onClick={saveDraft} className={darkBtn}>
                      存草稿（标题、正文、地点、分类）
                    </button>
                  </div>
                )}
              </div>
            </div>
            <div className="py-5">
              <button type="button" disabled={create.isPending} aria-label="发作品"
                onClick={publish}
                className="w-full rounded-full py-4 text-lg font-black text-white disabled:opacity-60"
                style={{ background: "var(--accent)" }}>
                {create.isPending ? "发布中…" : "发作品"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// 探索点开后的一层全屏竖滑流：帖子 / 路线 / 地点混在一条流里，
// 上下滑到下一条（像抖音），不再是底部弹窗套卡片的两层。
type ExploreFeedItem =
  | { key: string; post: Post }
  | { key: string; guide: RouteGuide }
  | { key: string; spot: NySpot };
const feedKeyOfPost = (post: Post) => `post:${post.id}`;
const feedKeyOfGuide = (guide: RouteGuide) => `guide:${guide.key}`;
const feedKeyOfSpot = (spot: NySpot) => `spot:${spot.kind}\n${spot.name}`;

function ShareFeed({ state, composeRequest, onComposeConsumed }: {
  state: State;
  composeRequest?: number;
  onComposeConsumed?: () => void;
}) {
  const me = state.me;
  const invalidate = useInvalidate();
  const [composing, setComposing] = useState(!!composeRequest);
  useEffect(() => {
    if (composeRequest) {
      setComposing(true);
      onComposeConsumed?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [composeRequest]);
  const [filter, setFilter] = useState("全部");
  // 探索列表（第一级）卡片上直接点赞/评论/收藏/转发，点路线直接进开始页（第三级），没有中间卡片层
  const [commentGuideKey, setCommentGuideKey] = useState<string | null>(null);
  // 点任何一条都进一层全屏竖滑流，从点的那条开始，上下滑到下一条；
  // 步道导航（地图+记录轨迹）从流里点「步道导航」再打开
  const [feed, setFeed] = useState<{ keys: string[]; index: number } | null>(null);
  const [navGuide, setNavGuide] = useState<RouteGuide | null>(null);
  const openFeed = (keys: string[], key: string) => {
    const deduped = [...new Set(keys)];
    setFeed({ keys: deduped, index: Math.max(0, deduped.indexOf(key)) });
  };
  // 探索大图卡片：搜索、排序、一次显示多少张（往下拉加载更多）
  const [cardQuery, setCardQuery] = useState("");
  const [cardSort, setCardSort] = useState("推荐");
  const [cardVisible, setCardVisible] = useState(20);
  // 探索只按州分：州那一栏里面就是州，州底下不挂城市。默认纽约
  const [exploreState, setExploreState] = useState("NY");
  const [exploreLocOpen, setExploreLocOpen] = useState(false);
  // 州字母滚桶：透明滚轮，滚到哪州就选哪州（第一项是「全部」）
  const stateWheelRef = useRef<HTMLDivElement | null>(null);
  const stateWheelTimer = useRef<number | undefined>(undefined);
  const stateWheelOptions = ["全部", ...US_STATES.map((st) => st.abbr).sort()];
  useEffect(() => {
    if (!exploreLocOpen || !stateWheelRef.current) return;
    const idx = Math.max(0, stateWheelOptions.indexOf(exploreState));
    stateWheelRef.current.scrollTop = idx * 40;
    // 只在打开那一下定位，滚动选州时不回滚
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exploreLocOpen]);
  // 探索顶部三个：关注（关注的人发的作品）/ 发现（全部攻略）/
  // 位置页签：按实际位置显示所在城市（在纽约显示纽约、在尤宁显示尤宁），看附近攻略
  const [exploreTab, setExploreTab] = useState<"关注" | "发现" | "附近">("发现");
  const [myCoord, setMyCoord] = useState<{ lat: number; lng: number; label: string } | null>(null);
  // 附近的参考点：定位拿到的位置，没有就用资料里的城市
  const nearRef = myCoord ?? (me ? (() => {
    const c = cityCoord(me.city);
    return c ? { ...c, label: me.city } : null;
  })() : null);
  useEffect(() => { locateNearby(); }, []);
  const locateNearby = () => {
    const cities: [string, string, number, number][] = [
      ["纽约", "NY", 40.7128, -74.006], ["史丹顿岛", "NY", 40.5795, -74.1502],
      ["布鲁克林", "NY", 40.6782, -73.9442], ["皇后区", "NY", 40.7282, -73.7949],
      ["长岛", "NY", 40.7891, -73.135], ["尤宁", "NJ", 40.6976, -74.2632],
      ["泽西市", "NJ", 40.7178, -74.0431], ["纽瓦克", "NJ", 40.7357, -74.1724],
      ["波士顿", "MA", 42.3601, -71.0589], ["费城", "PA", 39.9526, -75.1652],
      ["华盛顿", "DC", 38.9072, -77.0369], ["亚特兰大", "GA", 33.749, -84.388],
      ["迈阿密", "FL", 25.7617, -80.1918], ["奥兰多", "FL", 28.5383, -81.3792],
      ["夏洛特", "NC", 35.2271, -80.8431], ["纳什维尔", "TN", 36.1627, -86.7816],
      ["芝加哥", "IL", 41.8781, -87.6298], ["休斯敦", "TX", 29.7604, -95.3698],
      ["达拉斯", "TX", 32.7767, -96.797], ["奥斯汀", "TX", 30.2672, -97.7431],
      ["丹佛", "CO", 39.7392, -104.9903], ["菲尼克斯", "AZ", 33.4484, -112.074],
      ["拉斯维加斯", "NV", 36.1699, -115.1398], ["洛杉矶", "CA", 34.0522, -118.2437],
      ["圣地亚哥", "CA", 32.7157, -117.1611], ["旧金山", "CA", 37.7749, -122.4194],
      ["西雅图", "WA", 47.6062, -122.3321], ["波特兰", "OR", 45.5152, -122.6784],
      ["盐湖城", "UT", 40.7608, -111.891], ["明尼阿波利斯", "MN", 44.9778, -93.265],
      ["底特律", "MI", 42.3314, -83.0458], ["檀香山", "HI", 21.3099, -157.8581],
      ["安克雷奇", "AK", 61.2181, -149.9003],
    ];
    const apply = (lat: number, lng: number) => {
      let best = cities[0]!; let bestD = Infinity;
      for (const c of cities) {
        const d = (c[2] - lat) ** 2 + (c[3] - lng) ** 2;
        if (d < bestD) { bestD = d; best = c; }
      }
      setExploreState(best[1]);
      setMyCoord({ lat, lng, label: best[0] });
    };
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => apply(pos.coords.latitude, pos.coords.longitude),
        () => { /* 定位没拿到就保持当前州 */ },
        { timeout: 8000, maximumAge: 600000 },
      );
    }
  };
  const [exploreSearchOpen, setExploreSearchOpen] = useState(false);
  useEffect(() => { setCardVisible(20); }, [filter, cardQuery, cardSort, exploreState]);
  const likeGuide = useMutation({
    mutationFn: (guideKey: string) => api.toggleGuideLike({ guideKey }),
    onSuccess: invalidate,
  });
  if (!me) return null;
  const peopleById = new Map<string, Profile>();
  peopleById.set(me.id, me);
  for (const p of state.people) peopleById.set(p.id, p);

  const guideScore = (g: RouteGuide) =>
    g.ratings && g.ratings.length
      ? g.ratings.reduce((sum, r) => sum + r.value, 0) / g.ratings.length
      : 0;
  // 路线 Top 50：经典路线下面，路线按评分排名前50
  const visibleGuides = ROUTE_GUIDES.filter(
    (g) => filter === "全部" || g.categories.includes(filter),
  )
    .slice()
    .sort((a, b) => guideScore(b) - guideScore(a))
    .slice(0, 50);


// 以纽约为中心按开车距离排：直线距离估算车程，卡片小字标约几小时
function byDriveFromNyc(items: NySpot[]): NySpot[] {
  const nyc = { lat: 40.75, lng: -73.99 };
  const km = (sp: NySpot) => {
    const dLat = (sp.lat - nyc.lat) * 111;
    const dLng = (sp.lng - nyc.lng) * 85;
    return Math.sqrt(dLat * dLat + dLng * dLng);
  };
  return [...items]
    .sort((a, b) => km(a) - km(b))
    .map((sp) => {
      const h = km(sp) / 75;
      const label = h < 1 ? "纽约出发约1小时内" : `纽约出发约${Math.round(h)}小时`;
      return sp.en.includes("纽约出发") ? sp : { ...sp, en: `${sp.en} · ${label}` };
    });
}
  // 探索改成大图卡片一个一个往下拉：大图，下面名字、地点、评分、难度、距离、时间
  const climbSpots = ["熊山州立公园", "哈里曼州立公园", "⛰️ Reeves Meadow 游客中心爬山路线", "⛰️ Elk Pen 停车场爬山路线", "⛰️ Slide Mountain 登山环线", "Minnewaska 州立公园", "Sterling Forest 州立公园",
    "Hudson Highlands 州立公园", "Storm King 州立公园", "Schunnemunk 州立公园",
    "Hook Mountain 州立公园", "Tallman Mountain 州立公园", "Ringwood 州立公园",
    "Fahnestock 州立公园",
    "森林公园 Forest Park", "因伍德山公园", "范科特兰公园", "佩勒姆湾公园",
    "小巷池塘公园 Alley Pond", "特赖恩堡公园 Fort Tryon",
    "展望公园", "🌲 Blydenburgh County Park", "🌲 Staten Island Greenbelt", "🌲 Ward Pound Ridge Reservation", "🌲 Rockefeller State Park Preserve", "🌲 Teatown Lake Reservation", "🌲 Mianus River Gorge Preserve", "🌲 Blue Mountain Reservation", "🌲 Cranberry Lake Preserve", "🌲 Connetquot River State Park Preserve", "Caumsett State Historic Park Preserve", "Sunken Meadow 州立公园", "🌲 Caleb Smith State Park Preserve", "🌲 Ramapo Mountain State Forest", "🌲 Norvin Green State Forest", "🌲 Wawayanda State Park", "🌲 High Point State Park", "🌲 Stokes State Forest", "🌲 Worthington State Forest", "🌲 Cheesequake State Park", "🥾 South Mountain 瀑布步道", "🌲 Eagle Rock Reservation", "🌲 Watchung Reservation", "🌲 Great Swamp National Wildlife Refuge", "🌲 Pyramid Mountain Natural Historic Area", "🌲 Tourne County Park", "🌲 Hacklebarney State Park", "🌲 Allamuchy Mountain State Park", "🌲 Kittatinny Valley State Park"]
    .map((n) => NY_SPOTS.find((sp) => sp.name === n))
    .filter((sp): sp is NySpot => !!sp)
    .concat(NY_SPOTS.filter((sp) => sp.kind === "经典路线" || sp.kind === "全美经典路线"));
  const spotsOfKind = (kind: string) => NY_SPOTS.filter((sp) => sp.kind === kind);
  const spotsForFilter: Record<string, NySpot[]> = {
    徒步: spotsOfKind("徒步"),
    爬山: climbSpots,
    滑雪: byDriveFromNyc(spotsOfKind("滑雪")),
    骑行: spotsOfKind("骑行"),
    越野: spotsOfKind("越野"),
    露营: byDriveFromNyc(spotsOfKind("露营")),
    攀岩: spotsOfKind("攀岩馆"),
    羽毛球: spotsOfKind("羽毛球"),
    钓鱼: spotsOfKind("钓鱼"),
    皮筏艇: spotsOfKind("皮筏艇"),
    自驾游: spotsOfKind("自驾游"),
  };
  const allSectionSpots = (() => {
    const seen = new Set<string>();
    const out: NySpot[] = [];
    for (const list of [spotsForFilter["徒步"], spotsForFilter["登山"], spotsForFilter["滑雪"],
      spotsForFilter["骑行"], spotsForFilter["越野"], spotsForFilter["露营"], spotsForFilter["攀岩"],
      spotsForFilter["羽毛球"], spotsForFilter["钓鱼"], spotsForFilter["皮筏艇"]]) {
      for (const sp of list ?? []) {
        const k = `${sp.kind}-${sp.name}`;
        if (!seen.has(k)) { seen.add(k); out.push(sp); }
      }
    }
    return out;
  })();
  type ExploreCard =
    | { type: "guide"; guide: RouteGuide; score: number; lat: number; lng: number }
    | { type: "spot"; spot: NySpot; score: number; lat: number; lng: number };
  const spotScore = (sp: NySpot) => {
    const rows = state.spotReviews.filter((r) => r.spotKey === sp.name);
    return rows.length ? rows.reduce((a, r) => a + r.stars, 0) / rows.length : 0;
  };
  const cardKw = cardQuery.trim().toLowerCase();
  const exploreCards: ExploreCard[] = [
    ...visibleGuides.map((guide): ExploreCard => ({
      type: "guide", guide, score: guideScore(guide), lat: guide.lat, lng: guide.lng,
    })),
    ...(filter === "全部" ? allSectionSpots : spotsForFilter[filter] ?? [])
      .map((spot): ExploreCard => ({
        type: "spot", spot, score: spotScore(spot), lat: spot.lat, lng: spot.lng,
      })),
  ].filter((card) => {
    if (!cardKw) return true;
    const hay = card.type === "guide"
      ? `${card.guide.title} ${card.guide.meetName} ${card.guide.meetPlace}`
      : `${card.spot.name} ${card.spot.en} ${card.spot.borough} ${card.spot.kind}`;
    return hay.toLowerCase().includes(cardKw);
  });
  if (cardSort === "评分") exploreCards.sort((a, b) => b.score - a.score);
  else if (cardSort === "离纽约近") {
    const nyc = { lat: 40.75, lng: -73.99 };
    const d = (c: ExploreCard) => (c.lat - nyc.lat) ** 2 + (c.lng - nyc.lng) ** 2;
    exploreCards.sort((a, b) => d(a) - d(b));
  }
  // 每张卡属于哪个州、哪个城市：地点看 borough（区域/城市/州名），路线看集合地址里的州缩写
  const REGION_STATE: Record<string, string> = {
    纽约上州: "NY", 长岛: "NY", 曼哈顿: "NY", 皇后区: "NY", 布鲁克林: "NY", Catskills: "NY",
    史泰登岛: "NY", 史丹顿岛: "NY", 布朗克斯: "NY", 纽约州: "NY", 纽约: "NY",
    "Hudson Valley": "NY", Westchester: "NY",
    新泽西: "NJ", 宾州: "PA", 宾夕法尼亚: "PA",
    加州: "CA", 湾区: "CA", 洛杉矶: "CA", 美国加州: "CA",
    犹他: "UT", 科罗拉多: "CO", 亚利桑那: "AZ", 康州: "CT", 康涅狄格: "CT", Stamford: "CT",
    佛蒙特: "VT", 缅因: "ME", 西弗吉尼亚: "WV", 怀俄明: "WY", 华盛顿: "WA", 华盛顿州: "WA",
    田纳西: "TN", 新罕布什尔: "NH", 蒙大拿: "MT", 俄勒冈: "OR", 弗吉尼亚: "VA",
    夏威夷: "HI", 美国夏威夷考艾岛: "HI", 北卡: "NC", 北卡罗来纳: "NC", 阿拉斯加: "AK",
    密歇根: "MI", 佐治亚: "GA", 麻州: "MA", 马萨诸塞: "MA", 爱达荷: "ID", 德州: "TX",
    新墨西哥: "NM", 南达科他: "SD", 俄亥俄: "OH", 威斯康星: "WI", 明尼苏达: "MN",
    肯塔基: "KY", 佛罗里达: "FL", 佛州: "FL", 阿肯色: "AR", 密苏里: "MO", 内华达: "NV",
    伊利诺伊: "IL", 马里兰: "MD", 密西西比: "MS", 路易斯安那: "LA", 俄克拉荷马: "OK",
    北达科他: "ND", 南卡: "SC", 南卡罗来纳: "SC", 阿拉巴马: "AL", 特拉华: "DE",
    印第安纳: "IN", 艾奥瓦: "IA", 堪萨斯: "KS", 内布拉斯加: "NE", 罗得岛: "RI",
  };
  const STATE_LEVEL = new Set(["新泽西", "宾州", "宾夕法尼亚", "加州", "犹他", "科罗拉多", "亚利桑那",
    "康州", "佛蒙特", "缅因", "西弗吉尼亚", "怀俄明", "华盛顿", "田纳西", "新罕布什尔", "蒙大拿",
    "俄勒冈", "弗吉尼亚", "夏威夷", "北卡", "阿拉斯加", "密歇根", "佐治亚", "麻州", "马萨诸塞",
    "爱达荷", "德州", "新墨西哥", "南达科他", "俄亥俄", "威斯康星", "明尼苏达", "肯塔基",
    "佛罗里达", "佛州", "阿肯色", "密苏里", "内华达", "伊利诺伊", "纽约州"]);
  const spotPlace = (sp: NySpot): { states: string[]; city: string } => {
    const b = sp.borough.trim();
    const comma = b.match(/^(.+?),\s*([A-Z]{2})$/);
    if (comma?.[1] && comma[2] && US_STATES.some((x) => x.abbr === comma[2])) {
      return { states: [comma[2]], city: comma[1].trim() };
    }
    const tail = b.match(/\s([A-Z]{2})$/);
    if (tail?.[1] && US_STATES.some((x) => x.abbr === tail[1])) {
      return { states: [tail[1]], city: "全州" };
    }
    const states = [...new Set(b.split("/").map((t) => REGION_STATE[t.trim()]).filter((x): x is string => !!x))];
    return { states, city: STATE_LEVEL.has(b) ? "全州" : b };
  };
  const guidePlace = (g: RouteGuide): { states: string[]; city: string } => {
    const parts = g.meetPlace.split(",").map((x) => x.trim());
    for (let i = parts.length - 1; i >= 0; i--) {
      const m = (parts[i] ?? "").match(/^([A-Z]{2})(\s|（|$)/);
      if (m?.[1] && US_STATES.some((x) => x.abbr === m[1])) {
        return { states: [m[1]], city: parts[i - 1] || "全州" };
      }
    }
    return { states: [], city: "全州" };
  };
  const cardPlace = (card: ExploreCard) =>
    card.type === "guide" ? guidePlace(card.guide) : spotPlace(card.spot);
  // 各州的条数按探索全部内容算，换分类时标不乱跳
  const basePlaces = [
    ...ROUTE_GUIDES.map(guidePlace),
    ...allSectionSpots.map(spotPlace),
  ];
  const stateCount = (abbr: string) => basePlaces.filter((x) => x.states.includes(abbr)).length;
  const exploreStateInfo = US_STATES.find((x) => x.abbr === exploreState);
  const placeCards = exploreCards.filter((card) => {
    if (exploreTab === "附近" || exploreState === "全部") return true;
    return cardPlace(card).states.includes(exploreState);
  });
  if (exploreTab === "附近" && nearRef) {
    placeCards.sort((a, b) => distanceKm(nearRef, a) - distanceKm(nearRef, b));
  }
  const shownCards = placeCards.slice(0, cardVisible);
  const coverOfSpot = (sp: NySpot) => SPOT_COVER[sp.name] ?? PARK_COVER[sp.name] ?? SPOT_PHOTO[sp.name];

  // 攻略头条：每一项活动（每个分类）、每个州都有自己的头条。
  // 第一个是该州该分类评分最高的，第二个是最新的。
  // 攻略属于哪个州看地点：州缩写/州名/区域名；没写州的旧攻略算纽约。
  const postStateAbbr = (post: Post): string => {
    const place = post.place.trim();
    const abbr = place.match(/(?:^|[\s,，])(AL|AK|AZ|AR|CA|CO|CT|DE|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY|DC)(?:$|[\s,，）)])/);
    if (abbr?.[1]) return abbr[1];
    for (const [region, st] of Object.entries(REGION_STATE)) {
      if (place.includes(region)) return st;
    }
    for (const st of US_STATES) {
      if (place.includes(st.name)) return st.abbr;
    }
    const EN_STATE: Record<string, string> = {
      Alabama: "AL", Alaska: "AK", Arizona: "AZ", Arkansas: "AR", California: "CA",
      Colorado: "CO", Connecticut: "CT", Delaware: "DE", Florida: "FL", Georgia: "GA",
      Hawaii: "HI", Idaho: "ID", Illinois: "IL", Indiana: "IN", Iowa: "IA", Kansas: "KS",
      Kentucky: "KY", Louisiana: "LA", Maine: "ME", Maryland: "MD", Massachusetts: "MA",
      Michigan: "MI", Minnesota: "MN", Mississippi: "MS", Missouri: "MO", Montana: "MT",
      Nebraska: "NE", Nevada: "NV", "New Hampshire": "NH", "New Jersey": "NJ",
      "New Mexico": "NM", "New York": "NY", "North Carolina": "NC", "North Dakota": "ND",
      Ohio: "OH", Oklahoma: "OK", Oregon: "OR", Pennsylvania: "PA", "Rhode Island": "RI",
      "South Carolina": "SC", "South Dakota": "SD", Tennessee: "TN", Texas: "TX",
      Utah: "UT", Vermont: "VT", Virginia: "VA", Washington: "WA", "West Virginia": "WV",
      Wisconsin: "WI", Wyoming: "WY",
    };
    for (const [en, abbr] of Object.entries(EN_STATE)) {
      if (new RegExp(`\\b${en}\\b`, "i").test(place)) return abbr;
    }
    return "NY";
  };
  const postScore = (post: Post) =>
    post.sceneryRating + post.fitnessRating + post.adventureRating;
  const byNewest = (a: Post, b: Post) =>
    (Date.parse(b.createdAt) - Date.parse(a.createdAt)) || (b.id - a.id);
  const visiblePosts = state.posts.filter(
    (post) => post.category !== "朋友圈" && post.category !== "作品"
      && (filter === "全部" || postSport(post) === filter),
  ).slice().sort(byNewest);
  // 附近：按离我多远排（地点认得出坐标的算距离，认不出的同州靠前、远的靠后）
  const postDistance = (post: Post): number => {
    if (!nearRef) return 0;
    const coord = coordForPlaceText(`${post.place} ${post.text.split("\n")[0] ?? ""}`);
    if (coord) return distanceKm(nearRef, coord);
    return postStateAbbr(post) === exploreState ? 500 : 5000;
  };
  const nearbyPosts = exploreTab === "附近"
    ? [...visiblePosts].sort((a, b) => postDistance(a) - postDistance(b) || byNewest(a, b))
    : visiblePosts;
  // 头条顺序：分类按探索分类排的顺序，每类先最高分、再最新（同一篇不重复）
  const headlineCats = filter === "全部"
    ? ["登山", "滑雪", "越野", "骑行",
        ...POST_CATEGORIES.filter((c) => !["登山", "滑雪", "越野", "骑行"].includes(c)),
        ...[...new Set(visiblePosts.map((post) => postSport(post)))]
          .filter((c) => !POST_CATEGORIES.includes(c))]
    : [filter];
  // 头条条目：用户攻略优先；某个州/某个运动还没有用户攻略时，
  // 用该州该运动已有的路线攻略和地点补上最高分 + 最新，
  // 这样每个州、每个运动项目都有攻略最高头条和攻略最新头条，
  // 不再只有纽约州有。最新 = 后加入的那条（名单顺序靠后）。
  type HeadlineEntry = {
    kind: "最高分" | "最新"; cat: string; score: number;
    post?: Post; guide?: RouteGuide; spot?: NySpot;
  };
  const headlineEntries: HeadlineEntry[] = [];
  const builtinPool = (cat: string): HeadlineEntry[] => {
    const inState = (states: string[]) =>
      exploreState === "全部" || states.includes(exploreState);
    const guides = ROUTE_GUIDES
      .filter((g) => g.categories.map(normalizeCat).includes(cat) && inState(guidePlace(g).states))
      .map((guide): HeadlineEntry => ({ kind: "最新", cat, score: guideScore(guide), guide }));
    const spotList = spotsForFilter[cat] ?? NY_SPOTS.filter((sp) =>
      sp.kind === cat || (cat === "攀岩" && sp.kind === "攀岩馆"));
    const spots = spotList
      .filter((sp) => inState(spotPlace(sp).states))
      .map((spot): HeadlineEntry => ({ kind: "最新", cat, score: spotScore(spot), spot }));
    return [...guides, ...spots];
  };
  const pushHeadlinePair = (_cat: string, entries: HeadlineEntry[], scoreOf: (e: HeadlineEntry) => number) => {
    if (entries.length === 0) return;
    const top = [...entries].sort((a, b) => scoreOf(b) - scoreOf(a))[0];
    if (!top) return;
    headlineEntries.push({ ...top, kind: "最高分" });
    const newest = [...entries].reverse().find((e) =>
      e !== top && !(e.post && top.post && e.post.id === top.post.id)
      && !(e.guide && top.guide && e.guide.key === top.guide.key)
      && !(e.spot && top.spot && e.spot.name === top.spot.name && e.spot.kind === top.spot.kind));
    if (newest) headlineEntries.push({ ...newest, kind: "最新" });
  };
  const hasPostHeadline = visiblePosts.length > 0;
  let fallbackCats = 0;
  for (const cat of headlineCats) {
    const inCat = visiblePosts.filter((post) => postSport(post) === cat
      && (exploreState === "全部" || postStateAbbr(post) === exploreState));
    if (inCat.length > 0) {
      // 用户攻略：最高分第一、最新第二（visiblePosts 已按最新排）
      const entries = inCat.map((post): HeadlineEntry => ({
        kind: "最新", cat, score: postScore(post), post,
      }));
      const top = [...entries].sort((a, b) =>
        (b.score - a.score)
        || ((b.post?.likeCount ?? 0) - (a.post?.likeCount ?? 0))
        || (a.post && b.post ? byNewest(a.post, b.post) : 0))[0];
      if (!top) continue;
      headlineEntries.push({ ...top, kind: "最高分" });
      const newest = entries.find((e) => e.post?.id !== top.post?.id);
      if (newest) headlineEntries.push({ ...newest, kind: "最新" });
    } else if (filter !== "全部" || (!hasPostHeadline && fallbackCats < 4)) {
      // 选了具体运动、或这个州还没有任何用户攻略头条时，用内置内容补；
      // 全部视图最多补前四个运动，其余运动点进去看各自头条
      const before = headlineEntries.length;
      pushHeadlinePair(cat, builtinPool(cat), (e) => e.score);
      if (headlineEntries.length > before) fallbackCats += 1;
    }
  }
  // 纽约州攻略头条删掉：头条里不出现纽约州的，纽约攻略回到下面列表正常排
  const shownHeadlineEntries = headlineEntries.filter((h) => {
    const st = h.post ? postStateAbbr(h.post)
      : h.guide ? (guidePlace(h.guide).states[0] ?? "")
      : h.spot ? (spotPlace(h.spot).states[0] ?? "") : "";
    return st !== "NY";
  });
  const headlineIds = new Set(
    shownHeadlineEntries.flatMap((h) => (h.post ? [h.post.id] : [])),
  );
  const restPosts = (exploreTab === "附近" ? nearbyPosts : visiblePosts)
    .filter((post) => !headlineIds.has(post.id));
  // 全屏竖滑流的顺序跟屏幕上排的一样：头条 → 路线/地点 → 其余攻略，
  // 点哪条就从哪条开始，往上滑就是下一条
  const discoverFeedKeys = [
    ...(exploreState !== "NY"
      ? shownHeadlineEntries.map((h) => h.post ? feedKeyOfPost(h.post)
        : h.guide ? feedKeyOfGuide(h.guide)
        : h.spot ? feedKeyOfSpot(h.spot) : "")
      : []),
    ...placeCards.map((card) => card.type === "guide"
      ? feedKeyOfGuide(card.guide) : feedKeyOfSpot(card.spot)),
    ...restPosts.map(feedKeyOfPost),
  ].filter(Boolean);
  const resolveFeedItem = (key: string): ExploreFeedItem | null => {
    if (key.startsWith("post:")) {
      const post = state.posts.find((x) => x.id === Number(key.slice(5)));
      return post ? { key, post } : null;
    }
    if (key.startsWith("guide:")) {
      const guide = ROUTE_GUIDES.find((g) => g.key === key.slice(6));
      return guide ? { key, guide } : null;
    }
    if (key.startsWith("spot:")) {
      const [kind, name] = key.slice(5).split("\n");
      const spot = NY_SPOTS.find((sp) => sp.kind === kind && sp.name === name);
      return spot ? { key, spot } : null;
    }
    return null;
  };
  const feedItems = feed
    ? feed.keys.map(resolveFeedItem).filter((x): x is ExploreFeedItem => Boolean(x))
    : [];

  return (
    <div className="px-4 pb-28">
      {/* 探索顶部导航条：一排三个——关注 / 发现（选中下面红线）/ 附近，右边搜索；
          下面一排第一个是各州（在登山旁边，点开选各州），后面全部是运动横向滑 */}
      <div className="pt-4">
        <div className="relative flex items-center justify-center">
          <div className="flex items-center gap-5" role="tablist" aria-label="探索">
            {(["关注", "发现", "附近"] as const).map((t) => (
              <button key={t} type="button" role="tab" aria-selected={exploreTab === t}
                aria-label={t === "关注" ? "关注的人发的作品" : t === "附近" ? "附近的攻略，按实际位置" : "发现全部攻略"}
                onClick={() => {
                  setExploreTab(t);
                  if (t === "附近") locateNearby();
                }}
                className="relative pb-1.5 text-lg"
                style={{
                  fontWeight: exploreTab === t ? 900 : 700,
                  color: exploreTab === t ? "var(--text)" : "var(--dim)",
                }}>
                {t}
                {exploreTab === t && (
                  <span aria-hidden className="absolute inset-x-1 -bottom-0.5 h-[3px] rounded-full"
                    style={{ background: "var(--accent)" }} />
                )}
              </button>
            ))}
          </div>
          <button type="button" aria-label={exploreSearchOpen ? "收起搜索" : "搜索路线和地点"}
            aria-expanded={exploreSearchOpen}
            onClick={() => { setExploreSearchOpen(!exploreSearchOpen); if (exploreSearchOpen) setCardQuery(""); }}
            className="absolute right-0 flex h-10 w-10 items-center justify-center">
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden fill="none"
              stroke="var(--text)" strokeWidth="2.4" strokeLinecap="round">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="M15.5 15.5 L21 21" />
            </svg>
          </button>
        </div>
        {/* 各州固定不动，只有后面的运动（登山/越野/徒步…）左右拉动 */}
        <div className="mt-2 flex items-center gap-5 py-1">
          {/* 各州放在登山旁边：点开选州，括号里是当前看的州缩写字母（如 NY） */}
          <div className="relative shrink-0">
            <button type="button"
              aria-label={`选州，当前${exploreState === "全部" ? "全部州" : `${exploreStateInfo?.name ?? ""}州 ${exploreState}`}，点开滚动选州`}
              aria-haspopup="dialog" aria-expanded={exploreLocOpen}
              onClick={() => setExploreLocOpen(!exploreLocOpen)}
              className="whitespace-nowrap text-[15px] font-black tracking-wide"
              style={{ color: exploreLocOpen ? "var(--accent)" : "var(--text)" }}>
              {exploreState === "全部" ? "全部" : exploreState}
            </button>
            {exploreLocOpen && (
              <>
                <button type="button" aria-label="收起选州滚桶"
                  onClick={() => setExploreLocOpen(false)}
                  className="fixed inset-0 z-30 cursor-default bg-transparent" />
                <div role="dialog" aria-label="滚动选州"
                  className="absolute left-1/2 top-full z-40 mt-1 w-24 -translate-x-1/2 overflow-hidden rounded-3xl shadow-[0_16px_44px_rgba(0,0,0,.25)] backdrop-blur-xl"
                  style={{ background: "rgba(255,255,255,.55)" }}>
                  <div aria-hidden className="pointer-events-none absolute inset-x-2 top-1/2 z-10 h-10 -translate-y-1/2 rounded-full"
                    style={{ background: "rgba(255,77,109,.16)", border: "1.5px solid rgba(255,77,109,.45)" }} />
                  <div ref={stateWheelRef}
                    onScroll={(e) => {
                      const el = e.currentTarget;
                      window.clearTimeout(stateWheelTimer.current);
                      stateWheelTimer.current = window.setTimeout(() => {
                        const idx = Math.min(stateWheelOptions.length - 1,
                          Math.max(0, Math.round(el.scrollTop / 40)));
                        const next = stateWheelOptions[idx];
                        if (next && next !== exploreState) setExploreState(next);
                      }, 110);
                    }}
                    className="h-[200px] snap-y snap-mandatory overflow-y-auto py-[80px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    style={{
                      maskImage: "linear-gradient(to bottom, transparent, black 28%, black 72%, transparent)",
                      WebkitMaskImage: "linear-gradient(to bottom, transparent, black 28%, black 72%, transparent)",
                    }}>
                    {stateWheelOptions.map((abbr) => {
                      const active = exploreState === abbr;
                      return (
                        <button key={abbr} type="button" aria-pressed={active}
                          aria-label={abbr === "全部" ? "全部州" : `${US_STATES.find((st) => st.abbr === abbr)?.name ?? ""}州 ${abbr}`}
                          onClick={() => { setExploreState(abbr); setExploreLocOpen(false); }}
                          className="flex h-10 w-full snap-center items-center justify-center tracking-wide"
                          style={{
                            fontWeight: active ? 900 : 700,
                            fontSize: active ? 19 : 16,
                            color: active ? "var(--accent)" : "var(--dim)",
                          }}>
                          {abbr === "全部" ? "全部" : abbr}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
          <div data-hscroll role="group" aria-label="选运动"
            className="flex min-w-0 flex-1 items-center gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {POST_CATEGORIES.map((c) => (
            <button key={c} type="button" aria-pressed={filter === c}
              aria-label={filter === c ? `取消${c}筛选` : `只看${c}`}
              onClick={() => setFilter(filter === c ? "全部" : c)}
              className="shrink-0 whitespace-nowrap text-[15px]"
              style={{
                fontWeight: filter === c ? 900 : 600,
                color: filter === c ? "var(--text)" : "var(--dim)",
              }}>
              {c}
            </button>
          ))}
          </div>
        </div>
        {exploreSearchOpen && (
          <label className="mt-2.5 flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-3 shadow-sm">
            <span aria-hidden>🔍</span>
            <input value={cardQuery} onChange={(e) => setCardQuery(e.target.value)} autoFocus
              aria-label="搜索路线和地点" placeholder="搜索路线和地点"
              className="min-w-0 flex-1 bg-transparent font-bold text-[var(--text)] outline-none placeholder:text-[var(--dim)]" />
            {cardQuery && (
              <button type="button" aria-label="清空搜索" onClick={() => setCardQuery("")}
                className="shrink-0 font-black text-[var(--dim)]">✕</button>
            )}
          </label>
        )}
      </div>
      {exploreTab === "关注" ? (
        (() => {
          const followed = new Set([...state.friendKeys, ...state.pendingFriendKeys]);
          const followedPosts = state.posts
            .filter((post) => followed.has(post.authorKey)
              && post.category !== "朋友圈" && post.category !== "作品"
              && (filter === "全部" || postSport(post) === filter))
            .slice()
            .sort((a, b) => (Date.parse(b.createdAt) - Date.parse(a.createdAt)) || (b.id - a.id));
          return followedPosts.length > 0 ? (
            <div className="mt-4 grid grid-cols-2 items-start gap-3">
              {followedPosts.map((post) => (
                <PostCard key={post.id} post={post} compact author={peopleById.get(post.authorKey)} me={me} people={state.people}
                  onOpen={() => openFeed(followedPosts.map(feedKeyOfPost), feedKeyOfPost(post))} />
              ))}
            </div>
          ) : (
            <div className="mt-4 rounded-[var(--radius)] bg-[var(--surface)] p-8 text-center">
              <p className="text-5xl" aria-hidden>👀</p>
              <p className="mt-3 font-bold text-[var(--text)]">关注的人还没有发攻略</p>
              <p className="mt-1 text-sm text-[var(--dim)]">先去发现里看看攻略，关注几个搭子，这里就只看他们发的攻略</p>
            </div>
          );
        })()
      ) : (<>
      {/* 攻略头条开在路线卡片最顶部：每个分类、每个州都有头条，
          最高分和最新两个并排竖排两列；还没有就提示发布第一篇 */}
      {exploreState !== "NY" && (
      <section className="mt-4" aria-label={filter === "全部" ? "攻略头条" : `${filter}攻略头条`}>
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-base font-black text-[var(--text)]">
            📝 {exploreState === "全部" ? "" : `${exploreStateInfo?.name ?? ""}州 · `}
            {filter === "全部" ? "攻略头条" : `${filter}攻略头条`}
          </h3>
        </div>
        <div className="mt-2.5 grid grid-cols-2 items-start gap-3">
          {shownHeadlineEntries.length > 0 ? shownHeadlineEntries.map((h) => {
            const stateAbbr = h.post ? postStateAbbr(h.post)
              : h.guide ? (guidePlace(h.guide).states[0] ?? exploreState)
              : h.spot ? (spotPlace(h.spot).states[0] ?? exploreState) : exploreState;
            const cover = h.guide
              ? state.guidePhotos.find((g) => g.guideKey === h.guide?.key)?.imageUrl ?? GUIDE_COVER[h.guide.key]
              : h.spot ? coverOfSpot(h.spot) : undefined;
            const title = h.guide ? guideDisplayTitle(h.guide.title)
              : h.spot ? displaySpotName(h.spot.name) : "";
            return (
            <div key={`${h.kind}-${h.cat}-${h.post?.id ?? h.guide?.key ?? `${h.spot?.kind}-${h.spot?.name}`}`}>
              <p className="mb-1.5">
                <span className="inline-block max-w-full truncate rounded-full px-2 py-0.5 text-[11px] font-black text-white"
                  style={{ background: h.kind === "最高分" ? "#b45309" : "var(--accent)" }}>
                  {h.kind === "最高分" ? "🏆" : "🆕"} {stateAbbr} · {h.cat}{h.kind}头条
                </span>
              </p>
              {h.post ? (
                <PostCard post={h.post} compact
                  author={peopleById.get(h.post.authorKey)} me={me} people={state.people}
                  onOpen={() => h.post && openFeed(discoverFeedKeys, feedKeyOfPost(h.post))} />
              ) : (
                <button type="button"
                  aria-label={`${h.cat}${h.kind}头条：${title}`}
                  onClick={() => {
                    if (h.guide) openFeed(discoverFeedKeys, feedKeyOfGuide(h.guide));
                    else if (h.spot) openFeed(discoverFeedKeys, feedKeyOfSpot(h.spot));
                  }}
                  className="block w-full overflow-hidden rounded-[24px] bg-[var(--surface)] text-left shadow-md">
                  {cover ? (
                    <img src={cover} alt={`${title}照片`} loading="lazy"
                      className="aspect-[3/4] w-full object-cover" />
                  ) : (
                    <span className="flex aspect-[3/4] w-full items-center justify-center text-6xl" aria-hidden>
                      {h.spot ? spotEmoji(h.spot) : "⛰️"}
                    </span>
                  )}
                  <span className="block px-3 py-2.5">
                    <span className="block truncate text-base font-black leading-snug text-[var(--text)]">{title}</span>
                  </span>
                </button>
              )}
            </div>
            );
          }) : (
            <p className="col-span-2 flex w-full items-center rounded-[var(--radius)] bg-[var(--surface)] px-4 py-3.5 text-left text-sm font-bold text-[var(--dim)] shadow-sm">
              {exploreState === "全部" ? "" : `${exploreStateInfo?.name ?? ""}州`}
              {filter === "全部" ? "" : `·${filter}`}
              还没有攻略
            </p>
          )}
        </div>
      </section>
      )}

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="flex items-center gap-1.5 text-base font-black text-[var(--text)]">
          <button type="button" aria-label={exploreSearchOpen ? "收起搜索" : "搜索线路"}
            aria-expanded={exploreSearchOpen}
            onClick={() => { setExploreSearchOpen(!exploreSearchOpen); if (exploreSearchOpen) setCardQuery(""); }}
            className="shrink-0 text-lg leading-none">
            🔍
          </button>
          共 {placeCards.length} 条线路
          {filter === "露营" && (
            <a href="https://koa.com/" target="_blank" rel="noreferrer" aria-label="KOA 官网"
              className="shrink-0 rounded-full px-2 py-0.5 text-[11px] font-black leading-tight text-[#141114] shadow-sm" style={{ background: "#ffcf3f" }}>
              KOA
            </a>
          )}
        </p>
        <label className="flex shrink-0 items-center gap-1 text-sm font-bold text-[var(--dim)]">
          排序
          <select aria-label="路线排序" value={cardSort} onChange={(e) => setCardSort(e.target.value)}
            className="bg-transparent font-black text-[var(--text)]">
            <option value="推荐">推荐</option>
            <option value="评分">评分高到低</option>
            <option value="离纽约近">离纽约近到远</option>
          </select>
        </label>
      </div>

      {/* 攻略卡片：每一行两个、两个对齐，照片统一竖版；
          照片上不放运动标志，点赞留言收藏转发小号横排在照片下面，
          多张照片左右滑动看，底下只留一行标题 */}
      <div className="mt-3 grid grid-cols-2 items-start gap-x-3 gap-y-6">
        {shownCards.map((card) => {
          if (card.type === "guide") {
            const guide = card.guide;
            const uploaded = state.guidePhotos
              .filter((g) => g.guideKey === guide.key)
              .map((g) => g.imageUrl)
              .filter((u): u is string => Boolean(u));
            const cover = GUIDE_COVER[guide.key];
            const images = uploaded.length > 0 ? uploaded : cover ? [cover] : [];
            const stats = state.guideStats.find((g) => g.guideKey === guide.key);
            return (
              <article key={`guide-${guide.key}`} className="min-w-0">
                {/* 点路线直接进开始页（第三级），不再经过中间那张卡片；
                    头像、点赞、留言、星星、转发小号竖排在照片右边 */}
                <div className="relative">
                  <PhotoCarousel images={images} alt={`${guide.title}照片`}
                    label={`打开 ${guideDisplayTitle(guide.title)}，上下滑动看下一条`}
                    onOpen={() => openFeed(discoverFeedKeys, feedKeyOfGuide(guide))} />
                  {/* 头像和标题文字浮在照片上面左下角 */}
                  <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 rounded-b-[24px] pb-2.5 pl-3 pr-12 pt-10"
                    style={{ background: "linear-gradient(to top, rgba(0,0,0,.55), transparent)" }}>
                    <span className="block truncate text-base font-black leading-snug text-white"
                      style={{ textShadow: "0 1px 6px rgba(0,0,0,.6)" }}>
                      {guideDisplayTitle(guide.title)}
                    </span>
                  </div>
                  <div className="absolute right-1.5 top-[52%]">
                    <ActionRail
                    targetKey={`guide:${guide.key}`}
                    title={guide.title}
                    people={state.people}
                    likeCount={stats?.likeCount ?? 0}
                    liked={stats?.liked ?? false}
                    onLike={() => likeGuide.mutate(guide.key)}
                    likePending={likeGuide.isPending}
                    commentCount={stats?.commentCount ?? 0}
                    onComment={() => setCommentGuideKey(commentGuideKey === guide.key ? null : guide.key)}
                    favoriteCount={stats?.favoriteCount ?? 0}
                    favorited={stats?.favorited ?? false}
                    shareCount={stats?.shareCount ?? 0}
                    />
                  </div>
                </div>
                {commentGuideKey === guide.key && (
                  <PostComments kind="guide" refKey={guide.key} me={me} />
                )}
              </article>
            );
          }
          const sp = card.spot;
          const cover = coverOfSpot(sp);
          return (
            <article key={`spot-${sp.kind}-${sp.name}`} className="min-w-0">
              <div className="relative">
                <PhotoCarousel images={cover ? [cover] : []} alt={`${displaySpotName(sp.name)}照片`}
                  label={`打开 ${displaySpotName(sp.name)}，上下滑动看下一条`}
                  onOpen={() => openFeed(discoverFeedKeys, feedKeyOfSpot(sp))} fallback={spotEmoji(sp)} />
                <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 rounded-b-[24px] pb-2.5 pl-3 pr-3 pt-10"
                  style={{ background: "linear-gradient(to top, rgba(0,0,0,.55), transparent)" }}>
                  <span className="mb-1 flex h-7 w-7 items-center justify-center rounded-full bg-black/35 text-sm backdrop-blur-sm"
                    style={{ border: "1.5px solid rgba(255,255,255,.85)" }}>
                    {spotEmoji(sp)}
                  </span>
                  <span className="block truncate text-base font-black leading-snug text-white"
                    style={{ textShadow: "0 1px 6px rgba(0,0,0,.6)" }}>
                    {displaySpotName(sp.name)}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {placeCards.length === 0 && (
          <div className="mt-3 rounded-[var(--radius)] bg-[var(--surface)] p-8 text-center">
            <p className="text-5xl" aria-hidden>{exploreStateInfo?.icon ?? "🔍"}</p>
            <p className="mt-3 font-bold text-[var(--text)]">
              {exploreState === "全部" ? "没找到" : `${exploreStateInfo?.name ?? ""}州还没有`}
              {cardQuery ? `「${cardQuery}」` : "这个分类"}的路线和地点
            </p>
            <p className="mt-1 text-sm text-[var(--dim)]">换个州或分类看看，或者点上面发布第一篇攻略</p>
          </div>
        )}
      {cardVisible < placeCards.length && (
        <button type="button" aria-label="加载更多路线和地点"
          onClick={() => setCardVisible((v) => v + 20)}
          className="mt-5 w-full rounded-full bg-[var(--surface)] py-3.5 font-black text-[var(--text)] shadow-sm"
          style={{ border: "1.5px solid var(--border)" }}>
          加载更多（还剩 {placeCards.length - cardVisible} 条）
        </button>
      )}

      {/* 其余攻略接在路线下面：头条已经顶到最上面的攻略头条专区，不重复 */}
      <div className="mt-5 grid grid-cols-2 items-start gap-3">
        {restPosts.map((post) => (
          <PostCard key={post.id} post={post} compact author={peopleById.get(post.authorKey)} me={me} people={state.people}
            onOpen={() => openFeed(discoverFeedKeys, feedKeyOfPost(post))} />
        ))}
      </div>
      {visibleGuides.length === 0 && visiblePosts.length === 0 && !["滑雪", "攀岩", "羽毛球", "钓鱼", "露营", "徒步", "自驾游", "皮筏艇"].includes(filter) && (
          <div className="mt-5 rounded-[var(--radius)] bg-[var(--surface)] p-8 text-center">
            <p className="text-5xl" aria-hidden>🏔️</p>
            <p className="mt-3 font-bold text-[var(--text)]">
              {filter === "全部" ? "还没有人分享" : `「${filter}」分类还没有攻略`}
            </p>
            <p className="mt-1 text-sm text-[var(--dim)]">
              把你上次的照片和路线发出来，搭子们会来点赞评论
            </p>
          </div>
      )}

      </>)}
      {feed && feedItems.length > 0 && (
        <ExploreFullFeed items={feedItems} startIndex={feed.index}
          state={state} me={me}
          onClose={() => setFeed(null)}
          onOpenGuideNav={(guide) => setNavGuide(guide)} />
      )}
      {navGuide && (
        <ExploreRouteSheet guide={navGuide} state={state} me={me}
          onClose={() => setNavGuide(null)} />
      )}
      {composing && (
        <PublishWorkFlow
          people={state.people}
          exploreState={exploreState}
          onClose={() => setComposing(false)}
          onPublished={(cat) => setFilter(normalizeCat(cat))}
        />
      )}
    </div>
  );
}

// 探索点开：一层全屏，上下滑到下一条（像抖音一条一条滑）。
// 帖子、路线、地点都在同一条流里；介绍、导航、预订、评论全在这一层，
// 不再是底部弹窗里再套一张卡片的两层。
function feedItemTitle(item: ExploreFeedItem): string {
  if ("post" in item) return postTitle(item.post);
  if ("guide" in item) return guideDisplayTitle(item.guide.title);
  return displaySpotName(item.spot.name);
}

function ExploreFullFeed({ items, startIndex, state, me, onClose, onOpenGuideNav }: {
  items: ExploreFeedItem[];
  startIndex: number;
  state: State;
  me: Profile;
  onClose: () => void;
  onOpenGuideNav: (guide: RouteGuide) => void;
}) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = useState(() => Math.min(startIndex, items.length - 1));
  const [comments, setComments] = useState<{
    kind: "post" | "guide"; refKey: string; title: string;
  } | null>(null);

  // 打开就停在点的那一条
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = Math.min(startIndex, items.length - 1) * el.clientHeight;
    // 只在打开时定位，之后上下滑由滚动自己管
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // 全屏时底下页面不跟着滚
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);
  const goTo = (n: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const target = Math.min(items.length - 1, Math.max(0, n));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ top: target * el.clientHeight, behavior: reduce ? "auto" : "smooth" });
    setIndex(target);
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (comments) setComments(null);
        else onClose();
      } else if (e.key === "ArrowDown") goTo(index + 1);
      else if (e.key === "ArrowUp") goTo(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="fixed inset-0 z-[35] bg-black" role="dialog"
      aria-label="探索全屏，上下滑动看下一条">
      <div ref={scrollRef}
        className="h-full snap-y snap-mandatory overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onScroll={(e) => {
          const el = e.currentTarget;
          if (el.clientHeight > 0) {
            setIndex(Math.min(items.length - 1,
              Math.max(0, Math.round(el.scrollTop / el.clientHeight))));
          }
        }}>
        {items.map((item, i) => (
          Math.abs(i - index) <= 1 ? (
            <ExploreFeedPage key={item.key} item={item} state={state} me={me}
              onComment={(kind, refKey, title) => setComments({ kind, refKey, title })}
              onOpenGuideNav={onOpenGuideNav}
              onDeleted={onClose} />
          ) : (
            <section key={item.key} aria-label={feedItemTitle(item)}
              className="flex h-full snap-start snap-always items-center justify-center bg-black px-8 text-center">
              <p className="text-xl font-black text-white/60">{feedItemTitle(item)}</p>
            </section>
          )
        ))}
      </div>

      {/* 顶部：关闭 / 第几条·上滑下一条 / 上一条下一条 */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 px-3 pt-safe">
        <div className="mt-2 flex items-center justify-between gap-2">
          <button type="button" aria-label="关闭，回到探索" onClick={onClose}
            className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-lg font-bold text-white backdrop-blur">
            ✕
          </button>
          <span role="status"
            aria-label={`第 ${index + 1} 条，共 ${items.length} 条${index < items.length - 1 ? "，上滑看下一条" : ""}`}
            className="rounded-full bg-black/45 px-3.5 py-2 text-sm font-black text-white backdrop-blur">
            {index + 1}/{items.length}
            {index < items.length - 1 ? " · ↑ 上滑下一条" : " · 到底了"}
          </span>
          <span className="pointer-events-auto flex gap-2">
            <button type="button" aria-label="上一条" disabled={index === 0}
              onClick={() => goTo(index - 1)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-lg font-bold text-white backdrop-blur disabled:opacity-35">
              ↑
            </button>
            <button type="button" aria-label="下一条" disabled={index >= items.length - 1}
              onClick={() => goTo(index + 1)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-lg font-bold text-white backdrop-blur disabled:opacity-35">
              ↓
            </button>
          </span>
        </div>
      </div>

      {/* 评论抽屉：还是在这一层里，从底部拉起，关掉回到这一条 */}
      {comments && (
        <div className="absolute inset-0 z-20 flex flex-col justify-end">
          <button type="button" aria-label="收起评论" onClick={() => setComments(null)}
            className="min-h-0 flex-1 cursor-default bg-black/35" />
          <div role="dialog" aria-label={`评论 ${comments.title}`}
            className="max-h-[74dvh] overflow-y-auto rounded-t-[28px] bg-[var(--bg)] px-4 pb-safe">
            <div className="sticky top-0 z-10 -mx-4 flex items-center justify-between gap-3 bg-[var(--bg)] px-4 pb-2 pt-3">
              <h3 className="min-w-0 truncate text-lg font-black text-[var(--text)]">
                💬 评论 · {comments.title}
              </h3>
              <button type="button" aria-label="关闭评论" onClick={() => setComments(null)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-lg text-[var(--text)]">
                ✕
              </button>
            </div>
            <div className="pb-4">
              <PostComments kind={comments.kind} refKey={comments.refKey} me={me} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ExploreFeedPage({ item, state, me, onComment, onOpenGuideNav, onDeleted }: {
  item: ExploreFeedItem;
  state: State;
  me: Profile;
  onComment: (kind: "post" | "guide", refKey: string, title: string) => void;
  onOpenGuideNav: (guide: RouteGuide) => void;
  onDeleted: () => void;
}) {
  const invalidate = useInvalidate();
  const [expanded, setExpanded] = useState(false);
  const [imgIdx, setImgIdx] = useState(0);
  const [imgErr, setImgErr] = useState("");
  const imgFileRef = useRef<HTMLInputElement>(null);
  const imgScrollRef = useRef<HTMLDivElement | null>(null);
  const post = "post" in item ? item.post : null;
  const guide = "guide" in item ? item.guide : null;
  const spot = "spot" in item ? item.spot : null;
  const likePost = useMutation({
    mutationFn: () => api.toggleLike({ postId: post?.id ?? 0 }),
    onSuccess: invalidate,
  });
  const likeGuide = useMutation({
    mutationFn: () => api.toggleGuideLike({ guideKey: guide?.key ?? "" }),
    onSuccess: invalidate,
  });
  const delPost = useMutation({
    mutationFn: () => api.deletePost({ postId: post?.id ?? 0 }),
    onSuccess: () => { invalidate(); onDeleted(); },
  });
  const addImage = useMutation({
    mutationFn: async (file: File) => {
      const { data, type } = await fileToJpegBase64(file);
      return api.setPostImage({ postId: post?.id ?? 0, imageBase64: data, imageType: type });
    },
    onSuccess: () => { invalidate(); setImgErr(""); },
    onError: (e) => setImgErr(e instanceof Error ? e.message : "图片没加上，再试一次"),
  });

  const title = feedItemTitle(item);
  const author = post
    ? [me, ...state.people].find((p) => p.id === post.authorKey)
    : undefined;
  const ownImages = post
    ? (post.imageUrls.length > 0 ? post.imageUrls : post.imageUrl ? [post.imageUrl] : [])
    : [];
  // 左右滑换照片：第一张是这一条自己的照片；路线/地点大多只有一张封面，
  // 后面接上附近地点/路线的真实照片（标明地点名和距离），左右滑就有得换。
  // 用户发的攻略只放他自己的照片，不掺别人的。
  const ownKey = ownImages.join("|");
  const photos = useMemo<{ src: string; caption: string }[]>(() => {
    const list: { src: string; caption: string }[] = [];
    const seen = new Set<string>();
    const push = (src: string | null | undefined, caption = "") => {
      if (src && !seen.has(src)) {
        seen.add(src);
        list.push({ src, caption });
      }
    };
    if (post) {
      ownImages.forEach((src) => push(src));
      if (list.length === 0 && !post.videoUrl) push(postFallbackCover(post));
      return list;
    }
    let center: { lat: number; lng: number } | null = null;
    if (guide) {
      state.guidePhotos
        .filter((g) => g.guideKey === guide.key)
        .forEach((g) => push(g.imageUrl));
      push(GUIDE_COVER[guide.key]);
      center = guide;
    } else if (spot) {
      push(SPOT_COVER[spot.name] ?? PARK_COVER[spot.name] ?? SPOT_PHOTO[spot.name]);
      center = spot;
    }
    if (center) {
      const near: { src: string; name: string; d: number }[] = [];
      for (const g of ROUTE_GUIDES) {
        if (guide && g.key === guide.key) continue;
        const src = GUIDE_COVER[g.key];
        if (src) near.push({ src, name: guideDisplayTitle(g.title), d: distanceKm(center, g) });
      }
      for (const sp of NY_SPOTS) {
        if (spot && sp.name === spot.name && sp.kind === spot.kind) continue;
        const src = SPOT_COVER[sp.name] ?? PARK_COVER[sp.name] ?? SPOT_PHOTO[sp.name];
        if (src) near.push({ src, name: displaySpotName(sp.name), d: distanceKm(center, sp) });
      }
      near.sort((a, b) => a.d - b.d);
      for (const n of near) {
        if (list.length >= 6) break;
        push(n.src, n.d < 1
          ? `📷 ${n.name}`
          : `📷 ${n.name} · 约${Math.max(1, Math.round(n.d))}公里`);
      }
    }
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.key, ownKey, state.guidePhotos]);
  const images = photos.map((p) => p.src);
  const photoIdx = Math.min(imgIdx, Math.max(0, photos.length - 1));
  const goPhoto = (n: number) => {
    const el = imgScrollRef.current;
    if (!el) return;
    const target = Math.min(photos.length - 1, Math.max(0, n));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: target * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
    setImgIdx(target);
  };
  const videoUrl = post && ownImages.length === 0 ? post.videoUrl : null;
  const meta = post
    ? [author?.name, post.place ? `📍 ${post.place}` : "", postSport(post), ago(post.createdAt)]
        .filter(Boolean).join(" · ")
    : guide
      ? [`📍 ${guide.meetName}`, guide.routeLength, guide.elevation,
          guide.level, guideEstTime(guide) ?? ""].filter(Boolean).join(" · ")
      : spot
        ? [spot.en, spot.borough, spot.kind].filter(Boolean).join(" · ")
        : "";
  const body = post ? post.text
    : guide ? (guide.spots || `集合点 ${guide.meetPlace}`)
    : spot ? spot.desc : "";
  const guideStats = guide
    ? state.guideStats.find((g) => g.guideKey === guide.key)
    : undefined;
  const parkKey = spot
    ? Object.keys(PARK_CAMPS).find((k) => spot.name.includes(k))
    : undefined;
  const camps = spot && spot.kind === "国家公园" && parkKey
    ? PARK_CAMPS[parkKey] : undefined;
  const booking = spot ? campBooking(spot) : null;
  const isClassic = spot?.kind === "经典路线" || spot?.kind === "全美经典路线";
  const showBooking = Boolean(spot) && !camps
    && (isClassic || Boolean(booking) || Boolean(spot?.name.includes("KOA")));
  const pill = "rounded-full bg-white/20 px-3.5 py-2 text-sm font-black text-white backdrop-blur";

  return (
    <section aria-label={title}
      className="relative h-full snap-start snap-always overflow-hidden bg-black">
      {/* 大图纯屏：多张左右滑，视频直接播 */}
      {videoUrl ? (
        <video src={videoUrl} controls autoPlay muted loop playsInline
          aria-label={`${title}视频`}
          className="absolute inset-0 h-full w-full bg-black object-cover" />
      ) : images.length > 0 ? (
        <div data-hscroll ref={imgScrollRef}
          className="absolute inset-0 flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="group" aria-label={`${title}照片，共 ${images.length} 张，左右滑动换照片`}
          onScroll={(e) => {
            const el = e.currentTarget;
            if (el.clientWidth > 0) setImgIdx(Math.round(el.scrollLeft / el.clientWidth));
          }}>
          {images.map((src, i) => (
            <img key={`${src}-${i}`} src={src} alt={`${title}照片 ${i + 1}`}
              loading={i === 0 ? "eager" : "lazy"} draggable={false}
              className="h-full w-full shrink-0 snap-center object-cover" />
          ))}
        </div>
      ) : (
        <span aria-hidden
          className="absolute inset-0 flex items-center justify-center text-[9rem]"
          style={{ background: "linear-gradient(160deg, #2b2b3a, #101014)" }}>
          {spot ? spotEmoji(spot) : post ? catIcon(postSport(post)) : "⛰️"}
        </span>
      )}
      {images.length > 1 && (
        <>
          {/* 照片指示：小圆点 + 第几张/共几张，提示左右滑换照片；
              附近地点的照片下面标明是哪个地点、多远 */}
          <span className="pointer-events-none absolute inset-x-0 top-20 z-10 flex flex-col items-center gap-1.5 px-14">
            <span aria-hidden className="flex justify-center gap-1.5">
              {images.map((src, i) => (
                <span key={`${src}-dot-${i}`} className="h-1.5 rounded-full transition-all"
                  style={{
                    width: i === photoIdx ? 16 : 6,
                    background: i === photoIdx ? "#ffffff" : "rgba(255,255,255,.45)",
                    boxShadow: "0 1px 6px rgba(0,0,0,.5)",
                  }} />
              ))}
            </span>
            <span role="status"
              aria-label={`照片第 ${photoIdx + 1} 张，共 ${images.length} 张，左右滑动换照片`}
              className="rounded-full bg-black/45 px-3 py-1 text-xs font-black text-white backdrop-blur">
              照片 {photoIdx + 1}/{images.length} · ←→ 左右滑换照片
            </span>
            {photos[photoIdx]?.caption && (
              <span className="max-w-full truncate rounded-full bg-black/45 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                {photos[photoIdx].caption}
              </span>
            )}
          </span>
          {/* 左右箭头：点一下换一张，不用滑也行 */}
          <button type="button" aria-label="上一张照片" disabled={photoIdx === 0}
            onClick={() => goPhoto(photoIdx - 1)}
            className="absolute left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-2xl font-bold text-white backdrop-blur disabled:opacity-30">
            ‹
          </button>
          <button type="button" aria-label="下一张照片" disabled={photoIdx >= images.length - 1}
            onClick={() => goPhoto(photoIdx + 1)}
            className="absolute right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-2xl font-bold text-white backdrop-blur disabled:opacity-30">
            ›
          </button>
        </>
      )}

      {/* 右边一排：头像、点赞、评论、收藏、转发（地点没有这排，按钮在下面） */}
      {(post || guide) && (
        <div className="absolute bottom-32 right-2 z-10 origin-bottom-right scale-125">
          <ActionRail
            avatar={author ? (
              <span aria-hidden className="mb-0.5 block rounded-full"
                style={{ border: "1.5px solid rgba(255,255,255,.85)" }}>
                <Avatar p={author} size={30} />
              </span>
            ) : undefined}
            targetKey={post ? `post:${post.id}` : `guide:${guide?.key ?? ""}`}
            title={title}
            people={state.people}
            likeCount={post ? post.likeCount : guideStats?.likeCount ?? 0}
            liked={post ? post.liked : guideStats?.liked ?? false}
            onLike={() => (post ? likePost.mutate() : likeGuide.mutate())}
            likePending={post ? likePost.isPending : likeGuide.isPending}
            commentCount={post ? post.commentCount : guideStats?.commentCount ?? 0}
            onComment={() => onComment(
              post ? "post" : "guide",
              post ? String(post.id) : guide?.key ?? "",
              title,
            )}
            favoriteCount={post ? post.favoriteCount : guideStats?.favoriteCount ?? 0}
            favorited={post ? post.favorited : guideStats?.favorited ?? false}
            shareCount={post ? post.shareCount : guideStats?.shareCount ?? 0}
          />
        </div>
      )}

      {/* 底部一层内容：标题、地点、介绍和按钮都在这里，展开看全部 */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        {expanded ? (
          <div className="max-h-[64dvh] overflow-y-auto rounded-t-[28px] bg-[var(--bg)] px-5 pb-safe">
            <div className="pb-5 pt-4">
              <div className="flex items-start justify-between gap-3">
                <h2 className="min-w-0 text-2xl font-black leading-tight text-[var(--text)]">{title}</h2>
                <button type="button" aria-label="收起全部内容" aria-expanded
                  onClick={() => setExpanded(false)}
                  className="shrink-0 rounded-full bg-[var(--surface)] px-3.5 py-2 text-sm font-black text-[var(--text)] shadow-sm">
                  收起 ↓
                </button>
              </div>
              <p className="mt-1.5 font-bold text-[var(--dim)]">{meta}</p>
              <p className="mt-3 whitespace-pre-wrap text-[17px] leading-relaxed text-[var(--text)]">{body}</p>

              {post && (post.sceneryRating > 0 || post.fitnessRating > 0
                || post.adventureRating > 0 || post.dangerRating > 0) && (
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1" aria-label="攻略评分">
                  {([
                    ["风景指数", post.sceneryRating],
                    ["体力指数", post.fitnessRating],
                    ["探险指数", post.adventureRating],
                    ["危险系数", post.dangerRating],
                  ] as const).filter(([, v]) => v > 0).map(([label, v]) => (
                    <span key={label} className="flex items-center gap-1.5 text-sm font-bold text-[var(--text)]">
                      {label} <Stars value={v} />
                    </span>
                  ))}
                </div>
              )}
              {post?.mine && ownImages.length === 0 && (
                <div className="mt-3">
                  <input ref={imgFileRef} type="file" accept="image/*" className="hidden"
                    aria-label="选一张真实地点照片补到这条攻略"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) addImage.mutate(f);
                      e.target.value = "";
                    }} />
                  <button type="button" disabled={addImage.isPending}
                    aria-label="给这条攻略补一张真实地点照片"
                    onClick={() => imgFileRef.current?.click()}
                    className="rounded-full px-4 py-2 text-sm font-black text-white disabled:opacity-50"
                    style={{ background: "var(--accent)" }}>
                    {addImage.isPending ? "上传中…" : "📷 补一张真实照片"}
                  </button>
                  {imgErr && <p role="alert" className="mt-1.5 text-sm font-semibold text-red-500">{imgErr}</p>}
                  <div className="mt-2">
                    <ImageUrlForm
                      addLabel="用图片链接给这条攻略补图"
                      submitLabel="用链接添加攻略照片"
                      onAdd={async (u) => {
                        await api.setPostImageFromUrl({ postId: post?.id ?? 0, imageUrl: u });
                        invalidate();
                      }}
                    />
                  </div>
                </div>
              )}
              {post?.mine && (
                <button type="button" aria-label="删除这条分享" disabled={delPost.isPending}
                  onClick={() => delPost.mutate()}
                  className="mt-3 rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-bold text-red-500 shadow-sm disabled:opacity-50">
                  删除这条
                </button>
              )}

              {guide && (
                <div className="mt-3 space-y-2 text-[15px] text-[var(--text)]">
                  <p><span className="font-extrabold">集合点：</span>{guide.meetPlace}</p>
                  {guide.gps && <p><span className="font-extrabold">GPS：</span>{guide.gps}</p>}
                  <p><span className="font-extrabold">对讲机频率：</span>{guide.radioFreq}</p>
                  <p><span className="font-extrabold">拼车费：</span>{guide.carpoolFee}</p>
                  {guide.allTrails && (
                    <p><span className="font-extrabold">AllTrails 搜索：</span>{guide.allTrails}</p>
                  )}
                  {(guide.ratings ?? []).map((r) => (
                    <p key={r.label} className="flex items-center gap-2">
                      <span className="w-20 shrink-0 font-extrabold">{r.label}</span>
                      <Stars value={r.value} />
                    </p>
                  ))}
                  {guide.equipment && (
                    <p className="whitespace-pre-wrap">
                      <span className="font-extrabold">装备要求：</span>{guide.equipment}
                    </p>
                  )}
                </div>
              )}

              {spot && camps && (
                <div className="mt-4">
                  <h3 className="text-lg font-black text-[var(--text)]">🏕️ 这个国家公园的露营营地</h3>
                  <div className="mt-2 space-y-2">
                    {camps.map(([cn, addr, how]) => (
                      <div key={cn} className="rounded-2xl bg-[var(--surface)] p-3 shadow-sm">
                        <p className="font-extrabold text-[var(--text)]">{cn}</p>
                        <p className="mt-0.5 text-sm font-semibold text-[var(--dim)]">📍 {addr}</p>
                        <p className="mt-0.5 text-sm font-semibold text-[var(--dim)]">🎫 {how}</p>
                        <div className="mt-2 flex gap-2">
                          {/先到先得/.test(how) && !/预订|预定/.test(how.replace("先到先得/部分预订", "预订")) ? (
                            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${cn} ${addr}`)}`}
                              target="_blank" rel="noreferrer" aria-label={`营地位置 ${cn}（先到先得）`}
                              className="flex-1 rounded-full py-2 text-center text-sm font-black text-white" style={{ background: "#1d4e6b" }}>
                              📍 营地位置（先到先得）
                            </a>
                          ) : (
                            <a href={/ReserveAmerica/.test(how) ? reserveAmericaUrl(cn) : recreationGovUrl(cn)}
                              target="_blank" rel="noreferrer" aria-label={`预订营地 ${cn}`}
                              className="flex-1 rounded-full py-2 text-center text-sm font-black text-white" style={{ background: "#1d4e6b" }}>
                              预定营地
                            </a>
                          )}
                          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${cn} ${addr}`)}`}
                            target="_blank" rel="noreferrer" aria-label={`营地地址导航 ${cn}`}
                            className="flex-1 rounded-full bg-[var(--bg)] py-2 text-center text-sm font-black text-[var(--text)] shadow-sm">
                            📍 地址导航
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {spot && showBooking && (
                spot.kind === "世界最高峰" && booking ? (
                  <div className="mt-4">
                    <a href={booking.url} target="_blank" rel="noreferrer"
                      aria-label={`${booking.label} ${title}`}
                      className="block rounded-full py-3 text-center font-black text-white shadow" style={{ background: "#1d4e6b" }}>
                      {booking.label}
                    </a>
                    <p className="mt-2 text-sm font-semibold text-[var(--dim)]">{booking.note}</p>
                  </div>
                ) : (
                  <CampBooking spot={spot}
                    lines={isClassic
                      ? [`📍 路线集合/停车地址：${spot.en}`,
                         "🎫 附近营地预订：国家公园/国家森林营地在 Recreation.gov，州立公园营地在 ReserveAmerica，KOA 连锁营地在 KOA 官网。"]
                      : booking ? [booking.note] : undefined} />
                )
              )}
            </div>
          </div>
        ) : (
          <div className="px-4 pb-safe"
            style={{ background: "linear-gradient(to top, rgba(0,0,0,.78), rgba(0,0,0,.35) 55%, transparent)" }}>
            <div className="pb-5 pt-16 text-white">
              {author && (
                <p className="mb-1.5 flex items-center gap-2">
                  <Avatar p={author} size={30} />
                  <span className="font-black" style={{ textShadow: "0 1px 8px rgba(0,0,0,.6)" }}>
                    {author.name}
                  </span>
                </p>
              )}
              <h2 className="pr-14 text-[26px] font-black leading-tight"
                style={{ textShadow: "0 2px 12px rgba(0,0,0,.6)" }}>{title}</h2>
              <p className="mt-1 pr-14 font-bold text-white/90"
                style={{ textShadow: "0 1px 8px rgba(0,0,0,.6)" }}>{meta}</p>
              {body && (
                <p className="mt-1.5 line-clamp-3 pr-14 text-[15px] leading-relaxed text-white/95"
                  style={{ textShadow: "0 1px 8px rgba(0,0,0,.6)" }}>{body}</p>
              )}
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" aria-label={`展开全部内容 ${title}`} aria-expanded={false}
                  onClick={() => setExpanded(true)} className={pill}>
                  展开全部 ↑
                </button>
                {guide && (
                  <>
                    <button type="button" aria-label={`步道导航开始 ${title}`}
                      onClick={() => onOpenGuideNav(guide)}
                      className="rounded-full px-3.5 py-2 text-sm font-black text-[#10240f]"
                      style={{ background: "#7ee787" }}>
                      🧭 步道导航 · 开始
                    </button>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${guide.lat},${guide.lng}`}
                      target="_blank" rel="noreferrer" aria-label={`地图导航到 ${title} 集合点`}
                      className={pill}>
                      🗺️ 地图导航
                    </a>
                  </>
                )}
                {spot && (
                  <>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${spot.lat},${spot.lng}`}
                      target="_blank" rel="noreferrer" aria-label={`地图导航到 ${title}`}
                      className="rounded-full px-3.5 py-2 text-sm font-black text-white"
                      style={{ background: "#1971c2" }}>
                      🗺️ 地图导航
                    </a>
                    {["自驾游", "滑雪", "皮筏艇"].includes(spot.kind) && (
                      <a href={airbnbUrl(spot)} target="_blank" rel="noreferrer"
                        aria-label={`Airbnb 预定 ${title} 附近住宿`}
                        className="rounded-full px-3.5 py-2 text-sm font-black text-white"
                        style={{ background: "#ff385c" }}>
                        🏠 Airbnb 预定
                      </a>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// ---------- 聊天 ----------

function loadSeen(): Record<string, string> {
  try {
    const raw = localStorage.getItem("chat-seen-v1");
    const parsed: unknown = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? (parsed as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function ChatList({ state, onOpen }: { state: State; onOpen: (t: Thread) => void }) {
  const q = useQuery({
    queryKey: ["threads"],
    queryFn: () => api.listThreads({}),
    refetchInterval: 15000,
  });
  const [filter, setFilter] = useState("全部");
  const [query, setQuery] = useState("");
  const [picking, setPicking] = useState(false);
  const [peopleQuery, setPeopleQuery] = useState("");
  const [seen, setSeen] = useState<Record<string, string>>(loadSeen);
  const threads = q.data?.threads ?? [];
  const peopleById = new Map(state.people.map((p) => [p.id, p]));

  const markSeen = (t: Thread) => {
    setSeen((prev) => {
      const next = { ...prev, [`${t.kind}:${t.ref}`]: new Date().toISOString() };
      try { localStorage.setItem("chat-seen-v1", JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  };
  const openThread = (t: Thread) => {
    markSeen(t);
    onOpen(t);
  };
  const isUnread = (t: Thread) =>
    t.lastAt !== null && (seen[`${t.kind}:${t.ref}`] ?? "") < t.lastAt;
  const kw = query.trim().toLowerCase();
  // 上面一排分类：全部 / 未读 / 社区 / 活动 / 城市 / 私信（私信后面的群组、运动、美食、徒步等分类已删）
  // 全部里群和私聊都一起显示，按最新消息排
  const inFilter = (t: Thread) => {
    switch (filter) {
      case "未读": return isUnread(t);
      case "社区": return t.kind === "city";
      case "活动": return t.kind === "activity";
      case "城市": return t.kind === "city" && !t.ref.startsWith("兴趣·");
      case "私信": return t.kind === "dm";
      default: return true;
    }
  };
  const unreadCount = threads.filter(isUnread).length;
  const visible = threads.filter(
    (t) =>
      inFilter(t) &&
      (!kw || t.title.toLowerCase().includes(kw) || t.lastText.toLowerCase().includes(kw)),
  );
  // 按活跃程度排：最新消息的聊天在最前面，没消息的排后面
  const listed = [...visible].sort(
    (a, b) => (b.lastAt ?? "").localeCompare(a.lastAt ?? ""),
  );

  const avatarFor = (t: Thread) => {
    if (t.kind === "dm") {
      const p = peopleById.get(t.ref);
      if (p) return <Avatar p={p} size={52} />;
    }
    // 群头像用类型图标：聚餐用聚餐、运动用运动、滑雪用滑雪；纽约户外运动群也是运动图标
    const icon = t.category ? catIcon(t.category) : t.kind === "group" ? "👥" : "💬";
    return (
      <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full text-2xl shadow-sm" aria-hidden
        style={{ background: "#e5e7eb" }}>
        {icon}
      </span>
    );
  };
  const row = (t: Thread, titleOverride?: string) => (
    <button key={`${t.kind}-${t.ref}`} type="button" onClick={() => openThread(t)}
      className="flex w-full items-center gap-3 rounded-[var(--radius)] bg-[var(--surface)] p-3.5 text-left shadow-sm"
      aria-label={`打开聊天 ${titleOverride ?? t.title}`}>
      {avatarFor(t)}
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-2">
          <span className="truncate font-extrabold text-[var(--text)]">
            {titleOverride ?? t.title}
            {t.kind === "dm" && (
              <span className="ml-2 rounded-full bg-[var(--bg)] px-2 py-0.5 text-xs font-black text-[var(--dim)]">
                💬 私信
              </span>
            )}
            {t.category && t.kind !== "dm" && (
              <span className="ml-2 rounded-full bg-[var(--bg)] px-2 py-0.5 text-xs font-black text-[var(--dim)]">
                {catIcon(t.category)} {normalizeCat(t.category)}
              </span>
            )}
            {t.group?.isOwner && (
              <span className="ml-2 rounded-full px-2 py-0.5 text-xs font-black text-white"
                style={{ background: "var(--accent)" }}>👑 群主</span>
            )}
          </span>
          {t.lastAt && <span className="shrink-0 text-xs text-[var(--dim)]">{ago(t.lastAt)}</span>}
        </span>
        <span className="mt-0.5 flex items-center gap-2">
          <span className={`block flex-1 truncate text-sm ${isUnread(t) ? "font-bold text-[var(--text)]" : "text-[var(--dim)]"}`}>
            {t.lastAt ? t.lastText : t.subtitle}
          </span>
          {isUnread(t) && (
            <span aria-label="未读" className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ background: "var(--accent)" }} />
          )}
        </span>
      </span>
    </button>
  );

  const pq = peopleQuery.trim().toLowerCase();
  const pickPeople = state.people.filter(
    (p) => !pq || p.name.toLowerCase().includes(pq) || p.city.toLowerCase().includes(pq),
  );

  return (
    <div className="px-4 pb-28">
      <div className="mt-5 flex items-center gap-2">
        <input
          aria-label="搜索聊天"
          className={`${inputCls} flex-1 rounded-full`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="🔍 搜索"
        />
        <button type="button" aria-label="写私信" onClick={() => setPicking(true)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--text)] shadow-sm">
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden fill="none"
            stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
        </button>
      </div>

      {/* 上面一排分类：横向滚动，不重叠 */}
      <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1" role="group" aria-label="聊天分类">
        {[
          { name: "全部", icon: "" },
          { name: "未读", icon: "" },
          { name: "社区", icon: "🧭" },
          { name: "活动", icon: "🎉" },
          { name: "城市", icon: "🌍" },
          { name: "私信", icon: "💬" },
        ].map((c) => (
          <button key={c.name} type="button" aria-pressed={filter === c.name}
            aria-label={`聊天分类 ${c.name}`}
            onClick={() => setFilter(c.name)}
            className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-[15px] font-extrabold shadow-sm"
            style={
              filter === c.name
                ? { background: "var(--accent)", color: "#fff" }
                : { background: "var(--surface)", color: "var(--text)" }
            }>
            {c.icon && <span aria-hidden>{c.icon}</span>}
            {c.name}
            {c.name === "社区" && (
              <span className="rounded-full px-1.5 text-[10px] font-black text-white"
                style={{ background: filter === c.name ? "#fff" : "var(--accent)", color: filter === c.name ? "var(--accent)" : "#fff" }}>
                NEW
              </span>
            )}
            {c.name === "未读" && unreadCount > 0 && (
              <span className="rounded-full px-1.5 text-xs font-black"
                style={
                  filter === c.name
                    ? { background: "#fff", color: "var(--accent)" }
                    : { background: "var(--accent)", color: "#fff" }
                }>
                {unreadCount}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-2.5">
        {listed.map((t) => row(t))}
        {q.data && listed.length === 0 && (
          <p className="rounded-[var(--radius)] bg-[var(--surface)] p-6 text-center text-sm text-[var(--dim)]">
            {kw
              ? "没找到这个聊天，换个词试试"
              : filter === "未读"
                ? "没有未读消息，都看完了 ✓"
                : filter === "活动"
                  ? "还没有活动群聊，报名一个活动后群聊会出现在这里"
                  : filter === "私信"
                    ? "还没有私信，去搭子的资料页点发消息聊聊"
                    : "还没有聊天，去导航页找个搭子聊聊"}
          </p>
        )}
        {q.isPending && <p className="p-6 text-center text-[var(--dim)]">加载中…</p>}
      </div>

      {picking && (
        <Sheet title="新建聊天" onClose={() => setPicking(false)}>
          <input
            aria-label="搜索人名"
            className={`${inputCls} rounded-full`}
            value={peopleQuery}
            onChange={(e) => setPeopleQuery(e.target.value)}
            placeholder="🔍 搜索人名"
            autoFocus
          />
          <div className="mt-4 space-y-1">
            {pickPeople.map((p) => (
              <button key={p.id} type="button"
                aria-label={`和${p.name}聊天`}
                onClick={() => {
                  setPicking(false);
                  onOpen({
                    kind: "dm", ref: p.id, title: p.name,
                    subtitle: "私信", lastText: "", lastAt: null, category: "",
                  });
                }}
                className="flex w-full items-center gap-3 rounded-2xl p-2.5 text-left">
                <Avatar p={p} size={52} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-extrabold text-[var(--text)]">{p.name}</span>
                  <span className="block truncate text-sm italic text-[var(--dim)]">
                    来自：{p.city}城市群
                  </span>
                </span>
              </button>
            ))}
            {pickPeople.length === 0 && (
              <p className="p-4 text-center text-sm text-[var(--dim)]">
                {state.people.length === 0
                  ? "还没有其他搭子加入，分享给朋友后就能在这里找人聊天"
                  : "没找到这个人"}
              </p>
            )}
          </div>
        </Sheet>
      )}
    </div>
  );
}

export function CreateGroupSheet({
  state, onClose, onCreated,
}: {
  state: State;
  onClose: () => void;
  onCreated: (t: Thread) => void;
}) {
  const invalidate = useInvalidate();
  const [name, setName] = useState("");
  const [intro, setIntro] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [hidden, setHidden] = useState(false);
  const [category, setCategory] = useState("运动");
  const [error, setError] = useState("");
  const create = useMutation({
    mutationFn: () =>
      api.createGroup({
        name: name.trim(), intro: intro.trim(), hidden, memberKeys: picked,
        category: category as "聚餐" | "运动" | "爬山" | "滑雪" | "徒步" | "露营" | "越野" | "骑行" | "钓鱼" | "冲浪" | "攀岩" | "瑜伽" | "摄影" | "烧烤" | "咖啡" | "旅行" | "宠物" | "音乐" | "游戏" | "其他",
      }),
    onSuccess: (r) => {
      invalidate();
      onCreated({
        kind: "group", ref: String(r.id), title: name.trim(),
        subtitle: `👑 我是群主 · ${picked.length + 1}人`,
        lastText: "", lastAt: null, category,
        group: {
          ownerKey: state.me?.id ?? "", ownerName: state.me?.name ?? "我",
          memberCount: picked.length + 1, joined: true, isOwner: true, intro: intro.trim(), hidden, category,
        },
      });
    },
    onError: (e) => setError(e instanceof Error ? e.message : "建群失败"),
  });
  return (
    <Sheet title="👑 创立新群" onClose={onClose}>
      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) return setError("请填群名，比如：纽约周末爬山群");
          setError("");
          create.mutate();
        }}
      >
        <div>
          <label className={labelCls} htmlFor="group-name">群名</label>
          <input id="group-name" {...FIELDS.createGroup.name} className={inputCls} value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="比如：纽约周末爬山群 / 法拉盛约饭群" autoFocus />
        </div>
        <div>
          <label className={labelCls} htmlFor="group-intro">群介绍（可选）</label>
          <textarea id="group-intro" {...FIELDS.createGroup.intro} className={inputCls} rows={2}
            value={intro} onChange={(e) => setIntro(e.target.value)}
            placeholder="比如：每周六约爬山，新手友好" />
        </div>
        <div>
          <span className={labelCls}>群类型（群头像用对应图标）</span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="选群类型">
            {["聚餐", "运动", "爬山", "滑雪", "徒步", "露营", "越野", "骑行", "钓鱼", "冲浪",
              "攀岩", "瑜伽", "摄影", "烧烤", "咖啡", "旅行", "宠物", "音乐", "游戏", "其他"].map((c) => (
              <button key={c} type="button" aria-label={`群类型 ${c}`} aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className="rounded-full px-3.5 py-2 font-extrabold shadow-sm"
                style={category === c
                  ? { background: "var(--accent)", color: "#fff" }
                  : { background: "var(--bg)", color: "var(--text)" }}>
                {catIcon(c)} {c}
              </button>
            ))}
          </div>
        </div>
        <div>
          <span className={labelCls}>拉搭子进群（可选，建好后群主还能再拉）</span>
          <div className="space-y-1">
            {state.people.map((person) => {
              const on = picked.includes(person.id);
              return (
                <button key={person.id} type="button" aria-pressed={on}
                  aria-label={`${on ? "取消拉" : "拉"}${person.name}进群`}
                  onClick={() =>
                    setPicked(on ? picked.filter((k) => k !== person.id) : [...picked, person.id])
                  }
                  className="flex w-full items-center gap-3 rounded-2xl p-2.5 text-left"
                  style={{ background: on ? "var(--bg)" : "transparent" }}>
                  <Avatar p={person} size={44} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-extrabold text-[var(--text)]">{person.name}</span>
                    <span className="block truncate text-sm text-[var(--dim)]">{person.city}</span>
                  </span>
                  <span aria-hidden className="text-xl">{on ? "✅" : "⬜"}</span>
                </button>
              );
            })}
            {state.people.length === 0 && (
              <p className="text-sm text-[var(--dim)]">
                还没有其他搭子，先把群建好，朋友加入后你再拉他们进来
              </p>
            )}
          </div>
        </div>
        <label className="flex items-center gap-3 font-bold text-[var(--text)]">
          <input type="checkbox" checked={hidden}
            onChange={(e) => setHidden(e.target.checked)} className="h-6 w-6 accent-[#FF4D6D]" />
          🙈 隐藏群（只有群成员能看到，别人搜不到也进不来）
        </label>
        {error && <p role="alert" className="font-semibold text-red-500">{error}</p>}
        <PinkButton type="submit" disabled={create.isPending}>
          {create.isPending ? "建群中…" : "👑 创立新群"}
        </PinkButton>
      </form>
    </Sheet>
  );
}

function ChatView({
  thread, state, onBack, onDm,
}: {
  thread: Thread;
  state?: State;
  onBack: () => void;
  onDm: (p: Profile) => void;
}) {
  const invalidate = useInvalidate();
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [showGroup, setShowGroup] = useState(false);
  const [chatSearch, setChatSearch] = useState<string | null>(null);
  const [showInfo, setShowInfo] = useState(false);
  // 群里点成员头像打开他的完整个人资料页
  const [profilePersonId, setProfilePersonId] = useState<string | null>(null);
  const peopleById = new Map((state?.people ?? []).map((x) => [x.id, x]));
  if (state?.me) peopleById.set(state.me.id, state.me);
  const cityMembers = thread.kind === "city" && !thread.ref.startsWith("兴趣·")
    ? (state?.people ?? []).filter((x) => cityScopeKey(x.city) === cityScopeKey(thread.ref))
    : [];
  const memberCount = thread.kind === "group"
    ? thread.group?.memberCount
    : thread.kind === "city"
      ? cityMembers.length + (state?.me ? 1 : 0)
      : undefined;
  const [joinedOverride, setJoinedOverride] = useState<boolean | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const isGroup = thread.kind === "group";
  const joined = joinedOverride ?? thread.group?.joined ?? true;
  const q = useQuery({
    queryKey: ["messages", thread.kind, thread.ref],
    queryFn: () => api.listMessages({ kind: thread.kind, ref: thread.ref }),
    refetchInterval: 6000,
    enabled: !isGroup || joined,
  });
  const groupQ = useQuery({
    queryKey: ["group", thread.ref],
    queryFn: () => api.getGroup({ groupId: Number(thread.ref) }),
    enabled: isGroup,
  });
  const join = useMutation({
    mutationFn: () => api.joinGroup({ groupId: Number(thread.ref) }),
    onSuccess: () => { setJoinedOverride(true); invalidate(); },
    onError: (e) => setError(e instanceof Error ? e.message : "加入失败"),
  });
  const send = useMutation({
    mutationFn: () => api.sendMessage({ kind: thread.kind, ref: thread.ref, text: text.trim() }),
    onSuccess: () => { setText(""); setError(""); invalidate(); },
    onError: (e) => setError(e instanceof Error ? e.message : "发送失败"),
  });
  const count = q.data?.messages.length ?? 0;
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [count]);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col">
      <div className="sticky top-0 z-20 flex items-center gap-2 bg-[var(--bg)]/95 px-4 pb-3 pt-safe backdrop-blur">
        <button type="button" aria-label="返回聊天列表" onClick={onBack}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface)] text-xl text-[var(--text)]">
          ←
        </button>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-xl shadow-sm" aria-hidden>
          {thread.category ? catIcon(thread.category)
            : thread.kind === "group" ? "👥" : "💬"}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg font-black text-[var(--text)]">{thread.title}</h2>
          <p className="flex items-center gap-1.5 text-xs text-[var(--dim)]">
            {cityMembers.slice(0, 4).map((x) => (
              <span key={x.id} className="-mr-2.5 inline-flex rounded-full ring-2 ring-[var(--bg)]">
                <Avatar p={x} size={18} />
              </span>
            ))}
            <span className={cityMembers.length ? "ml-2" : ""}>
              {memberCount !== undefined
                ? `${memberCount} 位成员`
                : isGroup && groupQ.data
                  ? `群主：${groupQ.data.ownerName}${groupQ.data.isOwner ? "（我）" : ""}`
                  : thread.subtitle}
            </span>
          </p>
        </div>
        <span className="flex shrink-0 items-center gap-1 rounded-full bg-[var(--surface)] px-1.5 py-1 shadow-sm">
          <button type="button" aria-label="搜索聊天记录"
            onClick={() => setChatSearch(chatSearch === null ? "" : null)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-base text-[var(--text)]">
            🔍
          </button>
          <button type="button" aria-label="群信息"
            onClick={() => (isGroup ? setShowGroup(true) : setShowInfo(true))}
            className="flex h-9 w-9 items-center justify-center rounded-full text-base font-black text-[var(--text)]">
            ⓘ
          </button>
        </span>
      </div>

      {chatSearch !== null && (
        <div className="px-4 pb-2">
          <input aria-label="搜索聊天记录" className={`${inputCls} rounded-full`} value={chatSearch}
            onChange={(e) => setChatSearch(e.target.value)} placeholder="🔍 搜索聊天记录" autoFocus />
        </div>
      )}
      {showInfo && (
        <Sheet title={`${thread.title}`} onClose={() => setShowInfo(false)}>
          <p className="text-sm text-[var(--dim)]">{thread.subtitle}</p>
          {memberCount !== undefined && (
            <p className="mt-2 text-sm font-bold text-[var(--text)]">{memberCount} 位成员</p>
          )}
          {cityMembers.length > 0 && (
            <div className="mt-3 space-y-2">
              {cityMembers.slice(0, 30).map((x) => (
                <button key={x.id} type="button" aria-label={`看${x.name}的个人资料`}
                  onClick={() => { setShowInfo(false); setProfilePersonId(x.id); }}
                  className="flex w-full items-center gap-2 text-left text-sm font-bold text-[var(--text)]">
                  <Avatar p={x} size={32} /> {x.name}
                  <span className="font-normal text-[var(--dim)]">{x.city}</span>
                </button>
              ))}
            </div>
          )}
        </Sheet>
      )}
      {isGroup && !joined ? (
        <div className="flex-1 px-4 py-8">
          <div className="rounded-[var(--radius)] bg-[var(--surface)] p-6 text-center shadow-sm">
            <p className="text-5xl" aria-hidden>👥</p>
            <h3 className="mt-3 text-lg font-black text-[var(--text)]">{thread.title}</h3>
            <p className="mt-1 text-sm text-[var(--dim)]">
              群主：{groupQ.data?.ownerName ?? thread.group?.ownerName ?? "搭子"}
              {groupQ.data ? ` · ${groupQ.data.members.length}人` : ""}
            </p>
            {(groupQ.data?.intro || thread.group?.intro) && (
              <p className="mt-2 text-sm leading-relaxed text-[var(--text)]">
                {groupQ.data?.intro || thread.group?.intro}
              </p>
            )}
            {error && <p role="alert" className="mt-3 font-semibold text-red-500">{error}</p>}
            <div className="mt-5">
              <PinkButton onClick={() => join.mutate()} disabled={join.isPending}>
                {join.isPending ? "加入中…" : "加入群聊"}
              </PinkButton>
            </div>
          </div>
        </div>
      ) : (
      <div className="flex-1 space-y-3 px-4 py-2">
        {(q.data?.messages ?? [])
          .filter((m) => !chatSearch || m.text.toLowerCase().includes(chatSearch.toLowerCase()) || m.senderName.includes(chatSearch))
          .map((m) => {
            const sender = peopleById.get(m.senderKey);
            const avatar = sender ? (
              <button type="button" aria-label={`看${sender.name}的个人资料`}
                onClick={() => setProfilePersonId(sender.id)}
                className="min-h-0 shrink-0 rounded-full leading-none">
                <Avatar p={sender} size={36} />
              </button>
            ) : (
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-sm font-black text-[var(--dim)]" aria-hidden>
                {m.senderName.slice(0, 1)}
              </span>
            );
            const bubble = (
              <p
                className="inline-block max-w-full whitespace-pre-wrap rounded-3xl px-4 py-2.5 text-left text-[var(--text)]"
                style={
                  m.mine
                    ? { background: "var(--accent)", color: "#fff", borderBottomRightRadius: 6 }
                    : { background: "var(--surface)", borderBottomLeftRadius: 6 }
                }
              >
                {m.text}
              </p>
            );
            // 聊天群和私信一样：头像和消息文字放在一排，群里名字在气泡上方
            const isGroupChat = thread.kind !== "dm";
            // 群里名字后面不放时间，放他的级别牌（紫色小牌钻石+数字，
            // 每参加一次活动升一级，1–75 级封顶）和段位牌。私信保留时间。
            const meta = isGroupChat ? (
              <p className="flex items-center gap-1.5 text-[11px] text-[var(--dim)]">
                <span>{m.mine ? "我" : m.senderName}</span>
                {sender && (
                  <span role="img" className="inline-flex items-center gap-1"
                    aria-label={`${m.mine ? "我" : m.senderName}级别${sender.level}级，段位${rankOf(sender.medalLevel).name}`}>
                    <MedalCountPlaque level={sender.level} />
                    <RankPlaque level={sender.medalLevel} />
                  </span>
                )}
              </p>
            ) : (
              <p className="text-[11px] text-[var(--dim)]">
                {m.mine ? "我" : m.senderName} · {new Date(m.createdAt).toLocaleTimeString("zh-CN", { hour: "numeric", minute: "2-digit" })}
              </p>
            );
            return (
              <div key={m.id} className={`flex items-start gap-2 ${m.mine ? "flex-row-reverse" : ""}`}>
                {avatar}
                <div className={`flex max-w-[75%] flex-col ${m.mine ? "items-end" : "items-start"}`}>
                  {isGroupChat && <div className="mb-0.5 px-1">{meta}</div>}
                  {bubble}
                  {!isGroupChat && <div className="mt-0.5">{meta}</div>}
                </div>
              </div>
            );
          })}
        {q.data && q.data.messages.length === 0 && (
          <p className="py-10 text-center text-sm text-[var(--dim)]">
            还没有消息，打个招呼吧 👋
          </p>
        )}
        {q.error && (
          <p role="alert" className="py-10 text-center font-semibold text-red-500">
            {q.error instanceof Error ? q.error.message : "加载失败"}
          </p>
        )}
        <div ref={bottomRef} />
      </div>
      )}

      {(!isGroup || joined) && (
      <div className="sticky bottom-0 bg-[var(--bg)]/95 px-4 pb-safe backdrop-blur">
        {error && <p role="alert" className="pb-1 text-sm font-semibold text-red-500">{error}</p>}
        <form
          className="flex gap-2 py-3"
          onSubmit={(e) => { e.preventDefault(); if (text.trim()) send.mutate(); }}
        >
          <button type="button" aria-label="加个表情" onClick={() => setText((t) => `${t}😊`)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-xl font-black text-[var(--text)] shadow-sm">
            ＋
          </button>
          <input aria-label="输入消息" {...FIELDS.sendMessage.text} className={`${inputCls} rounded-full`} value={text}
            onChange={(e) => setText(e.target.value)} placeholder="发消息" />
          <button type="submit" disabled={send.isPending || !text.trim()} aria-label="发送"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-black text-white disabled:opacity-50"
            style={{ background: "var(--accent)" }}>
            ↑
          </button>
        </form>
      </div>
      )}
      {state && profilePersonId && peopleById.get(profilePersonId) && (
        <PersonProfileSheet
          p={peopleById.get(profilePersonId) as Profile}
          state={state}
          onClose={() => setProfilePersonId(null)}
          onDm={(pp) => { setProfilePersonId(null); onDm(pp); }}
        />
      )}
      {isGroup && showGroup && (
        <GroupSettingsSheet
          groupId={Number(thread.ref)}
          state={state}
          onClose={() => setShowGroup(false)}
          onLeft={() => { setShowGroup(false); onBack(); }}
          onProfile={(person) => { setShowGroup(false); setProfilePersonId(person.id); }}
        />
      )}
    </div>
  );
}

function GroupSettingsSheet({
  groupId, state, onClose, onLeft, onProfile,
}: {
  groupId: number;
  state?: State;
  onClose: () => void;
  onLeft: () => void;
  onProfile: (p: Profile) => void;
}) {
  const invalidate = useInvalidate();
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const q = useQuery({
    queryKey: ["group", String(groupId)],
    queryFn: () => api.getGroup({ groupId }),
  });
  const done = () => { invalidate(); };
  const onErr = (e: unknown) => setError(e instanceof Error ? e.message : "操作失败");
  const addMembers = useMutation({
    mutationFn: (memberKeys: string[]) => api.addGroupMembers({ groupId, memberKeys }),
    onSuccess: done, onError: onErr,
  });
  const removeMember = useMutation({
    mutationFn: (profileKey: string) => api.removeGroupMember({ groupId, profileKey }),
    onSuccess: done, onError: onErr,
  });
  const leave = useMutation({
    mutationFn: () => api.leaveGroup({ groupId }),
    onSuccess: () => { done(); onLeft(); }, onError: onErr,
  });
  const setHidden = useMutation({
    mutationFn: (hidden: boolean) => api.setGroupHidden({ groupId, hidden }),
    onSuccess: done, onError: onErr,
  });
  const del = useMutation({
    mutationFn: () => api.deleteGroup({ groupId }),
    onSuccess: () => { done(); onLeft(); }, onError: onErr,
  });
  const g = q.data;
  const memberKeys = new Set((g?.members ?? []).map((m) => m.profileKey));
  const candidates = (state?.people ?? []).filter((person) => !memberKeys.has(person.id));
  return (
    <Sheet title={g ? `👥 ${g.name}` : "群成员"} onClose={onClose}>
      {q.isPending && <p className="p-4 text-center text-[var(--dim)]">加载中…</p>}
      {g && (
        <div className="space-y-5">
          <div>
            <p className="font-bold text-[var(--text)]">
              👑 群主：{g.ownerName}{g.isOwner ? "（我）" : ""} · {g.members.length}人
            </p>
            {g.intro && <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">{g.intro}</p>}
            <p className="mt-1 text-sm font-bold text-[var(--dim)]">
              {g.hidden ? "🙈 隐藏群：只有群成员能看到" : "🌐 公开群：大家都能看到和加入"}
            </p>
            {g.isOwner && (
              <button type="button"
                aria-label={g.hidden ? "把群改成公开" : "把群改成隐藏"}
                onClick={() => setHidden.mutate(!g.hidden)}
                disabled={setHidden.isPending}
                className="mt-2 rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-extrabold text-[var(--text)] shadow-sm">
                {g.hidden ? "🌐 改成公开群" : "🙈 改成隐藏群"}
              </button>
            )}
          </div>
          <div>
            <h3 className="font-extrabold text-[var(--text)]">群成员</h3>
            <div className="mt-2 space-y-1">
              {g.members.map((m) => {
                const person = state?.me?.id === m.profileKey
                  ? state.me
                  : state?.people.find((x) => x.id === m.profileKey);
                return (
                <div key={m.profileKey} className="flex items-center gap-3 rounded-2xl bg-[var(--surface)] p-3">
                  {person ? (
                    <button type="button" aria-label={`看${person.name}的个人资料`}
                      onClick={() => onProfile(person)}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left">
                      <Avatar p={person} size={40} />
                      <span className="min-w-0 truncate font-bold text-[var(--text)]">
                        {m.name}
                        {m.role === "owner" && (
                          <span className="ml-2 rounded-full px-2 py-0.5 text-xs font-black text-white"
                            style={{ background: "var(--accent)" }}>👑 群主</span>
                        )}
                      </span>
                    </button>
                  ) : (
                  <span className="min-w-0 flex-1 truncate font-bold text-[var(--text)]">
                    {m.name}
                    {m.role === "owner" && (
                      <span className="ml-2 rounded-full px-2 py-0.5 text-xs font-black text-white"
                        style={{ background: "var(--accent)" }}>👑 群主</span>
                    )}
                  </span>
                  )}
                  {g.isOwner && m.role !== "owner" && (
                    <button type="button" aria-label={`把${m.name}移出群`}
                      onClick={() => removeMember.mutate(m.profileKey)}
                      disabled={removeMember.isPending}
                      className="shrink-0 rounded-full bg-[var(--bg)] px-3 py-1.5 text-sm font-bold text-red-500">
                      移出
                    </button>
                  )}
                </div>
                );
              })}
            </div>
          </div>
          {g.isOwner && candidates.length > 0 && (
            <div>
              <h3 className="font-extrabold text-[var(--text)]">拉搭子进群（群主）</h3>
              <div className="mt-2 space-y-1">
                {candidates.map((person) => (
                  <div key={person.id} className="flex items-center gap-3 rounded-2xl bg-[var(--surface)] p-3">
                    <Avatar p={person} size={40} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-bold text-[var(--text)]">{person.name}</span>
                      <span className="block truncate text-sm text-[var(--dim)]">{person.city}</span>
                    </span>
                    <button type="button" aria-label={`拉${person.name}进群`}
                      onClick={() => addMembers.mutate([person.id])}
                      disabled={addMembers.isPending}
                      className="shrink-0 rounded-full px-4 py-1.5 text-sm font-extrabold text-white"
                      style={{ background: "var(--accent)" }}>
                      拉进群
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
          {error && <p role="alert" className="font-semibold text-red-500">{error}</p>}
          {g.isOwner ? (
            confirmDelete ? (
              <div className="space-y-2">
                <p className="text-center font-bold text-[var(--text)]">
                  解散这个群？群聊记录会一起删掉
                </p>
                <button type="button" onClick={() => del.mutate()} disabled={del.isPending}
                  className="w-full rounded-full bg-red-500 py-3.5 font-extrabold text-white">
                  {del.isPending ? "解散中…" : "确认解散群"}
                </button>
                <button type="button" onClick={() => setConfirmDelete(false)}
                  className="w-full rounded-full bg-[var(--surface)] py-3 font-bold text-[var(--text)]">
                  先不解散
                </button>
              </div>
            ) : (
              <button type="button" onClick={() => setConfirmDelete(true)}
                className="w-full rounded-full bg-[var(--surface)] py-3.5 font-extrabold text-red-500">
                解散群（群主）
              </button>
            )
          ) : g.joined ? (
            <button type="button" onClick={() => leave.mutate()} disabled={leave.isPending}
              className="w-full rounded-full bg-[var(--surface)] py-3.5 font-extrabold text-red-500">
              {leave.isPending ? "退出中…" : "退出群聊"}
            </button>
          ) : null}
        </div>
      )}
    </Sheet>
  );
}

// ---------- 纽约（纽约旅游：五大区景点 / 博物馆 / 地标 / 公园 / 餐馆 / 游行 / 交通） ----------

type NySpot = {
  name: string; en: string; kind: string; borough: string;
  desc: string; lat: number; lng: number;
  group?: string; // 大分类行（如华人区、法拉盛吃喝），没有就按 kind 归行
};

const NY_SPOTS: NySpot[] = [
  // ===== 曼哈顿 · 博物馆 =====
  // ===== 曼哈顿 · 地标 =====
  // ===== 曼哈顿 · 公园 / 景点 =====
  // ===== 曼哈顿 · 餐馆 =====
  // 纽约最有名的打卡网红店（地址坐标 2026-12-23 核对）
  // ===== 曼哈顿 · 游行 =====
  // ===== 布鲁克林 =====
  // ===== 皇后区 =====
  // ===== 布朗克斯 =====
  // ===== Staten Island =====
  // ===== 沙滩（最美沙滩） =====
  // ===== 唐人街（最上面一排）：老唐人街 / 法拉盛 / BK / 科罗娜 / Elmhurst / 其余 =====
  // ===== 韩国 Spa 泡澡（SoJo 这种汗蒸幕） =====

  // ===== 长岛里面：有名的中餐馆（地址坐标 2026-12-23 经地理编码核对） =====
  // ===== 唐人街里面补：附近的中国超市 + 喝茶的 + 福州餐馆 =====
  // ===== BK 里面补：喝茶的 + 福州餐馆 =====
  // ===== 法拉盛里面补：有名的中餐馆 =====
  // ===== 景点 / 公园补：五大区有名的 =====
  // ===== 购物大类：逛街 + 跳蚤市场 =====
  // ===== 酒店：纽约性价比最高的30家（房价随日期变，点开查实时房价预订） =====
  // ===== 游行活动补：纽约每年的游行和大活动 =====
  // ===== 纽约周边活动：新泽西/宾州热气球、放天灯、骑行（2026-12-23 网上核对） =====
  // ===== 宾夕法尼亚店：费城和宾州有名的店（2026-12-23 网上核对地址坐标） =====
  // ===== 冰淇淋店：纽约州、新泽西、宾夕法尼亚有名的（2026-12-23 网上核对） =====
  // ===== 羽毛球馆：纽约和周边打羽毛球的地方（2026-12-23 网上核对） =====
  { name: "🏸 纽约羽毛球中心（法拉盛）", en: "132-70 34th Ave, Flushing, NY 11354 · 法拉盛", kind: "羽毛球", borough: "皇后区", desc: "法拉盛华人最常去的羽毛球馆，7片场地，开到半夜，还有深夜场。可以订场也可以散打，有教练课和穿线服务，离 Main St 地铁站步行几分钟。💰预订约$20-22/人，walk-in约$22-24，整场$100/小时（工作日）/$120/小时（周末）；🕐开到半夜12点，建议提前预订；不用买会员，10次卡$180/20次卡$300多馆通用（2026-12查）", lat: 40.76555, lng: -73.83454 },
  { name: "🏸 Sunset Park 羽毛球中心", en: "128 44th St, Brooklyn, NY 11232 · 布鲁克林", kind: "羽毛球", borough: "布鲁克林", desc: "2026年新开的大型羽毛球馆，12片专业场地、高天花板，离八大道华人区不远，N/R/W 地铁两条街。散打、订场、成人和青少年训练都有。💰$20/人（周一至四）/$22/人（周五至日）；🕐周一至五17:00-24:00、周末8:00-24:00；不用买会员，10次卡$180/20次卡$300（2026-12查）", lat: 40.65331, lng: -74.01507 },
  { name: "🏸 Brooklyn Badminton Center", en: "14 Woodward Ave, Ridgewood, NY 11385", kind: "羽毛球", borough: "皇后区", desc: "7片比赛级场地、30英尺高天花板，场地新、灯光好，有私教课和 Yonex 专卖，布鲁克林和皇后区交界。💰预订$20-22/人，walk-in$23-24，整场$100-120/小时，Game Night$15；🕐平日下午到半夜、周末9:00-24:00（每天时段不同）；不用买会员，10次卡$180/20次卡$300（2026-12查）", lat: 40.71333, lng: -73.9208 },
  { name: "🏸 Kotofit 法拉盛", en: "25-10 Ulmer St, Flushing, NY 11354 · 法拉盛 College Point", kind: "羽毛球", borough: "皇后区", desc: "新式羽毛球馆，6片羽毛球场加乒乓球桌，手机 App 订场，有回放摄像头，开到凌晨。💰散打$10-22/人，整场非高峰$50/小时、高峰$70/小时；🕐每天6:00-凌晨2:00；不用买会员，手机App订场，会员$45/69/99三档（2026-12查）", lat: 40.77619, lng: -73.83969 },
  { name: "🏸 Tiger Badminton", en: "97-30 Queens Blvd, Rego Park, NY 11374 · 皇后区", kind: "羽毛球", borough: "皇后区", desc: "Rego Park 的羽毛球训练中心，订场和培训都有，华人教练多。💰整场$100/小时（工作日）/$120/小时（周末），散打约$20/小时，租拍$6；🕐平日下午到半夜、周日10:00-24:00（以官网为准）；不用买会员，10次卡$170（2026-12查）", lat: 40.72852, lng: -73.85937 },
  { name: "🏸 曼哈顿羽毛球俱乐部（18街）", en: "351 W 18th St, New York, NY 10011 · 曼哈顿 Chelsea", kind: "羽毛球", borough: "曼哈顿", desc: "曼哈顿下城的羽毛球场，在 Humanities 高中体育馆，周二晚上开放，5片场地，要提前预约。💰$28/人/场；🕐周二19:00-23:00；按次预订，不用买会员（2026-12查）", lat: 40.74323, lng: -74.00257 },
  { name: "🏸 曼哈顿羽毛球俱乐部（上东76街）", en: "220 E 76th St, New York, NY 10021 · 曼哈顿上东", kind: "羽毛球", borough: "曼哈顿", desc: "曼哈顿上东的羽毛球场，在 Robert Wagner 学校体育馆，周三和周五晚上开放，要提前预约。💰$28/人/场；🕐周三、周五18:30-20:45；按次预订，不用买会员（2026-12查）", lat: 40.77176, lng: -73.9577 },
  { name: "🏸 Brooklyn Badminton", en: "2485 Stillwell Ave, Brooklyn, NY 11223 · 布鲁克林", kind: "羽毛球", borough: "布鲁克林", desc: "1993年成立的老牌羽毛球俱乐部，在 John Dewey 高中体育馆，8片场地，D 车 Bay 50th St 站旁边。💰$15/人/场，学生儿童$10，整场$90/小时，租拍$5；🕐周一至五19:00-23:00、周六13:00-18:00、周日10:00-18:00；walk-in不用买会员（2026-12查）", lat: 40.58753, lng: -73.98335 },
  { name: "🏸 International Badminton Center（艾迪森）", en: "3775 Park Ave, Edison, NJ 08820 · 新泽西艾迪森", kind: "羽毛球", borough: "新泽西", desc: "新泽西第一家专业羽毛球馆，6片奥运标准场地，艾迪森华人常去，散打和专业训练都有，要提前订场。💰整场2人$50/4人$80/6人$120，散打$12起，周一至五16:00-18:00整场$60；🕐周一至五9:00-23:00、周末8:00-23:00；不能walk-in，要在CourtReserve预订，不用买会员（2026-12查）", lat: 40.57217, lng: -74.38688 },
  { name: "🏸 Jersey City 羽毛球俱乐部", en: "95 Broadway, Jersey City, NJ 07306 · 新泽西 JC", kind: "羽毛球", borough: "新泽西", desc: "JC 的羽毛球俱乐部，周五晚上和周末开放，住 JC 和曼哈顿西边过去方便。💰散打$14/2小时，整场$56/2小时（最多4人）；🕐周五18:00-23:00、周六13:00-19:00；不用买会员，会员$72/月（2026-12查）", lat: 40.73617, lng: -74.07258 },
  { name: "🏸 Long Island Badminton Center（长岛）", en: "260 Spagnoli Rd, Melville, NY 11747 · 长岛", kind: "羽毛球", borough: "长岛", desc: "长岛专业羽毛球中心，在 Melville，散打、订场、青少年和成人训练都有，长岛华人打球常去。💰10次卡$180/20次卡$300（单次价以官网为准）；🕐每天约7:00-24:00按预订浮动；不用买会员，次卡多馆通用（2026-12查）", lat: 40.76228, lng: -73.43626 },
  { name: "🏸 Long Island Sports Center（长岛 Roslyn）", en: "22 Lumber Rd, Roslyn, NY 11576 · 长岛", kind: "羽毛球", borough: "长岛", desc: "长岛 Roslyn 的羽毛球馆，离大颈、贝赛不远，平日下午到晚上、周末全天开放。💰整场价以官网预订页为准；🕐周一至五15:00-22:00、周末8:00-23:00；要提前预订、不能walk-in，不用买会员（2026-12查）", lat: 40.8012, lng: -73.6515 },
  { name: "🏸 Chelsea Piers 羽毛球（Stamford）", en: "1 Blachley Rd, Stamford, CT 06902 · Stamford", kind: "羽毛球", borough: "Stamford", desc: "Stamford 的 Chelsea Piers 大型运动中心，里面有羽毛球场，住康州、Westchester 过去方便。💰羽毛球活动约$22/2小时（Heylo报名）；🕐场馆周一至四5:00-22:00、周五5:00-21:00、周六7:00-20:00、周日7:00-19:00，羽毛球场次以报名页为准（2026-12查）", lat: 41.05177, lng: -73.51611 },
  { name: "🏸 Racquet Club of Stamford 羽毛球", en: "45 Grove St, New Canaan, CT 06840 · Stamford 旁边", kind: "羽毛球", borough: "Stamford", desc: "Stamford 羽毛球俱乐部，每周在 New Canaan Racquet Club 组织羽毛球局，男女混双、社交打球，没拍子也有备用的。💰$10/人/场；🕐不定期周四/五/六晚上，在CourtReserve报名；不用买会员（2026-12查）", lat: 41.14374, lng: -73.49932 },
  { name: "🏸 Stamford YMCA 羽毛球", en: "909 Washington Blvd, Stamford, CT 06901 · Stamford", kind: "羽毛球", borough: "Stamford", desc: "Stamford 市中心 YMCA，里面有羽毛球场，住 Stamford 就近打球。⚠️据报道Stamford YMCA已于2024年3月底永久关闭，去之前先确认（2026-12查）", lat: 41.05236, lng: -73.54174 },
  { name: "🏸 Bensonhurst Dragon 羽毛球俱乐部（布鲁克林）", en: "1400 Benson Ave, Brooklyn, NY 11228 · 布鲁克林", kind: "羽毛球", borough: "布鲁克林", desc: "布鲁克林 Bensonhurst 的华人羽毛球俱乐部，离八大道、86街华人区不远，周末有球局。💰周六场walk-in$20/人，Bensonhurst场$15/人；🕐周六15:30-18:30，周五场时间以官网为准；私人俱乐部，要先登记（2026-12查）", lat: 40.610652, lng: -74.013133 },
  // ===== 滑雪：纽约周边滑雪场（近的当天来回，远的周末去；2026-12-23 地址核对） =====
  { name: "🎿 Big SNOW 室内滑雪", en: "1 American Dream Way, East Rutherford, NJ 07073 · 新泽西", kind: "滑雪", borough: "新泽西", desc: "American Dream 商场里的室内滑雪场，一年四季都能滑，离纽约约半小时，新手练活最方便。💰2小时$59.99（不含租赁），必须提前网上买、无现场票；🕐周一至四13:00-20:00、周五13:00-21:00、周六10:00-21:00、周日10:00-20:00（2026-12查）", lat: 40.80762, lng: -74.07058 },
  { name: "🎿 Campgaw Mountain", en: "200 Campgaw Rd, Mahwah, NJ 07430 · 新泽西", kind: "滑雪", borough: "新泽西", desc: "新泽西小雪场，离纽约约1小时，坡缓适合新手和带孩子，有夜场和雪圈。💰周末全天$69，周一至四$43、周五$49，分段票$37-59；🕐周一至四14:00-20:00、周五13:00-22:00、周六8:30-22:00、周日8:30-20:00，有夜场（2026-12查）", lat: 41.05987, lng: -74.18341 },
  { name: "🎿 Mountain Creek", en: "200 Route 94, Vernon, NJ 07462 · 新泽西", kind: "滑雪", borough: "新泽西", desc: "新泽西最大的雪场，离纽约约1个半小时，雪道多、有地形公园，华人常去当天来回。💰周末$119.99、平日$99.99，15:00后Twilight票周末$79.99/平日$59.99，只在网上卖；🕐约9:00-21:00有夜场，以官网雪况报告为准（2026-12查）", lat: 41.19133, lng: -74.5046 },
  { name: "🎿 Mount Peter", en: "51 Old Mount Peter Rd, Warwick, NY 10990 · 纽约上州", kind: "滑雪", borough: "纽约上州", desc: "纽约州最老的家庭雪场，离纽约约1个半小时，新手免费教学出名，适合第一次滑雪。💰周末$89、平日$75，Twilight票$49-65；🕐周一关，周二至四10:00-20:00、周五10:00-20/21:00、周六8:30-20:00、周日8:30-18:00（2026-12查）", lat: 41.24502, lng: -74.29735 },
  { name: "🎿 Thunder Ridge", en: "137 Birch Hill Rd, Patterson, NY 12563 · 纽约上州", kind: "滑雪", borough: "纽约上州", desc: "Putnam County 小雪场，离纽约约1个半小时，夜场开到晚，下班去滑一晚也行。💰周末全天$86、平日$55，15:00-21:00夜票$60-65；🕐周一至五10:00-21:00、周六9:00-21:00、周日9:00-17:00（2026-12查）", lat: 41.51142, lng: -73.57857 },
  { name: "🎿 Holiday Mountain", en: "99 Holiday Mountain Rd, Monticello, NY 12701 · Catskills", kind: "滑雪", borough: "纽约上州", desc: "Catskills 边上的家庭雪场，离纽约约2小时，人少不排队。💰周六$85、周日$80、周二至五$60；🕐周一关，周二至四15:00-20:00、周五15:00-21:00、周六9:00-20:00、周日9:00-17:00（2026-12查）", lat: 41.6269, lng: -74.60872 },
  { name: "🎿 Camelback Mountain", en: "301 Resort Dr, Tannersville, PA 18372 · 宾州 Poconos", kind: "滑雪", borough: "宾州", desc: "Poconos 最大的雪场之一，离纽约约1个半到2小时，雪道、雪圈、室内水上乐园都有，适合一家人周末。💰动态价$60起（周末常见约$89），15:00后Twilight$39起，Ikon Pass可用；🕐每天9:00-21:00有夜场（2026-12查）", lat: 41.05157, lng: -75.3554 },
  { name: "🎿 Shawnee Mountain", en: "401 Hollow Rd, East Stroudsburg, PA 18301 · 宾州 Poconos", kind: "滑雪", borough: "宾州", desc: "Poconos 家庭雪场，离纽约约1个半小时，坡度友好，新手和孩子多。💰周末$90、平日$70，15:00-21:00夜票$55；🕐周一至二9:00-16:00、周三至日9:00-21:00（2026-12查）", lat: 41.03895, lng: -75.08222 },
  { name: "🎿 Blue Mountain", en: "1660 Blue Mountain Dr, Palmerton, PA 18071 · 宾州", kind: "滑雪", borough: "宾州", desc: "宾州落差最大的雪场之一，离纽约约2小时，雪道长、高手道多。💰8小时票$55起，16:00后夜票$41起，必须网上买动态价，Ikon Pass可用；🕐周一至五9:00-21:00、周末8:00-21:00（2026-12查）", lat: 40.80946, lng: -75.53066 },
  { name: "🎿 Jack Frost / Big Boulder", en: "434 Jack Frost Mountain Rd, Lake Harmony, PA 18624 · 宾州 Poconos", kind: "滑雪", borough: "宾州", desc: "Poconos 两个雪场一张票，Jack Frost 雪质好、Big Boulder 有夜场和地形公园，离纽约约2小时。💰网上平日$85/周末$109（窗口$94/$121），Big Boulder夜票约$55，Epic Pass可用；🕐Jack Frost平日9:00-16:00、周末8:30-16:00无夜场，Big Boulder夜场15:00到20:00-22:00（2026-12查）", lat: 41.10748, lng: -75.65326 },
  { name: "🎿 Montage Mountain", en: "1000 Montage Mountain Rd, Scranton, PA 18507 · 宾州", kind: "滑雪", borough: "宾州", desc: "Scranton 旁边的雪场，离纽约约2个半小时，有宾州最陡的雪道之一，人相对少。💰全天$99、8小时$93，16:00-21:00夜票$64，周一至四$45含租赁（非假日）；🕐每天9:00-21:00（2026-12查）", lat: 41.35085, lng: -75.66222 },
  { name: "🎿 Elk Mountain", en: "344 Elk Mountain Rd, Union Dale, PA 18470 · 宾州", kind: "滑雪", borough: "宾州", desc: "宾州雪质口碑最好的雪场，离纽约约2个半到3小时，雪道长、林间道多。💰8小时票周末$98/周五$86/周一至四$82，夜票周四至六$44-45；🕐周日至三8:30-16:30、周四至六8:30-21:00（2026-12查）", lat: 41.72334, lng: -75.55346 },
  { name: "🎿 Hunter Mountain", en: "64 Klein Ave, Hunter, NY 12442 · Catskills", kind: "滑雪", borough: "纽约上州", desc: "Catskills 最有名的雪场，离纽约约2个半小时，雪道陡、造雪强，华人滑雪群常去。💰动态价提前买约$115起、旺季约$155起、窗口约$179，Epic Pass可用；🕐平日9:00-16:00、周末8:30-16:00（2026-12查）", lat: 42.20466, lng: -74.21113 },
  { name: "🎿 Windham Mountain", en: "19 Resort Dr, Windham, NY 12496 · Catskills", kind: "滑雪", borough: "纽约上州", desc: "Catskills 高端雪场，离纽约约2个半小时，雪道宽整、缆车快，适合中级。💰动态价提前买$99-149、窗口可达$225，限量要提前买；🕐周一至五9:00-16:00、周末8:00-16:00（2026-12查）", lat: 42.29885, lng: -74.25603 },
  { name: "🎿 Belleayre Mountain", en: "181 Galli Curci Rd, Highmount, NY 12441 · Catskills", kind: "滑雪", borough: "纽约上州", desc: "纽约州营雪场，离纽约约2个半到3小时，票价实在，新手区和高手道分开。💰周末约$122、周五$116、平日$76，周末只在网上卖、卖完无现场票；🕐每天9:00-16:00（2026-12查）", lat: 42.14211, lng: -74.51916 },
  { name: "🎿 Plattekill Mountain", en: "469 Plattekill Rd, Roxbury, NY 12474 · Catskills", kind: "滑雪", borough: "纽约上州", desc: "Catskills 的粉雪小雪场，离纽约约3小时，人少、天然雪多，只开周末和节假日为主。💰周末提前买$107-114、周五$87-94；🕐只开周五至日和假日8:45-16:15（2026-12查）", lat: 42.2892, lng: -74.65291 },
  { name: "🎿 Catamount Mountain", en: "78 Catamount Rd, Hillsdale, NY 12529 · 纽约/麻州交界", kind: "滑雪", borough: "纽约上州", desc: "纽约和麻州交界的雪场，离纽约约2个半小时，新手区大，适合一家人。💰动态价旺季最高$116，提前买更便宜；🕐平日9:00-16:00、周末8:30-16:00，夜场周三至四15:00-20:00、周五至六15:00-21:00（2026-12查）", lat: 42.16917, lng: -73.47685 },
  { name: "🎿 Ski Butternut", en: "380 State Rd, Great Barrington, MA 01230 · 麻州", kind: "滑雪", borough: "麻州", desc: "麻州 Berkshires 家庭雪场，离纽约约2个半小时，票价便宜、坡缓。💰网上周末$90/假日$95/周一至四$40/周五$25；🕐周一至五9:00-16:00、周末8:15-16:00（2026-12查）", lat: 42.18365, lng: -73.32004 },
  { name: "🎿 Mohawk Mountain", en: "46 Great Hollow Rd, Cornwall, CT 06796 · 康州", kind: "滑雪", borough: "康州", desc: "康州最大的雪场，离纽约约2小时，造雪强、夜场好，住康州和 Westchester 方便。💰8小时票周末$83/平日$47，16:00后夜票$42；🕐周一12:00-20:00、周二至四10:00-20:00、周五10:00-21:30、周六8:30-21:30、周日8:30-16:00（2026-12查）", lat: 41.83821, lng: -73.31519 },
  { name: "🎿 Ski Sundown", en: "126 Ratlum Rd, New Hartford, CT 06057 · 康州", kind: "滑雪", borough: "康州", desc: "康州雪场，离纽约约2个半小时，有夜场和地形公园。💰旺季8小时$79/淡季$70，18:00-22:00夜票$46；🕐平日9:00-22:00、周末8:00-22:00（2026-12查）", lat: 41.88464, lng: -72.94677 },
  { name: "🎿 Mount Southington", en: "396 Mount Vernon Rd, Plantsville, CT 06479 · 康州", kind: "滑雪", borough: "康州", desc: "康州中部小雪场，离纽约约2小时，新手和孩子练活好去处。💰8小时$78、夜票$49，平日9:00-15:00特价$45；🕐周一至四9:00-21:00、周五9:00-22:00、周六8:30-22:00、周日8:30-20:00（2026-12查）", lat: 41.58212, lng: -72.92488 },
  { name: "🎿 Powder Ridge", en: "99 Powder Hill Rd, Middlefield, CT 06455 · 康州", kind: "滑雪", borough: "康州", desc: "康州雪场，离纽约约2小时，有雪圈和夜场，适合一家人。💰成人8小时$69，提前网上买；🕐有夜场，完整时段以官网为准（2026-12查）", lat: 41.50708, lng: -72.7288 },
  { name: "🎿 Mount Snow", en: "39 Mount Snow Rd, West Dover, VT 05356 · 佛蒙特", kind: "滑雪", borough: "佛蒙特", desc: "佛蒙特南部大雪场，离纽约约3个半到4小时，周末两天滑雪首选之一。💰动态价提前买周六约$119/平日约$105、窗口$176-199，Epic Pass可用；🕐平日9:00-16:00、周末8:00-16:00（2026-12查）", lat: 42.96983, lng: -72.89605 },
  { name: "🎿 Stratton Mountain", en: "5 Village Lodge Rd, Stratton, VT 05155 · 佛蒙特", kind: "滑雪", borough: "佛蒙特", desc: "佛蒙特高端雪场，离纽约约4小时，雪道宽、山下小镇热闹。💰动态价提前买$94-183、窗口周末$185-229，Ikon Pass可用；🕐平日9:00-16:00、周末8:30-16:00（2026-12查）", lat: 43.11383, lng: -72.90509 },
  { name: "🎿 Okemo Mountain", en: "77 Okemo Ridge Rd, Ludlow, VT 05149 · 佛蒙特", kind: "滑雪", borough: "佛蒙特", desc: "佛蒙特家庭大雪场，离纽约约4个半小时，雪道整、缆车快，适合中级。💰动态价提前买$105起（旺季平日约$169/周末约$231），Epic Pass可用；🕐平日9:00-16:00、周末8:00-16:00（2026-12查）", lat: 43.40162, lng: -72.71639 },
  { name: "🎿 Killington Resort", en: "4763 Killington Rd, Killington, VT 05751 · 佛蒙特", kind: "滑雪", borough: "佛蒙特", desc: "东部最大的雪场，离纽约约5小时，雪季最长，高手和周末大 trip 去这里。💰动态价旺季网上约$203、最高$225，只在网上卖，Ikon Pass可用；🕐周一至五9:00-16:00、周末和旺季8:00-16:00（2026-12查）", lat: 43.61982, lng: -72.8027 },
  { name: "🎿 Gore Mountain", en: "793 Peaceful Valley Rd, North Creek, NY 12853 · Adirondacks", kind: "滑雪", borough: "纽约上州", desc: "纽约州营大雪场，离纽约约4小时，雪道多、人比佛蒙特少。💰窗口$134、提前网上买约$121起（动态价）；🕐每天8:30-16:00（2026-12查）", lat: 43.67851, lng: -73.99154 },
  { name: "🎿 Whiteface Mountain", en: "5021 NY-86, Wilmington, NY 12997 · Adirondacks", kind: "滑雪", borough: "纽约上州", desc: "冬奥会雪场，东部落差最大，离纽约约5小时，高手挑战，顺路玩 Lake Placid。💰窗口约$134、提前网上买更便宜；🕐每天8:30-16:00（2026-12查）", lat: 44.35367, lng: -73.86137 },
  // ===== 农场：纽约周边摘果子、看动物、农场活动（2026-12-23 地址核对） =====
  // ===== 25家必吃中餐厅补齐（用户榜单，按地区放；已有的不重复） =====
  // ===== 法拉盛吃喝：有名的国内餐馆 + 吃的喝的（地址坐标 2026-12-23 经地理编码核对） =====
  // ===== 八大道里面：中餐馆 / 奶茶店 / 打卡点（地址坐标 2026-12-23 核对） =====
  // ===== 曼哈顿唐人街里面的打卡点 =====
  // ===== 附近山岛休闲公园（徒步休闲游） =====
  // ===== 长岛的好公园（地图上也标出来） =====
  // ===== 骑马的公园 / 马场 =====
  // ===== 钓鱼 =====
  // ===== 探索 · 骑行 =====
  { name: "中央公园环线", en: "Central Park Loop · Manhattan", kind: "骑行", borough: "曼哈顿", desc: "6.1英里环线，哈林山有爬坡，周末骑行圣地", lat: 40.7829, lng: -73.9654 },
  { name: "哈德逊河绿道", en: "Hudson River Greenway", kind: "骑行", borough: "曼哈顿", desc: "炮台公园到Inwood沿河专用道，约11英里", lat: 40.72, lng: -74.01 },
  { name: "布鲁克林大桥骑行", en: "Brooklyn Bridge", kind: "骑行", borough: "布鲁克林", desc: "过桥到DUMBO，夜景最美", lat: 40.7061, lng: -73.9969 },
  { name: "展望公园环线", en: "Prospect Park Loop", kind: "骑行", borough: "布鲁克林", desc: "3.35英里环线，丘陵起伏", lat: 40.6602, lng: -73.969 },
  { name: "法拉盛草原骑行", en: "Flushing Meadows Corona Park", kind: "骑行", borough: "皇后区", desc: "环湖平路，适合休闲骑", lat: 40.74, lng: -73.8407 },
  { name: "海岸大道绿道", en: "Shore Parkway Greenway", kind: "骑行", borough: "布鲁克林", desc: "沿海湾骑到Caesars Bay一带", lat: 40.585, lng: -74.005 },
  { name: "牙买加湾环线", en: "Jamaica Bay Greenway", kind: "骑行", borough: "皇后区", desc: "环湾湿地，观鸟骑行", lat: 40.615, lng: -73.84 },
  { name: "布朗克斯河绿道", en: "Bronx River Greenway", kind: "骑行", borough: "布朗克斯", desc: "沿河到动物园和植物园", lat: 40.85, lng: -73.87 },
  { name: "老克罗顿水道", en: "Old Croton Aqueduct Trail", kind: "骑行", borough: "Westchester", desc: "沿老水渠到Croton水坝，约26英里", lat: 41.05, lng: -73.87 },
  { name: "南县步道", en: "South County Trailway", kind: "骑行", borough: "Westchester", desc: "旧铁路改的平路，Yonkers往北", lat: 40.95, lng: -73.87 },
  { name: "琼斯海滩自行车道", en: "Jones Beach Bikeway", kind: "骑行", borough: "长岛", desc: "Cedar Creek到Jones Beach海边骑行", lat: 40.63, lng: -73.53 },
  { name: "贝斯佩奇自行车道", en: "Bethpage Bikeway", kind: "骑行", borough: "长岛", desc: "Bethpage州立公园往南到Massapequa", lat: 40.72, lng: -73.49 },
  // ===== 探索 · 越野 off road =====
  { name: "Rausch Creek越野公园", en: "Rausch Creek Off Road Park · PA", kind: "越野", borough: "宾州", desc: "东海岸最有名的汽车越野公园：3000英亩、80多迈岩石路线。🛻路线分级：绿线简单、蓝线中等、蓝黑、黑线难、红线极难，都有绕行线；名线Crawler Ridge、Crawl Daddy、11号线。💰收费：不用会员也能进，非会员司机+车约$80/天、乘客$30；会员年费$60/人，会员司机$60/天、乘客$20，周末连玩有折扣，季票约$540。🕐时段：周五-周日全年开放不用预约（办公室周五8-3、周六8-4、周日8-3，玩到天黑），周一-周四邮件预约。⚠️只准吉普/皮卡/SUV，ATV摩托不行；最少2辆车组队，自己开。", lat: 40.61, lng: -76.45 },
  { name: "AOAA越野区", en: "Anthracite Outdoor Adventure Area · PA", kind: "越野", borough: "宾州", desc: "宾州大面积越野区：约8000英亩、几百迈路线，吉普和ATV/UTV/摩托都能玩。🛻路线：东区Eastern Reserve各难度都有，西区Western Reserve更难，青少年区；名线The Mammoth极难攀爬（要工作人员安排验车）、Fern Ridge、Barney Rubble；绿线简单、蓝线中等、黑线难、红线极难。💰收费（按人）：全尺寸车1天$40、2天$60、3天$75、年票$250；ATV/UTV司机1天$40年票$250；乘客1天$20年票$60；7-15岁$15（北安普顿县居民半价左右）。日票网上或游客中心买，年票要本人带ID现场办。🕐时段：全年9-5，4点停止进路线，开放日随季节变（多为周五-周一）去前查官网日历。⚠️ATV要DOT头盔护目镜，全尺寸车要防滚架安全带灭火器拖车点，难线要绞盘差速锁，最少2辆车。", lat: 40.78, lng: -76.55 },
  { name: "Reading越野区", en: "Famous Reading Outdoors · PA", kind: "越野", borough: "宾州", desc: "Reading/Pottsville一带矿区越野：多片矿区路线，ATV/UTV/摩托/全尺寸车都能玩。🛻区域：Darkwater、Burma Road、Locust Gap、Ashland Mountain South、Tower City，各难度都有，自己看onX地图开。💰收费：以年会员为主，司机成人$300/年、未成年$250，乘客$70/$50，网上买打印临时证（卡7-10天寄到）；没有常规日票，会员带朋友试玩日司机$60乘客$30（指定周末Darkwater）。车辆要注册+保险（摩托只要保险），最低12岁。🕐时段：每天开，1-3月/10-12月7-5，4-9月7-8，禁夜骑禁露营。⚠️DOT头盔护目镜安全带。", lat: 40.65, lng: -76.2 },
  { name: "沃顿州立森林", en: "Wharton State Forest · NJ", kind: "越野", borough: "新泽西", desc: "松林沙地路，NJ Pine Barrens经典越野：Wharton有官方Visiting Vehicle Use Map标明合法沙路路线，Batsto村、Atsion湖。🛻规矩：合法上路的四驱车（有牌照注册保险、持照司机）走指定沙土/土路不用许可不收费；ATV/SxS/无牌车违法，轮胎超40英寸或超2轴不行；土路限速20mph。🕐时段：一般日出到日落。🏕️营地camping.nj.gov提前订（最长11个月），标准营位新泽西居民$20/晚、外州$25+手续费，禁野营。夏季Batsto停车周末$5/$7。", lat: 39.65, lng: -74.65 },
  { name: "巴斯河州立森林", en: "Bass River State Forest · NJ", kind: "越野", borough: "新泽西", desc: "松林土路加露营：Lake Absegami湖边营地。🛻规矩：合法上路的四驱车（有牌照注册保险、持照司机）走指定沙土/土路不用许可不收费；ATV/SxS/无牌车违法，轮胎超40英寸或超2轴不行；土路限速20mph。🕐时段：一般日出到日落。🏕️营地camping.nj.gov提前订（最长11个月），标准营位新泽西居民$20/晚、外州$25+手续费，禁野营。夏季入园停车：工作日$5/$10、周末$10/$20（阵亡将士纪念日-劳动节）。", lat: 39.62, lng: -74.43 },
  { name: "布伦丹伯恩森林", en: "Brendan T. Byrne State Forest · NJ", kind: "越野", borough: "新泽西", desc: "松林沙路，适合轻越野：Whitesbog蔓越莓村在附近。🛻规矩：合法上路的四驱车（有牌照注册保险、持照司机）走指定沙土/土路不用许可不收费；ATV/SxS/无牌车违法，轮胎超40英寸或超2轴不行；土路限速20mph。🕐时段：一般日出到日落。🏕️营地camping.nj.gov提前订（最长11个月），标准营位新泽西居民$20/晚、外州$25+手续费，禁野营。", lat: 39.88, lng: -74.55 },
  { name: "Brendan T. Byrne State Forest Campground", en: "New Lisbon, NJ · 松林营地越野路线", kind: "越野", borough: "新泽西", desc: "营地越野路线：82个松林营位（每晚约$20/$25，NJ预订），从营地出发走松林沙路轻越野，顺路去 Whitesbog 看蔓越莓沼泽", lat: 39.9, lng: -74.58 },
  { name: "Penn State Forest", en: "Lake Oswego Rd, Jenkins Neck, NJ · 松林沙路越野", kind: "越野", borough: "新泽西", desc: "3366英亩松林荒原，满林子沙土路可四驱越野，无路牌、带GPS。🛻经典环线约8.7迈：Oswego Lake停车场出发→Jenkins Rd→左转Cabin Rd（过Penn Place）→右转Sooy Rd→上Bear Swamp Hill看杜鹃→回Sooy右转Chatsworth Rd→左转Stave Rd穿Pine Plains侏儒松林（树只有约5英尺高）→左转Lost Lane→回停车场。🌲支线：Sooy Rd往东北约3.5迈到West Penn Pygmy Forest；湖东北有1930年代CCC营地遗址，沙路都能开到。⚠️有些路段是深软的白糖沙，要四驱、别单车进；夏天蜱虫多，猎季穿亮色衣服；湖边可野餐、划船钓鱼，无营地（露营去附近Bass River/Wharton）", lat: 39.734, lng: -74.49 },
  { name: "Rock Run Recreation Area", en: "1228 St Lawrence Rd, Patton, PA · 宾州", kind: "越野", borough: "宾州", desc: "宾州大越野公园：约6000英亩、140多迈路线，ATV/UTV/越野摩托/吉普都能进。🛻路线按颜色分：绿线简单、蓝线中等（Water Tower Blue）、黑线难（Big Rock Black），还有黑钻高手线，装备要求随颜色提高。💰收费（按人含税）：成人1天$24、2天$42、3天$56、5天$85，12岁以下1天$16起；季票个人$173、家庭（2大2小）$341，网上买。🕐时段：4-5月周五-周日9-7，6-9月周三-周日9-7，10月周五-周日9-7，11-3月关门。⚠️头盔必戴，OHV最少2辆车，自己开。离纽约约4.5小时适合周末两天。", lat: 40.62, lng: -78.62 },
  { name: "Mountain Ridge ATV Park", en: "517 Boone Rd, Central City, PA · 宾州", kind: "越野", borough: "宾州", desc: "宾州越野公园：3000英亩、150迈路线+40多迈单轨，在风力发电机底下骑。🛻路线分简单/中等/难/单轨（Shamrock、Chuckwagon、Gentle Ben、Gunner Run），还有爬坡、泥坑、MX赛道、直线加速道、儿童赛道、夜骑，多为单行道。💰收费：司机周五-周日/假日$35、周一-周四$30，2天$65；乘客$20/天，网上或办公室买；年票价格以官网为准。🕐时段：5月-阵亡将士纪念日周五-周日9-6，纪念日-劳动节每天9-6，劳动节-11月8日周五-周日9-5，之后关门。⚠️只准ATV/UTV/摩托，吉普不行；头盔必戴，16岁以下大人陪。离纽约约4.5小时。", lat: 39.98, lng: -78.92 },
  { name: "Mines & Meadows ATV Resort", en: "1307 Old Rte 18, Wampum, PA · 宾州", kind: "越野", borough: "宾州", desc: "宾州最特别的越野公园：877英亩、85迈地面路线，还能开进250英尺深的废弃石灰岩矿洞里骑（导览、靠车灯照明，洞里有3英亩地下湖）。🛻路线：新手到高手都有，8多迈摩托专用单轨，地面自己开、矿洞跟导览。💰收费（按人）：$25/天、2天$50、下午票$15，年票个人$275/家庭4人$450，5-7岁免费、5岁以下不能进；矿洞导览另加$5先到先得。网上按日期买票签免责选签到时段。🕐时段：办公室每天9-5，骑行9点到日落禁夜骑；步枪猎季关2周、春季约3月中-4月底关。⚠️ATV/摩托/SxS，头盔必戴（含SxS）。可露营，离纽约约6小时。", lat: 40.92, lng: -80.35 },
  { name: "Smith Point Outer Beach 越野沙滩", en: "Smith Point County Park, Shirley · 长岛", kind: "越野", borough: "长岛", desc: "火岛东端外滩，四驱开上沙滩钓鱼看日落，县营地就在公园里。📋申请：Suffolk County Outer Beach 4x4 Permit（县外滩四驱证），全年可办：网上或县公园办公室（West Sayville/Blydenburgh/Cedar Point/Indian Island/Smith Point等，旺季Montauk/Cupsogue/Shinnecock East办公室也能办）；非县居民也能买。材料：本人名下车辆注册（registration）+驾照，县居民带有效Green Key；网上买邮寄7-14个工作日要签收。证贴在车窗上、一车一证、当年有效。🧰车上必须带齐：千斤顶+垫板、铲子、拖车绳/链、灭火器、备胎+轮胎扳手、胎压表、手电、急救包、便携充气泵/气罐。限速10mph，只走指定沙滩路线；鸟类筑巢/沙滩状况会临时关闭，去前查县公园公告；过夜要另订营位。💰证价：Suffolk县居民年证$100（优惠$50、伤残老兵免费）、非县居民$250，劳动节后半价；日证居民$33/非居民$44；Green Key居民$30/3年。🕐时段：全年可进（看沙滩状况和鸟类筑巢3月15-9月15可能关闭），各公园开放时间不一去前查县公园公告；含夜间钓鱼（否则夜间钓鱼证$20/$45，晚10-早6）。🎣钓鱼license：16岁以上要纽约州DEC Recreational Marine Fishing Registry海洋钓鱼登记，免费，DECALS网上或电话1-866-933-2257登记，有效365天。🏷️类型：钓鱼/夜间/露营过夜（县营地）。", lat: 40.743, lng: -72.87 },
  { name: "Cupsogue Beach 越野沙滩", en: "Cupsogue Beach County Park, Westhampton · 长岛", kind: "越野", borough: "长岛", desc: "Westhampton外滩，四驱上沙滩，可外滩露营（只限自带厕所的自给式房车，1-12号硬地营位除外）。📋申请：Suffolk County Outer Beach 4x4 Permit（县外滩四驱证），全年可办：网上或县公园办公室（West Sayville/Blydenburgh/Cedar Point/Indian Island/Smith Point等，旺季Montauk/Cupsogue/Shinnecock East办公室也能办）；非县居民也能买。材料：本人名下车辆注册（registration）+驾照，县居民带有效Green Key；网上买邮寄7-14个工作日要签收。证贴在车窗上、一车一证、当年有效。🧰车上必须带齐：千斤顶+垫板、铲子、拖车绳/链、灭火器、备胎+轮胎扳手、胎压表、手电、急救包、便携充气泵/气罐。限速10mph，只走指定沙滩路线；鸟类筑巢/沙滩状况会临时关闭，去前查县公园公告；过夜要另订营位。💰证价：Suffolk县居民年证$100（优惠$50、伤残老兵免费）、非县居民$250，劳动节后半价；日证居民$33/非居民$44；Green Key居民$30/3年。🕐时段：全年可进（看沙滩状况和鸟类筑巢3月15-9月15可能关闭），各公园开放时间不一去前查县公园公告；含夜间钓鱼（否则夜间钓鱼证$20/$45，晚10-早6）。🎣钓鱼license：16岁以上要纽约州DEC Recreational Marine Fishing Registry海洋钓鱼登记，免费，DECALS网上或电话1-866-933-2257登记，有效365天。🏷️类型：钓鱼/露营过夜（外滩自给式房车）。", lat: 40.788, lng: -72.627 },
  { name: "Shinnecock East 越野沙滩", en: "Shinnecock East County Park, Hampton Bays · 长岛", kind: "越野", borough: "长岛", desc: "Hampton Bays外滩，四驱上沙滩钓鱼，可外滩露营（只限自给式房车）。📋申请：Suffolk County Outer Beach 4x4 Permit（县外滩四驱证），全年可办：网上或县公园办公室（West Sayville/Blydenburgh/Cedar Point/Indian Island/Smith Point等，旺季Montauk/Cupsogue/Shinnecock East办公室也能办）；非县居民也能买。材料：本人名下车辆注册（registration）+驾照，县居民带有效Green Key；网上买邮寄7-14个工作日要签收。证贴在车窗上、一车一证、当年有效。🧰车上必须带齐：千斤顶+垫板、铲子、拖车绳/链、灭火器、备胎+轮胎扳手、胎压表、手电、急救包、便携充气泵/气罐。限速10mph，只走指定沙滩路线；鸟类筑巢/沙滩状况会临时关闭，去前查县公园公告；过夜要另订营位。💰证价：Suffolk县居民年证$100（优惠$50、伤残老兵免费）、非县居民$250，劳动节后半价；日证居民$33/非居民$44；Green Key居民$30/3年。🕐时段：全年可进（看沙滩状况和鸟类筑巢3月15-9月15可能关闭），各公园开放时间不一去前查县公园公告；含夜间钓鱼（否则夜间钓鱼证$20/$45，晚10-早6）。🎣钓鱼license：16岁以上要纽约州DEC Recreational Marine Fishing Registry海洋钓鱼登记，免费，DECALS网上或电话1-866-933-2257登记，有效365天。🏷️类型：钓鱼/露营过夜（外滩自给式房车）。", lat: 40.838, lng: -72.47 },
  { name: "Montauk County Park 越野沙滩", en: "Montauk County Park, Montauk · 长岛", kind: "越野", borough: "长岛", desc: "蒙托克外滩，四驱上沙滩，可外滩露营（只限自给式房车）。📋申请：Suffolk County Outer Beach 4x4 Permit（县外滩四驱证），全年可办：网上或县公园办公室（West Sayville/Blydenburgh/Cedar Point/Indian Island/Smith Point等，旺季Montauk/Cupsogue/Shinnecock East办公室也能办）；非县居民也能买。材料：本人名下车辆注册（registration）+驾照，县居民带有效Green Key；网上买邮寄7-14个工作日要签收。证贴在车窗上、一车一证、当年有效。🧰车上必须带齐：千斤顶+垫板、铲子、拖车绳/链、灭火器、备胎+轮胎扳手、胎压表、手电、急救包、便携充气泵/气罐。限速10mph，只走指定沙滩路线；鸟类筑巢/沙滩状况会临时关闭，去前查县公园公告；过夜要另订营位。💰证价：Suffolk县居民年证$100（优惠$50、伤残老兵免费）、非县居民$250，劳动节后半价；日证居民$33/非居民$44；Green Key居民$30/3年。🕐时段：全年可进（看沙滩状况和鸟类筑巢3月15-9月15可能关闭），各公园开放时间不一去前查县公园公告；含夜间钓鱼（否则夜间钓鱼证$20/$45，晚10-早6）。🎣钓鱼license：16岁以上要纽约州DEC Recreational Marine Fishing Registry海洋钓鱼登记，免费，DECALS网上或电话1-866-933-2257登记，有效365天。🏷️类型：钓鱼/露营过夜（外滩自给式房车）。", lat: 41.068, lng: -71.947 },
  { name: "Democrat Point / Sore Thumb 越野沙滩", en: "Robert Moses State Park · 长岛", kind: "越野", borough: "长岛", desc: "Robert Moses两头的外滩钓鱼点：Democrat Point（4月1日-12月31日24小时，阵亡将士纪念日周六到劳动节只能早7点前/晚5点后进）、Sore Thumb（4月1日-12月31日24小时）。📋申请：纽约州立公园 Fishing 4-Wheel Drive Access Permit（四驱钓鱼证），只准钓鱼用。💰纽约居民$80/年、外州$125。🗓️办理窗口：12月1日-次年3月31日，或劳动节后周二-12月31日（4月到劳动节不卖），ReserveAmerica网上/电话办。材料：车辆注册+驾照+DEC海洋钓鱼登记号（Recreational Marine Fishing Registry，免费登记）。🧰车上必须带：铲子、拖车绳/链、便携厕所、千斤顶+垫板、全尺寸备胎、能读到5psi的胎压表；轮胎不大于35x12.5英寸，进沙滩前胎压放气到最高胎压的一半。12岁以上每人要带钓竿鱼饵。限速10mph、禁生火禁露营，最多连停48小时；停车费另付。🎣钓鱼license：16岁以上要纽约州DEC Recreational Marine Fishing Registry海洋钓鱼登记，免费，DECALS网上或电话1-866-933-2257登记，有效365天，办4WD证时就要登记号。🏷️类型：钓鱼/夜间（4月1-12月31，夏季白天限进出时段）。", lat: 40.613, lng: -73.315 },
  { name: "Gilgo Beach 越野沙滩", en: "Gilgo State Park, Babylon · 长岛", kind: "越野", borough: "长岛", desc: "Gilgo State Park外滩，四驱上沙滩钓鱼冲浪（4月1日-12月31日24小时，最新开放情况问Robert Moses公园办公室631-669-0449）。📋申请：纽约州立公园 Fishing 4-Wheel Drive Access Permit（四驱钓鱼证），只准钓鱼用。💰纽约居民$80/年、外州$125。🗓️办理窗口：12月1日-次年3月31日，或劳动节后周二-12月31日（4月到劳动节不卖），ReserveAmerica网上/电话办。材料：车辆注册+驾照+DEC海洋钓鱼登记号（Recreational Marine Fishing Registry，免费登记）。🧰车上必须带：铲子、拖车绳/链、便携厕所、千斤顶+垫板、全尺寸备胎、能读到5psi的胎压表；轮胎不大于35x12.5英寸，进沙滩前胎压放气到最高胎压的一半。12岁以上每人要带钓竿鱼饵。限速10mph、禁生火禁露营，最多连停48小时；停车费另付。🎣钓鱼license：16岁以上要纽约州DEC Recreational Marine Fishing Registry海洋钓鱼登记，免费，DECALS网上或电话1-866-933-2257登记，有效365天，办4WD证时就要登记号。🏷️类型：冲浪/钓鱼/夜间（另有Surfing 4WD冲浪四驱证）。", lat: 40.634, lng: -73.417 },
  { name: "Napeague 越野沙滩", en: "Napeague State Park, Amagansett · 长岛", kind: "越野", borough: "长岛", desc: "Napeague外滩，全年24小时四驱上沙滩钓鱼，人少安静；同一张证还管Hither Hills和Montauk Point（全年24小时）。📋申请：纽约州立公园 Fishing 4-Wheel Drive Access Permit（四驱钓鱼证），只准钓鱼用。💰纽约居民$80/年、外州$125。🗓️办理窗口：12月1日-次年3月31日，或劳动节后周二-12月31日（4月到劳动节不卖），ReserveAmerica网上/电话办。材料：车辆注册+驾照+DEC海洋钓鱼登记号（Recreational Marine Fishing Registry，免费登记）。🧰车上必须带：铲子、拖车绳/链、便携厕所、千斤顶+垫板、全尺寸备胎、能读到5psi的胎压表；轮胎不大于35x12.5英寸，进沙滩前胎压放气到最高胎压的一半。12岁以上每人要带钓竿鱼饵。限速10mph、禁生火禁露营，最多连停48小时；停车费另付。🎣钓鱼license：16岁以上要纽约州DEC Recreational Marine Fishing Registry海洋钓鱼登记，免费，DECALS网上或电话1-866-933-2257登记，有效365天，办4WD证时就要登记号。🏷️类型：钓鱼/夜间（全年24小时）。", lat: 40.995, lng: -72.035 },
  { name: "Cedar Point County Park 越野沙滩", en: "Cedar Point County Park, East Hampton · 长岛", kind: "越野", borough: "长岛", desc: "East Hampton的县公园外滩，四驱上沙滩，营地也在公园里。📋申请：Suffolk County Outer Beach 4x4 Permit（县外滩四驱证），全年可办：网上或县公园办公室（West Sayville/Blydenburgh/Cedar Point/Indian Island/Smith Point等，旺季Montauk/Cupsogue/Shinnecock East办公室也能办）；非县居民也能买。材料：本人名下车辆注册（registration）+驾照，县居民带有效Green Key；网上买邮寄7-14个工作日要签收。证贴在车窗上、一车一证、当年有效。🧰车上必须带齐：千斤顶+垫板、铲子、拖车绳/链、灭火器、备胎+轮胎扳手、胎压表、手电、急救包、便携充气泵/气罐。限速10mph，只走指定沙滩路线；鸟类筑巢/沙滩状况会临时关闭，去前查县公园公告；过夜要另订营位。💰证价：Suffolk县居民年证$100（优惠$50、伤残老兵免费）、非县居民$250，劳动节后半价；日证居民$33/非居民$44；Green Key居民$30/3年。🕐时段：全年可进（看沙滩状况和鸟类筑巢3月15-9月15可能关闭），各公园开放时间不一去前查县公园公告；含夜间钓鱼（否则夜间钓鱼证$20/$45，晚10-早6）。🎣钓鱼license：16岁以上要纽约州DEC Recreational Marine Fishing Registry海洋钓鱼登记，免费，DECALS网上或电话1-866-933-2257登记，有效365天。🏷️类型：钓鱼/露营过夜（公园营地）。", lat: 41.04, lng: -72.23 },
  { name: "Shinnecock West 越野沙滩", en: "Charles F. Altenkirch County Park, Hampton Bays · 长岛", kind: "越野", borough: "长岛", desc: "原Shinnecock West，Hampton Bays外滩，四驱上沙滩钓鱼。📋申请：Suffolk County Outer Beach 4x4 Permit（县外滩四驱证），全年可办：网上或县公园办公室（West Sayville/Blydenburgh/Cedar Point/Indian Island/Smith Point等，旺季Montauk/Cupsogue/Shinnecock East办公室也能办）；非县居民也能买。材料：本人名下车辆注册（registration）+驾照，县居民带有效Green Key；网上买邮寄7-14个工作日要签收。证贴在车窗上、一车一证、当年有效。🧰车上必须带齐：千斤顶+垫板、铲子、拖车绳/链、灭火器、备胎+轮胎扳手、胎压表、手电、急救包、便携充气泵/气罐。限速10mph，只走指定沙滩路线；鸟类筑巢/沙滩状况会临时关闭，去前查县公园公告；过夜要另订营位。💰证价：Suffolk县居民年证$100（优惠$50、伤残老兵免费）、非县居民$250，劳动节后半价；日证居民$33/非居民$44；Green Key居民$30/3年。🕐时段：全年可进（看沙滩状况和鸟类筑巢3月15-9月15可能关闭），各公园开放时间不一去前查县公园公告；含夜间钓鱼（否则夜间钓鱼证$20/$45，晚10-早6）。🎣钓鱼license：16岁以上要纽约州DEC Recreational Marine Fishing Registry海洋钓鱼登记，免费，DECALS网上或电话1-866-933-2257登记，有效365天。🏷️类型：钓鱼。", lat: 40.84, lng: -72.51 },
  { name: "Orient Point 越野沙滩", en: "Orient Point County Park, Orient · 长岛北叉", kind: "越野", borough: "长岛", desc: "长岛北叉最东端外滩，四驱上沙滩，看渡轮和灯塔。📋申请：Suffolk County Outer Beach 4x4 Permit（县外滩四驱证），全年可办：网上或县公园办公室（West Sayville/Blydenburgh/Cedar Point/Indian Island/Smith Point等，旺季Montauk/Cupsogue/Shinnecock East办公室也能办）；非县居民也能买。材料：本人名下车辆注册（registration）+驾照，县居民带有效Green Key；网上买邮寄7-14个工作日要签收。证贴在车窗上、一车一证、当年有效。🧰车上必须带齐：千斤顶+垫板、铲子、拖车绳/链、灭火器、备胎+轮胎扳手、胎压表、手电、急救包、便携充气泵/气罐。限速10mph，只走指定沙滩路线；鸟类筑巢/沙滩状况会临时关闭，去前查县公园公告；过夜要另订营位。💰证价：Suffolk县居民年证$100（优惠$50、伤残老兵免费）、非县居民$250，劳动节后半价；日证居民$33/非居民$44；Green Key居民$30/3年。🕐时段：全年可进（看沙滩状况和鸟类筑巢3月15-9月15可能关闭），各公园开放时间不一去前查县公园公告；含夜间钓鱼（否则夜间钓鱼证$20/$45，晚10-早6）。🎣钓鱼license：16岁以上要纽约州DEC Recreational Marine Fishing Registry海洋钓鱼登记，免费，DECALS网上或电话1-866-933-2257登记，有效365天。🏷️类型：钓鱼。", lat: 41.145, lng: -72.24 },
  { name: "Hither Hills 越野沙滩", en: "Hither Hills State Park, Montauk · 长岛", kind: "越野", borough: "长岛", desc: "蒙托克外滩，全年24小时四驱上沙滩钓鱼，沙丘营地在旁边（营位另订）。📋申请：纽约州立公园 Fishing 4-Wheel Drive Access Permit（四驱钓鱼证），只准钓鱼用。💰纽约居民$80/年、外州$125。🗓️办理窗口：12月1日-次年3月31日，或劳动节后周二-12月31日（4月到劳动节不卖），ReserveAmerica网上/电话办。材料：车辆注册+驾照+DEC海洋钓鱼登记号（Recreational Marine Fishing Registry，免费登记）。🧰车上必须带：铲子、拖车绳/链、便携厕所、千斤顶+垫板、全尺寸备胎、能读到5psi的胎压表；轮胎不大于35x12.5英寸，进沙滩前胎压放气到最高胎压的一半。12岁以上每人要带钓竿鱼饵。限速10mph、禁生火禁露营，最多连停48小时；停车费另付。🎣钓鱼license：16岁以上要纽约州DEC Recreational Marine Fishing Registry海洋钓鱼登记，免费，DECALS网上或电话1-866-933-2257登记，有效365天，办4WD证时就要登记号。🏷️类型：钓鱼/夜间/露营过夜（营地另订）。", lat: 41.02, lng: -71.98 },
  { name: "Montauk Point 越野沙滩", en: "Montauk Point State Park · 长岛", kind: "越野", borough: "长岛", desc: "长岛最东端灯塔底下外滩，全年24小时四驱上沙滩钓鱼，条纹鲈名点。📋申请：纽约州立公园 Fishing 4-Wheel Drive Access Permit（四驱钓鱼证），只准钓鱼用。💰纽约居民$80/年、外州$125。🗓️办理窗口：12月1日-次年3月31日，或劳动节后周二-12月31日（4月到劳动节不卖），ReserveAmerica网上/电话办。材料：车辆注册+驾照+DEC海洋钓鱼登记号（Recreational Marine Fishing Registry，免费登记）。🧰车上必须带：铲子、拖车绳/链、便携厕所、千斤顶+垫板、全尺寸备胎、能读到5psi的胎压表；轮胎不大于35x12.5英寸，进沙滩前胎压放气到最高胎压的一半。12岁以上每人要带钓竿鱼饵。限速10mph、禁生火禁露营，最多连停48小时；停车费另付。🎣钓鱼license：16岁以上要纽约州DEC Recreational Marine Fishing Registry海洋钓鱼登记，免费，DECALS网上或电话1-866-933-2257登记，有效365天，办4WD证时就要登记号。🏷️类型：钓鱼/夜间（全年24小时）。", lat: 41.07, lng: -71.86 },
  { name: "Fire Island Wilderness 越野沙滩", en: "Fire Island National Seashore, Smith Point东 · 长岛", kind: "越野", borough: "长岛", desc: "火岛国家海岸荒野段：休闲越野驾驶只在季节内、从Wilderness Visitor Center一带进，必须有NPS的Fire Island Recreational Driving Permit（国家公园局休闲驾驶证），季节/名额以NPS公布为准。⚠️岛上社区的联邦ORV证只发给全年常住居民和承包商/商家（夏季居民和租客不能办），游客别指望开车进社区；县证（Smith Point）和NPS证互不通用。💰证价：NPS Sportsman's/Recreational Driving Permit $50/车，只准钓鱼打猎用高底盘四驱；9月1日起Pay.gov付款，9月15-12月31可用，Wilderness Visitor Center现场领证（带付款证明、驾照、车辆注册、海洋钓鱼登记）。🏷️类型：钓鱼/露营过夜（荒野露营另要许可）。", lat: 40.72, lng: -72.85 },
  { name: "📋 长岛州立公园 Permit 指南", en: "Long Island Dashboard Permits · parks.ny.gov", kind: "越野", borough: "长岛", desc: "纽约州立公园长岛区仪表盘证（Dashboard Permits）全整理，来源parks.ny.gov长岛区页面：类型有Fishing 4WD钓鱼四驱、Surfing 4WD冲浪四驱、Stargazing观星、Night/Sport Fishing夜间钓鱼、Camp Hero钓鱼、Regional SCUBA潜水、Nighttime Photography夜间摄影、Metal Detecting探金属。🗓️2027年证2026年12月1日早9点开卖，只在网上和电话卖（ReserveAmerica网站或1-800-456-2267，周一-周五9-5、周末9-12），不现场卖，邮寄至少14个工作日。📋材料：ReserveAmerica账号、邮箱、信用卡、驾照、车辆注册和车牌；钓鱼类还要DEC海洋钓鱼登记号（免费），潜水要C卡。💰Fishing 4WD证纽约居民$80/年、外州$125，只准钓鱼，12月1-3月31或劳动节后周二-12月31卖（4月到劳动节不卖）。🏕️露营过夜：Hither Hills海边营地、Wildwood营地ReserveAmerica提前订；四驱沙滩过夜只限县外滩自给式房车。🎣钓鱼license：16岁以上DEC海洋钓鱼登记免费（DECALS网上/1-866-933-2257）。Caumsett钓鱼证限量550张，2027年1月2日早9点开卖。", lat: 40.75, lng: -73.3 },
  { name: "Mettowee越野公园", en: "Mettowee Off Road Park · NY", kind: "越野", borough: "纽约州", desc: "⚠️已关闭：2025年3月园主宣布地皮已卖出、计划改营地，暂无重开消息，别白跑。原是纽约州北部约120英亩越野公园，泥地岩石都有，周末开放。", lat: 43.45, lng: -73.42 },
  { name: "Tall Pines越野", en: "Tall Pines ATV Park · NY", kind: "越野", borough: "纽约州", desc: "Andover一带ATV/越野公园：70多迈单行标记路线，新手到高手都有，泥坑、MotoX、单轨。🛻路线有难度标记（无统一颜色系统），SxS宽度可走（摩托专用段除外）。💰收费：每人$25现金/$26刷卡/天（乘客同价）；季票个人$350、情侣$600、家庭$800，在谷仓办公室办。🕐时段：季节内每天9点骑到天黑，登记周一-周四9-5、周五-周六9-6、周日9-4；2026年11月15日关季，开季日期看官网。⚠️只准ATV/UTV/摩托，吉普不行；DOT头盔，16岁以下大人陪。", lat: 42.15, lng: -77.8 },
  { name: "斯托克斯州立森林", en: "Stokes State Forest · NJ", kind: "越野", borough: "新泽西", desc: "山地土路，秋天看枫叶顺便越野：Sunrise Mountain观景点、Tillman峡谷。🛻规矩：合法上路的四驱车（有牌照注册保险、持照司机）走指定沙土/土路不用许可不收费；ATV/SxS/无牌车违法，轮胎超40英寸或超2轴不行；土路限速20mph。🕐时段：一般日出到日落。🏕️营地camping.nj.gov提前订（最长11个月），标准营位新泽西居民$20/晚、外州$25+手续费，禁野营。", lat: 41.2, lng: -74.8 },
  { name: "沃辛顿州立森林", en: "Worthington State Forest · NJ", kind: "越野", borough: "新泽西", desc: "特拉华水峡旁山地路：Old Mine Road历史土路沿河。🕐开放约8-8（季节变）。🛻规矩：合法上路的四驱车（有牌照注册保险、持照司机）走指定沙土/土路不用许可不收费；ATV/SxS/无牌车违法，轮胎超40英寸或超2轴不行；土路限速20mph。🕐时段：一般日出到日落。🏕️营地camping.nj.gov提前订（最长11个月），标准营位新泽西居民$20/晚、外州$25+手续费，禁野营。", lat: 41.02, lng: -75.12 },
  { name: "哈里曼土路", en: "Harriman State Park 土路", kind: "越野", borough: "纽约州", desc: "公园内部分土路可通行，去前查开放情况🛻规矩：州立公园内只有指定道路可开车，土路多为徒步/维护道，别乱开；去前查公园开放和封路（部分路12月-4月封）。停车收费见哈里曼州立公园条目。", lat: 41.24, lng: -74.1 },
  { name: "卡茨基尔山路", en: "Catskill 山地土路", kind: "越野", borough: "纽约州", desc: "Hunter一带山地土路，雨后泥泞注意🛻规矩：走县道/林道合法路段，Hunter一带山地土路雨后泥泞；私有地别进，猎季穿亮色。", lat: 42.21, lng: -74.21 },
  { name: "🎣 Canarsie Pier 钓鱼码头", en: "Canarsie Pier, Brooklyn", kind: "钓鱼", borough: "布鲁克林", desc: "布鲁克林有名的钓鱼码头，钓蓝鱼、鲈鱼、螃蟹，停车方便，夜钓也行。🐟蓝鱼、比目鱼、porgy、weakfish，5-10月最佳；🕐6:00-22:00（车8:00-22:00），停车免费，码头免费；海水钓鱼要先在网上免费登记NY Recreational Marine Fishing Registry（16岁以上，365天有效）（2026-12查）", lat: 40.62957, lng: -73.88488 },
  { name: "🎣 69街钓鱼码头", en: "American Veterans Memorial Pier, Bay Ridge, Brooklyn", kind: "钓鱼", borough: "布鲁克林", desc: "Bay Ridge 的长码头，钓鲈鱼蓝鱼，看韦拉扎诺大桥和日落。🐟以striped bass鲈鱼为主，春秋最佳；免费码头，街边停车；海水钓鱼要先免费登记NY Recreational Marine Fishing Registry（2026-12查）", lat: 40.63884, lng: -74.03608 },
  { name: "🎣 Sheepshead Bay 钓鱼船", en: "Emmons Ave, Sheepshead Bay, Brooklyn", kind: "钓鱼", borough: "布鲁克林", desc: "出海钓鱼船集中地，半天/全天船钓，钓黑鲈、鲷鱼，船上租竿。🐟夏天比目鱼、秋天blackfish和porgy、夜船鲈鱼蓝鱼；🕐半天船7:00-12:00/13:00-17:00、夜船19:00-24:00、全天7:00-15:00；💰成人半天/夜船约$65-75、全天$75-90、儿童约$50，饵免费、租竿约$5；坐party boat不用自己登记（2026-12查）", lat: 40.58343, lng: -73.94362 },
  { name: "🎣 Captree State Park 钓鱼", en: "Captree State Park, Babylon · 长岛南岸", kind: "钓鱼", borough: "皇后区", desc: "长岛南岸钓鱼大本营，码头钓鱼加出海钓鱼船，钓比目鱼蓝鱼。🐟比目鱼、海鲈、porgy、鲈鱼、蓝鱼，5-11月；🕐日出到日落，夜钓要permit（纽约居民$35/外州$60），停车$8；码头免费（要海水登记），出海船约$65-75含竿饵（2026-12查）", lat: 40.62732, lng: -73.36735 },
  // ===== 攀岩馆（纽约室内攀岩，地址坐标 2026-12-23 经 web search + map.geocode 核对） =====
  { name: "🧗 Movement LIC", en: "11-11 44th Dr, Long Island City, Queens", kind: "攀岩馆", borough: "皇后区", desc: "纽约最大的室内攀岩馆之一（原 The Cliffs at LIC）：高绳索墙、领攀、两层抱石，还有瑜伽和健身区。💰单次$39+税，装备包约$12；🕐周一至五6:00-23:00、周末9:00-22:00；不用买会员，walk-in就能攀，月费$149通所有Movement（2026-12查）", lat: 40.74864, lng: -73.94877 },
  { name: "🧗 VITAL Brooklyn", en: "221 N 14th St, Williamsburg, Brooklyn", kind: "攀岩馆", borough: "布鲁克林", desc: "威廉斯堡抱石馆，会员24小时可进，楼顶抱石能看曼哈顿天际线，还有瑜伽和桑拿。💰单次$38+税（含一节课），租鞋$6；🕐周一至四8:00-23:00、周五8:00-22:00、周末9:00-22:00，会员24小时可进；不用买会员，月费$155通所有VITAL（2026-12查）", lat: 40.72264, lng: -73.95485 },
  { name: "🧗 Movement Gowanus", en: "242 Butler St, Brooklyn", kind: "攀岩馆", borough: "布鲁克林", desc: "布鲁克林三层大馆：抱石、顶绳、领攀都有，线路多，适合从新手到高手。💰单次$39，学生$34、儿童$28；🕐周一至五7:00-23:00、周末9:00-22:00；不用买会员，月费$149（2026-12查）", lat: 40.68139, lng: -73.98542 },
  { name: "🧗 Central Rock Gym Manhattan", en: "21 West End Ave, Manhattan · Columbus Circle 西边", kind: "攀岩馆", borough: "曼哈顿", desc: "曼哈顿最大的攀岩馆：抱石、绳索、自动保护都有，离哥伦布圆环几分钟。💰单次$35，优惠价$26，装备包$7；🕐周一/五8:00-23:00、周二/四10:00-23:00、周三6:00-23:00、周末8:00-21:00；不用买会员，建议网上订，月费$140通所有Central Rock（2026-12查）", lat: 40.77278, lng: -73.9899 },
  { name: "🧗 Brooklyn Boulders Queensbridge", en: "23-10 41st Ave, Long Island City, Queens", kind: "攀岩馆", borough: "皇后区", desc: "LIC 的抱石+绳索馆，有自动保护、桑拿和共享办公区，氛围很社区。💰单次$34，学生$29，租鞋/安全带$6、粉袋$3；🕐周一至五7:00-22:00、周末9:00-20:00；不用买会员，月费$125（2026-12查）", lat: 40.75263, lng: -73.94008 },
  { name: "🧗 MetroRock Bushwick", en: "321 Starr St, Bushwick, Brooklyn", kind: "攀岩馆", borough: "布鲁克林", desc: "布鲁克林全类型攀岩馆：抱石、顶绳、领攀、自动保护都有，新手友好。💰单次$32，优惠价$27，儿童$20含装备，租鞋$6；🕐周一至五8:00-22:00、周末9:00-22:00；不用买会员，月费$130，10次卡$250（2026-12查）", lat: 40.70807, lng: -73.9205 },
  { name: "🧗 Bouldering Project Brooklyn", en: "575 Degraw St, Gowanus, Brooklyn", kind: "攀岩馆", borough: "布鲁克林", desc: "Gowanus 的抱石馆（原 Brooklyn Boulders 旧址），抱石线路和健身区。💰单次$32（21岁以上），学生/14-20岁$27，装备$7、首次免费；🕐周一至五6:00-22:00、周末8:00-20:00；不用买会员，月费$120，10次卡$285（2026-12查）", lat: 40.6796, lng: -73.98426 },
  { name: "🧗 Movement Harlem", en: "256 W 125th St, Harlem, Manhattan", kind: "攀岩馆", borough: "曼哈顿", desc: "哈莱姆抱石馆，125街地铁方便，新手课和抱石线路都全。💰单次$33，学生$28，租鞋$7/装备包$10；🕐周一至五7:00-22:00、周末9:00-21:00；不用买会员，月费$125（2026-12查）", lat: 40.80931, lng: -73.95039 },
  { name: "🧗 VITAL Lower East Side", en: "182 Broome St, Manhattan", kind: "攀岩馆", borough: "曼哈顿", desc: "下东区抱石馆，会员24小时可进，下班后夜攀方便。💰单次$38+税（含一节课），租鞋$6；🕐周一至四8:00-23:00、周五8:00-22:00、周末9:00-22:00，会员24小时可进；不用买会员，月费$155（2026-12查）", lat: 40.71718, lng: -73.98629 },
  { name: "🧗 VITAL Upper East", en: "1506 Lexington Ave, Manhattan", kind: "攀岩馆", borough: "曼哈顿", desc: "上东区/东哈莱姆抱石馆，会员24小时可进，训练墙齐全。💰单次$28+税（含一节课），租鞋$6；🕐周一至四11:00-22:00、周五至日10:00-20:00，会员24小时可进；不用买会员，月费$125，5次卡$135（2026-12查）", lat: 40.78681, lng: -73.95048 },
  { name: "🧗 VITAL West Harlem", en: "3225 Broadway, Manhattan", kind: "攀岩馆", borough: "曼哈顿", desc: "西哈莱姆抱石馆，会员24小时可进，第一次去价格相对友好。💰单次$28+税（含一节课），租鞋$6；🕐周一至五8:00-23:00、周末9:00-22:00，会员24小时可进；不用买会员，月费$125，5次卡$135（2026-12查）", lat: 40.81687, lng: -73.9582 },
  { name: "🧗 Central Rock Gym Chelsea", en: "537 W 27th St, Chelsea, Manhattan", kind: "攀岩馆", borough: "曼哈顿", desc: "切尔西的抱石馆，曼哈顿中城西边，下班攀一会很方便。💰单次$35，优惠价$26，租鞋$7；🕐周一/三/五12:00-22:00、周二/四10:00-22:00、周末10:00-21:00；不用买会员，月费$140，5次卡$158含装备（2026-12查）", lat: 40.75114, lng: -74.00408 },
  { name: "🧗 GP81", en: "379 Jefferson St, Bushwick, Brooklyn", kind: "攀岩馆", borough: "布鲁克林", desc: "训练型抱石馆，MoonBoard 和大角度墙出名，高手练力量和指力的地方。💰单次$30，租鞋$6、粉袋$2；🕐周一至五7:00-22:00、周末10:00-20:00；不用买会员，月费$128，11次卡$300可分享（2026-12查）", lat: 40.70699, lng: -73.92379 },
  { name: "🧗 HAPIK Industry City", en: "926 3rd Ave, Industry City, Brooklyn", kind: "攀岩馆", borough: "布鲁克林", desc: "趣味攀岩馆，彩色造型墙加自动保护，带孩子和新手第一次玩最合适。💰$34.90/110分钟一场（含安全带），家庭票$29.90/人；🕐周一至四12:00-20:00、周五12:00-21:00、周六9:30-21:00、周日9:30-20:00；不用买会员，建议提前预订场次（2026-12查）", lat: 40.65638, lng: -74.00599 },
  // ===== 交通 =====
  // 州立公园 / 烧烤公园（带地址）/ 出名中餐馆：地址坐标 2026-12-23 经 OpenStreetMap 核对
  { name: "Minnewaska 州立公园", en: "Town of Wawarsing, New York", kind: "州立公园", borough: "曼哈顿", desc: "悬崖湖泊和冰洞，Sam's Point 也在这里，秋天红叶绝美。🅿️停车：Upper停车场（游客中心旁）+Lower Awosting停车场，5281 Rt 44/55；Sam's Point是另一个停车场；💰停车费$10/车，9:00开门、停满关门，Empire Pass免费；🥾路线：环湖Lake Minnewaska 2.0迈易、Awosting Falls瀑布往返2.5迈易、Gertrude's Nose环线约7迈中-难（2026-12查）🏕️营地住宿：园内无营地，住New Paltz/Kerhonkson小镇酒店民宿，附近营地另订。📍观景点：Lake Minnewaska湖边、Gertrude's Nose、Millbrook Mountain、Awosting Falls、Sam's Point。🗺️规划：一天环湖+瀑布，两天加Gertrude's Nose和Sam's Point冰洞。", lat: 41.71155, lng: -74.30401 },
  { name: "Sterling Forest 州立公园", en: "Town of Tuxedo, New York", kind: "州立公园", borough: "曼哈顿", desc: "大片森林湖泊，步道安静，离市区约1小时。🅿️停车：Lautenberg游客中心对面的徒步停车场，116 Old Forge Rd, Tuxedo；💰停车免费；🥾路线：Sterling Lake环湖约4.2迈中（铁矿遗迹）、Fire Tower/Bare Rock约4.3迈中（2026-12查）🏕️营地住宿：园内无营地，住Tuxedo/Warwick。📍观景点：Sterling Lake、防火塔、Indian Hill。", lat: 41.19716, lng: -74.28181 },
  { name: "Rockland Lake 州立公园", en: "Village of Upper Nyack, New York", kind: "州立公园", borough: "曼哈顿", desc: "湖边大草坪、泳池、野餐烧烤，家庭聚会热门。🅿️停车：1号（北）/2号/4号（南）停车场，299 Rockland Lake Rd；💰停车费$10/车（春/秋周末、夏季每天，Empire Pass免费）；🥾路线：环湖铺装路3.2迈易、Long Path上Hook Mountain中（2026-12查）🏕️营地住宿：无营地，住Nyack小镇。📍观景点：湖边草坪、Hook Mountain方向。", lat: 41.14547, lng: -73.92231 },
  { name: "Tallman Mountain 州立公园", en: "Village of Piermont, New York", kind: "州立公园", borough: "曼哈顿", desc: "哈德逊河边小山，步道看河景和大桥。🅿️停车：Rockland Rd边的主停车场（Rt 9W, Sparkill）；💰停车费$8/车（Memorial Day到Columbus Day的周末假日）；🥾路线：Long Path段约2.3迈易看Piermont Marsh，园内步道共约5迈（2026-12查）🏕️营地住宿：无营地，住Piermont。📍观景点：Piermont Marsh、哈德逊河大桥。", lat: 41.02707, lng: -73.91122 },
  { name: "Nyack Beach 州立公园", en: "Village of Upper Nyack, New York", kind: "州立公园", borough: "曼哈顿", desc: "河边平坦步道，骑车散步看哈德逊河。🅿️停车：河边主停车场，663 N Broadway, Upper Nyack；💰停车费$8/车（季节性）；🥾路线：Nyack/Haverstraw河边道约1.6迈可续到5迈易、Switchback 0.24迈接Long Path上Hook Mountain（2026-12查）🏕️营地住宿：无营地，住Nyack。📍观景点：河边步道看Hook Mountain悬崖。", lat: 41.12076, lng: -73.91405 },
  { name: "Hook Mountain 州立公园", en: "Village of Haverstraw, New York", kind: "州立公园", borough: "曼哈顿", desc: "河边山脊步道，登高看哈德逊河全景。🅿️停车：Landing Rd尽头小停车场（免费、车位少），或停Nyack Beach停车场走过来；💰Landing Rd免费；🥾路线：Long Path过728英尺山顶约5.2-5.8迈中、Nyack Beach往返不到4迈（2026-12查）🏕️营地住宿：无营地，住Nyack/Haverstraw。📍观景点：山顶728英尺看哈德逊河全景。", lat: 41.14985, lng: -73.91687 },
  { name: "Hudson Highlands 州立公园", en: "3011 State Highway 9D, Putnam County, New York, 10516", kind: "州立公园", borough: "曼哈顿", desc: "Breakneck Ridge 断颈岭就在这，爬山看河景经典线。🅿️停车：Washburn登山口停车场（Rt 9D, Cold Spring）；⚠️Breakneck Ridge登山口2025年4月起关闭约两年到2027年；💰停车免费；🥾路线：Bull Hill大环5.5迈难（Cornish废墟）、Bull Hill小环4.6迈、Little Stony Point 0.75迈易（2026-12查）🏕️营地住宿：无营地，住Cold Spring小镇。📍观景点：Bull Hill山顶、Little Stony Point、Cornish废墟。", lat: 41.4261, lng: -73.96538 },
  { name: "Storm King 州立公园", en: "Town of Cornwall, New York", kind: "州立公园", borough: "曼哈顿", desc: "哈德逊河西岸山峰，环线步道视野开阔。🅿️停车：Rt 9W路边小停车场/野餐区（Cornwall），或Stowell登山口（Bayview Ave）；💰停车免费；🥾路线：Stillman 3.94迈、Howell 3.45迈、Highlands 5.47迈，中-难（2026-12查）🏕️营地住宿：无营地，住Cornwall/Cold Spring。📍观景点：山顶看哈德逊河湾西点。", lat: 41.42463, lng: -73.99297 },
  { name: "Schunnemunk 州立公园", en: "Village of Woodbury, New York", kind: "州立公园", borough: "曼哈顿", desc: "橙县最高峰一带，山脊步道看哈德逊河谷。🅿️停车：Otterkill Rd停车场（官网指定，不要跨铁路停），还有Meadows新停车场；💰停车免费；🥾路线：8条步道20多迈，Long Path/Jessup线中-难看Moodna铁路高架桥，Meadows道1.7迈易（2026-12查）🏕️营地住宿：无营地，住Cornwall。📍观景点：山脊看Moodna铁路高架桥。", lat: 41.39528, lng: -74.10742 },
  { name: "Ringwood 州立公园", en: "Ringwood, New Jersey", kind: "州立公园", borough: "曼哈顿", desc: "新泽西山地公园，湖泊、庄园和步道。🅿️停车：Manor停车场（1304 Sloatsburg Rd）、Skylands C停车场、Shepherd Lake停车场；💰停车费：Memorial Day到Labor Day，Manor/Skylands周末新泽西车$5/外州$7，Shepherd Lake平日$5/$10、周末$10/$20，其余时间免费；🥾路线：Five Ponds 4.8迈易-中、Ringwood-Ramapo 5.1迈、Crossover 7迈（2026-12查）🏕️营地住宿：Shepherd Lake一带营地以官网为准，住Ringwood/Wanaque。📍观景点：Skylands庄园花园、Shepherd Lake。", lat: 41.11639, lng: -74.23047 },
  { name: "自由州立公园 Liberty State Park", en: "Jersey City, New Jersey", kind: "州立公园", borough: "曼哈顿", desc: "对岸看曼哈顿天际线和自由女神，草坪野餐。🅿️停车：Ferry停车场（1 Audrey Zapp Dr）、Pesin Dr、Freedom Way等多个停车场；💰入园和多数停车场免费，Ferry停车场约$7；🥾路线：Waterfront Walkway河滨道约2迈易看自由女神、Pond道0.5迈、Wetland道0.2迈（2026-12查）🏕️营地住宿：无营地，住Jersey City。📍观景点：自由女神、曼哈顿天际线、Empty Sky纪念碑。", lat: 40.7013, lng: -74.05263 },
  { name: "Bethpage 州立公园", en: "Village of Farmingdale, New York", kind: "州立公园", borough: "皇后区", desc: "长岛大公园，高尔夫、步道、野餐烧烤区。🅿️停车：野餐/游乐场主停车场，99 Quaker Meeting House Rd；💰停车费$8/车（春/秋周末、夏季每天，Empire Pass免费）；🥾路线：Bethpage Bikeway园内段易（全程约13-14.9迈）、林间道约14迈易（2026-12查）🏕️营地住宿：无营地，住Farmingdale。📍观景点：高尔夫球场草坪、野餐区。", lat: 40.74846, lng: -73.46128 },
  { name: "Belmont Lake 州立公园", en: "Village of Babylon, New York", kind: "州立公园", borough: "皇后区", desc: "湖边草坪野餐烧烤，划船钓鱼，家庭聚会热门。🅿️停车：主停车场（Southern State Pkwy 38号出口），625 Belmont Ave；💰停车费$8/车（春/秋周末、夏季每天）；🥾路线：环湖约1.5迈易、Carlls Creek道4.2迈，步道共7.6迈（2026-12查）🏕️营地住宿：无营地，住Babylon。📍观景点：湖边草坪。", lat: 40.70864, lng: -73.32902 },
  { name: "Valley Stream 州立公园", en: "Village of Valley Stream, New York", kind: "州立公园", borough: "皇后区", desc: "离皇后区很近，草坪、球场、野餐烧烤。🅿️停车：主停车场（Valley Stream State Park Rd）；💰停车费$8/车（春/秋周末、夏季每天）；🥾路线：Squirrel/Hickory Nut自然道短而易、Walking Course 0.5迈（2026-12查）🏕️营地住宿：无营地。📍观景点：草坪球场。", lat: 40.67866, lng: -73.69553 },
  { name: "Hempstead Lake 州立公园", en: "Village of Rockville Centre, New York", kind: "州立公园", borough: "皇后区", desc: "长岛湖边公园，野餐烧烤、钓鱼、步道。🅿️停车：Field 1等停车场，1000 Lake Dr；💰停车费$8/车（春/秋周末、夏季每天）；🥾路线：Greenway 2.37迈、Rockville Centre道2.4迈、Bridle道2.39迈，都易（2026-12查）🏕️营地住宿：无营地，住Rockville Centre。📍观景点：钓鱼码头湖景。", lat: 40.68173, lng: -73.64185 },
  { name: "Wildwood 州立公园", en: "Wading River, New York", kind: "州立公园", borough: "皇后区", desc: "长岛北岸悬崖海滩，露营看海峡日落。🅿️停车：Field 1停车场，790 Hulse Landing Rd；💰停车费春/秋周末$8、夏季每天$10；🥾路线：Orange道2.2迈易、Blue道2.9迈/Yellow道3.7迈上高崖看长岛海峡（2026-12查）🏕️营地住宿：园内海边营地ReserveAmerica订（帐篷房车位），住Wading River。📍观景点：高崖看长岛海峡日落。", lat: 40.95943, lng: -72.79437 },
  { name: "Orient Beach 州立公园", en: "Orient Point, New York", kind: "州立公园", borough: "皇后区", desc: "长岛北叉尽头海滩公园，安静原始。🅿️停车：Main Field主停车场，40000 Main Rd, Orient；💰停车费旺季$10/车、其余季节$8；🥾路线：Roy Latham Maritime Forest道0.3迈易、海滩盐塘边约2迈易（2026-12查）🏕️营地住宿：无营地，住Orient/Greenport。📍观景点：海滩盐塘、渡轮灯塔方向。", lat: 41.13289, lng: -72.25977 },
  { name: "Hither Hills 州立公园", en: "Suffolk County, New York", kind: "州立公园", borough: "皇后区", desc: "蒙托克边上海滩露营地，沙丘和大海。🅿️停车：Day-use主停车场（Montauk Hwy边）；💰停车费$10/车（夏季每天）；🥾路线：Walking Dunes+Paumanok环线约5.8迈易-中看移动沙丘（2026-12查）🏕️营地住宿：海边营地ReserveAmerica抢订（很热门），住Montauk。📍观景点：移动沙丘Walking Dunes、大西洋日出。", lat: 41.02043, lng: -72.0101 },
  { name: "Montauk Point 州立公园", en: "Montauk, New York", kind: "州立公园", borough: "皇后区", desc: "长岛最东端灯塔边，钓鱼看日出。🅿️停车：主停车场/Lower停车场，2004 Montauk Hwy灯塔对面；💰停车费$8/车（春周末、夏季到秋初每天、秋周末）；🥾路线：Seal Haul-out往返约3迈易-中看海豹、岩岸和灯塔（2026-12查）🏕️营地住宿：无营地，住Montauk镇。📍观景点：灯塔、岩岸日出、海豹点。", lat: 41.07001, lng: -71.88526 },
  { name: "Clay Pit Ponds 州立公园", en: "83, New York, New York, 10309", kind: "州立公园", borough: "史丹顿岛", desc: "Staten Island上的自然保护区，湿地森林步道。🅿️停车：Interpretive Center（2351 Veteran's Rd W）或公园办公室（83 Nielsen Ave）；💰停车免费；🥾路线：林间步道约5迈易、White Trail到Sharrotts Pond（2026-12查）🏕️营地住宿：无营地。📍观景点：Sharrotts Pond湿地。", lat: 40.54439, lng: -74.22811 },
  { name: "Gantry Plaza 州立公园", en: "4-09, New York, New York, 11101", kind: "州立公园", borough: "皇后区", desc: "LIC 河边看曼哈顿天际线，野餐发呆好地方。🅿️停车：没有专用停车场，4-44 47th Rd一带街边停车；💰入园免费；🥾路线：河滨步道和码头不到1迈易，看曼哈顿天际线和Pepsi招牌（2026-12查）🏕️营地住宿：无营地，住LIC。📍观景点：曼哈顿天际线Pepsi招牌。", lat: 40.74635, lng: -73.958 },
  { name: "Riverbank 州立公园", en: "679, New York, New York, 10031", kind: "州立公园", borough: "曼哈顿", desc: "哈德逊河边屋顶公园，泳池球场看河景。🅿️停车：下层停车场（W 145th St & Riverside Dr，在岗亭领停车牌）；💰停车免费；🥾路线：河滨Promenade易看Palisades、400米跑道、接Hudson Greenway绿道（2026-12查）🏕️营地住宿：无营地。📍观景点：哈德逊河Palisades。", lat: 40.82546, lng: -73.95694 },
  { name: "Fahnestock 州立公园", en: "North Highlands, New York", kind: "州立公园", borough: "曼哈顿", desc: "湖泊森林大公园，徒步、游泳、露营都行。🅿️停车：Canopus Lake海滩停车场（Rt 301），徒步停Big Woods（25车位）/AT登山口（15车位）小停车场也在Rt 301边；💰Canopus海滩停车$10/车（夏季），登山口小停车场收费以现场为准；🥾路线：AT阿巴拉契亚步道园内约10迈中、Hubbard Perkins环线9.5迈中，步道共62多迈（2026-12查）🏕️营地住宿：Canopus Lake营地ReserveAmerica订，住Cold Spring/Carmel。📍观景点：Canopus湖、环十湖步道观景台。🗺️规划：一天环湖徒步+游泳，秋天环十湖看枫叶。", lat: 41.44284, lng: -73.90655 },
  // ===== 六个华人区美食大补全（2026-12-23：用户清单+小红书热门+各区名店） =====

  // ===== Staten Island 中餐馆（2026-12-23） =====

  // ===== 火锅店补全（老唐人街 / 曼哈顿 / BK / 法拉盛 / 长岛 / 新泽西 / Staten Island，地址坐标 2026-12-23 经 web search + 地理编码核对） =====
  // Fort Lee / Palisades Park 有名的韩国餐（点 Fort Lee 格子看，也在韩餐一行）
  // ===== 长岛烧烤公园补全（州立公园/县公园野餐烧烤区，坐标 2026-12-23 经地理编码核对） =====
  // ===== 曼哈顿分区 + 韩国街 =====
  // ===== 韩国街里面的店 =====
  // ===== 曼哈顿最有名的餐厅：牛排馆 / 米其林 / Omakase / 日本餐 / 韩餐 / 汉堡 / 美式烧烤 =====
  // ===== 布鲁克林：日料 Omakase / 韩餐 / 牛排 / 汉堡 / 美式烧烤 / 桥下披萨 =====
  // ===== 皇后区：日料 Omakase / 韩餐 / 牛排 / 汉堡 / 美式烧烤 =====
  // ===== 布朗克斯：日料 / 牛排 / 汉堡 / 美式烧烤 =====
  // ===== Staten Island：日料 / 韩餐 / 汉堡 / 美式烧烤 =====

  // ===== 钓鱼补全（2026-12-23 网上核对，坐标经地理编码） =====
  { name: "🎣 Jones Beach 钓鱼码头", en: "Field 10 / Field 6, Jones Beach, Wantagh · 长岛", kind: "钓鱼", borough: "长岛", desc: "长岛海边钓鱼：鲈鱼、蓝鱼、比目鱼，春秋最佳。🐟钓鱼季4月1日-12月31日，夜钓要permit，停车$8-10，码头免费；Field 10有饵具店；海水钓鱼要先免费登记NY Recreational Marine Fishing Registry（2026-12查）", lat: 40.61112, lng: -73.42422 },
  { name: "🎣 Point Lookout 钓鱼船 Super Hawk", en: "1501 Lido Blvd, Point Lookout · 长岛", kind: "钓鱼", borough: "长岛", desc: "长岛南岸出海钓鱼船：比目鱼、海鲈、porgy、blackfish。💰按季节班次电话预订，竿饵含在票里，停车免费；坐party boat不用自己登记（2026-12查）", lat: 40.5923, lng: -73.5836 },
  { name: "🎣 City Island 钓鱼船 Island Current", en: "551 City Island Ave, Bronx", kind: "钓鱼", borough: "布朗克斯", desc: "布朗克斯City Island出海钓鱼船：鲈鱼、蓝鱼、porgy、blackfish，4-12月。🕐8:00-15:00、夜船18:30-24:30；💰成人约$80-90、儿童$55-60，饵含、租竿约$5；坐船不用自己登记（2026-12查）", lat: 40.85326, lng: -73.79014 },
  { name: "🎣 Breezy Point / Fort Tilden 岸钓", en: "Rockaway Point Blvd, Breezy Point, Queens", kind: "钓鱼", borough: "皇后区", desc: "洛克威西端沙滩岸钓（surf fishing）：鲈鱼、蓝鱼、比目鱼，春秋最佳。⚠️指定停车场要Gateway Fishing Access Pass（每年3月在Recreation.gov卖，常售罄）；岸钓免费，海水登记要先办（2026-12查）", lat: 40.56479, lng: -73.89296 },
  { name: "🎣 Inwood Hill / Dyckman 码头钓鱼", en: "Dyckman St, Inwood, Manhattan 北端", kind: "钓鱼", borough: "曼哈顿", desc: "曼哈顿北端哈德逊河边钓鱼：鲈鱼、蓝鱼、白鲈，春秋最佳。免费，街边停车；海水登记要先办（2026-12查）", lat: 40.86356, lng: -73.92604 },
  { name: "🎣 中央公园 Harlem Meer 钓鱼", en: "Harlem Meer, Central Park, Manhattan", kind: "钓鱼", borough: "曼哈顿", desc: "中央公园淡水钓鱼：大口鲈、蓝鳃、鲤鱼，春到秋。免费、钓到要放回（catch-and-release）、用无倒刺钩；Dana Center周五至日给5-15岁孩子免费借竿含饵；大人自带竿要淡水钓鱼执照（居民年票$25/7天$12/1天$5）（2026-12查）", lat: 40.79457, lng: -73.95067 },
  { name: "🎣 展望公园湖钓鱼", en: "Prospect Park Lake, Brooklyn", kind: "钓鱼", borough: "布鲁克林", desc: "布鲁克林淡水钓鱼：大口鲈、蓝鳃、crappie、perch。免费、指定区域、钓到放回、无倒刺钩不用铅坠；16岁以上要淡水钓鱼执照（2026-12查）", lat: 40.65431, lng: -73.97151 },
  { name: "🎣 Kensico 水库钓鱼", en: "Kensico Reservoir, Valhalla · 开车约1小时", kind: "钓鱼", borough: "纽约上州", desc: "纽约市水库淡水钓鱼：湖鳟、褐鳟、鲈鱼，春秋最佳，指定岸钓点。免费，但要淡水钓鱼执照+免费的NYC DEP Access Permit（Croton水库同理）；划船要DEP注册（2026-12查）", lat: 41.06994, lng: -73.77242 },
  // ===== 露营：纽约周边营地（2026-12-23 网上核对，坐标经地理编码） =====
  { name: "🏕️ Battle Row 营地", en: "1 Claremont Rd, Old Bethpage · 长岛 Nassau，开车约1小时", kind: "露营", borough: "长岛", desc: "离法拉盛最近的正规营地之一：12个帐篷位+52个水电位，淋浴冲水厕所都有。💰每晚约$46-70（以Nassau县Rec1预订页为准）；RV全年、帐篷约5-11月（2026-12查）", lat: 40.75958, lng: -73.45225 },
  { name: "🏕️ Smith Point 县公园营地", en: "1 William Floyd Pkwy, Shirley · 长岛，开车约1.5小时", kind: "露营", borough: "长岛", desc: "火岛东端海滩营地：沙滩边扎帐篷，淋浴冲水、电位和全接驳位都有。💰旺季基础位居民$18/非居民$36起，加电位等约$33-70+，另有预订费；Suffolk县官网预订（非居民要Green Key $50/年）；旺季4月1日-10月31日（2026-12查）", lat: 40.74314, lng: -72.87031 },
  { name: "🏕️ Wildwood 州立公园营地", en: "Wading River · 长岛北岸，开车约1.5-2小时", kind: "露营", borough: "长岛", desc: "长岛海峡边悬崖海滩营地：看日落、走高崖步道，淋浴、部分电位。💰每晚$20-37（非纽约居民+$5），ReserveAmerica预订；季节约4月中-10月中（2026-12查）", lat: 40.96356, lng: -72.80644 },
  { name: "🏕️ Indian Island 县公园营地", en: "661 Riverside Dr, Riverhead · 长岛，开车约2小时", kind: "露营", borough: "长岛", desc: "河口湾边营地（不能游泳）：淋浴冲水、部分电位，旁边小农场看孔雀山羊。💰旺季居民约$23/非居民约$41起，电位+$8；Suffolk县官网预订要Green Key；旺季4月1日-10月31日、全年可营（2026-12查）", lat: 40.92058, lng: -72.63269 },
  { name: "🏕️ Cedar Point 县公园营地", en: "Cedar Point Rd, East Hampton · 长岛，开车约2.5-3小时", kind: "露营", borough: "长岛", desc: "长岛东端海湾边营地（不能游泳）：安静原始，淋浴冲水。💰居民约$23/非居民约$41起；Suffolk县官网预订，旺季最少住3晚；旺季4月1日-10月31日（2026-12查）", lat: 41.03448, lng: -72.22954 },
  { name: "🏕️ Hither Hills 州立公园营地", en: "164 Old Montauk Hwy, Montauk · 长岛，开车约3小时", kind: "露营", borough: "长岛", desc: "蒙托克大西洋海滩营地：沙丘后面扎帐篷听海浪，热淋浴冲水、无电位。💰纽约居民$33-37/非居民$66-74，ReserveAmerica预订、旺季多为7晚起订；季节约4月10日-11月22日（2026-12查）", lat: 41.05406, lng: -71.88076 },
  { name: "🏕️ Beaver Pond 营地（哈里曼）", en: "700 Kanawauke Rd, Stony Point · 开车约1小时", kind: "露营", borough: "纽约上州", desc: "哈里曼州立公园里的营地：Lake Welch湖滩边，平台帐篷位，淋浴冲水、无电位，爬山露营一起安排最方便。💰每晚$17-24（非居民+$5），ReserveAmerica预订；季节4月中-10月中（2026-12查）", lat: 41.23209, lng: -74.06823 },
  { name: "🏕️ Kenneth L. Wilson 营地", en: "859 Wittenberg Rd, Mt Tremper · Catskills，开车约2.5小时", kind: "露营", borough: "Catskills", desc: "Catskills小湖边营地：热淋浴冲水、无电位，离Woodstock小镇近。💰每晚$22（非居民+$5），ReserveAmerica预订；季节5月15日-9月7日（2026-12查）", lat: 42.0287, lng: -74.22123 },
  { name: "🏕️ Woodland Valley 营地", en: "1319 Woodland Valley Rd, Phoenicia · Catskills，开车约2.5小时", kind: "露营", borough: "Catskills", desc: "溪边森林营地：听溪水睡觉，热淋浴冲水、无电位，登Slide Mountain步道就在附近。💰每晚$20（非居民+$5），ReserveAmerica预订；季节5月15日-10月12日（2026-12查）", lat: 42.03571, lng: -74.36195 },
  { name: "🏕️ North-South Lake 营地", en: "N Lake Rd, Haines Falls · Catskills，开车约2.5小时", kind: "露营", borough: "Catskills", desc: "Catskills最有名的营地：双湖湖滩、划船，Kaaterskill Falls瀑布就在边上，淋浴冲水、无电位。💰每晚$22（非居民+$5），ReserveAmerica预订要抢；季节5月15日-10月25日（2026-12查）", lat: 42.20105, lng: -74.04766 },
  { name: "🏕️ Cheesequake 州立公园营地", en: "300 Gordon Rd, Matawan, NJ · 开车约1小时", kind: "露营", borough: "新泽西", desc: "新泽西近郊营地：湖滩、沼泽步道，淋浴冲水、无电位，周末说走就走。💰新泽西居民$20/非居民$25（+$5预订费），camping.nj.gov预订；季节4月1日-10月31日（2026-12查）", lat: 40.4353, lng: -74.26512 },
  { name: "🏕️ Worthington 州立森林营地", en: "Columbia, NJ · Delaware河边，开车约1.5小时", kind: "露营", borough: "新泽西", desc: "Delaware河畔营地：河边扎帐篷，Mount Tammany和Sunfish Pond步道都在附近，淋浴冲水、无电位。💰新泽西居民$20/非居民$25（+$5），camping.nj.gov预订；季节约4月1日-12月15日（2026-12查）", lat: 41.00417, lng: -75.10372 },
  { name: "🏕️ Stokes 州立森林营地", en: "1 Coursen Rd, Branchville, NJ · 开车约1.5-2小时", kind: "露营", borough: "新泽西", desc: "新泽西西北森林营地：Lake Ocquittunk湖边（禁游泳），部分营区全年开，淋浴冲水、无电位。💰新泽西居民$20/非居民$25（+$5），camping.nj.gov预订（2026-12查）", lat: 41.18429, lng: -74.79721 },
  { name: "🏕️ Dingmans 营地", en: "1006 Route 209, Dingmans Ferry, PA · 开车约1.5-2小时", kind: "露营", borough: "宾州", desc: "Delaware Water Gap河畔私人营地：帐篷位热淋浴冲水，RV水电位也有，营地禁酒、没信号正好放空。💰每晚$46-62，官网预订；季节4月下旬-11月初（2026-12查）", lat: 41.21134, lng: -74.87394 },
  { name: "🏕️ Promised Land 州立公园营地", en: "100 Lower Lake Rd, Greentown, PA · Poconos，开车约2-2.5小时", kind: "露营", borough: "宾州", desc: "Poconos双湖营地：湖边扎帐篷、划船钓鱼，淋浴冲水、部分电位/全接驳。💰每晚约$20-36（+$6.50预订费），宾州州立公园官网预订；季节4-10月、部分全年（2026-12查）", lat: 41.2992, lng: -75.21415 },
  { name: "🏕️ Hickory Run 州立公园营地", en: "White Haven, PA · Poconos，开车约2.5小时", kind: "露营", borough: "宾州", desc: "湖溪边大营地：Boulder Field巨石原就在公园里，淋浴冲水、部分电位/全接驳。💰每晚约$20-36（+$6.50），宾州州立公园官网预订；季节4月中-12月中（淋浴到10月中）（2026-12查）", lat: 41.02928, lng: -75.69727 },
  // ===== 经典路线（2026-12-23 网上核对，坐标经地理编码） =====
  { name: "⛰️ Giant Stairs 巨石阵（Palisades）", en: "State Line Lookout 停车场, Palisades Interstate Pkwy, Alpine, NJ", kind: "经典路线", borough: "新泽西", desc: "Palisades悬崖脚下哈德逊河边约1迈巨石堆手脚并用，全公园最难也最经典的一条。🥾环线约4.3迈（官方约4迈/3小时）、上升约1290英尺、难；灵活平衡5星、耐力3星、体力4星、风景5星、探险5星。走法：State Line Lookout停车场西北角出发→Long Path（蓝绿色标记）沿崖顶→陡石阶下河边→Forest View（蓝/白标记）→左转Shore Trail（白标记）往北→Giant Stairs巨石阵约1迈爬巨石→Peanut Leap Cascade瀑布→Long Path陡石阶爬回崖顶。🅿️停车：Palisades Pkwy北行2号出口以北约2迈无编号出口大停车场，全年计时收费周末$2.50/小时、平日$1.50/小时；公园开放4-10月6:00-21:00、11-3月6:00-19:00，State Line Cafe约9:30-16:30有厕所。🎒装备：防滑橡胶底登山鞋、手套、1L以上水和食物。⚠️2026年1月9日大落石曾关闭，2026年11月底已重开，出发前查PIPC官网njpalisades.org；雨天结冰别走，狗和小孩不适合，天黑前走完。GPS 40.98849, -73.90704（2026-12查） 同停车场另有State Line Lookout州界瞭望台（Palisades最高点520英尺，秋天看鹰迁徙）：Women's Federation Monument线约2迈易、Peanut Leap Cascade瀑布环线约2.5迈中；State Line Cafe约9:30-16:30有厕所，电话201-750-0465。", lat: 40.98849, lng: -73.90704 },
  { name: "⛰️ Breakneck Ridge 断脖子环线", en: "472 Bear Mountain-Beacon Hwy, Cold Spring, NY 10516", kind: "经典路线", borough: "纽约上州", desc: "断脖子山环线 Breakneck Ridge Trailhead：手脚并用岩攀上山脊看哈德逊河。🥾路线7.6迈、上升100-1260英尺，初级/新手入门；耐力3星、体力3星、风景5星、探险5星；🅿️Rt 9D路边停免费；⚠️登山口2025年4月起关闭约两年到2027年，出发前先查parks.ny.gov（2026-12查）", lat: 41.4502, lng: -73.9825 },
  { name: "⛰️ Anthony's Nose", en: "Rt 9D / US-202, Cortlandt", kind: "经典路线", borough: "纽约上州", desc: "短而美的经典线：山顶正对熊山大桥和哈德逊河弯道。🥾Rt 9D往返2.4迈、爬升约700英尺、中；🅿️Rt 9D路边平行停（无停车场）或202/6 Camp Smith小停车场，免费（2026-12查）", lat: 41.31947, lng: -73.9792 },
  { name: "⛰️ 熊山 Major Welch 环线", en: "熊山旅馆/Hessian Lake停车场, Seven Lakes Dr", kind: "经典路线", borough: "纽约上州", desc: "熊山经典环线：Major Welch上山、AT下山，Perkins塔看哈德逊河和曼哈顿方向。🥾约4迈、爬升约1040英尺、中-难；🅿️1号/2号停车场，停车费$10/车（冬季非假日平日免费）（2026-12查）", lat: 41.31074, lng: -73.9888 },
  { name: "⛰️ Schunnemunk 徒步环线", en: "340-400 Otterkill Rd, New Windsor, NY 12553 · Schunemunk State Park", kind: "经典路线", borough: "纽约上州", desc: "🔥🌤️🚘🚯🚭🔞 🚸🈲🐕‍🦺🆕 Schunemunk State Park 山脊徒步环线。🕘集合时间9:30，集合地点340-400 Otterkill Rd, New Windsor, NY 12553，PM4点前结束。🥾路线8.9迈、上升400-1663ft，综合等级三级/中等；耐力4星、体力3星、风景5星、探险5星、灵活平衡2星。🎒装备：*背包、*登山鞋，*登山杖、厚袜子、手套/眼镜、毛巾、太阳帽子、防晒霜、速干衣裤、1L以上水和2000+卡食物与水果。GPS 41.4257776, -74.1018820", lat: 41.4257776, lng: -74.101882 },
  { name: "⛰️ 州立斯特林湖环线徒步", en: "115 Old Forge Rd, Tuxedo Park, NY 10987 · Sterling Forest State Park", kind: "经典路线", borough: "纽约上州", desc: "🔥🌤️🚘🚯🚭🔞 🚸🈲🐕‍🦺 Sterling Forest State Park 斯特林湖环线徒步。🕙集合时间10:00，集合地点115 Old Forge Rd, Tuxedo Park, NY 10987。🥾路线6.3 miles、上升800-1000ft，综合等级初级/适合所有人；灵活平衡1星、耐力2星、体力2星、风景4星、探险2星。🎒装备：背包、登山鞋、登山丈、手套、眼镜、帽子、厚袜、御寒衣物、1L+热水和3000+卡食物/水果。车上备用：毛巾/换洗衣服/拖鞋。GPS 41.19902, -74.25694", lat: 41.19902, lng: -74.25694 },
  { name: "⛰️ 丛林密溪环线徒步", en: "Raymondskill Falls · GPS 41.29027, -74.84014", kind: "经典路线", borough: "宾州", desc: "Raymondskill Falls 丛林密溪环线徒步。🕙集合时间10:00，集合地点GPS：41.29027, -74.84014。🥾路线8.2 mile、上升10ft，综合等级中级/适合新手；耐力3星、体力3星、灵活平衡2星、风景5星、探险5星。", lat: 41.29027, lng: -74.84014 },
  { name: "⛰️ Mohonk Preserve Coxing Trailhead 路线", en: "800 Clove Rd, Gardiner, NY 12525 · Mohonk Preserve", kind: "经典路线", borough: "纽约上州", desc: "🕙集合时间10:00，集合地点GPS：41.74485, -74.19735（800 Clove Rd, Gardiner）；对讲机频率462.700 MHz，拼车费30。🥾路线：Coxing Trailhead过马路到Split Rock溪潭（Coxing Kill、夏天戏水），沿溪穿铁杉林接Valley View Loop/Overcliff Carriage Road看Clove山谷和Catskills，或走Old Minnewaska/High Peter's Kill Trail。🅿️停车：Preserve最小停车场，旺季周末很早满；进园要会员或日票约$15/人，开放日出到日落（2026-12查Mohonk Preserve官网）", lat: 41.74485, lng: -74.19735 },
  { name: "⛰️ 康州鹅卵石环线", en: "Macedonia Brook Rd, Kent, CT 06757 · Macedonia Brook State Park", kind: "经典路线", borough: "康州", desc: "Macedonia Brook State Park 鹅卵石环线（Cobble Mountain 一线）。🕙集合时间10:00，集合地点Macedonia Brook Rd, Kent, CT 06757。🥾路线6.8 mile、上升1424ft，综合等级初级/中等；耐力3星、体力3星、风景4星、探险4星。GPS 41.7846000, -73.4920600", lat: 41.7846, lng: -73.49206 },
  { name: "⛰️ 蓝湖环线", en: "Sterling Lake Corp · GPS 41.1869908, -74.3079581", kind: "经典路线", borough: "纽约上州", desc: "Sterling Lake Corp 蓝湖环线。🕙集合时间10:00，集合地点GPS：41.1869908, -74.3079581。", lat: 41.1869908, lng: -74.3079581 },
  { name: "⛰️ 七星湖东南环线拼车表", en: "Ramapo, NY 10970 · GPS 41.1851211, -74.0741587", kind: "经典路线", borough: "纽约上州", desc: "七星湖东南环线拼车表。🕙集合时间10:00，集合地点Ramapo, NY 10970。GPS 41.1851211, -74.0741587", lat: 41.1851211, lng: -74.0741587 },
  { name: "⛰️ 七星中部大环线", en: "Southfields, NY 10975 · GPS 41.2334654, -74.1170039", kind: "经典路线", borough: "纽约上州", desc: "七星中部大环线。🕙集合时间10:00，集合地点Southfields, NY 10975。🥾路线7.2 mile、上升400-800，综合等级初级/入门；耐力2星、体力2星、风景3星、探险3星。GPS 41.2334654, -74.1170039", lat: 41.2334654, lng: -74.1170039 },
  { name: "⛰️ 七星湖红色草甸环线", en: "7 Seven Lakes Dr, Southfields, NY 10975", kind: "经典路线", borough: "纽约上州", desc: "七星湖红色草甸环线。🕙集合时间10:00，集合地点7 Seven Lakes Dr, Southfields, NY 10975。GPS 41.23224, -74.11341（地址地理编码）", lat: 41.23224, lng: -74.11341 },
  { name: "⛰️ 滨州最美瀑布群看枫叶", en: "Dingmans Ferry, PA 18328 · GPS 41.3106466, -74.7966019", kind: "经典路线", borough: "宾州", desc: "滨州最美瀑布群看枫叶。🕘集合时间9:30（逾时不候），集合地点Dingmans Ferry, PA 18328。🥾路线8.2 mile、上升600-800，综合等级初级/中等；耐力3星、体力3星、风景5星、探险5星。GPS 41.3106466, -74.7966019", lat: 41.3106466, lng: -74.7966019 },
  { name: "⛰️ 特拉华瀑布群环线徒步-后半段", en: "Dingmans Ferry, PA 18328 · GPS 41.18725, -74.88490", kind: "经典路线", borough: "宾州", desc: "特拉华瀑布群环线徒步-后半段。🕘集合时间9:30（逾时不候），集合地点Dingmans Ferry, PA 18328。🥾路线9.2 mile、上升600-800，综合等级2级/中等；耐力4星、体力3星、风景5星、探险5星。GPS 41.18725, -74.88490", lat: 41.18725, lng: -74.8849 },
  { name: "⛰️ NJ日出岩AT环线徒步", en: "Sandyston NJ 07826 · GPS 41.2035445, -74.7725466", kind: "经典路线", borough: "新泽西", desc: "NJ日出岩AT环线徒步，参考：Sunrise Mountain。🕘集合时间9:30（逾时不候），集合地点Sandyston NJ 07826。🥾路线8.6 mile、上升高度1000ft-1400ft，综合等级二级/中等；体力3星、耐力4星、风景5星。GPS 41.2035445, -74.7725466", lat: 41.2035445, lng: -74.7725466 },
  { name: "⛰️ 水门溪环线徒步+泡水", en: "Old Mine Rd, Hardwick Township, NJ 07825 · GPS 41.07356, -74.96371", kind: "经典路线", borough: "新泽西", desc: "水门溪环线徒步+泡水，参考：Watergate Recreation。🕙集合时间10:00（逾时不候），集合地点Old Mine Rd, Hardwick Township, NJ 07825，GPS：见拼车表。🥾路线6.8 mile、上升400-800，综合等级初级/中等；耐力3星、体力3星、风景5星、探险4星。", lat: 41.07356, lng: -74.96371 },
  { name: "⛰️ 谷溯溪探险徒步", en: "754 Katrina Falls Rd, Rock Hill, NY 12775 · GPS 41.5835444, -74.6217504", kind: "经典路线", borough: "Catskills", desc: "谷溯溪探险徒步，参考：Neversink Gorge Trails。🕙集合时间10:00（逾时不候），集合地点754 Katrina Falls Rd, Rock Hill, NY 12775。🥾路线介绍7.2mile /1400ft，可选路程3mile，初级溯溪4.2mile，综合等级二级/中等；耐力3星、体力3星、攀爬溯溪3星、风景4星、探险5星。GPS 41.5835444, -74.6217504 同集合点的丹顿峡谷溯溪线：6.2迈、上升50英尺、清凉避暑5星，灵活平衡5星。", lat: 41.5835444, lng: -74.6217504 },
  { name: "⛰️ 最难魔鬼谷第二环Twin Mountain and Iadain Head Mountain", en: "Prediger Trail Head Road, Elka Park, NY 12427 · GPS 42.1342838, -74.1041129", kind: "经典路线", borough: "Catskills", desc: "最难魔鬼谷第二环Twin Mountain and Iadain Head Mountain。🕙集合时间AM10:00-逾时不候，集合地址Prediger Trail Head Road, Elka Park, NY 12427。🥾路线等级四级/高一，上升高度2346ft，长度7.9mile，高度3739ft；风景5星、耐力4星、难度4星、体能挑战4星。GPS 42.1342838, -74.1041129", lat: 42.1342838, lng: -74.1041129 },
  { name: "⛰️ 杰纳西大峡谷赏枫叶", en: "Letchworth State Park · Inspiration Point · GPS 42.58431, -78.04508", kind: "经典路线", borough: "纽约上州", desc: "🔥🌤️🚘🚯🚭🔞 🚸🈲🐕‍🦺 杰纳西大峡谷赏枫叶：Letchworth State Park、Inspiration Point、Eddy's Overlook、Watkins Glen Gorge Trail、Rainbow Falls、Cavern Cascade。活动时间周六周日周一，活动区域Letchworth State Park，费用AA。🥾路线9mile、上升250-350ft，综合等级初级/中等；灵活平衡2星、耐力3星、爆发力3星、风景5星、探险2星。GPS 42.58431, -78.04508（Inspiration Point 地理编码）", lat: 42.58431, lng: -78.04508 },
  { name: "⛰️ 灯塔观景台环线徒步", en: "788 Wolcott Ave, Beacon, NY 12508 · GPS 41.49286, -73.95871", kind: "经典路线", borough: "纽约上州", desc: "🔥🌤️🚘🚯🚭🔞 🚸🈲🐕‍🦺 灯塔观景台环线徒步：Beacon Overlook、Mount Beacon Fire Tower。🕘集合时间9:30，集合地点788 Wolcott Ave, Beacon, NY 12508。🥾路线7.1mi、上升400-1200ft，综合等级初级休闲/适合所有人；灵活平衡1星、耐力3星、体力3星、风景4星、探险1星。GPS 41.49286, -73.95871（集合地址地理编码）", lat: 41.49286, lng: -73.95871 },
  { name: "⛰️ 熊山西北大环线拉练", en: "Anthony Wayne Loop Trailhead · GPS 41.23333, -74.02176", kind: "经典路线", borough: "纽约上州", desc: "🔥🌤️🚘🚯🚭🔞 🚸🈲🐕‍🦺 熊山西北大环线拉练：Timp-Torne/AT Trails Junction Lookout、The Timp, NYC View。🕙集合时间10:00【逾时不候】，集合地点Anthony Wayne Loop Trailhead，结束时间PM4点前结束。🥾路线超过10mi、上升600-1253ft，综合等级二级/中等；耐力4星、体力4星、风景4星、探险3星、灵活平衡2星。", lat: 41.23333, lng: -74.02176 },
  { name: "⛰️ Hawk老鹰涧-石头河环线", en: "1700 Hawk Mountain Rd, Kempton, PA 19529 · GPS 40.6339114, -75.9878461", kind: "经典路线", borough: "宾州", desc: "Hawk老鹰涧-石头河环线：Hawk Mountain Sanctuary、River of Rocks。🕙集合时间10:00（遇时不候），集合地点1700 Hawk Mountain Rd, Kempton, PA 19529。🥾路线7.2miles、上升600-800ft，综合等级初级/中等；耐力3星、体力3星、风景5星、探险5星。GPS 40.6339114, -75.9878461 🅿️游客中心停车场，门票成人$10/老人$7/儿童$5、会员免费，9:00-17:00，禁带狗（2026-12查）；North Lookout看秋季猛禽迁徙，River of Rocks环线约4.5迈。", lat: 40.6339114, lng: -75.9878461 },
  { name: "⛰️ Kaaterskill Falls 瀑布线", en: "Laurel House Rd 停车场, Haines Falls · Catskills", kind: "经典路线", borough: "Catskills", desc: "纽约州最有名的瀑布：两级共约260英尺。🥾观景台单程0.3迈易，下到瀑布池往返约1.2-1.4迈中（台阶陡）；🅿️Laurel House Rd停车场免费，满了停Scutt Rd/South Lake；23A路边5-10月禁停（2026-12查）", lat: 42.19987, lng: -74.06558 },
  { name: "⛰️ Sam's Point 冰洞环线", en: "400 Sam's Point Rd, Cragsmoor", kind: "经典路线", borough: "纽约上州", desc: "Sam's Point冰洞（Ice Caves Trail）：窄岩石裂缝、梯子、低岩顶，夏天洞里还冒冷气，冰洞+矮松林+悬崖边。🥾游客中心往返约3.3迈、爬升约530英尺、易-中，冰洞段约0.6迈，延到Verkeerder Kill瀑布往返5.5迈；顺路Sam's Point观景点、Lake Maratanza。长线版冰洞穿越：7.8迈+1小时探洞、上升600-2244英尺，二级/中等，耐力4星、体力4星、风景5星、探险5星、灵活平衡3星。🅿️游客中心停车场$10/车，4月15日-11月15日周末假日要在ReserveAmerica预约停车（上午9-2/下午2-关门两场），平日不用，9点开门。⚠️冰洞冬季关闭到2027年春，穿防滑鞋带头灯（2026-12查）", lat: 41.67124, lng: -74.4331 },
  { name: "⛰️ Lemon Squeezer 柠檬挤环线", en: "Elk Pen 停车场, Arden Valley Rd · 哈里曼", kind: "经典路线", borough: "纽约上州", desc: "哈里曼经典线：从岩石缝里挤过去，Island Pond湖边休息。🥾官方环线约5迈，大环7.2迈、爬升约1509英尺、中-难，短往返3.7迈；🅿️Elk Pen停车场免费（Arden Valley Rd冬季封路）（2026-12查）", lat: 41.2646873, lng: -74.1543446 },
  { name: "⛰️ Storm King 山环线", en: "Rt 9W 路边停车场, Cornwall", kind: "经典路线", borough: "纽约上州", desc: "哈德逊河西岸山峰环线：山顶看河湾和西点军校方向。🥾2.6-3.5迈、爬升约740-1125英尺、中-难；🅿️Rt 9W路边小停车场约20车位，免费，备选Stowell登山口（Bayview Ave）（2026-12查）", lat: 41.4324, lng: -73.9874 },
  { name: "⛰️ Mount Tammany 环线", en: "Dunnfield Creek 停车场, I-80 Exit 1, NJ", kind: "经典路线", borough: "新泽西", desc: "Delaware Water Gap经典线：Red Dot陡上山顶看河湾，Pahaquarry道下山。🥾环线约3-3.5迈、爬升约1201英尺、难；🅿️Dunnfield Creek停车场免费，周末9点前就满（2026-12查）", lat: 40.96959, lng: -75.11053 },
  { name: "⛰️ Gertrude's Nose 悬崖环线", en: "Minnewaska 主停车场, 5281 Rt 44/55, Kerhonkson", kind: "经典路线", borough: "纽约上州", desc: "Minnewaska悬崖边经典环线：白岩悬崖、湖和松林。🥾加Millbrook环线约7迈、爬升约1150英尺、中-难；🅿️Upper Awosting/Lake Minnewaska主停车场$10/车不用预约，9:00开门停满关门（2026-12查） 同一主停车场还有：Awosting Falls瀑布线（60英尺瀑布往返约2.5迈易，加环湖约4.5迈）、Millbrook Mountain环线（与Gertrude's Nose连环约7迈）、Minnewaska看枫叶环线7.2迈（Gertrude's Nose/Awosting Falls/Millbrook Mountain/Sunset Carriage Road，买票进入后左转去山顶）。🅿️主停车场$10/车，9:00开门停满关门，Empire Pass免费。", lat: 41.735, lng: -74.23904 },

  // ===== 徒步：纽约周边轻松徒步道（2026-12-23 网上核对，坐标经地理编码） =====
{ name: "⛰️ Rosendale高架桥石灰窑环线", en: "750 Binnewater Rd, Rosendale, NY 12472", kind: "经典路线", borough: "纽约上州", desc: "Wallkill Valley铁路步道经典段：Binnewater石灰窑遗迹出发，过940英尺长、150英尺高的Rosendale高架桥，再到Williams Lake湖边。🥾约5迈往返、平坦初级；🅿️Binnewater Rd停车场免费，步道免费天亮到天黑开放（2026-12查）", lat: 41.84686, lng: -74.08823 },
  { name: "⛰️ 大蓝洞 Peekamoose Blue Hole", en: "Peekamoose Rd, Sundown, NY 12740", kind: "经典路线", borough: "Catskills", desc: "大蓝洞溯溪徒步探险：A队登顶最高峰上下8.5迈、上升200-3300英尺；B队全程溯溪玩水3-4迈、上升50英尺初级适合新手；C队后勤休闲玩水。综合等级中等/三级，灵活平衡/耐力/体力/风景/探险全5星", lat: 41.92294, lng: -74.41485 },
  { name: "⛰️ 宾州最美瀑布群环线", en: "River Rd, Milford, PA 18337", kind: "经典路线", borough: "宾州", desc: "Hackers Falls / Raymondskill Falls、Riverview Overlook、Minisink Overlook。🥾路线6.5迈、上升800-950英尺，初级适合新手；灵活平衡1星、耐力2星、体力3星、风景4星、探险2星、清凉避暑5星。GPS 41.30376, -74.83289 夏天可瀑布泡水（B队6.5迈）。", lat: 41.30376, lng: -74.83289 },
  { name: "⛰️ 长岛徒步海岸线 Fire Island", en: "Ocean Beach, Fire Island, NY", kind: "经典路线", borough: "长岛", desc: "Ocean Beach、Robert Moses Boardwalk、Kismet Beach、Fire Island Lighthouse灯塔、大南湾。🥾路线7.8迈、上升10英尺，初级适合所有人；灵活平衡1星、耐力3星、体力3星、风景4星、探险1星。GPS 40.6284123, -73.2304722", lat: 40.6284123, lng: -73.2304722 },
  { name: "⛰️ 黑岩森林环湖徒步", en: "Black Rock Forest, Cornwall, NY 12518", kind: "经典路线", borough: "Hudson Valley", desc: "🥾路线6.7迈、上升800-1200英尺，初级适合所有人；灵活平衡1星、耐力3星、爆发力3星、风景5星、探险1星", lat: 41.42281, lng: -74.02934 },
  { name: "⛰️ 天空之城看花环线", en: "Unnamed Road, Ringwood, NJ 07456", kind: "经典路线", borough: "新泽西", desc: "Skylands庄园花园看花环线：🥾路线7.1迈、上升400-800英尺，初级适合新手；耐力2星、体力3星、风景5星、探险3星、灵活平衡1星。GPS 41.1395726, -74.2530949", lat: 41.1395726, lng: -74.2530949 },
  { name: "⛰️ 魔鬼谷双包胎A环线", en: "Elka Park Rd, Elka Park, NY 12427", kind: "经典路线", borough: "Catskills", desc: "Devil's Path Trail、Twin Mountain、Roaring Kill Trail、Sugarloaf Mountain。🥾路线7.2迈、上升650-1160英尺，二级/中等；耐力3星、体力4星、风景4星、探险3星、灵活平衡1星。GPS 42.1511076, -74.1310859", lat: 42.1511076, lng: -74.1310859 },
  { name: "⛰️ NJ铜矿区看枫叶环线", en: "Hardwick Township, NJ 07825", kind: "经典路线", borough: "新泽西", desc: "Upper Spur Trail Head、Coppermine Trail、Lower Yards Creek reservoir lookout、Catfish Fire Tower。🥾路线6.8迈、上升100-450英尺，初级适合新手；耐力3星、体力3星、风景5星、探险5星、灵活平衡5星，枫叶指数95%峰值。GPS 41.0382039, -75.0277525", lat: 41.0382039, lng: -75.0277525 },
  { name: "⛰️ 天鹅堡一线天看枫叶 Mohonk", en: "3213 US-44, Gardiner, NY 12525", kind: "经典路线", borough: "Hudson Valley", desc: "Mohonk Sky Top、Labyrinth Trailhead一线天、Cope's Lookout、Mohonk Preserve。🥾路线6-8迈混合型、上升800-1400英尺，二级/中等；耐力4星、体力3星、风景5星、探险5星、灵活平衡5星", lat: 41.73739, lng: -74.18362 },
  { name: "⛰️ 牧羊小道看花环线", en: "Shepherd Lake Rd, Ringwood, NJ 07456", kind: "经典路线", borough: "新泽西", desc: "Shepherd Lake牧羊湖环湖看花：🥾路线7.2迈、上升400-800英尺，初级适合所有人；灵活平衡1星、耐力3星、爆发力3星、风景5星、探险1星。GPS 41.1385296, -74.2322389", lat: 41.1385296, lng: -74.2322389 },
  { name: "⛰️ 州立公园环十湖看枫叶", en: "Fahnestock State Park, Carmel, NY", kind: "经典路线", borough: "Hudson Valley", desc: "Fahnestock State Park环十湖看枫叶：🥾路线7.2迈、上升400-600英尺，初级适合新手；灵活平衡2星、耐力2星、体力3星、风景5星、探险3星。GPS 41.4626130, -73.8285645", lat: 41.462613, lng: -73.8285645 },
  { name: "⛰️ 宾州3号瀑布环线+玩水", en: "538 Emery Rd, Dingmans Ferry, PA 18328", kind: "经典路线", borough: "宾州", desc: "Indian Falls Lookout、Tumbling Waters Falls，瀑布玩水。🥾路线6.2迈、上升600-800英尺，初级适合新手；灵活平衡1星、耐力3星、体力3星、风景5星、探险3星。GPS 41.17127, -74.91468", lat: 41.17127, lng: -74.91468 },
  { name: "🌲 Fort Tryon Park", en: "Fort Tryon Park", kind: "森林公园", borough: "Manhattan,NY", desc: "哈德逊河畔陡坡林地与修道院花园步道。🅿️停车：免费（2026-12查）", lat: 40.862, lng: -73.932 },
  { name: "🌲 Staten Island Greenbelt", en: "Staten Island Greenbelt", kind: "森林公园", borough: "Staten Island,NY", desc: "全市最大绿带，La Tourette等林间长步道。🅿️停车：免费/以官网为准（2026-12查）", lat: 40.58, lng: -74.14 },
  { name: "🌲 Ward Pound Ridge Reservation", en: "Ward Pound Ridge Reservation", kind: "森林公园", borough: "Cross River,NY", desc: "威彻斯特最大县公园，约35英里林道溪流。🅿️停车：有Pass$5/无$10（2026-12查）", lat: 41.25, lng: -73.6 },
  { name: "🌲 Rockefeller State Park Preserve", en: "Rockefeller State Park Preserve", kind: "森林公园", borough: "Pleasantville,NY", desc: "洛克菲勒庄园马车道，湖畔与林地环线。🅿️停车：以官网为准（2026-12查）", lat: 41.11, lng: -73.82 },
  { name: "🌲 Teatown Lake Reservation", en: "Teatown Lake Reservation", kind: "森林公园", borough: "Ossining,NY", desc: "1000英亩保护区，15英里步道环湖穿林。🅿️停车：非会员收费/以官网为准（2026-12查）", lat: 41.21, lng: -73.83 },
  { name: "🌲 Mianus River Gorge Preserve", en: "Mianus River Gorge Preserve", kind: "森林公园", borough: "Bedford,NY", desc: "原始林峡谷与瀑布，季节开放4-11月。🅿️停车：免费/以官网为准（2026-12查）", lat: 41.18, lng: -73.62 },
  { name: "🌲 Blue Mountain Reservation", en: "Blue Mountain Reservation", kind: "森林公园", borough: "Peekskill,NY", desc: "陡峭林间山径登两座峰，山地车道多。🅿️停车：季节$5/$10（2026-12查）", lat: 41.27, lng: -73.92 },
  { name: "🌲 Cranberry Lake Preserve", en: "Cranberry Lake Preserve", kind: "森林公园", borough: "North White Plains,NY", desc: "混交硬木林、湖泊与悬崖短步道。🅿️停车：免费/以官网为准（2026-12查）", lat: 41.07, lng: -73.76 },
  { name: "🌲 Sterling Forest State Park", en: "Sterling Forest State Park", kind: "森林公园", borough: "Tuxedo,NY", desc: "近2.2万英亩原始林，湖泊沼泽与AT段。🅿️停车：免费（2026-12查）", lat: 41.19, lng: -74.25 },
  { name: "🌲 Bear Mountain State Park", en: "Bear Mountain State Park", kind: "森林公园", borough: "Bear Mountain,NY", desc: "哈德逊河畔山林，AT登顶Perkins塔。🅿️停车：$10/车全年（2026-12查）", lat: 41.313, lng: -73.989 },
  { name: "🌲 Storm King State Park", en: "Storm King State Park", kind: "森林公园", borough: "Cornwall-on-Hudson,NY", desc: "陡峭山脊林道俯瞰哈德逊河。🅿️停车：免费/以官网为准（2026-12查）", lat: 41.43, lng: -74.0 },
  { name: "🌲 Minnewaska State Park Preserve", en: "Minnewaska State Park Preserve", kind: "森林公园", borough: "Kerhonkson,NY", desc: "Shawangunk悬崖、湖泊与松林马车道，约2h边缘。🅿️停车：$10/车（2026-12查）", lat: 41.73, lng: -74.24 },
  { name: "🌲 Connetquot River State Park Preserve", en: "Connetquot River State Park Preserve", kind: "森林公园", borough: "Oakdale,NY", desc: "松橡林与鳟鱼河，约50英里步道，周一闭园。🅿️停车：季节$8-10（2026-12查）", lat: 40.75, lng: -73.15 },
  { name: "🌲 Caleb Smith State Park Preserve", en: "Caleb Smith State Park Preserve", kind: "森林公园", borough: "Smithtown,NY", desc: "安静的河畔林地与池塘自然步道。🅿️停车：以官网为准（2026-12查）", lat: 40.85, lng: -73.22 },
  { name: "🌲 Ringwood State Park", en: "Ringwood State Park", kind: "森林公园", borough: "Ringwood,NJ", desc: "Skylands庄园、Shepherd湖与山林步道。🅿️停车：Shepherd湖季节$5-20（2026-12查）", lat: 41.14, lng: -74.25 },
  { name: "🌲 Ramapo Mountain State Forest", en: "Ramapo Mountain State Forest", kind: "森林公园", borough: "Mahwah/Oakland,NJ", desc: "Ramapo湖与城堡遗迹山林步道。🅿️停车：免费（2026-12查）", lat: 41.05, lng: -74.22 },
  { name: "🌲 Norvin Green State Forest", en: "Norvin Green State Forest", kind: "森林公园", borough: "Bloomingdale,NJ", desc: "崎岖高地深林，Wyanokie高点景观。🅿️停车：免费（2026-12查）", lat: 41.07, lng: -74.33 },
  { name: "🌲 Wawayanda State Park", en: "Wawayanda State Park", kind: "森林公园", borough: "Hewitt,NJ", desc: "大面积沼泽森林与Wawayanda湖环线。🅿️停车：季节$5-20（2026-12查）", lat: 41.18, lng: -74.43 },
  { name: "🌲 High Point State Park", en: "High Point State Park", kind: "森林公园", borough: "Montague,NJ", desc: "新泽西最高点纪念碑，AT与湖畔林道。🅿️停车：季节$5-20（2026-12查）", lat: 41.32, lng: -74.66 },
  { name: "🌲 Stokes State Forest", en: "Stokes State Forest", kind: "森林公园", borough: "Branchville,NJ", desc: "Tillman峡谷铁杉林、Sunrise山与AT。🅿️停车：周末季节收费（2026-12查）", lat: 41.21, lng: -74.76 },
  { name: "🌲 Worthington State Forest", en: "Worthington State Forest", kind: "森林公园", borough: "Columbia,NJ", desc: "特拉华河畔山林，Mt Tammany登顶步道。🅿️停车：免费/以官网为准（2026-12查）", lat: 41.0, lng: -75.1 },
  { name: "🌲 Cheesequake State Park", en: "Cheesequake State Park", kind: "森林公园", borough: "Matawan,NJ", desc: "盐沼与硬木林交界，木栈道与林道。🅿️停车：季节$5-20（2026-12查）", lat: 40.42, lng: -74.26 },
  { name: "🌲 Eagle Rock Reservation", en: "Eagle Rock Reservation", kind: "森林公园", borough: "West Orange,NJ", desc: "山脊林道与曼哈顿天际线观景点。🅿️停车：免费（2026-12查）", lat: 40.81, lng: -74.24 },
  { name: "🌲 Watchung Reservation", en: "Watchung Reservation", kind: "森林公园", borough: "Mountainside,NJ", desc: "2065英亩林地，13+英里步道与废弃村。🅿️停车：免费（2026-12查）", lat: 40.682, lng: -74.381 },
  { name: "🌲 Great Swamp National Wildlife Refuge", en: "Great Swamp National Wildlife Refuge", kind: "森林公园", borough: "Basking Ridge,NJ", desc: "7853英亩湿地森林，11.5英里观鸟步道。🅿️停车：免费（2026-12查）", lat: 40.72, lng: -74.47 },
  { name: "🌲 Pyramid Mountain Natural Historic Area", en: "Pyramid Mountain Natural Historic Area", kind: "森林公园", borough: "Kinnelon,NJ", desc: "Tripod Rock冰川巨石与山林环线。🅿️停车：免费（2026-12查）", lat: 40.96, lng: -74.38 },
  { name: "🌲 Tourne County Park", en: "Tourne County Park", kind: "森林公园", borough: "Denville/Boonton,NJ", desc: "550英亩林地湿地，约12英里步道。🅿️停车：免费（2026-12查）", lat: 40.92, lng: -74.45 },
  { name: "🌲 Hacklebarney State Park", en: "Hacklebarney State Park", kind: "森林公园", borough: "Chester,NJ", desc: "Black River峡谷铁杉林与瀑布步道。🅿️停车：免费（2026-12查）", lat: 40.75, lng: -74.73 },
  { name: "🌲 Allamuchy Mountain State Park", en: "Allamuchy Mountain State Park", kind: "森林公园", borough: "Byram,NJ", desc: "湖泊与山林步道，近Waterloo村。🅿️停车：免费（2026-12查）", lat: 40.92, lng: -74.78 },
  { name: "🌲 Kittatinny Valley State Park", en: "Kittatinny Valley State Park", kind: "森林公园", borough: "Newton/Andover,NJ", desc: "冰川湖群、铁路步道与林间小径。🅿️停车：免费（2026-12查）", lat: 41.02, lng: -74.74 },
  { name: "🏕️ Wildwood State Park", en: "Wading River,NY", kind: "露营", borough: "Wading River,NY", desc: "州立公园营地：硬木林高崖临长岛海峡，帐篷/RV+小屋，2026季4/16-10/11。💲每晚$20-37+非居民$5；预订：RA（2026-12查）", lat: 40.96, lng: -72.82 },
  { name: "🏕️ Nickerson Beach Campground", en: "Lido Beach,NY", kind: "露营", borough: "Lido Beach,NY", desc: "县立营地：RV营位水电/排污，临大西洋海滩，4-10月。💲每晚居民约$39-47/非居民$64-72（二手）；预订：县/电话（2026-12查）", lat: 40.591, lng: -73.599 },
  { name: "🏕️ Blydenburgh County Park", en: "Smithtown,NY", kind: "露营", borough: "Smithtown,NY", desc: "县立营地：35个基础位，林地池塘徒步。💲每晚以官网为准；预订：县（2026-12查）", lat: 40.84, lng: -73.22 },
  { name: "🏕️ Cathedral Pines County Park", en: "Middle Island,NY", kind: "露营", borough: "Middle Island,NY", desc: "县立营地：152位含10电位，松林山地车道，冬季自给式。💲每晚以官网为准；预订：县（2026-12查）", lat: 40.89, lng: -72.93 },
  { name: "🏕️ Southaven County Park", en: "Brookhaven/Yaphank,NY", kind: "露营", borough: "Brookhaven/Yaphank,NY", desc: "县立营地：104位含51电位，河畔划船钓鱼，至哥伦布日。💲每晚以官网为准；预订：县（2026-12查）", lat: 40.81, lng: -72.92 },
  { name: "🏕️ Sears Bellows County Park", en: "Hampton Bays,NY", kind: "露营", borough: "Hampton Bays,NY", desc: "县立营地：70基础位，池塘钓鱼骑马步道。💲每晚以官网为准；预订：县（2026-12查）", lat: 40.9, lng: -72.56 },
  { name: "🏕️ Cupsogue Beach County Park", en: "Westhampton,NY", kind: "露营", borough: "Westhampton,NY", desc: "县立营地：外滩营位临大西洋/海湾，季节性。💲每晚以官网为准；预订：县（2026-12查）", lat: 40.77, lng: -72.65 },
  { name: "🏕️ Clarence Fahnestock State Park", en: "Carmel,NY", kind: "露营", borough: "Carmel,NY", desc: "州立公园营地：Canopus湖畔林地营位，AT附近。💲每晚$17-21；预订：RA（2026-12查）", lat: 41.46, lng: -73.82 },
  { name: "🏕️ Taconic State Park – Copake Falls", en: "Copake Falls,NY", kind: "露营", borough: "Copake Falls,NY", desc: "州立公园营地：Bash Bish瀑布与Taconic山脊林地营位。💲每晚$17-24；预订：RA（2026-12查）", lat: 42.12, lng: -73.51 },
  { name: "🏕️ Taconic State Park – Rudd Pond", en: "Millerton,NY", kind: "露营", borough: "Millerton,NY", desc: "州立公园营地：Rudd Pond湖畔小营地，季节较短。💲每晚$17-24；预订：RA（2026-12查）", lat: 41.96, lng: -73.49 },
  { name: "🏕️ Lake Taghkanic State Park", en: "Ancram,NY", kind: "露营", borough: "Ancram,NY", desc: "州立公园营地：湖滩营位+小屋/别墅，2026季5/15-10/25。💲每晚$17-24；预订：RA（2026-12查）", lat: 42.09, lng: -73.71 },
  { name: "🏕️ Mills Norrie State Park", en: "Staatsburg,NY", kind: "露营", borough: "Staatsburg,NY", desc: "州立公园营地：哈德逊河畔帐篷+6电位+10小屋，2026季4/26-10/18。💲每晚$17-21；预订：RA（2026-12查）", lat: 41.84, lng: -73.93 },
  { name: "🏕️ Croton Point Park", en: "Croton-on-Hudson,NY", kind: "露营", borough: "Croton-on-Hudson,NY", desc: "县立营地：哈德逊河半岛营地，近Croton大坝。💲每晚以官网为准；预订：县（2026-12查）", lat: 41.19, lng: -73.89 },
  { name: "🏕️ Ward Pound Ridge Reservation", en: "Cross River,NY", kind: "露营", borough: "Cross River,NY", desc: "县立营地：开放式庇护所+帐篷位，大型林地公园内。💲每晚以官网为准；预订：县（2026-12查）", lat: 41.25, lng: -73.6 },
  { name: "🏕️ Mongaup Pond Campground", en: "Livingston Manor,NY", kind: "露营", borough: "Livingston Manor,NY", desc: "州立(DEC)营地：162位湖畔深林，钓鱼划船。💲每晚$22+非居民$5；预订：RA（2026-12查）", lat: 41.99, lng: -74.71 },
  { name: "🏕️ Little Pond Campground", en: "Andes,NY", kind: "露营", borough: "Andes,NY", desc: "州立(DEC)营地：75位小湖林地营地，安静。💲每晚$22+非居民$5；预订：RA（2026-12查）", lat: 42.05, lng: -74.85 },
  { name: "🏕️ Bear Spring Mountain Campground", en: "Downsville/Walton,NY", kind: "露营", borough: "Downsville/Walton,NY", desc: "州立(DEC)营地：37位山地池塘营地，偏远安静。💲每晚$18+非居民$5；预订：RA（2026-12查）", lat: 42.12, lng: -75.1 },
  { name: "🏕️ Beaverkill Campground", en: "Roscoe,NY", kind: "露营", borough: "Roscoe,NY", desc: "州立(DEC)营地：45位Beaverkill河畔，飞钓名地。💲每晚$20+非居民$5；预订：RA（2026-12查）", lat: 41.98, lng: -74.82 },
  { name: "🏕️ Devil's Tombstone Campground", en: "Hunter,NY", kind: "露营", borough: "Hunter,NY", desc: "州立(DEC)营地：24位原始林地小营地，近Hunter山。💲每晚$16+非居民$5；预订：RA（2026-12查）", lat: 42.16, lng: -74.29 },
  { name: "🏕️ Cheesequake State Park", en: "Matawan,NJ", kind: "露营", borough: "Matawan,NJ", desc: "州立公园营地：50帐篷/拖车位，4/1-10/31，近海湾。💲每晚约$20居民/$25非居民；预订：NJ（2026-12查）", lat: 40.42, lng: -74.26 },
  { name: "🏕️ Worthington State Forest", en: "Columbia,NJ", kind: "露营", borough: "Columbia,NJ", desc: "州立森林营地：78位沿特拉华河2英里，Mt Tammany下。💲每晚约$20/$25；预订：NJ（2026-12查）", lat: 41.0, lng: -75.1 },
  { name: "🏕️ Stokes State Forest", en: "Branchville,NJ", kind: "露营", borough: "Branchville,NJ", desc: "州立森林营地：约90位+庇护所，部分全年，铁杉峡谷。💲每晚约$20/$25；预订：NJ（2026-12查）", lat: 41.21, lng: -74.76 },
  { name: "🏕️ High Point State Park", en: "Montague,NJ", kind: "露营", borough: "Montague,NJ", desc: "州立公园营地：50位临Sawmill湖，近NJ最高点。💲每晚约$20/$25；预订：NJ（2026-12查）", lat: 41.32, lng: -74.66 },
  { name: "🏕️ Wawayanda State Park", en: "Hewitt,NJ", kind: "露营", borough: "Hewitt,NJ", desc: "州立公园营地：仅4个团体位（7人+，无水电淋浴），4-10月。💲每晚团体价以官网为准；预订：NJ（2026-12查）", lat: 41.18, lng: -74.43 },
  { name: "🏕️ Jenny Jump State Forest", en: "Hope/Frelinghuysen,NJ", kind: "露营", borough: "Hope/Frelinghuysen,NJ", desc: "州立森林营地：山脊林地营位+天文台观星。💲每晚约$20/$25；预订：NJ（2026-12查）", lat: 40.92, lng: -74.93 },
  { name: "🏕️ Voorhees State Park", en: "Glen Gardner,NJ", kind: "露营", borough: "Glen Gardner,NJ", desc: "州立公园营地：30帐篷位无接驳+团体位/庇护所，4/1-10/1。💲每晚约$20/$25；预订：NJ（2026-12查）", lat: 40.69, lng: -74.89 },
  { name: "🏕️ Spruce Run Recreation Area", en: "Clinton,NJ", kind: "露营", borough: "Clinton,NJ", desc: "州立游憩区营地：约60位含电位临水库，4/1-10/31（2026游泳关闭）。💲每晚约$20/$25；预订：NJ（2026-12查）", lat: 40.66, lng: -74.93 },
  { name: "🏕️ Round Valley Recreation Area", en: "Lebanon/Clinton,NJ", kind: "露营", borough: "Lebanon/Clinton,NJ", desc: "州立游憩区营地：60荒野位仅船/车/步行抵达，水库畔。💲每晚约$20/$25；预订：NJ（2026-12查）", lat: 40.61, lng: -74.82 },
  { name: "🏕️ Bass River State Forest", en: "Tuckerton,NJ", kind: "露营", borough: "Tuckerton,NJ", desc: "州立森林营地：176位无接驳，松林湖泊近海岸。💲每晚约$20/$25；预订：NJ（2026-12查）", lat: 39.62, lng: -74.42 },
  { name: "🏕️ Belleplain State Forest", en: "Woodbine,NJ", kind: "露营", borough: "Woodbine,NJ", desc: "州立森林营地：169位全年，湖滩与松林，近开普梅。💲每晚约$20/$25；预订：NJ（2026-12查）", lat: 39.25, lng: -74.85 },
  { name: "🏕️ Parvin State Park", en: "Pittsgrove,NJ", kind: "露营", borough: "Pittsgrove,NJ", desc: "州立公园营地：56位临Parvin湖+18小屋（2026游泳关闭）。💲每晚约$20/$25；预订：NJ（2026-12查）", lat: 39.52, lng: -75.13 },
  { name: "🏕️ Wharton State Forest (Atsion)", en: "Hammonton/Shamong,NJ", kind: "露营", borough: "Hammonton/Shamong,NJ", desc: "州立森林营地：Atsion 50位+多处原始营地，松林荒原。💲每晚约$20/$25；预订：NJ（2026-12查）", lat: 39.74, lng: -74.73 },
  { name: "🏕️ Allaire State Park", en: "Wall/Farmingdale,NJ", kind: "露营", borough: "Wall/Farmingdale,NJ", desc: "州立公园营地：45位林地营地，**2026家庭营位施工关闭，查官网**。💲每晚约$20/$25；预订：NJ（2026-12查）", lat: 40.16, lng: -74.13 },
  { name: "🏕️ Brendan T. Byrne State Forest", en: "New Lisbon/Pemberton,NJ", kind: "露营", borough: "New Lisbon/Pemberton,NJ", desc: "州立森林营地：82位松林营地，近Whitesbog。💲每晚约$20/$25；预订：NJ（2026-12查）", lat: 39.9, lng: -74.58 },
  { name: "🏕️ Stephens State Park", en: "Hackettstown,NJ", kind: "露营", borough: "Hackettstown,NJ", desc: "州立公园营地：39帐篷/小拖车位，Musconetcong河畔。💲每晚约$20/$25；预订：NJ（2026-12查）", lat: 40.86, lng: -74.81 },
  { name: "🏕️ Swartswood State Park", en: "Swartswood/Newton,NJ", kind: "露营", borough: "Swartswood/Newton,NJ", desc: "州立公园营地：林地/草地营位临Swartswood湖。💲每晚约$20/$25；预订：NJ（2026-12查）", lat: 41.07, lng: -74.82 },
  { name: "🏕️ Tobyhanna State Park", en: "Tobyhanna,PA", kind: "露营", borough: "Tobyhanna,PA", desc: "州立公园营地：湖畔营地+小屋/yurt，4-10月。💲每晚以官网为准；预订：PA（2026-12查）", lat: 41.2, lng: -75.42 },
  { name: "🏕️ Lackawanna State Park", en: "North Abington/Scranton,PA", kind: "露营", borough: "North Abington/Scranton,PA", desc: "州立公园营地：湖畔营地+泳池，4-10月，约2.5h。💲每晚以官网为准；预订：PA（2026-12查）", lat: 41.57, lng: -75.7 },
  { name: "🏕️ Frances Slocum State Park", en: "Kingston/Wyoming,PA", kind: "露营", borough: "Kingston/Wyoming,PA", desc: "州立公园营地：马蹄湖营地+泳池，4-10月。💲每晚以官网为准；预订：PA（2026-12查）", lat: 41.34, lng: -75.89 },
  { name: "🏕️ Ricketts Glen State Park", en: "Benton,PA", kind: "露营", borough: "Benton,PA", desc: "州立公园营地：22瀑布步道+Lake Jean营地，全年，约3h边缘。💲每晚以官网为准；预订：PA（2026-12查）", lat: 41.33, lng: -76.3 },
  { name: "🏕️ Worlds End State Park", en: "Forksville,PA", kind: "露营", borough: "Forksville,PA", desc: "州立公园营地：Loyalsock峡谷营地+小屋，4-12月，约3h+边缘。💲每晚以官网为准；预订：PA（2026-12查）", lat: 41.47, lng: -76.58 },
  { name: "🏕️ French Creek State Park", en: "Elverson,PA", kind: "露营", borough: "Elverson,PA", desc: "州立公园营地：双湖大营地+小屋，3月-1月，近费城西。💲每晚以官网为准；预订：PA（2026-12查）", lat: 40.2, lng: -75.79 },
  { name: "🏕️ Locust Lake State Park", en: "Barnesville,PA", kind: "露营", borough: "Barnesville,PA", desc: "州立公园营地：湖畔林地营地，3-10月。💲每晚以官网为准；预订：PA（2026-12查）", lat: 40.81, lng: -76.02 },
  { name: "🏕️ Dingmans Campground", en: "Dingmans Ferry,PA", kind: "露营", borough: "Dingmans Ferry,PA", desc: "私人(NPS特许)营地：133位河畔/林地/RV水电，4月下-11月初，2027开4/23。💲每晚$46-62；预订：官网（2026-12查）", lat: 41.22, lng: -74.87 },
  { name: "🏕️ New York City North / Newburgh KOA Holiday", en: "Wallkill,NY", kind: "露营", borough: "Wallkill,NY", desc: "KOA营地：哈德逊谷RV/帐篷/小屋，近Newburgh，NYC北门户。💲每晚以官网为准；预订：KOA（2026-12查）", lat: 41.61, lng: -74.18 },
  { name: "🏕️ Delaware Water Gap / Pocono Mountain KOA Holiday", en: "East Stroudsburg,PA", kind: "露营", borough: "East Stroudsburg,PA", desc: "KOA营地：全年开放，近特拉华水峡，KOA标距NYC约61英里。💲每晚以官网为准；预订：KOA（2026-12查）", lat: 41.04, lng: -75.13 },
  { name: "🏕️ Allentown KOA Journey", en: "New Tripoli,PA", kind: "露营", borough: "New Tripoli,PA", desc: "KOA营地：4/1-11/1，距NYC约88英里。💲每晚以官网为准；预订：KOA（2026-12查）", lat: 40.68, lng: -75.74 },
  { name: "🏕️ Honesdale / Pocono KOA Holiday", en: "Honesdale,PA", kind: "露营", borough: "Honesdale,PA", desc: "KOA营地：4/23-10/17，距NYC约94英里。💲每晚以官网为准；预订：KOA（2026-12查）", lat: 41.58, lng: -75.26 },
  { name: "🏕️ Philadelphia South / Clarksboro KOA Holiday", en: "Clarksboro,NJ", kind: "露营", borough: "Clarksboro,NJ", desc: "KOA营地：费城南NJ侧RV/小屋，近I-295。💲每晚以官网为准；预订：KOA（2026-12查）", lat: 39.82, lng: -75.23 },
  { name: "🏕️ Philadelphia / West Chester KOA Holiday", en: "Coatesville,PA", kind: "露营", borough: "Coatesville,PA", desc: "KOA营地：费城西郊林地营地，近Brandywine。💲每晚以官网为准；预订：KOA（2026-12查）", lat: 39.97, lng: -75.82 },
  { name: "🏕️ Jonestown / Hershey NE KOA Journey", en: "Jonestown,PA", kind: "露营", borough: "Jonestown,PA", desc: "KOA营地：全年，全接驳大RV位临Swatara溪，NYC约2.5-3h。💲每晚以官网为准；预订：KOA（2026-12查）", lat: 40.452, lng: -76.511 },
  { name: "🏕️ Catskill Mountains / Gilboa KOA Holiday", en: "Gilboa,NY", kind: "露营", borough: "Gilboa,NY", desc: "KOA营地：Catskill山地营地，NYC约3h边缘，查季节。💲每晚以官网为准；预订：KOA（2026-12查）", lat: 42.4, lng: -74.45 },
  { name: "🥾 中央公园徒步环线", en: "Central Park, Manhattan", kind: "徒步", borough: "曼哈顿", desc: "中央公园徒步路线写清楚：①全园大环线约6.1迈：59街/哥伦布圆环进→西侧上行经Strawberry Fields、Bethesda喷泉、Ramble森林、Belvedere城堡、Harlem Meer→东侧南下经大都会博物馆、Conservatory Water、动物园回59街；②Ramble+湖边小环约2.5迈：Bethesda露台→Bow Bridge→Ramble林间小道→Belvedere城堡→Great Lawn；③水库环线1.58迈：86街进绕Jacqueline Kennedy Onassis水库一圈看天际线；④北园森林线约3迈：110街进→Harlem Meer→North Woods瀑布溪流→Conservatory Garden。🅿️园内无停车，周边车库收费，地铁最方便；免费开放6:00-1:00", lat: 40.7829, lng: -73.9654 },
  { name: "🥾 Caesars Bay 海湾步道", en: "Caesars Bay, Bensonhurst, Brooklyn", kind: "徒步", borough: "布鲁克林", desc: "Bensonhurst海边步道：沿Gravesend Bay走看Verrazzano大桥和日落，平坦好走约1-2迈，可连Shore Parkway绿道骑行徒步。🅿️Caesars Bay购物中心停车场免费", lat: 40.5895, lng: -74.0017 },
  { name: "🥾 展望公园森林步道", en: "Prospect Park, Brooklyn", kind: "徒步", borough: "布鲁克林", desc: "Midwood原始森林环线+湖边步道约3.4迈，布鲁克林最古老森林。🅿️周边街边免费", lat: 40.6602, lng: -73.969 },
  { name: "🥾 森林公园林间步道", en: "Forest Park, Queens", kind: "徒步", borough: "皇后区", desc: "蓝/橙/黄三条林间步道穿橡树林，约2-4迈可选。🅿️公园停车场免费", lat: 40.6963, lng: -73.8665 },
  { name: "🥾 因伍德山森林步道", en: "Inwood Hill Park, Manhattan", kind: "徒步", borough: "曼哈顿", desc: "曼哈顿最后原始森林山丘步道约2迈，看哈德逊河与盐沼。🅿️街边免费", lat: 40.8673, lng: -73.9297 },
  { name: "🥾 范科特兰公园步道", en: "Van Cortlandt Park, Bronx", kind: "徒步", borough: "布朗克斯", desc: "John Muir步道约1.5迈穿三片生态林，另有Old Croton引水渠段。🅿️公园停车场", lat: 40.8951, lng: -73.8802 },
  { name: "🥾 佩勒姆湾猎人岛步道", en: "Pelham Bay Park, Bronx", kind: "徒步", borough: "布朗克斯", desc: "Kazimiroff环岛林道约2迈，橡树林+湿地+海滩。🅿️Orchard Beach停车场季节收费", lat: 40.8634, lng: -73.802 },
  { name: "🥾 小巷池塘森林步道", en: "Alley Pond Park, Queens", kind: "徒步", borough: "皇后区", desc: "原生林与冰碛池塘步道约2-3迈。🅿️公园停车场免费", lat: 40.7371, lng: -73.7479 },
  { name: "🥾 法拉盛草原湖边步道", en: "Flushing Meadows Corona Park, Queens", kind: "徒步", borough: "皇后区", desc: "环Meadow Lake+Willow Lake约3-4迈，看世博地球仪。🅿️公园停车场免费", lat: 40.74, lng: -73.84 },
  { name: "🥾 河滨公园河岸步道", en: "Riverside Park, Manhattan", kind: "徒步", borough: "曼哈顿", desc: "哈德逊河岸林荫步道59-158街约4迈，可分段走。🅿️街边/车库", lat: 40.801, lng: -73.972 },
  { name: "🥾 特赖恩堡公园步道", en: "Fort Tryon Park, Manhattan", kind: "徒步", borough: "曼哈顿", desc: "山顶花园与修道院步道约1.5迈看哈德逊河。🅿️街边免费", lat: 40.8596, lng: -73.9346 },
  { name: "🥾 吻公园湖边步道", en: "Kissena Park, Flushing, Queens", kind: "徒步", borough: "皇后区", desc: "环湖+林间步道约1.5迈，法拉盛华人区边。🅿️公园停车场免费", lat: 40.745, lng: -73.815 },
  { name: "🥾 银湖公园步道", en: "Silver Lake Park, Staten Island", kind: "徒步", borough: "史泰登岛", desc: "环湖林间步道约2迈。🅿️公园停车场免费", lat: 40.63, lng: -74.095 },
  { name: "🥾 丁香湖公园步道", en: "Clove Lakes Park, Staten Island", kind: "徒步", borough: "史泰登岛", desc: "湖泊森林步道约2-3迈，岛上最美公园之一。🅿️公园停车场免费", lat: 40.615, lng: -74.115 },
  { name: "🥾 史泰登岛绿带步道", en: "Staten Island Greenbelt", kind: "徒步", borough: "史泰登岛", desc: "全市最大绿带，La Tourette等林间长步道可走5-12迈。🅿️Nature Center停车场免费", lat: 40.58, lng: -74.14 },
  { name: "🥾 高线公园空中步道", en: "The High Line, Manhattan", kind: "徒步", borough: "曼哈顿", desc: "废弃高架铁路空中花园步道约1.45迈，Gansevoort到34街。免费，7:00-22:00左右", lat: 40.748, lng: -74.0048 },
  { name: "🌲 Blydenburgh County Park", en: "Smithtown, NY", kind: "森林公园", borough: "Smithtown, NY", desc: "Stump Pond环湖林道（2024坝损后查路况）。🅿️停车：县停车季收费（2026-12查）", lat: 40.84, lng: -73.22 },
  { name: "🥾 Father Capodanno 海滨步道", en: "446-464 Father Capodanno Blvd Parking, Staten Island", kind: "徒步", borough: "史泰登岛", desc: "South Beach海滨木栈道步道：从Father Capodanno Blvd停车场出发，沿海滩木栈道走看Verrazzano大桥和纽约湾，平坦好走可走2-4迈，连Midland Beach。🅿️446-464 Father Capodanno Blvd停车场免费", lat: 40.5880, lng: -74.0700 },
  { name: "🥾 Verrazano Lookout 步道", en: "Verrazano Lookout, Fort Wadsworth, Staten Island", kind: "徒步", borough: "史泰登岛", desc: "Fort Wadsworth海边步道到Verrazano Lookout观景台，正看Verrazzano大桥和纽约湾入口，约1-2迈平坦好走，可连South Beach木栈道和Father Capodanno步道。🅿️Fort Wadsworth停车场免费", lat: 40.6050, lng: -74.0550 },
  { name: "🥾 Kissena Lake 环湖步道", en: "Kissena Lake, Kissena Park, Flushing, Queens", kind: "徒步", borough: "皇后区", desc: "吻公园Kissena Lake环湖步道约1迈平坦好走，看湖边水鸟和乌龟，可连Kissena Corridor绿道走到法拉盛草原。🅿️公园停车场免费", lat: 40.7455, lng: -73.8145 },
  { name: "🥾 Turtle Pond 步道", en: "Turtle Pond, Central Park, Manhattan", kind: "徒步", borough: "曼哈顿", desc: "中央公园Turtle Pond环塘小步道，在Belvedere城堡和Great Lawn之间，看乌龟晒太阳，可连Ramble森林步道走约1-2迈。免费，地铁81街进", lat: 40.7800, lng: -73.9680 },
  { name: "🥾 Alley Pond Park Trail", en: "Alley Pond Park Trail, Queens", kind: "徒步", borough: "皇后区", desc: "Alley Pond公园主步道穿原生橡树林和冰碛池塘，蓝/黄标线约2-3迈，皇后区最像森林的步道。🅿️公园停车场免费", lat: 40.7371, lng: -73.7479 },
  { name: "🥾 Hempstead Lake Fishing Pier", en: "Hempstead Lake State Park Fishing Pier, West Hempstead, Long Island", kind: "徒步", borough: "长岛", desc: "Hempstead Lake州立公园湖边步道+钓鱼码头：环湖林间步道约2-3迈，Fishing Pier可钓鱼看湖景，长岛离市区最近的州立公园湖。🅿️公园停车场季节收费", lat: 40.6850, lng: -73.6450 },
  { name: "🥾 Walkway Over the Hudson 空中步道", en: "61 Parker Ave, Poughkeepsie · 开车约1.5小时", kind: "徒步", borough: "纽约上州", desc: "世界最长高架步行桥：212英尺高空横跨哈德逊河。🥾单程1.28迈、平坦轻松；🅿️东岸61 Parker Ave停车场收费（金额以现场为准），Pulaski Park/Brookside Ave可免费停，西岸Highland入口87 Haviland Rd（2026-12查）", lat: 41.71224, lng: -73.92481 },
  { name: "🥾 Old Croton Aqueduct 引水渠步道", en: "Dobbs Ferry 一带横街进入 · Westchester", kind: "徒步", borough: "纽约上州", desc: "19世纪引水渠上的线性步道：通风塔、河谷小镇一路相伴。🥾全长26.2迈可分段走、轻松至中等；🅿️无自有停车场，附近街道停车，步道免费（2026-12查）", lat: 41.01628, lng: -73.87336 },
  { name: "🥾 Rockefeller 庄园步道", en: "125 Phelps Way, Pleasantville · Westchester", kind: "徒步", borough: "纽约上州", desc: "洛克菲勒庄园的马车道：Swan Lake、草甸老林、观鸟。🥾约55迈马车道自选环线（Swan Lake约1迈）、轻松；🅿️主入口停车$6/车（2026-12查）", lat: 41.11578, lng: -73.82599 },
  { name: "🥾 Teatown Lake 湖边步道", en: "1600 Spring Valley Rd, Ossining · Westchester", kind: "徒步", borough: "纽约上州", desc: "湖边浮桥和野花岛：近15迈步道网络，湖边环线最受欢迎。🥾轻松至中等；🅿️停车非会员$7/车、会员免费（2026-12查）", lat: 41.21095, lng: -73.82524 },
  { name: "🥾 Ward Pound Ridge 步道", en: "Route 35 & 121, Cross River · Westchester", kind: "徒步", borough: "纽约上州", desc: "Westchester最大的公园：4315英亩草甸溪流，还有自然博物馆。🥾约35迈步道自选2-5迈、轻松至中等；🅿️停车有Park Pass $5、无$10（夏季每天、其余周末收费）（2026-12查）", lat: 41.25869, lng: -73.60197 },
  { name: "🥾 Mianus River Gorge 峡谷步道", en: "167 Mianus River Rd, Bedford · Westchester", kind: "徒步", borough: "纽约上州", desc: "原始铁杉林和峡谷瀑布：安静原始，禁带狗。🥾6迈以上步道、环线0.4-4.2迈、轻松至中等，4月1日-11月30日8:30-17:00开放；🅿️停车费以现场为准，建议捐赠$10/人（2026-12查）", lat: 41.18534, lng: -73.62228 },
  { name: "🥾 South Mountain 瀑布步道", en: "South Mountain Reservation, Millburn, NJ", kind: "徒步", borough: "新泽西", desc: "25英尺Hemlock Falls瀑布环线，Lenape Trail穿过。🥾环线约1.6迈、轻松至中等；🅿️停Tulip Springs或South Orange Ave停车场，停车费以现场为准（2026-12查）", lat: 40.75327, lng: -74.29803 },
  { name: "🥾 Eagle Rock 眺望步道", en: "Eagle Rock Ave & Prospect Ave, West Orange, NJ", kind: "徒步", borough: "新泽西", desc: "山顶看纽约天际线和9/11纪念碑，408英亩林地。🥾1-2迈环线、轻松至中等；🅿️停车费以现场为准（2026-12查）", lat: 40.76157, lng: -74.27474 },
  { name: "🥾 Palisades 河岸步道", en: "Alpine Picnic Area, Alpine, NJ", kind: "徒步", borough: "新泽西", desc: "哈德逊河岸边走，头顶Palisades悬崖。🥾推荐Cape Fly Away环线约3迈、轻松（全长12迈难度不一，避开Giant Stairs巨石段）；🅿️Alpine野餐区停车计时收费（2026-12查）", lat: 40.95545, lng: -73.92002 },
  { name: "🥾 Nyack Beach 河边步道", en: "663 N Broadway, Upper Nyack", kind: "徒步", borough: "纽约上州", desc: "哈德逊河畔平坦步道，Hook Mountain悬崖在头顶。🥾到Haverstraw约4.9迈单程可折返、南段轻松北段中等；🅿️季节性停车费约$8/车，出发前核实（2026-12查）", lat: 41.1209, lng: -73.9114 },
  { name: "🌊 特拉华河漂流 Delaware River", en: "Barryville / Port Jervis · NY/PA", kind: "皮筏艇", borough: "纽约上州", desc: "东部最适合新手的漂流：I-II级缓流，皮筏、独木舟、漂流圈都能玩，夏天泡水看鹰。🛶路线：Barryville、Narrowsburg、Port Jervis多家公司半天/全天段；💰租船接送按人收费以公司为准；🚗纽约开车约2小时", lat: 41.48, lng: -74.92 },
  { name: "🌊 Lehigh 河峡谷漂流", en: "Jim Thorpe, PA · Poconos", kind: "皮筏艇", borough: "宾州", desc: "宾州最有名漂流：Lehigh Gorge州立公园里II-III级急流，水坝放水日最刺激。🛶路线：White Haven到Jim Thorpe约12迈全天段，也有半天段；💰跟团含装备接送以公司为准；🚗纽约约2小时", lat: 40.88, lng: -75.73 },
  { name: "🌊 Hudson 河峡谷漂流", en: "Indian Lake, Adirondacks, NY", kind: "皮筏艇", borough: "纽约上州", desc: "纽约州最刺激的商业漂流之一：III-IV级，春天融雪水大最猛。🛶路线：Indian Lake大坝放水段约15迈；💰跟团含装备午餐；🚗纽约约4.5小时，适合周末", lat: 43.77, lng: -74.27 },
  { name: "🌊 Black River 漂流", en: "Watertown, NY", kind: "皮筏艇", borough: "纽约上州", desc: "III-IV级连续急流，夏天水温舒服。🛶路线：Watertown市内段约7迈半天；💰跟团含装备；🚗纽约约5小时，顺路千岛湖", lat: 43.97, lng: -75.91 },
  { name: "🌊 Moose River 漂流", en: "Old Forge, Adirondacks, NY", kind: "皮筏艇", borough: "纽约上州", desc: "III-V级技术流，高手线Agers Falls很有名。🛶路线：Old Forge一带分上下段；💰跟团，V级段要经验；🚗纽约约4.5小时", lat: 43.71, lng: -74.97 },
  { name: "🌊 Sacandaga 河漂流", en: "Hadley, NY · Adirondacks南门", kind: "皮筏艇", borough: "纽约上州", desc: "II-III级家庭漂流，离纽约近。🛶路线：Hadley段约3.5迈半天；💰跟团含装备；🚗纽约约3.5小时", lat: 43.32, lng: -73.85 },
  { name: "🌊 Esopus Creek 漂流", en: "Phoenicia, Catskills, NY", kind: "皮筏艇", borough: "纽约上州", desc: "Catskills经典：II-III+级，水坝放水日（一年几次）最热闹。🛶路线：Phoenicia段约5迈；💰租船/跟团都有，漂流圈也行；🚗纽约约2.5小时", lat: 42.08, lng: -74.31 },
  { name: "🌊 Deerfield River 漂流", en: "Charlemont, MA", kind: "皮筏艇", borough: "麻州", desc: "新英格兰名流：上段II-III家庭段，下段III-IV刺激段。🛶路线：Fife Brook大坝放水；💰跟团含装备；🚗纽约约3.5小时", lat: 42.63, lng: -72.87 },
  { name: "🌊 Kennebec River 漂流", en: "The Forks, Maine", kind: "皮筏艇", borough: "缅因", desc: "缅因最热门漂流：III-IV级，Magic Falls大浪。🛶路线：Harris大坝放水约12迈；💰跟团含午餐；🚗纽约约7小时，长周末", lat: 45.35, lng: -69.77 },
  { name: "🌊 Penobscot River 漂流", en: "Millinocket, Maine · Katahdin脚下", kind: "皮筏艇", borough: "缅因", desc: "东部最野的商业漂流：IV-V级，Cribworks、Exterminator。🛶路线：Ripogenus大坝下约14迈；💰跟团，要有经验；🚗纽约约8小时", lat: 45.66, lng: -68.71 },
  { name: "🌊 Youghiogheny 河漂流", en: "Ohiopyle, PA", kind: "皮筏艇", borough: "宾州", desc: "宾州西南名流：Lower Yough III-IV级，自己租船也能划（要许可）。🛶路线：Ohiopyle镇出发约7迈；💰跟团或租船；🚗纽约约5.5小时", lat: 39.87, lng: -79.49 },
  { name: "🌊 New River Gorge 漂流", en: "Fayetteville, WV · 国家公园", kind: "皮筏艇", borough: "西弗吉尼亚", desc: "东部漂流圣地：III-V级，大桥底下过。🛶路线：Upper段温和、Lower段刺激；💰跟团含装备；🚗纽约约7小时", lat: 38.07, lng: -81.08 },
  { name: "🌊 Gauley River 漂流", en: "Summersville, WV", kind: "皮筏艇", borough: "西弗吉尼亚", desc: "全美顶级：IV-V+级，只有秋天水坝放水季（9-10月Gauley Season）。🛶路线：Upper Gauley最刺激；💰跟团提前订；🚗纽约约7.5小时", lat: 38.28, lng: -80.85 },
  { name: "🌊 Cheat River 漂流", en: "Albright, WV", kind: "皮筏艇", borough: "西弗吉尼亚", desc: "春天融雪III-V级野流。🛶路线：Cheat Canyon段；💰跟团，季节短看水位；🚗纽约约6小时", lat: 39.49, lng: -79.63 },
  { name: "🌊 Ocoee River 漂流", en: "Cleveland, TN · 奥运赛道", kind: "皮筏艇", borough: "田纳西", desc: "1996奥运激流赛道：III-IV级，夏天天天放水。🛶路线：Middle段最经典；💰跟团便宜；🚗纽约约11小时，飞亚特兰大近", lat: 35.07, lng: -84.69 },
  { name: "🌊 Nantahala River 漂流", en: "Bryson City, NC", kind: "皮筏艇", borough: "北卡", desc: "II-III级清凉山溪，自己租船划也行。🛶路线：约8迈，终点Nantahala Falls III级；💰租船/跟团；🚗纽约约11小时", lat: 35.33, lng: -83.59 },
  { name: "🛶 Jamaica Bay 皮筏艇", en: "Jamaica Bay, Queens/Brooklyn", kind: "皮筏艇", borough: "皇后区", desc: "纽约市内自己带船就能下：盐沼水道看鸟看天际线。🚣下水点：Canarsie Pier、Floyd Bennett Field、Plumb Beach；⚠️看潮汐风浪，穿救生衣", lat: 40.62, lng: -73.85 },
  { name: "🛶 Hudson River 纽约段皮筏艇", en: "Pier 84 / Pier 96, Manhattan", kind: "皮筏艇", borough: "曼哈顿", desc: "曼哈顿西岸免费皮筏艇点（季节性志愿者运营）+自己带船下水。🚣下水点：Pier 84、Pier 96、Inwood Dyckman；⚠️航道船多，跟开放时段", lat: 40.77, lng: -74.0 },
  { name: "🛶 Lake George 皮筏艇", en: "Lake George, NY · Adirondacks", kind: "皮筏艇", borough: "纽约上州", desc: "清澈大湖，岛屿营地要预约。🚣下水点：Million Dollar Beach、Bolton Landing、Hague；🏕️湖中岛营地ReserveAmerica订；🚗纽约约3.5小时", lat: 43.42, lng: -73.71 },
  { name: "🛶 Saranac Lake 皮筏艇", en: "Saranac Lake, Adirondacks, NY", kind: "皮筏艇", borough: "纽约上州", desc: "Adirondacks经典湖链：Lower/Middle/Upper Saranac连着划。🚣下水点：Saranac Lake村、South Creek；🏕️湖边营地多；🚗纽约约5小时", lat: 44.32, lng: -74.13 },
  { name: "🛶 Seneca Lake 皮筏艇", en: "Watkins Glen / Geneva, Finger Lakes, NY", kind: "皮筏艇", borough: "纽约上州", desc: "五指湖最大最深，酒庄湖岸。🚣下水点：Watkins Glen、Sampson州立公园、Geneva湖滨；⚠️风大浪大看天气；🚗纽约约4.5小时", lat: 42.55, lng: -76.92 },
  { name: "🛶 Nissequogue River 皮筏艇", en: "Smithtown, Long Island", kind: "皮筏艇", borough: "长岛", desc: "长岛北岸河口：顺潮划进长岛海峡。🚣下水点：Caleb Smith州立公园一带、Short Beach；租船公司也有；⚠️算好潮汐往返", lat: 40.89, lng: -73.22 },
  { name: "🛶 Carmans River 皮筏艇", en: "Brookhaven, Long Island", kind: "皮筏艇", borough: "长岛", desc: "长岛最原始的河：森林湿地划到大南湾。🚣下水点：Upper Lake/Yaphank一带租船下水；⚠️部分段要许可，跟租船公司最省事", lat: 40.77, lng: -72.91 },
  { name: "🛶 Lake Wallenpaupack 皮筏艇", en: "Hawley, PA · Poconos", kind: "皮筏艇", borough: "宾州", desc: "Poconos大湖，湖边营地小镇。🚣下水点：Wilsonville、Ledgedale等多个船台；🏕️湖边营地多；🚗纽约约2小时", lat: 41.45, lng: -75.25 },
  { name: "🛶 Promised Land Lake 皮筏艇", en: "Promised Land State Park, PA", kind: "皮筏艇", borough: "宾州", desc: "州立公园湖，自己带船/租船都行，湖边露营。🚣下水点：公园船台；💰PA州立公园下水要launch permit（年票）；🏕️营地ReserveAmerica订", lat: 41.31, lng: -75.21 },
  { name: "🛶 Beltzville Lake 皮筏艇", en: "Beltzville State Park, PA", kind: "皮筏艇", borough: "宾州", desc: "大湖沙滩，夏天游泳划船。🚣下水点：Preachers Camp、Pine Run船台；💰下水permit；🚗纽约约2小时", lat: 40.87, lng: -75.63 },
  { name: "🛶 Lake Nockamixon 皮筏艇", en: "Nockamixon State Park, PA", kind: "皮筏艇", borough: "宾州", desc: "费城北边大湖，帆船皮划艇都多。🚣下水点：Haycock、Tohickon、Marina船台；💰下水permit；🚗纽约约1.5小时", lat: 40.47, lng: -75.22 },
  { name: "🛶 Raystown Lake 皮筏艇", en: "Huntingdon, PA", kind: "皮筏艇", borough: "宾州", desc: "宾州最大湖，山水营地。🚣下水点：Seven Points、Snyder's Run等船台；🏕️湖边营地多；🚗纽约约4.5小时", lat: 40.42, lng: -78.05 },
  { name: "🛶 Round Valley Reservoir 皮筏艇", en: "Lebanon, NJ", kind: "皮筏艇", borough: "新泽西", desc: "新泽西最清的水库湖，荒野营地划船进去。🚣下水点：Round Valley Recreation Area船台；🏕️湖对岸荒野营位要划船/徒步进；⚠️风浪大，救生衣必穿", lat: 40.62, lng: -74.83 },
  { name: "🛶 Spruce Run Reservoir 皮筏艇", en: "Clinton, NJ", kind: "皮筏艇", borough: "新泽西", desc: "湖边营地+沙滩，家庭皮筏艇。🚣下水点：Spruce Run Recreation Area；🏕️营地可订；🚗纽约约1.5小时", lat: 40.67, lng: -74.93 },
  { name: "🛶 Lake Hopatcong 皮筏艇", en: "Lake Hopatcong, NJ", kind: "皮筏艇", borough: "新泽西", desc: "新泽西最大湖，湖边餐厅酒吧。🚣下水点：Hopatcong州立公园、Lee's County Park；⚠️机动船多靠边划", lat: 40.95, lng: -74.65 },
  { name: "🛶 Manasquan Reservoir 皮筏艇", en: "Howell, NJ", kind: "皮筏艇", borough: "新泽西", desc: "环湖步道+皮筏艇钓鱼，安静。🚣下水点：Manasquan Reservoir环境中心船台；租船也有；🚗纽约约1.5小时", lat: 40.18, lng: -74.21 },
  { name: "🛶 Carnegie Lake 皮筏艇", en: "Princeton, NJ", kind: "皮筏艇", borough: "新泽西", desc: "普林斯顿大学赛艇湖，晨划最美。🚣下水点：Princeton Canoe & Kayak租船、Washington Rd一带；⚠️避开赛艇训练道", lat: 40.35, lng: -74.63 },
  { name: "🛶 Wawayanda Lake 皮筏艇", en: "Wawayanda State Park, NJ", kind: "皮筏艇", borough: "新泽西", desc: "山里小湖，湖边营地步道。🚣下水点：公园船台/沙滩；🏕️营地可订；🚗纽约约1.5小时", lat: 41.19, lng: -74.42 },
  { name: "🎣 Montauk 岸钓沙滩", en: "Montauk Point, Long Island", kind: "钓鱼", borough: "长岛", desc: "世界级条纹鲈岸钓：灯塔底下岩岸秋天爆护。🎣要DEC海洋钓鱼登记（免费）；四驱上沙滩另要州立公园Fishing 4WD证；⚠️岩岸滑，穿钉鞋", lat: 41.07, lng: -71.86 },
  { name: "🎣 Shinnecock Inlet 海钓", en: "Hampton Bays, Long Island", kind: "钓鱼", borough: "长岛", desc: "长岛南岸名钓点：海峡口钓条纹鲈、比目鱼。🎣岸钓+钓鱼船都有；要DEC海洋钓鱼登记（免费）", lat: 40.84, lng: -72.47 },
  { name: "🎣 Robert Moses 钓鱼沙滩", en: "Robert Moses State Park, Long Island", kind: "钓鱼", borough: "长岛", desc: "Field 2/3/5岸钓，四驱钓鱼证可上Democrat Point。🎣要DEC海洋钓鱼登记；夜间停车要Night Fishing证", lat: 40.62, lng: -73.26 },
  { name: "🎣 Cedar Beach 钓鱼码头", en: "Mount Sinai, Long Island 北岸", kind: "钓鱼", borough: "长岛", desc: "北岸长码头：钓海峡鱼、看日落。🎣码头钓鱼要DEC登记；停车收费以现场为准", lat: 40.95, lng: -73.03 },
  { name: "🎣 Magnolia Pier 钓鱼", en: "Long Beach, Long Island", kind: "钓鱼", borough: "长岛", desc: "Long Beach木板路边码头，冬天鲱鱼季人山人海。🎣要DEC海洋钓鱼登记（免费）", lat: 40.58, lng: -73.66 },
  { name: "🎣 Freeport 钓鱼船码头", en: "Nautical Mile, Freeport, Long Island", kind: "钓鱼", borough: "长岛", desc: "长岛钓鱼船大本营：半天/全天party boat钓比目鱼黑鲈。🎣船上包杆包饵，提前订位；码头餐厅一排", lat: 40.64, lng: -73.58 },
  { name: "🎣 Belmar Marina 钓鱼船", en: "Belmar, NJ", kind: "钓鱼", borough: "新泽西", desc: "新泽西海钓名港：party boat出海钓黑鲈、蓝鱼、金枪。🎣提前订船，码头停车方便", lat: 40.18, lng: -74.03 },
  { name: "🎣 Point Pleasant 钓鱼码头", en: "Point Pleasant Beach, NJ", kind: "钓鱼", borough: "新泽西", desc: "Manasquan海峡口：钓鱼船+岸钓+水族馆木板路。🎣要NJ海洋钓鱼登记（免费）", lat: 40.09, lng: -74.04 },
  { name: "🎣 Atlantic Highlands 码头", en: "Atlantic Highlands, NJ", kind: "钓鱼", borough: "新泽西", desc: "Sandy Hook湾钓鱼船港：钓条纹鲈黑鲈，看曼哈顿天际线。🎣party boat提前订", lat: 40.42, lng: -74.03 },
  { name: "⛵ Chelsea Piers 游艇码头", en: "Chelsea Piers, Manhattan 西岸", kind: "钓鱼", borough: "曼哈顿", desc: "曼哈顿最大码头群：游艇、帆船、皮划艇、钓鱼包船。⛵Pier 59-62，河边散步看船", lat: 40.75, lng: -74.01 },
  { name: "⛵ North Cove 游艇码头", en: "Battery Park City, Manhattan", kind: "钓鱼", borough: "曼哈顿", desc: "世贸中心脚下豪华游艇码头：包船出海、帆船课。⛵河滨步道看日落一流", lat: 40.71, lng: -74.02 },
  { name: "⛵ Liberty Landing 游艇码头", en: "Liberty State Park, Jersey City, NJ", kind: "钓鱼", borough: "新泽西", desc: "自由女神对岸大码头：游艇停泊、包船钓鱼、渡轮去自由岛。⛵停车方便", lat: 40.71, lng: -74.05 },
  { name: "🧗 Peterskill 野外攀岩", en: "Minnewaska State Park, Kerhonkson, NY", kind: "攀岩馆", borough: "纽约上州", desc: "Minnewaska野外攀岩主区：顶绳为主，5.3-5.12+，新手友好。🧗要买攀岩日票/季票（公园办公室），头盔必戴；🅿️Peterskill停车场在44/55公路边", lat: 41.74, lng: -74.27 },
  { name: "🧗 Millbrook Mountain 攀岩", en: "Minnewaska / Mohonk Preserve, NY", kind: "攀岩馆", borough: "纽约上州", desc: "悬崖长线传统攀：Millbrook山脊5.6-5.11，接近道长。🧗Mohonk Preserve要日票/会员；⚠️落石区戴头盔", lat: 41.73, lng: -74.23 },
  { name: "🧗 Dickie Barre 抱石", en: "Minnewaska State Park, NY", kind: "攀岩馆", borough: "纽约上州", desc: "Minnewaska抱石区：白岩巨石V0-V10。🧗要攀岩票，带抱石垫；🅿️停Awosting停车场走进去", lat: 41.72, lng: -74.29 },
  { name: "🧗 The Trapps 攀岩（Gunks）", en: "Mohonk Preserve, New Paltz, NY", kind: "攀岩馆", borough: "纽约上州", desc: "东海岸传统攀圣地：水平屋檐5.4-5.13，High Exposure最有名。🧗Mohonk Preserve日票/会员；🅿️West Trapps停车场", lat: 41.74, lng: -74.19 },
  { name: "🧗 Sky Top 攀岩（Mohonk）", en: "Mohonk Mountain House, New Paltz, NY", kind: "攀岩馆", borough: "纽约上州", desc: "Mohonk山庄后山悬崖：Labyrinth一线天+Sky Top塔。🧗住客/日票进入，攀岩要登记；观景点看六州", lat: 41.77, lng: -74.16 },
  { name: "🚴 Empire State Trail 纽约骑到加拿大", en: "NYC → Albany → Rouses Point 加拿大边境", kind: "骑行", borough: "纽约上州", desc: "全美最有名的长途骑行线：750迈，从曼哈顿Battery Park骑到加拿大边境（还有支线去Buffalo）。🚴Hudson Valley段最美：Cold Spring、Poughkeepsie空中步道、Albany；分段骑/多日骑都行，沿途小镇住宿", lat: 42.0, lng: -73.9 },
  { name: "🚴 Stillwell Woods 山地骑行", en: "Syosset, Long Island", kind: "骑行", borough: "长岛", desc: "长岛山地车经典：约6迈单轨，起伏流畅。🚴绿/蓝线为主，新手友好；🅿️Stillwell Lane停车场", lat: 40.82, lng: -73.48 },
  { name: "🚴 Cathedral Pines 山地骑行", en: "Middle Island, Long Island", kind: "骑行", borough: "长岛", desc: "松林单轨约9迈，长岛最受欢迎之一。🚴流畅快速，有跳台支线；🅿️Yaphank-Middle Island Rd", lat: 40.89, lng: -72.94 },
  { name: "🚴 Glacier Ridge 山地骑行", en: "Farmingville, Long Island", kind: "骑行", borough: "长岛", desc: "长岛最长山地线之一：约13迈单轨+土路。🚴耐力型，蓝线为主", lat: 40.86, lng: -72.98 },
  { name: "🚴 Rocky Point 山地骑行", en: "Rocky Point, Long Island", kind: "骑行", borough: "长岛", desc: "约13迈单轨，技术段和流畅段都有。🚴要DEC通行证（免费申请）", lat: 40.93, lng: -72.93 },
  { name: "🚴 Cunningham Park 山地骑行", en: "Fresh Meadows, Queens", kind: "骑行", borough: "皇后区", desc: "纽约市内山地车公园：约6迈单轨+技能区。🚴CLIMB维护，绿蓝黑线都有", lat: 40.74, lng: -73.77 },
  { name: "🚴 Highbridge Park 山地骑行", en: "Washington Heights, Manhattan", kind: "骑行", borough: "曼哈顿", desc: "曼哈顿唯一山地车道：陡坡技术线+土跳场。🚴短而难，戴护具", lat: 40.85, lng: -73.93 },
  { name: "🚴 Sprain Ridge 山地骑行", en: "Yonkers, NY · Westchester", kind: "骑行", borough: "纽约上州", desc: "岩石技术线出名：约6迈，蓝黑线。🚴离市区近，练技术好地方", lat: 40.97, lng: -73.87 },
  { name: "🚴 Graham Hills 山地骑行", en: "Pleasantville, NY", kind: "骑行", borough: "纽约上州", desc: "约5迈单轨，起伏+岩石。🚴Westchester经典午休线", lat: 41.12, lng: -73.79 },
  { name: "🚴 Blue Mountain 山地骑行", en: "Peekskill, NY", kind: "骑行", borough: "纽约上州", desc: "约20迈单轨，岩石花园技术线。🚴蓝黑线，纽约周边高手常去", lat: 41.28, lng: -73.92 },
  { name: "🚴 Stewart State Forest 骑行", en: "New Windsor, NY", kind: "骑行", borough: "纽约上州", desc: "约22迈土路单轨，流畅耐力线。🚴猎季注意开放，绿蓝线", lat: 41.49, lng: -74.12 },
  { name: "🚴 Allaire 山地骑行", en: "Wall Township, NJ", kind: "骑行", borough: "新泽西", desc: "沙土单轨约12迈，平坦流畅。🚴新手友好，冬天也能骑", lat: 40.16, lng: -74.12 },
  { name: "🚴 Hartshorne Woods 骑行", en: "Highlands, NJ", kind: "骑行", borough: "新泽西", desc: "海边山丘单轨约14迈，看海湾。🚴爬升多，蓝线", lat: 40.4, lng: -74.0 },
  { name: "🚴 Six Mile Run 山地骑行", en: "Franklin Township, NJ", kind: "骑行", borough: "新泽西", desc: "约14迈流畅单轨，弯墙小跳。🚴新泽西最受欢迎，雨后别骑", lat: 40.47, lng: -74.57 },
  { name: "🚴 Chimney Rock 山地骑行", en: "Martinsville, NJ", kind: "骑行", borough: "新泽西", desc: "岩石技术线约8迈。🚴蓝黑线，练岩石好地方", lat: 40.6, lng: -74.55 },
  { name: "🚴 Ringwood 山地骑行", en: "Ringwood State Park, NJ", kind: "骑行", borough: "新泽西", desc: "约20迈岩石单轨，Skylands一带。🚴技术型，蓝黑线", lat: 41.12, lng: -74.24 },
  { name: "🚴 Jungle Habitat 山地骑行", en: "West Milford, NJ", kind: "骑行", borough: "新泽西", desc: "旧动物园遗址单轨约12迈。🚴岩石+流畅混合，蓝线", lat: 41.13, lng: -74.35 },
  { name: "🚴 Wissahickon 山地骑行", en: "Philadelphia, PA", kind: "骑行", borough: "宾州", desc: "费城内峡谷单轨约20迈，岩石根系。🚴要Friends of Wissahickon骑行许可（年票）", lat: 40.06, lng: -75.22 },
  { name: "🚴 French Creek 山地骑行", en: "French Creek State Park, PA", kind: "骑行", borough: "宾州", desc: "约20迈林间单轨+土路。🚴湖边营地，蓝线为主", lat: 40.2, lng: -75.79 },
  { name: "🚴 Nockamixon 山地骑行", en: "Nockamixon State Park, PA", kind: "骑行", borough: "宾州", desc: "湖边单轨约10迈，流畅。🚴绿蓝线，家庭友好", lat: 40.47, lng: -75.22 },
  { name: "🚴 Trexler 山地骑行", en: "Trexler Nature Preserve, PA", kind: "骑行", borough: "宾州", desc: "草原山丘单轨，弯墙跳台出名。🚴流畅型，蓝线", lat: 40.65, lng: -75.62 },
  { name: "🚴 Case Mountain 骑行", en: "Manchester, CT", kind: "骑行", borough: "康州", desc: "康州经典：岩石单轨约10迈。🚴蓝黑线", lat: 41.76, lng: -72.51 },
  { name: "🚴 Rockland Preserve 骑行", en: "Madison, CT", kind: "骑行", borough: "康州", desc: "约12迈单轨，技术+流畅。🚴康州海岸边", lat: 41.35, lng: -72.63 },
  { name: "🚴 Trumbull 山地骑行", en: "Pequonnock River Valley, Trumbull, CT", kind: "骑行", borough: "康州", desc: "河谷单轨约10迈，岩石段。🚴离纽约近", lat: 41.28, lng: -73.2 },
  { name: "🚴 Elm Ridge 山地骑行", en: "Windham, NY · Catskills", kind: "骑行", borough: "纽约上州", desc: "Catskills单轨约15迈，流畅下坡。🚴蓝线，秋天红叶", lat: 42.3, lng: -74.25 },
  { name: "🎿 Stowe Mountain", en: "Stowe, VT · 佛蒙特", kind: "滑雪", borough: "佛蒙特", desc: "东海岸滑雪圣地：Mansfield山，Front Four陡坡。🎿Epic Pass；小镇最有味道；🚗纽约约5.5小时", lat: 44.53, lng: -72.78 },
  { name: "🎿 Sugarbush", en: "Warren, VT · 佛蒙特", kind: "滑雪", borough: "佛蒙特", desc: "两座山111条道，Castlerock陡坡林间。🎿Ikon Pass；🚗纽约约5小时", lat: 44.14, lng: -72.9 },
  { name: "🎿 Jay Peak", en: "Jay, VT · 加拿大边境", kind: "滑雪", borough: "佛蒙特", desc: "东部雪量之王：林间滑雪天堂+室内水上乐园。🎿Indy Pass；🚗纽约约6.5小时", lat: 44.93, lng: -72.5 },
  { name: "🎿 Sunday River", en: "Newry, Maine", kind: "滑雪", borough: "缅因", desc: "八座山峰连滑，造雪强。🎿Ikon Pass；🚗纽约约6小时", lat: 44.47, lng: -70.86 },
  { name: "🎿 Sugarloaf", en: "Carrabassett Valley, Maine", kind: "滑雪", borough: "缅因", desc: "东部最大落差之一，山顶雪碗。🎿Ikon Pass；🚗纽约约7小时", lat: 45.03, lng: -70.31 },
  { name: "🎿 Loon Mountain", en: "Lincoln, NH", kind: "滑雪", borough: "新罕布什尔", desc: "白山门户，家庭友好+地形公园。🎿Ikon Pass；🚗纽约约5小时", lat: 44.04, lng: -71.62 },
  { name: "🎿 Cannon Mountain", en: "Franconia, NH", kind: "滑雪", borough: "新罕布什尔", desc: "老派陡山，Franconia Notch风景。🎿Indy Pass；🚗纽约约5.5小时", lat: 44.16, lng: -71.7 },
  { name: "🎿 Bretton Woods", en: "Bretton Woods, NH · 华盛顿山脚", kind: "滑雪", borough: "新罕布什尔", desc: "新英格兰最大滑雪区，林间道多，看华盛顿山。🎿住Omni Mount Washington酒店；🚗纽约约6小时", lat: 44.26, lng: -71.46 },
  { name: "🎿 Jiminy Peak", en: "Hancock, MA", kind: "滑雪", borough: "麻州", desc: "麻州最大，夜滑出名。🎿Ikon Pass；🚗纽约约3小时", lat: 42.56, lng: -73.29 },
  { name: "🎿 Seven Springs", en: "Champion, PA", kind: "滑雪", borough: "宾州", desc: "宾州最大滑雪度假村，地形公园强。🎿Epic Pass；🚗纽约约5小时", lat: 40.02, lng: -79.3 },
  { name: "🎿 Snowshoe Mountain", en: "Snowshoe, WV", kind: "滑雪", borough: "西弗吉尼亚", desc: "中大西洋雪量王，山顶小镇。🎿Ikon Pass；🚗纽约约7小时", lat: 38.41, lng: -79.99 },
  { name: "🎿 Vail", en: "Vail, CO · 科罗拉多", kind: "滑雪", borough: "科罗拉多", desc: "全美最大滑雪场之一：后山雪碗Back Bowls。🎿Epic Pass；✈️飞Eagle/Denver", lat: 39.61, lng: -106.36 },
  { name: "🎿 Aspen Snowmass", en: "Aspen, CO · 科罗拉多", kind: "滑雪", borough: "科罗拉多", desc: "四座山，豪华小镇+陡坡Highlands Bowl。🎿Ikon Pass；✈️飞Aspen", lat: 39.21, lng: -106.94 },
  { name: "🎿 Breckenridge", en: "Breckenridge, CO", kind: "滑雪", borough: "科罗拉多", desc: "高海拔五峰，维多利亚小镇。🎿Epic Pass；✈️飞Denver约2小时车程", lat: 39.48, lng: -106.07 },
  { name: "🎿 Park City", en: "Park City, UT · 犹他", kind: "滑雪", borough: "犹他", desc: "全美最大滑雪场，盐湖城40分钟。🎿Epic Pass；✈️飞Salt Lake City", lat: 40.65, lng: -111.51 },
  { name: "🎿 Deer Valley", en: "Park City, UT · 犹他", kind: "滑雪", borough: "犹他", desc: "只准双板，服务顶级，压雪道完美。🎿Ikon Pass；✈️飞Salt Lake City", lat: 40.64, lng: -111.48 },
  { name: "🎿 Jackson Hole", en: "Teton Village, WY", kind: "滑雪", borough: "怀俄明", desc: "北美最陡：Corbet's Couloir，落差4139英尺。🎿Ikon Pass；✈️飞Jackson", lat: 43.59, lng: -110.83 },
  { name: "🎿 Big Sky", en: "Big Sky, MT · 蒙大拿", kind: "滑雪", borough: "蒙大拿", desc: "人少雪大，Lone Peak山顶缆车。🎿Ikon Pass；✈️飞Bozeman", lat: 45.29, lng: -111.4 },
  { name: "🎿 Sun Valley", en: "Ketchum, ID · 爱达荷", kind: "滑雪", borough: "爱达荷", desc: "全美第一家滑雪度假村，长陡压雪道。🎿Epic Pass；✈️飞Sun Valley", lat: 43.7, lng: -114.35 },
  { name: "🎿 Mammoth Mountain", en: "Mammoth Lakes, CA", kind: "滑雪", borough: "加州", desc: "加州雪量王，季长到夏天。🎿Ikon Pass；✈️飞Mammoth/LAX开车", lat: 37.63, lng: -119.03 },
  { name: "🎿 Palisades Tahoe", en: "Olympic Valley, CA", kind: "滑雪", borough: "加州", desc: "1960冬奥会场，陡坡KT-22。🎿Ikon Pass；✈️飞Reno", lat: 39.2, lng: -120.24 },
  { name: "🎿 Alta / Snowbird", en: "Little Cottonwood Canyon, UT", kind: "滑雪", borough: "犹他", desc: "粉雪圣地：Alta只准双板，Snowbird陡坡缆车。🎿Ikon Pass；✈️盐湖城45分钟", lat: 40.59, lng: -111.64 },
  { name: "🎿 Telluride", en: "Telluride, CO · 科罗拉多", kind: "滑雪", borough: "科罗拉多", desc: "箱形峡谷小镇+陡坡，风景顶级。🎿Epic Pass；✈️飞Montrose", lat: 37.94, lng: -107.81 },
  { name: "🎿 Whistler Blackcomb", en: "Whistler, BC · 加拿大", kind: "滑雪", borough: "加拿大", desc: "北美最大滑雪场，两座山缆车相连。🎿Epic Pass；✈️飞温哥华开车2小时", lat: 50.12, lng: -122.95 },
  { name: "🌲 Letchworth 州立公园", en: "Castile, NY · 纽约上州 · 🏆全美最美州立公园 Top 1", kind: "州立公园", borough: "纽约上州", desc: "🏆全美最美州立公园 Top 1。东部大峡谷：Genesee河三道瀑布+铁路桥。🥾路线：Gorge Trail沿峡谷7迈、Inspiration Point观景点；🏕️营地小木屋ReserveAmerica订；🏨住Perry/Castile小镇；🚗纽约约5.5小时", lat: 42.57, lng: -78.0 },
  { name: "🌲 Watkins Glen 州立公园", en: "Watkins Glen, NY · Finger Lakes · 🏆全美最美州立公园 Top 2", kind: "州立公园", borough: "纽约上州", desc: "🏆全美最美州立公园 Top 2。峡谷19道瀑布石桥步道。🥾路线：Gorge Trail 1.5迈台阶、Indian Trail上沿；🏕️营地可订；🏨住Watkins Glen镇+Seneca湖酒庄；🚗纽约约4.5小时", lat: 42.37, lng: -76.87 },
  { name: "🌲 Niagara Falls 州立公园", en: "Niagara Falls, NY · 🏆全美最美州立公园 Top 28", kind: "州立公园", borough: "纽约上州", desc: "🏆全美最美州立公园 Top 28。美国最老州立公园：大瀑布观景点、雾中少女号。🥾路线：Terrapin Point、Cave of the Winds、Goat Island环线；🏨住瀑布城酒店；🚗纽约约6.5小时", lat: 43.08, lng: -79.07 },
  { name: "🌲 Robert H. Treman 州立公园", en: "Ithaca, NY · Finger Lakes", kind: "州立公园", borough: "纽约上州", desc: "峡谷瀑布天然泳池。🥾路线：Gorge Trail 2.3迈到Lucifer Falls；🏕️营地小木屋可订；🏨住Ithaca；🚗纽约约4小时", lat: 42.4, lng: -76.6 },
  { name: "🌲 Taughannock Falls 州立公园", en: "Trumansburg, NY · Cayuga湖", kind: "州立公园", borough: "纽约上州", desc: "215英尺单级瀑布比尼亚加拉还高。🥾路线：Gorge Trail往返1.5迈易、Rim Trail环线2.9迈；🏕️营地小木屋可订；🏨住Ithaca/Trumansburg", lat: 42.54, lng: -76.6 },
  { name: "🌲 Chimney Bluffs 州立公园", en: "Wolcott, NY · 安大略湖", kind: "州立公园", borough: "纽约上州", desc: "湖边尖土崖奇观。🥾路线：Bluff Trail沿崖2迈看安大略湖；🏕️无营地，住Sodus Point；🚗纽约约5小时", lat: 43.29, lng: -76.77 },
  { name: "🌲 Ricketts Glen 州立公园", en: "Benton, PA · 🏆全美最美州立公园 Top 27", kind: "州立公园", borough: "宾州", desc: "🏆全美最美州立公园 Top 27。22道瀑布峡谷环线，宾州最美。🥾路线：Falls Trail环线7.2迈难（台阶湿滑）；🏕️营地小木屋可订，湖边沙滩；🚗纽约约3.5小时", lat: 41.33, lng: -76.3 },
  { name: "🌲 Worlds End 州立公园", en: "Forksville, PA", kind: "州立公园", borough: "宾州", desc: "Loyalsock峡谷观景点Canyon Vista。🥾路线：Loyalsock Trail段、Double Run溪流道；🏕️营地小木屋可订；🚗纽约约3.5小时", lat: 41.47, lng: -76.58 },
  { name: "🌲 Hickory Run 州立公园", en: "White Haven, PA · Poconos", kind: "州立公园", borough: "宾州", desc: "冰河巨石原Boulder Field奇观。🥾路线：Hawk Falls瀑布道、Shades of Death道；🏕️营地可订；🚗纽约约2小时", lat: 41.02, lng: -75.7 },
  { name: "🌲 Ohiopyle 州立公园", en: "Ohiopyle, PA", kind: "州立公园", borough: "宾州", desc: "瀑布+漂流+骑行小镇。🥾路线：Ferncliff半岛环线、Cucumber Falls；🏕️营地可订；🏨住Ohiopyle镇；🚗纽约约5.5小时", lat: 39.87, lng: -79.49 },
  { name: "🌲 Presque Isle 州立公园", en: "Erie, PA · 伊利湖", kind: "州立公园", borough: "宾州", desc: "伊利湖沙嘴半岛：13片海滩看日落。🥾路线：环岛骑行道13.5迈、观鸟；🏨住Erie市；🚗纽约约6.5小时", lat: 42.16, lng: -80.11 },
  { name: "🌲 Cook Forest 州立公园", en: "Cooksburg, PA", kind: "州立公园", borough: "宾州", desc: "原始松林巨树，Clarion河划船。🥾路线：Forest Cathedral巨松道、防火塔观景点；🏕️营地小木屋可订；🚗纽约约5.5小时", lat: 41.34, lng: -79.21 },
  { name: "🌲 Island Beach 州立公园", en: "Seaside Park, NJ", kind: "州立公园", borough: "新泽西", desc: "新泽西最原始海滩：10迈沙丘海滩。🥾路线：海滩徒步、观鸟、岸钓；🏕️无营地，住Seaside Heights；⚠️夏季停车满员关门早去", lat: 39.9, lng: -74.09 },
  { name: "🌲 Kent Falls 州立公园", en: "Kent, CT", kind: "州立公园", borough: "康州", desc: "阶梯瀑布野餐草坪。🥾路线：瀑布边台阶道0.5迈、山顶观景点；🏨住Kent小镇；🚗纽约约2小时", lat: 41.77, lng: -73.4 },
  { name: "🌲 Sleeping Giant 州立公园", en: "Hamden, CT", kind: "州立公园", borough: "康州", desc: "睡巨人山脊+石塔观景点。🥾路线：Tower Trail往返3.2迈易-中、山脊蓝线难；🏨住New Haven；🚗纽约约2小时", lat: 41.43, lng: -72.89 },
  { name: "⛰️ Shingle Gully 冰洞裂缝", en: "Berme Road Park 停车场, Ellenville, NY", kind: "经典路线", borough: "纽约上州", desc: "Sam's Point最野的冰洞裂缝群：Ellenville断层深裂缝、夏冰、矮松林，探险感拉满，排行Top 2。🥾路线：从Berme Road Park停车场出发（Shingle Gully的停车场），经Smiley Road土路进裂缝区，往返约5-7迈、中-难（岩石湿滑要手脚并用）。⚠️无正式步道、要许可：只能跟公园授权导览团进，去前联系Sam's Point Visitor Center（845-647-7989）问导览和许可，别自己闯。🅿️停车：Berme Road Park（Ellenville），或Sam's Point游客中心停车场$10/车（周末假日4月15-11月15要ReserveAmerica预约）。带头灯、防滑鞋、保暖层，裂缝里夏天也冷。", lat: 41.72, lng: -74.35 },
  { name: "🧗 West Trapps 攀岩区", en: "Mohonk Preserve West Trapps Trailhead, Gardiner, NY", kind: "攀岩馆", borough: "纽约上州", desc: "Mohonk Preserve攀岩大本营：West Trapps停车场出发，Trapps悬崖几百条传统线5.4-5.13，Undercliff马车道沿崖底。🧗要Mohonk Preserve日票/会员，头盔必戴；🅿️West Trapps Trailhead停车场（44/55公路边）", lat: 41.74, lng: -74.19 },
  { name: "🧗 The Nears 攀岩区", en: "Mohonk Preserve, Gardiner, NY", kind: "攀岩馆", borough: "纽约上州", desc: "Trapps东段攀岩区：路线更陡更难，5.7-5.13，Approach短。🧗Mohonk Preserve日票/会员；从West Trapps Trailhead沿Undercliff道走过去", lat: 41.74, lng: -74.18 },
  { name: "🧗 Millbrook Ridge 攀岩路线", en: "Millbrook Ridge Trail, Mohonk Preserve, NY", kind: "攀岩馆", borough: "纽约上州", desc: "Millbrook Ridge Trail沿线攀岩：山脊悬崖传统线+Millbrook Mountain长线，接近道风景好。🧗Mohonk Preserve日票/会员；从West Trapps或Coxing Trailhead进，戴头盔防落石", lat: 41.73, lng: -74.2 },
  { name: "🧗 Lost City 攀岩区", en: "Mohonk Preserve, Gardiner, NY", kind: "攀岩馆", borough: "纽约上州", desc: "安静的悬崖攀岩区：传统线5.6-5.12，人少。🧗Mohonk Preserve日票/会员；从Coxing Trailhead走Millbrook Ridge Trail过去", lat: 41.73, lng: -74.21 },
  { name: "🧗 Bonticou Crag 攀岩", en: "Spring Farm Trailhead, Mohonk Preserve, NY", kind: "攀岩馆", borough: "纽约上州", desc: "Spring Farm出发的悬崖：Bonticou Crag传统线+山顶观景，Table Rocks抱石在附近。🧗Mohonk Preserve日票/会员；🅿️Spring Farm Trailhead停车场", lat: 41.79, lng: -74.13 },
  { name: "🧗 Giant's Workshop 抱石", en: "Mohonk Preserve, Gardiner, NY", kind: "攀岩馆", borough: "纽约上州", desc: "Gunks经典抱石区：巨石迷宫V0-V10。🧗Mohonk Preserve日票/会员，带抱石垫；从West Trapps Trailhead进", lat: 41.74, lng: -74.19 },
  { name: "⛰️ 春天牧场 Spring Farm 环线", en: "Spring Farm Trailhead, Mountain Rest Rd, New Paltz, NY", kind: "经典路线", borough: "纽约上州", desc: "春天牧场就是Spring Farm这个地方：停车场旁边有个牧场，草甸、悬崖、Bonticou Crag一线。🥾经典路线：Spring Farm Trailhead出发→Bonticou Crag山顶观景→Table Rocks→Cedar Drive马车道环线约4-6迈、爬升约800英尺、易-中，春天野花草甸最美。🅿️停车：Spring Farm Trailhead parking（Mountain Rest Rd），Mohonk Preserve日票/会员进入；旁边牧场别进私有地，沿标记道走。顺路攀岩Bonticou Crag、抱石Table Rocks。 鹰嘴岩徒步探险也从这里集合：🕙10:00（逾时不候），Spring Farm Trailhead parking，GPS 41.7956574,-74.1274369；🥾6.5 mile、上升400-1233ft，初级/中等，耐力3星、体力3星、风景5星、探险5星。", lat: 41.79, lng: -74.13 },
  { name: "🌲 Valley of Fire 州立公园", en: "Overton, NV · 拉斯维加斯外 · 🏆全美最美州立公园 Top 3", kind: "州立公园", borough: "内华达", desc: "🏆全美最美州立公园 Top 3。红砂岩峡谷：火焰谷公路、Fire Wave波浪纹岩石、White Domes环线。🥾路线：Fire Wave+White Domes约2.5迈、Mouse's Tank岩画；⚠️夏天极热，多条步道夏季关闭；🏕️营地先到先得", lat: 36.43, lng: -114.53 },
  { name: "🌲 Dead Horse Point 州立公园", en: "Moab, UT · 🏆全美最美州立公园 Top 4", kind: "州立公园", borough: "犹他", desc: "🏆全美最美州立公园 Top 4。站在悬崖边俯瞰科罗拉多河大拐弯，号称犹他最壮观观景点。🥾路线：Dead Horse Point Rim环线约5迈易；🏕️营地蒙古包可订；顺路Arches/Canyonlands", lat: 38.47, lng: -109.74 },
  { name: "🌲 Goblin Valley 州立公园", en: "Green River, UT · 🏆全美最美州立公园 Top 6", kind: "州立公园", borough: "犹他", desc: "🏆全美最美州立公园 Top 6。几千个蘑菇形石精灵，钻进去像外星球。🥾路线：Valley of Goblins自由探索、Goblin's Lair洞穴线约3迈；🏕️营地蒙古包；⚠️无遮阴带够水", lat: 38.57, lng: -110.71 },
  { name: "🌲 Snow Canyon 州立公园", en: "St. George, UT · 🏆全美最美州立公园 Top 11", kind: "州立公园", borough: "犹他", desc: "🏆全美最美州立公园 Top 11。红白砂岩+黑色熔岩管，Zion的平替。🥾路线：Lava Flow Overlook、Petrified Dunes、熔岩管探洞；🏕️营地可订", lat: 37.22, lng: -113.64 },
  { name: "🌲 Smith Rock 州立公园", en: "Terrebonne, OR · 🏆全美最美州立公园 Top 7", kind: "州立公园", borough: "俄勒冈", desc: "🏆全美最美州立公园 Top 7。Crooked河峡谷+Monkey Face石柱，攀岩圣地。🥾路线：Misery Ridge环线约4迈中-难看全景；🏕️Bivouac营地", lat: 44.37, lng: -121.14 },
  { name: "🌲 Silver Falls 州立公园", en: "Silverton, OR · 🏆全美最美州立公园 Top 8", kind: "州立公园", borough: "俄勒冈", desc: "🏆全美最美州立公园 Top 8。一条环线看10道瀑布，最大South Falls可走到瀑布后面。🥾路线：Trail of Ten Falls环线约7.2迈中；🏕️营地小木屋可订", lat: 44.88, lng: -122.66 },
  { name: "🌲 Julia Pfeiffer Burns 州立公园", en: "Big Sur, CA · 🏆全美最美州立公园 Top 5", kind: "州立公园", borough: "加州", desc: "🏆全美最美州立公园 Top 5。McWay Falls瀑布直接落进海里，Big Sur最有名一景。🥾路线：Waterfall Overlook短线0.6迈易、Ewoldsen环线约5迈；⚠️不能下海滩", lat: 36.16, lng: -121.67 },
  { name: "🌲 Point Lobos 州立公园", en: "Carmel, CA · 🏆全美最美州立公园 Top 9", kind: "州立公园", borough: "加州", desc: "🏆全美最美州立公园 Top 9。被称为最伟大的海陆交汇处：海獭、海豹、柏树林。🥾路线：Cypress Grove、China Cove、Bird Island步道都短易；🅿️停车要预约时段", lat: 36.52, lng: -121.94 },
  { name: "🌲 Emerald Bay 州立公园", en: "Lake Tahoe, CA · 🏆全美最美州立公园 Top 10", kind: "州立公园", borough: "加州", desc: "🏆全美最美州立公园 Top 10。太浩湖翡翠湾+Fannette岛，明信片机位。🥾路线：Vikingsholm城堡步道往返约2迈中、Rubicon步道沿湖；🏕️营地要抢", lat: 38.95, lng: -120.1 },
  { name: "🌲 Anza-Borrego 州立公园", en: "Borrego Springs, CA · 🏆全美最美州立公园 Top 29", kind: "州立公园", borough: "加州", desc: "🏆全美最美州立公园 Top 29。加州最大州立公园：沙漠峡谷、棕榈绿洲、春天野花超级绽放。🥾路线：Borrego Palm Canyon约3迈、The Slot狭缝；🏕️营地可订", lat: 33.26, lng: -116.4 },
  { name: "🌲 Jedediah Smith 红杉州立公园", en: "Crescent City, CA · 🏆全美最美州立公园 Top 30", kind: "州立公园", borough: "加州", desc: "🏆全美最美州立公园 Top 30。千年红杉林+史密斯河，Stout Grove最美。🥾路线：Stout Grove环线0.6迈易、Boy Scout Tree约5.5迈；🏕️营地可订", lat: 41.79, lng: -124.1 },
  { name: "🌲 Deception Pass 州立公园", en: "Whidbey Island, WA · 🏆全美最美州立公园 Top 31", kind: "州立公园", borough: "华盛顿", desc: "🏆全美最美州立公园 Top 31。华州最受欢迎州立公园：Deception Pass大桥+海峡急流。🥾路线：桥上观景、Goose Rock山顶、North Beach；🏕️营地可订", lat: 48.4, lng: -122.65 },
  { name: "🌲 Palouse Falls 州立公园", en: "Wasco, WA · 🏆全美最美州立公园 Top 32", kind: "州立公园", borough: "华盛顿", desc: "🏆全美最美州立公园 Top 32。华州官方瀑布：198英尺落进玄武岩峡谷池。🥾路线：观景台短线易，下到池边陡滑要小心；⚠️禁止游泳跳水", lat: 46.59, lng: -118.22 },
  { name: "🌲 Custer 州立公园", en: "Custer, SD · 🏆全美最美州立公园 Top 12", kind: "州立公园", borough: "南达科他", desc: "🏆全美最美州立公园 Top 12。美国最大州立公园之一：野牛群、Needles石针公路、Sylvan湖。🥾路线：Sylvan Lake环线、Cathedral Spires；🏕️营地小木屋旅馆都有", lat: 43.77, lng: -103.42 },
  { name: "🌲 Garden of the Gods 州立公园", en: "Colorado Springs, CO · 🏆全美最美州立公园 Top 13", kind: "州立公园", borough: "科罗拉多", desc: "🏆全美最美州立公园 Top 13。红砂岩尖塔群免费看，派克斯峰背景。🥾路线：Perkins Central Garden环线1.5迈易、Siamese Twins；🅿️免费要预约时段", lat: 38.88, lng: -104.87 },
  { name: "🌲 Hocking Hills 州立公园", en: "Logan, OH · 🏆全美最美州立公园 Top 14", kind: "州立公园", borough: "俄亥俄", desc: "🏆全美最美州立公园 Top 14。峡谷瀑布洞穴：Old Man's Cave、Ash Cave、Rock House。🥾路线：Grandma Gatewood步道串联各点约6迈中；🏕️营地小木屋", lat: 39.43, lng: -82.54 },
  { name: "🌲 Starved Rock 州立公园", en: "Oglesby, IL · 🏆全美最美州立公园 Top 33", kind: "州立公园", borough: "伊利诺伊", desc: "🏆全美最美州立公园 Top 33。18个峡谷瀑布，冬天冰瀑。🥾路线：峡谷环线约4.5迈中；🏨住公园旅馆；⚠️周末人极多早到", lat: 41.32, lng: -88.99 },
  { name: "🌲 Tahquamenon Falls 州立公园", en: "Paradise, MI · 🏆全美最美州立公园 Top 15", kind: "州立公园", borough: "密歇根", desc: "🏆全美最美州立公园 Top 15。密歇根最大瀑布：上瀑布200英尺宽，号称小尼亚加拉。🥾路线：上瀑布观景环线、下瀑布划船到瀑布脚；🏕️营地可订", lat: 46.58, lng: -85.2 },
  { name: "🌲 Devil's Lake 州立公园", en: "Baraboo, WI · 🏆全美最美州立公园 Top 34", kind: "州立公园", borough: "威斯康星", desc: "🏆全美最美州立公园 Top 34。石英岩悬崖抱着湖，威州最受欢迎。🥾路线：East Bluff+West Bluff环线约3.7迈中；🏕️营地要抢；可游泳划船", lat: 43.42, lng: -89.73 },
  { name: "🌲 Gooseberry Falls 州立公园", en: "Two Harbors, MN · 🏆全美最美州立公园 Top 35", kind: "州立公园", borough: "明尼苏达", desc: "🏆全美最美州立公园 Top 35。苏必利尔湖边五级瀑布，北岸经典。🥾路线：河边步道约3迈易；🏕️营地可订；顺路Split Rock灯塔", lat: 47.14, lng: -91.47 },
  { name: "🌲 Chimney Rock 州立公园", en: "Chimney Rock, NC · 🏆全美最美州立公园 Top 16", kind: "州立公园", borough: "北卡", desc: "🏆全美最美州立公园 Top 16。315英尺烟囱岩顶看山谷，电梯或台阶上。🥾路线：Outcroppings+Skyline约2.2迈中、Hickory Nut Falls；🎫门票制", lat: 35.44, lng: -82.25 },
  { name: "🌲 Grandfather Mountain 州立公园", en: "Linville, NC · 🏆全美最美州立公园 Top 17", kind: "州立公园", borough: "北卡", desc: "🏆全美最美州立公园 Top 17。东海岸最高吊桥Mile High Swinging Bridge。🥾路线：Grandfather步道爬梯子过岩石约4.5迈难；🎫预约门票", lat: 36.09, lng: -81.83 },
  { name: "🌲 Fall Creek Falls 州立公园", en: "Spencer, TN · 🏆全美最美州立公园 Top 18", kind: "州立公园", borough: "田纳西", desc: "🏆全美最美州立公园 Top 18。256英尺Fall Creek Falls是密西西比河东最高瀑布之一。🥾路线：Cane Creek Cascades、George Hole游泳池；🏕️营地旅馆都有", lat: 35.67, lng: -85.35 },
  { name: "🌲 Cloudland Canyon 州立公园", en: "Rising Fawn, GA · 🏆全美最美州立公园 Top 36", kind: "州立公园", borough: "佐治亚", desc: "🏆全美最美州立公园 Top 36。1000英尺深峡谷+两道瀑布。🥾路线：West Rim环线约5迈中看全景、Waterfalls步道下谷底；🏕️营地小木屋", lat: 34.84, lng: -85.48 },
  { name: "🌲 Palo Duro Canyon 州立公园", en: "Canyon, TX · 🏆全美最美州立公园 Top 19", kind: "州立公园", borough: "德州", desc: "🏆全美最美州立公园 Top 19。美国第二大峡谷，120迈长红岩峡谷。🥾路线：Lighthouse岩柱约5.7迈中；🏕️营地小木屋；可骑马骑车", lat: 34.94, lng: -101.68 },
  { name: "🌲 Enchanted Rock 州立公园", en: "Fredericksburg, TX · 🏆全美最美州立公园 Top 20", kind: "州立公园", borough: "德州", desc: "🏆全美最美州立公园 Top 20。整块粉色花岗岩穹丘，日落最美。🥾路线：Summit步道往返约1.3迈中-陡、Loop环线；🅿️日票要提前预约", lat: 30.51, lng: -98.82 },
  { name: "🌲 Bahia Honda 州立公园", en: "Big Pine Key, FL · 🏆全美最美州立公园 Top 21", kind: "州立公园", borough: "佛州", desc: "🏆全美最美州立公园 Top 21。佛州群岛最美沙滩：清澈海水、浮潜、Calusa海滩。🏕️海边营地极抢手要提前订；可租皮划艇", lat: 24.66, lng: -81.26 },
  { name: "🌲 Grayson Highlands 州立公园", en: "Mouth of Wilson, VA · 🏆全美最美州立公园 Top 37", kind: "州立公园", borough: "弗吉尼亚", desc: "🏆全美最美州立公园 Top 37。高山草甸+野生小马，AT穿过。🥾路线：Rhododendron+AT环线约4.5迈中看小马；⚠️别喂别摸小马；🏕️营地可订", lat: 36.63, lng: -81.51 },
  { name: "🌲 Blackwater Falls 州立公园", en: "Davis, WV · 🏆全美最美州立公园 Top 38", kind: "州立公园", borough: "西弗吉尼亚", desc: "🏆全美最美州立公园 Top 38。62英尺黑水瀑布，琥珀色水。🥾路线：瀑布观景台阶、Elakala Falls、Lindy Point看峡谷日落；🏕️营地小木屋旅馆", lat: 39.11, lng: -79.5 },
  { name: "🌲 Cumberland Falls 州立公园", en: "Corbin, KY · 🏆全美最美州立公园 Top 39", kind: "州立公园", borough: "肯塔基", desc: "🏆全美最美州立公园 Top 39。南方的尼亚加拉，满月夜有月虹。🥾路线：瀑布观景、Eagle Falls约1.5迈；🏨住DuPont旅馆；可坐船", lat: 36.83, lng: -84.34 },
  { name: "🌲 Baxter 州立公园", en: "Millinocket, ME · 🏆全美最美州立公园 Top 25", kind: "州立公园", borough: "缅因", desc: "🏆全美最美州立公园 Top 25。缅因最高峰Katahdin和AT北终点，原始荒野。🥾路线：Katahdin Hunt步道往返约10.4迈难、Knife Edge刀锋脊；🅿️停车预约；🏕️营地小木屋", lat: 45.9, lng: -68.92 },
  { name: "🌲 Franconia Notch 州立公园", en: "Franconia, NH · 🏆全美最美州立公园 Top 26", kind: "州立公园", borough: "新罕布什尔", desc: "🏆全美最美州立公园 Top 26。Flume Gorge峡谷木栈道+缆车上Cannon山。🥾路线：Flume环线约2迈易-中、Artist Bluff看湖；🎫Flume要预约票", lat: 44.1, lng: -71.68 },
  { name: "🌲 Denali 州立公园", en: "Talkeetna, AK · 🏆全美最美州立公园 Top 24", kind: "州立公园", borough: "阿拉斯加", desc: "🏆全美最美州立公园 Top 24。看北美最高峰Denali的最佳位置之一，州立公园在国家公园南边。🥾路线：K'esugi Ridge约29迈难、Byers Lake环线；🏕️营地可订", lat: 62.85, lng: -149.75 },
  { name: "🌲 Koke'e 州立公园", en: "Kauai, HI · 🏆全美最美州立公园 Top 23", kind: "州立公园", borough: "夏威夷", desc: "🏆全美最美州立公园 Top 23。Waimea Canyon大峡谷观景点和Kokee高山沼泽步道。🥾路线：Waimea Canyon Lookout、Awaawapuhi步道约6迈中-难看Na Pali海岸；🏕️营地小木屋", lat: 22.13, lng: -159.66 },
  { name: "🌲 Na Pali Coast 州立公园", en: "Kauai, HI · 🏆全美最美州立公园 Top 22", kind: "州立公园", borough: "夏威夷", desc: "🏆全美最美州立公园 Top 22。Na Pali海岸悬崖：Haena州立公园是Kalalau步道起点。🥾路线：Hanakapiai Falls往返约8迈难；🅿️停车+入园要提前预约", lat: 22.22, lng: -159.58 },
  { name: "🏞️ 蓝岭道 Blue Ridge Parkway", en: "VA/NC · 国家公园大道", kind: "国家公园", borough: "弗吉尼亚/北卡", desc: "国家公园大道：469迈山脊公路串联Shenandoah和Great Smoky Mountains，秋天红叶全美最有名。🥾路线：Craggy Gardens、Linville Falls、Mabry Mill、Humpback Rocks；🏕️沿线营地旅馆；⚠️冬天高海拔段封路", lat: 35.6, lng: -82.32 },
  { name: "🏞️ 纳奇兹小道 Natchez Trace Parkway", en: "TN/MS/AL · 国家公园大道", kind: "国家公园", borough: "田纳西/密西西比", desc: "国家公园大道：444迈沿古道从Nashville到Natchez，无红绿灯慢行公路。🥾路线：Rocky Springs、Cypress Swamp、Meriwether Lewis纪念地；🚴骑行经典线", lat: 34.3, lng: -88.7 },
  { name: "🏞️ 阿巴拉契亚步道 Appalachian Trail", en: "GA到ME · 国家风景步道", kind: "国家公园", borough: "东部14州", desc: "国家风景步道：2,190迈从Georgia Springer山到Maine Katahdin，穿14个州。🥾路线：纽约段Bear Mountain、NJ段Sunfish Pond、PA段Pinnacle、VA段McAfee Knob；⚠️全程穿越要6个月", lat: 41.31, lng: -73.99 },
  { name: "🏞️ 特拉华水峡 Delaware Water Gap", en: "NJ/PA · 国家游憩区", kind: "国家公园", borough: "新泽西/宾州", desc: "国家游憩区：Delaware河穿过山脊的峡谷，纽约开车1.5小时。🥾路线：Mount Tammany、Dingmans Falls、Raymondskill Falls、Sunfish Pond；🏕️河边营地", lat: 41.1, lng: -75.05 },
  { name: "🏞️ 火岛国家海岸 Fire Island", en: "Long Island, NY · 国家海岸", kind: "国家公园", borough: "长岛", desc: "国家海岸：26迈屏障岛沙滩、灯塔、野生鹿。🥾路线：Sailors Haven、Watch Hill、Sunken Forest沉没森林；⛴️渡轮上岛，岛上无车", lat: 40.7, lng: -73.0 },
  { name: "🏞️ 科德角国家海岸 Cape Cod", en: "MA · 国家海岸", kind: "国家公园", borough: "马萨诸塞", desc: "国家海岸：40迈大西洋沙滩、沙丘、灯塔。🥾路线：Nauset Light、Marconi Beach、Great Island步道、Provincetown；🏕️营地要抢", lat: 41.95, lng: -70.0 },
  { name: "🏞️ 阿萨蒂格岛 Assateague Island", en: "MD/VA · 国家海岸", kind: "国家公园", borough: "马里兰/弗吉尼亚", desc: "国家海岸：37迈屏障岛，野生马在海滩上走。🥾路线：Maryland区开车进、Virginia区坐船进Chincoteague；🏕️海边营地；⚠️蚊子多", lat: 38.05, lng: -75.2 },
  { name: "🏞️ 坎伯兰岛 Cumberland Island", en: "GA · 国家海岸", kind: "国家公园", borough: "佐治亚", desc: "国家海岸：只能坐船上的原始海岛，野马、Dungeness废墟、橡树林。🥾路线：海滩+废墟环线约4.5迈；⛴️渡轮要预约；🏕️野营需许可", lat: 30.85, lng: -81.45 },
  { name: "🏞️ 卡纳维拉尔海岸 Canaveral", en: "FL · 国家海岸", kind: "国家公园", borough: "佛罗里达", desc: "国家海岸：24迈未开发海滩，挨着Kennedy航天中心能看火箭发射。🥾路线：Playalinda Beach、Eldora Hammock；⚠️发射日部分关闭", lat: 28.75, lng: -80.7 },
  { name: "🏞️ 海湾群岛 Gulf Islands", en: "FL/MS · 国家海岸", kind: "国家公园", borough: "佛罗里达/密西西比", desc: "国家海岸：Pensacola到Mississippi的白沙屏障岛。🥾路线：Fort Pickens、Opal Beach、Ship Island坐船；🏕️营地可订", lat: 30.35, lng: -87.3 },
  { name: "🏞️ 睡熊沙丘 Sleeping Bear Dunes", en: "MI · 国家湖岸", kind: "国家公园", borough: "密歇根", desc: "国家湖岸：450英尺高沙丘直接落进Michigan湖，Pierce Stocking景观公路。🥾路线：Dune Climb爬沙丘、Empire Bluff；🏕️营地可订", lat: 44.85, lng: -86.05 },
  { name: "🏞️ 彩岩湖岸 Pictured Rocks", en: "MI · 国家湖岸", kind: "国家公园", borough: "密歇根", desc: "国家湖岸：Superior湖边彩色悬崖，坐船看最美。🥾路线：Miners Castle、Chapel Rock环线约10迈、Munising Falls；🛶皮划艇看悬崖", lat: 46.55, lng: -86.45 },
  { name: "🏞️ 使徒群岛 Apostle Islands", en: "WI · 国家湖岸", kind: "国家公园", borough: "威斯康星", desc: "国家湖岸：Superior湖21个岛，冬天冰洞、夏天海蚀洞划船。🥾路线：Meyers Beach海蚀洞皮划艇、Stockton岛；⛴️渡轮到Madeline岛", lat: 46.95, lng: -90.65 },
  { name: "🏞️ 大南叉 Big South Fork", en: "TN/KY · 国家河流游憩区", kind: "国家公园", borough: "田纳西/肯塔基", desc: "国家河流游憩区：峡谷、天然石桥、瀑布，人少原始。🥾路线：Twin Arches双拱门、Angel Falls、Leatherwood Ford；🏕️营地小木屋", lat: 36.55, lng: -84.65 },
  { name: "🏞️ 上特拉华河 Upper Delaware", en: "NY/PA · 国家风景河流", kind: "国家公园", borough: "纽约上州/宾州", desc: "国家风景河流：Delaware河上游73迈，鹰之都，冬天看白头鹰。🥾路线：Hawks Nest公路、河边步道、漂流划船；🏕️河边营地", lat: 41.85, lng: -75.05 },
  { name: "🏞️ 圣克罗伊河 Saint Croix", en: "MN/WI · 国家风景河道", kind: "国家公园", borough: "明尼苏达/威斯康星", desc: "国家风景河道：St. Croix河峡谷和Namekagon河。🥾路线：Interstate州立公园壶穴、河上划船露营；🏕️河边营地需许可", lat: 45.4, lng: -92.65 },
  { name: "🏞️ 高利河 Gauley River", en: "WV · 国家游憩区", kind: "国家公园", borough: "西弗吉尼亚", desc: "国家游憩区：世界级白水漂流Gauley河，秋天放水季最刺激。🥾路线：Summersville湖、Long Point看大桥；🚣漂流要跟团", lat: 38.2, lng: -80.9 },
  { name: "🏞️ 新门户 Gateway 国家游憩区", en: "NY/NJ · 国家游憩区", kind: "国家公园", borough: "纽约/新泽西", desc: "国家游憩区：纽约市门口的国家公园，Sandy Hook灯塔海滩、Jamaica Bay湿地、Floyd Bennett机场。🥾路线：Sandy Hook海滩骑行、Jamaica Bay观鸟环线", lat: 40.45, lng: -74.0 },
  { name: "🏞️ 查塔胡奇河 Chattahoochee River", en: "GA · 国家游憩区", kind: "国家公园", borough: "佐治亚", desc: "国家游憩区：Atlanta市内Chattahoochee河48迈步道。🥾路线：East Palisades竹林、Island Ford、Vickery Creek瀑布；🅿️停车收费", lat: 33.95, lng: -84.35 },
  { name: "🏞️ 波士顿港群岛 Boston Harbor Islands", en: "MA · 国家游憩区", kind: "国家公园", borough: "马萨诸塞", desc: "国家游憩区：Boston港34个岛，渡轮上岛看灯塔和堡垒。🥾路线：Spectacle岛山顶看Boston天际线、Georges岛Warren堡；⛴️夏季渡轮", lat: 42.33, lng: -70.95 },
  { name: "🏞️ 奥贝德河 Obed River", en: "TN · 国家风景河流", kind: "国家公园", borough: "田纳西", desc: "国家风景河流：Obed河峡谷攀岩漂流，人少野性。🥾路线：Lilly Bluff观景、Point Trail；🧗砂岩攀岩线多", lat: 36.1, lng: -84.7 },
  { name: "🏞️ 蓝石河 Bluestone River", en: "WV · 国家风景河流", kind: "国家公园", borough: "西弗吉尼亚", desc: "国家风景河流：Bluestone河峡谷，挨着New River Gorge国家公园。🥾路线：Bluestone湖、Sandstone Falls；🏕️营地可订", lat: 37.6, lng: -80.95 },
  { name: "🏜️ 波浪谷 The Wave", en: "🏆经典路线 Top 1 · Coyote Buttes, AZ/UT", kind: "全美经典路线", borough: "亚利桑那/犹他", desc: "全美最难去的路线之一：波浪形砂岩只在抽签中奖才能进，每天名额极少。🥾往返约6.4迈无标记道、爬升约1200英尺、中-难；🎫BLM抽签许可（提前4个月在线抽+现场抽），无许可罚款；⚠️没水没遮阴，GPS必带", lat: 36.996, lng: -112.006 },
  { name: "🏜️ 哈瓦苏派 Havasupai Trailhead", en: "🏆经典路线 Top 2 · Hualapai Hilltop, AZ", kind: "全美经典路线", borough: "亚利桑那", desc: "哈瓦苏派步道起点：从Hualapai Hilltop下到Supai村和哈瓦苏瀑布群。🥾到村约8迈、到营地约10迈、下降约2400英尺；🎫必须提前在哈瓦苏派部落官网订营地许可（抢手），不许当天往返；🅿️Trailhead停车场过夜停；可订骡子驮行李/直升机", lat: 36.159, lng: -112.694 },
  { name: "🏜️ 大峡谷 Rim to Rim 穿越", en: "🏆经典路线 Top 3 · Grand Canyon, AZ", kind: "全美经典路线", borough: "亚利桑那", desc: "大峡谷南缘穿越北缘（天使之翼）：South Kaibab下、North Kaibab上，一天穿越整个大峡谷。🥾约24迈、下降4700英尺再上升5800英尺、极难；⚠️夏天谷底极热，官方不建议一天走完；🎫谷底过夜要Backcountry许可抽签；接驳车回南缘要提前订", lat: 36.107, lng: -112.095 },
  { name: "🏜️ 光明天使 Bright Angel Trail", en: "🏆经典路线 Top 4 · Grand Canyon South Rim, AZ", kind: "全美经典路线", borough: "亚利桑那", desc: "大峡谷南缘最有名的下谷步道：之字形下到印第安花园和Plateau Point看河。🥾到Plateau Point往返约12迈、爬升约3100英尺、难；到河边往返约19迈极难不要一天走；💧沿途有水站（季节性）；骡队共用步道", lat: 36.057, lng: -112.143 },
  { name: "🏜️ 纳罗斯水道 The Narrows", en: "🏆经典路线 Top 5 · Zion National Park, UT", kind: "全美经典路线", borough: "犹他", desc: "纳罗斯水道：在Virgin河里逆流走进最窄峡谷，水到脚踝到腰。🥾Bottom-Up从Temple of Sinawava出发往返约9迈（走多远自己定）、中-难；⚠️山洪风险看预报，水流超标关闭；租涉水鞋干裤；Top-Down全程16迈要许可", lat: 37.285, lng: -112.948 },
  { name: "🏜️ 天使降临 Angels Landing", en: "🏆经典路线 Top 6 · Zion National Park, UT", kind: "全美经典路线", borough: "犹他", desc: "天使降临：抓着铁链走在两边悬崖的刀锋脊上，Zion最有名。🥾往返约5.4迈、爬升约1500英尺、难；🎫抽签许可（提前季抽+前一天抽）；⚠️恐高别上，雨天铁链滑", lat: 37.259, lng: -112.951 },
  { name: "🏜️ 半圆顶 Half Dome", en: "🏆经典路线 Top 7 · Yosemite National Park, CA", kind: "全美经典路线", borough: "加州", desc: "半圆顶：最后400英尺抓钢缆爬上花岗岩穹顶，优胜美地标志。🥾往返约14-16迈、爬升约4800英尺、极难；🎫抽签许可（3月预抽+两天前抽）；⚠️雷雨天绝对不能上缆", lat: 37.746, lng: -119.533 },
  { name: "🧗 酋长岩 El Capitan", en: "🏆经典路线 Top 8 · Yosemite Valley, CA", kind: "全美经典路线", borough: "加州", desc: "酋长岩：3000英尺整块花岗岩大岩壁，世界攀岩圣地，Free Solo电影就是这里。🧗路线：The Nose约31段5.9、Freerider；🥾徒步看岩：El Capitan Meadow、Valley View、Tunnel View；🅿️谷内停车要早", lat: 37.734, lng: -119.638 },
  { name: "🏜️ 惠特尼峰 Mount Whitney", en: "🏆经典路线 Top 9 · Whitney Portal, CA", kind: "全美经典路线", borough: "加州", desc: "惠特尼峰：美国本土最高峰14505英尺。🥾往返约22迈、爬升约6100英尺、极难；🎫抽签许可（2月抽签）；⚠️高反严重，提前适应海拔，凌晨出发", lat: 36.579, lng: -118.24 },
  { name: "🏜️ 哈瓦苏瀑布 Havasu Falls", en: "🏆经典路线 Top 10 · Supai, AZ", kind: "全美经典路线", borough: "亚利桑那", desc: "哈瓦苏瀑布：蓝绿色瀑布落进红峡谷，Havasupai部落领地。🥾从Trailhead到瀑布约10迈；🎫必须订营地许可才能进；同线还有Mooney Falls、Beaver Falls；⚠️不能当天往返", lat: 36.255, lng: -112.698 },
  { name: "🏜️ 羚羊谷 Antelope Canyon", en: "🏆经典路线 Top 11 · Page, AZ", kind: "全美经典路线", borough: "亚利桑那", desc: "羚羊谷：上羚羊谷光柱、下羚羊谷波浪岩壁，Navajo领地。🎫必须跟团导览，提前订票；上羚羊谷正午光柱最有名；⚠️下雨关闭防山洪", lat: 36.952, lng: -111.411 },
  { name: "🏜️ 马蹄湾 Horseshoe Bend", en: "🏆经典路线 Top 12 · Page, AZ", kind: "全美经典路线", borough: "亚利桑那", desc: "马蹄湾：科罗拉多河270度大拐弯，观景台俯瞰1000英尺。🥾往返约1.5迈易；🅿️停车收费；日落最美；⚠️悬崖边没护栏别太靠边", lat: 36.879, lng: -111.51 },
  { name: "🏜️ 精致拱门 Delicate Arch", en: "🏆经典路线 Top 13 · Arches National Park, UT", kind: "全美经典路线", borough: "犹他", desc: "精致拱门：犹他车牌上的拱门，日落时整座发光。🥾往返约3迈、爬升约480英尺、中；🎫Arches入园时段预约（旺季）；带头灯看完日落下山", lat: 38.743, lng: -109.499 },
  { name: "🏜️ 火炉迷宫 Fiery Furnace", en: "🏆经典路线 Top 14 · Arches National Park, UT", kind: "全美经典路线", borough: "犹他", desc: "火炉迷宫：钻进鳍状岩石迷宫里探险。🎫必须许可：跟Ranger团或自助许可（提前订）；🥾约2迈但要攀爬钻缝、中-难；⚠️没标记容易迷路", lat: 38.747, lng: -109.564 },
  { name: "🏜️ 鹿皮峡谷 Buckskin Gulch", en: "🏆经典路线 Top 15 · Kanab, UT / Page, AZ", kind: "全美经典路线", borough: "犹他/亚利桑那", desc: "鹿皮峡谷：世界最长狭缝峡谷之一，Wire Pass进Buckskin。🥾Wire Pass到Buckskin往返约3.7迈中；全程穿越约20迈要许可过夜；🎫日票/过夜许可；⚠️山洪极危险看预报", lat: 37.019, lng: -112.025 },
  { name: "🏜️ 白口袋 White Pocket", en: "🏆经典路线 Top 16 · Vermilion Cliffs, AZ", kind: "全美经典路线", borough: "亚利桑那", desc: "白口袋：波浪谷的平替，白色大脑纹岩石+红岩水池，不用抽签。🛻要高底盘四驱走沙路约2小时；🥾自由探索约2-4迈；⚠️沙路陷车风险，结伴去", lat: 36.955, lng: -111.895 },
  { name: "🏜️ 布莱斯女王花园环线", en: "🏆经典路线 Top 17 · Bryce Canyon National Park, UT", kind: "全美经典路线", borough: "犹他", desc: "布莱斯女王花园+纳瓦霍环线：下到石林里面走，Wall Street之字坡最有名。🥾环线约3迈、爬升约650英尺、中；冬天雪后最美带冰爪", lat: 37.625, lng: -112.167 },
  { name: "🏔️ 大提顿瀑布峡谷 Cascade Canyon", en: "🏆经典路线 Top 18 · Grand Teton National Park, WY", kind: "全美经典路线", borough: "怀俄明", desc: "大提顿瀑布峡谷：Jenny Lake坐船过湖，Hidden Falls、Inspiration Point再进峡谷看驼鹿。🥾到Forks往返约9迈中；⛴️渡船季节性", lat: 43.751, lng: -110.722 },
  { name: "🏔️ 冰川公园 Highline Trail", en: "🏆经典路线 Top 19 · Glacier National Park, MT", kind: "全美经典路线", borough: "蒙大拿", desc: "冰川公园Highline步道：沿Garden Wall悬崖边走，看山羊和冰川湖。🥾Logan Pass到Granite Park山屋约7.6迈中；🎫Going-to-the-Sun公路车辆预约；⚠️熊出没带防熊喷雾", lat: 48.696, lng: -113.718 },
  { name: "🏔️ 格林内尔冰川 Grinnell Glacier", en: "🏆经典路线 Top 20 · Glacier National Park, MT", kind: "全美经典路线", borough: "蒙大拿", desc: "格林内尔冰川：坐船过Swiftcurrent湖，走到冰川脚下蓝绿色冰湖。🥾往返约10.6迈、爬升约1600英尺、中-难；⚠️熊区带防熊喷雾", lat: 48.796, lng: -113.663 },
  { name: "🧊 冰川公园冰山湖 Iceberg Lake", en: "🏆经典路线 Top 21 · Glacier National Park, MT", kind: "全美经典路线", borough: "蒙大拿", desc: "冰川公园冰山湖：Many Glacier出发，湖面漂着冰山，环形岩壁。🥾往返约9.6迈、爬升约1200英尺、中；⚠️熊最活跃的步道之一，结伴带防熊喷雾", lat: 48.798, lng: -113.658 },
  { name: "🏔️ 马龙铃铛四山口环线 Four Pass Loop", en: "🏆经典路线 Top 22 · Aspen, CO", kind: "全美经典路线", borough: "科罗拉多", desc: "马龙铃铛四山口环线：翻四个12000英尺山口看Maroon Bells。🥾环线约27迈、爬升约7700英尺、极难，一般2-4天；🎫过夜许可预约；🅿️Maroon Lake停车/巴士预约", lat: 39.099, lng: -106.941 },
  { name: "🏔️ 朗斯峰 Longs Peak", en: "🏆经典路线 Top 23 · Rocky Mountain National Park, CO", kind: "全美经典路线", borough: "科罗拉多", desc: "朗斯峰Keyhole路线：科州最有名的14er，钻Keyhole后沿岩壁横切登顶。🥾往返约14.5迈、爬升约5100英尺、极难；⚠️凌晨出发，午后雷暴致命", lat: 40.272, lng: -105.556 },
  { name: "🏔️ 天空池 Sky Pond", en: "🏆经典路线 Top 24 · Rocky Mountain National Park, CO", kind: "全美经典路线", borough: "科罗拉多", desc: "天空池：爬过瀑布到高山湖，Sharkstooth尖峰倒影。🥾往返约9迈、爬升约1700英尺、中-难；🎫入园时段预约（旺季）", lat: 40.278, lng: -105.639 },
  { name: "🌲 优胜美地 Mist Trail", en: "🏆经典路线 Top 25 · Yosemite National Park, CA", kind: "全美经典路线", borough: "加州", desc: "优胜美地Mist步道：贴着Vernal Fall和Nevada Fall上，水雾扑面。🥾到Nevada Fall顶环线约7迈、爬升约2000英尺、中-难；⚠️台阶湿滑，冬天关闭改走John Muir道", lat: 37.727, lng: -119.558 },
  { name: "🌲 云之巅 Clouds Rest", en: "🏆经典路线 Top 26 · Yosemite National Park, CA", kind: "全美经典路线", borough: "加州", desc: "云之巅：比半圆顶高，看半圆顶全景的最佳位置，不用抽签。🥾从Tenaya Lake往返约14.5迈、爬升约3100英尺、难", lat: 37.767, lng: -119.488 },
  { name: "🌲 霍河雨林 Hoh Rain Forest", en: "🏆经典路线 Top 27 · Olympic National Park, WA", kind: "全美经典路线", borough: "华盛顿", desc: "霍河雨林：温带雨林苔藓挂满树，Hall of Mosses环线最有名。🥾Hall of Mosses约0.8迈易、Hoh River步道可走长线；⚠️多雨带雨衣", lat: 47.86, lng: -123.935 },
  { name: "🏔️ 雷尼尔 Skyline Trail", en: "🏆经典路线 Top 28 · Mount Rainier National Park, WA", kind: "全美经典路线", borough: "华盛顿", desc: "雷尼尔Skyline步道：Paradise出发环线看冰川、野花、土拨鼠。🥾环线约5.5迈、爬升约1700英尺、中；🎫入园时段预约（旺季）；7-8月野花最盛", lat: 46.786, lng: -121.735 },
  { name: "🏔️ 瀑布山口 Cascade Pass", en: "🏆经典路线 Top 29 · North Cascades National Park, WA", kind: "全美经典路线", borough: "华盛顿", desc: "瀑布山口：北喀斯喀特最有名步道，山口看冰川群。🥾往返约7.4迈、爬升约1800英尺、中-难；可延伸Sahale Arm", lat: 48.475, lng: -121.075 },
  { name: "🌊 阿卡迪亚蜂巢岩 Beehive Trail", en: "🏆经典路线 Top 30 · Acadia National Park, ME", kind: "全美经典路线", borough: "缅因", desc: "阿卡迪亚蜂巢岩：抓铁梯爬上俯瞰Sand Beach的岩峰。🥾环线约1.5迈、爬升约450英尺、中-难（铁梯段）；🎫Cadillac山日出要预约；⚠️雨天铁梯滑", lat: 44.329, lng: -68.185 },
  { name: "⛰️ 老拉格山 Old Rag", en: "🏆经典路线 Top 31 · Shenandoah National Park, VA", kind: "全美经典路线", borough: "弗吉尼亚", desc: "老拉格山：仙纳杜最受欢迎，钻石缝爬上山顶360度全景。🥾环线约9.4迈、爬升约2600英尺、难；🎫日票预约（旺季周末）", lat: 38.551, lng: -78.286 },
  { name: "⛰️ 明矾洞 Alum Cave", en: "🏆经典路线 Top 32 · Great Smoky Mountains, TN", kind: "全美经典路线", borough: "田纳西", desc: "明矾洞：大烟山最有名步道，走到LeConte山顶小屋。🥾到Alum Cave往返约4.4迈中；到山顶往返约11迈难；🅿️停车要停车牌", lat: 35.629, lng: -83.451 },
  { name: "🌺 卡拉劳步道 Kalalau Trail", en: "🏆经典路线 Top 33 · Kauai, HI", kind: "全美经典路线", borough: "夏威夷", desc: "卡拉劳步道：Na Pali海岸悬崖步道，全美最美海岸线。🥾到Hanakapiai海滩往返约4迈、瀑布往返约8迈难；全程22迈要许可；🎫Haena入园停车预约；⚠️溪流涨水别过", lat: 22.219, lng: -159.583 },
  { name: "🌺 哈雷阿卡拉滑沙道 Sliding Sands", en: "🏆经典路线 Top 34 · Haleakala National Park, HI", kind: "全美经典路线", borough: "夏威夷", desc: "哈雷阿卡拉滑沙道：下到火山口底走彩色火山渣原，像月球。🥾往返约11迈、爬升约2800英尺、难；🎫山顶日出预约；⚠️海拔10000英尺冷带保暖", lat: 20.71, lng: -156.25 },
  { name: "🌺 基拉韦厄火山口 Kilauea Iki", en: "🏆经典路线 Top 35 · Hawaii Volcanoes National Park, HI", kind: "全美经典路线", borough: "夏威夷", desc: "基拉韦厄火山口：下到火山口底走凝固熔岩湖。🥾环线约4迈、爬升约400英尺、中；⚠️火山气体看空气质量", lat: 19.419, lng: -155.288 },
  { name: "🧊 哈丁冰原 Harding Icefield", en: "🏆经典路线 Top 36 · Kenai Fjords National Park, AK", kind: "全美经典路线", borough: "阿拉斯加", desc: "哈丁冰原：从Exit Glacier爬到一望无际的冰原。🥾往返约8.2迈、爬升约3500英尺、难；⚠️熊区，天气说变就变", lat: 60.179, lng: -149.644 },
  { name: "💦 马特诺玛瀑布 Multnomah Falls", en: "🏆经典路线 Top 37 · Columbia River Gorge, OR", kind: "全美经典路线", borough: "俄勒冈", desc: "马特诺玛瀑布：俄勒冈最高瀑布620英尺，石桥横在中间。🥾到桥往返约0.5迈易、到顶往返约2.4迈中；🎫旺季停车预约", lat: 45.576, lng: -122.115 },
  { name: "💦 优胜美地瀑布 Yosemite Falls", en: "🏆经典路线 Top 38 · Yosemite National Park, CA", kind: "全美经典路线", borough: "加州", desc: "优胜美地瀑布：北美最高瀑布2425英尺。🥾下瀑布短线易；上瀑布往返约7.2迈、爬升约2700英尺、难；春末水量最大", lat: 37.756, lng: -119.597 },
  { name: "💦 肖肖尼瀑布 Shoshone Falls", en: "🏆经典路线 Top 39 · Twin Falls, ID", kind: "全美经典路线", borough: "爱达荷", desc: "肖肖尼瀑布：比尼亚加拉还高的西部尼亚加拉，212英尺。🥾观景台易、沿河步道；春天融雪水量最大；🅿️停车收费", lat: 42.595, lng: -114.401 },
  { name: "💦 伯尼瀑布 Burney Falls", en: "🏆经典路线 Top 40 · McArthur-Burney Falls, CA", kind: "全美经典路线", borough: "加州", desc: "伯尼瀑布：地下泉水从岩壁整面涌出，罗斯福总统称世界第八大奇迹。🥾环线约1.2迈易-中；🏕️营地可订", lat: 41.011, lng: -121.651 },
  { name: "💦 悬湖 Hanging Lake", en: "🏆经典路线 Top 41 · Glenwood Springs, CO", kind: "全美经典路线", borough: "科罗拉多", desc: "悬湖：悬崖边蓝绿色湖+瀑布，科州最美小湖。🥾往返约3.1迈、爬升约1200英尺、中-难；🎫预约许可制；⚠️禁止游泳", lat: 39.601, lng: -107.192 },
  { name: "💦 阿米卡洛拉瀑布 Amicalola Falls", en: "🏆经典路线 Top 42 · Dawsonville, GA", kind: "全美经典路线", borough: "佐治亚", desc: "阿米卡洛拉瀑布：密西西比河东最高级联瀑布729英尺，AT进山道起点。🥾台阶线往返约2迈中；🏨住山顶旅馆", lat: 34.557, lng: -84.248 },
  { name: "💦 卡明斯瀑布 Cummins Falls", en: "🏆经典路线 Top 43 · Cookeville, TN", kind: "全美经典路线", borough: "田纳西", desc: "卡明斯瀑布：峡谷里75英尺瀑布+天然泳池。🎫峡谷准入许可预约（限量）；🥾下峡谷往返约3迈中；⚠️山洪风险看预报", lat: 36.252, lng: -85.569 },
  { name: "💦 尼亚加拉瀑布 Niagara Falls", en: "🏆经典路线 Top 44 · Niagara Falls, NY", kind: "全美经典路线", borough: "纽约上州", desc: "尼亚加拉瀑布：美国瀑布+马蹄瀑布，雾中少女号开到瀑布脚。🥾Goat Island环线、Terrapin Point、Cave of the Winds；🏨住瀑布城", lat: 43.082, lng: -79.074 },
  { name: "💦 大瀑布 Great Falls", en: "🏆经典路线 Top 45 · Great Falls Park, VA", kind: "全美经典路线", borough: "弗吉尼亚", desc: "大瀑布：Potomac河在峡谷里跌落，华盛顿特区外15迈。🥾观景台短线易、River Trail约3迈中；🅿️停车收费", lat: 38.998, lng: -77.254 },
  { name: "🏜️ 阿尔斯特罗姆角 Alstrom Point", en: "🏆经典路线 Top 46 · Lake Powell, UT", kind: "全美经典路线", borough: "犹他", desc: "阿尔斯特罗姆角：鲍威尔湖最壮观观景点，红岩半岛伸进蓝湖。🛻要高底盘车走土路约1.5-2小时（雨后别去）；🥾短走看日落；🏕️可野营；GPS 37.12356, -111.42198", lat: 37.124, lng: -111.422 },
  { name: "🏜️ 格伦峡谷 Glen Canyon", en: "🏆经典路线 Top 47 · Glen Canyon NRA, AZ/UT", kind: "全美经典路线", borough: "亚利桑那/犹他", desc: "格伦峡谷国家休憩区：鲍威尔湖、彩虹桥、羚羊峡谷水上入口。🥾路线：Wahweap观景、Lone Rock海滩、坐船去Rainbow Bridge；🏕️湖边营地船屋", lat: 36.935, lng: -111.483 },
  { name: "🏜️ 四角纪念碑 Four Corners Monument", en: "🏆经典路线 Top 48 · Four Corners Monument, AZ/CO/NM/UT", kind: "全美经典路线", borough: "四州交界", desc: "四角落州纪念碑：站在一个点上同时踩四个州（亚利桑那、科罗拉多、新墨西哥、犹他）。🎫Navajo部落收费入园；🅿️停车场边就是纪念碑，拍照排队", lat: 36.999, lng: -109.045 },
  { name: "🏜️ 月亮观景点 Moonscape Overlook", en: "🏆经典路线 Top 49 · 1 Moon Overlook Rd, Hanksville, UT", kind: "全美经典路线", borough: "犹他", desc: "月亮观景点Moonscape Overlook：站在悬崖边看Blue Valley灰色恶地，像月球表面，Factory Butte在远处。🛻土路开进去（雨后泥泞别去）；🏕️可免费野营看日出；⚠️无设施无水；GPS 38.45219, -110.83796", lat: 38.452, lng: -110.838 },
  { name: "🏜️ 绿河观景点 Green River Overlook", en: "🏆经典路线 Top 50 · Canyonlands National Park, UT", kind: "全美经典路线", borough: "犹他", desc: "绿河观景点：Island in the Sky悬崖边俯瞰绿河大拐弯和峡谷群。🥾观景台短走易；顺路Mesa Arch日出、Grand View Point；GPS 38.37924, -109.88806", lat: 38.379, lng: -109.888 },
  { name: "♨️ 第五水温泉 Fifth Water Hot Springs", en: "🏆经典路线 Top 51 · Diamond Fork, UT", kind: "全美经典路线", borough: "犹他", desc: "第五水温泉：徒步进峡谷泡蓝绿色野温泉，边上还有小瀑布。🥾Fifth Water Hot Springs Trailhead出发往返约4.5迈、爬升约600英尺、中；⚠️冬天雪路，温泉水温随季节变；带泳衣毛巾", lat: 40.084, lng: -111.355 },
  { name: "♨️ Manby 温泉 Hot Springs", en: "🏆经典路线 Top 52 · Taos, NM", kind: "全美经典路线", borough: "新墨西哥", desc: "Manby温泉：Rio Grande河边岩石温泉池，泡着看峡谷。🥾从John Dunn桥附近步道下到河边约1迈中；⚠️河水涨时池子会被淹；野温泉无设施，垃圾带走", lat: 36.537, lng: -105.712 },
  { name: "🐉 龙嘴泉 Dragons Mouth Spring", en: "🏆经典路线 Top 53 · Yellowstone National Park, WY", kind: "全美经典路线", borough: "怀俄明", desc: "龙嘴泉：洞口喷着蒸汽像龙在呼吸，Mud Volcano区最有名。🥾木栈道环线约0.6迈易；⚠️只能在栈道上看，温泉水极烫", lat: 44.625, lng: -110.435 },
  { name: "♨️ Granite 温泉池 Hot Springs Pool", en: "🏆经典路线 Top 54 · Bridger-Teton National Forest, WY", kind: "全美经典路线", borough: "怀俄明", desc: "Granite温泉池：森林里的大温泉泳池，冬天雪地里泡最爽。🎫收费入池；🛻土路开进去，冬天只能雪地摩托/狗拉雪橇进；🏕️边上有营地", lat: 43.372, lng: -110.445 },
  { name: "♨️ Sunbeam 温泉 Hot Springs", en: "🏆经典路线 Top 55 · Stanley, ID", kind: "全美经典路线", borough: "爱达荷", desc: "Sunbeam温泉：Salmon河边岩石围的野温泉池，自己搬石头调水温。🅿️路边停车走几步到；⚠️河水高时池子被淹；野温泉无设施", lat: 44.267, lng: -114.75 },
  { name: "🏔️ 特柳赖德登山口 Telluride Trailhead", en: "🏆经典路线 Top 56 · Public Parking and Trailhead, Telluride, CO", kind: "全美经典路线", borough: "科罗拉多", desc: "特柳赖德镇东头登山口（Bridal Veil Ln一带，GPS 37.93264, -107.78215）：从这里走Bridal Veil Falls步道上科州最高瀑布（365英尺），再往上是Black Bear Pass和Imogene Pass越野路。🥾到瀑布往返约2.4迈、爬升约1200英尺、中-难；🛻Imogene Pass开车翻到Ouray是科州最有名越野线之一（高底盘四驱）；秋天白杨金黄最美", lat: 37.933, lng: -107.782 },
  { name: "🌲 白山国家森林 White Mountain", en: "NH/ME · 国家森林", kind: "国家森林", borough: "新罕布什尔", desc: "白山国家森林：Kancamagus公路秋天红叶全美最有名，Mt Washington在里面。🥾路线：Franconia Ridge环线、Arethusa Falls、Lincoln Woods；🏕️营地很多；纽约开车约6小时", lat: 44.1, lng: -71.5 },
  { name: "🌲 绿山国家森林 Green Mountain", en: "VT · 国家森林", kind: "国家森林", borough: "佛蒙特", desc: "绿山国家森林：佛蒙特绿山山脊，AT和Long Trail穿过。🥾路线：Mount Abraham、Texas Falls、Robert Frost步道；🏕️营地可订", lat: 43.9, lng: -72.9 },
  { name: "🌲 阿勒格尼国家森林 Allegheny", en: "PA · 国家森林", kind: "国家森林", borough: "宾夕法尼亚", desc: "阿勒格尼国家森林：宾州唯一的国家森林，Kinzua大桥和Allegheny水库。🥾路线：Kinzua Sky Walk、Rimrock观景；🏕️湖边营地", lat: 41.7, lng: -78.9 },
  { name: "🌲 乔治华盛顿国家森林", en: "VA/WV · 国家森林", kind: "国家森林", borough: "弗吉尼亚", desc: "乔治华盛顿国家森林：Shenandoah山谷西边山脊。🥾路线：Hone Quarry、Reddish Knob看日出、AT段；🏕️营地可订", lat: 38.5, lng: -79.2 },
  { name: "🌲 杰斐逊国家森林 Jefferson", en: "VA · 国家森林", kind: "国家森林", borough: "弗吉尼亚", desc: "杰斐逊国家森林：McAfee Knob和Dragon's Tooth都在里面，AT最有名三冠。🥾路线：McAfee Knob往返约8迈、Tinker Cliffs；🏕️沿AT营地", lat: 37.4, lng: -80.6 },
  { name: "🌲 皮斯加国家森林 Pisgah", en: "NC · 国家森林", kind: "国家森林", borough: "北卡", desc: "皮斯加国家森林：Asheville边上，Looking Glass Falls和Sliding Rock。🥾路线：Looking Glass Rock、Graveyard Fields、Black Balsam；🏕️营地可订", lat: 35.3, lng: -82.8 },
  { name: "🌲 南塔哈拉国家森林 Nantahala", en: "NC · 国家森林", kind: "国家森林", borough: "北卡", desc: "南塔哈拉国家森林：Nantahala峡谷漂流和瀑布群。🥾路线：Dry Falls开车到、Whitewater Falls、Wayah Bald；🚣漂流跟团", lat: 35.1, lng: -83.6 },
  { name: "🌲 切罗基国家森林 Cherokee", en: "TN · 国家森林", kind: "国家森林", borough: "田纳西", desc: "切罗基国家森林：田纳西东部山地，Watauga湖和Roan山。🥾路线：Roan Highlands草甸、Watauga湖步道、AT段；🏕️营地可订", lat: 36.2, lng: -81.9 },
  { name: "🌲 丹尼尔布恩国家森林", en: "KY · 国家森林", kind: "国家森林", borough: "肯塔基", desc: "丹尼尔布恩国家森林：Red River Gorge红岩峡谷和天然石拱门。🥾路线：Natural Bridge、Sky Bridge、Gray's Arch；🧗攀岩圣地；🏕️营地可订", lat: 37.8, lng: -83.6 },
  { name: "🌲 奥扎克国家森林 Ozark", en: "AR · 国家森林", kind: "国家森林", borough: "阿肯色", desc: "奥扎克国家森林：Hawksbill Crag悬崖和瀑布群。🥾路线：Whitaker Point、Glory Hole瀑布、Buffalo河；🏕️营地可订", lat: 35.8, lng: -93.4 },
  { name: "🌲 怀特河国家森林 White River", en: "CO · 国家森林", kind: "国家森林", borough: "科罗拉多", desc: "怀特河国家森林：Maroon Bells和Aspen都在里面，科州最美。🥾路线：Maroon Lake、Hanging Lake、四山口；🏕️营地要抢", lat: 39.2, lng: -106.8 },
  { name: "🌲 派克国家森林 Pike", en: "CO · 国家森林", kind: "国家森林", borough: "科罗拉多", desc: "派克国家森林：Pikes Peak派克斯峰和Garden of the Gods边上。🥾路线：Barr Trail上派克斯峰、Crags步道；🚂齿轨火车上山", lat: 38.9, lng: -105.0 },
  { name: "🌲 圣胡安国家森林 San Juan", en: "CO · 国家森林", kind: "国家森林", borough: "科罗拉多", desc: "圣胡安国家森林：Durango和Silverton之间，百万公路。🥾路线：Ice Lakes Basin、Engineer Mountain、百万公路自驾；🏕️营地可订", lat: 37.6, lng: -107.8 },
  { name: "🌲 迪克西国家森林 Dixie", en: "UT · 国家森林", kind: "国家森林", borough: "犹他", desc: "迪克西国家森林：Bryce和Zion之间红岩高原，Red Canyon。🥾路线：Red Canyon步道、Navajo Lake、Cascade Falls；🏕️营地可订", lat: 37.7, lng: -112.3 },
  { name: "🌲 曼蒂国家森林 Manti-La Sal", en: "UT · 国家森林", kind: "国家森林", borough: "犹他", desc: "曼蒂-拉萨尔国家森林：Moab边上La Sal雪山和Manti高原。🥾路线：La Sal Pass、Dark Canyon；🏕️营地可订", lat: 38.5, lng: -109.3 },
  { name: "🌲 科科尼诺国家森林 Coconino", en: "AZ · 国家森林", kind: "国家森林", borough: "亚利桑那", desc: "科科尼诺国家森林：Sedona红岩和Oak Creek峡谷。🥾路线：Cathedral Rock、Devil's Bridge、West Fork；🏕️营地可订", lat: 34.9, lng: -111.8 },
  { name: "🌲 汤托国家森林 Tonto", en: "AZ · 国家森林", kind: "国家森林", borough: "亚利桑那", desc: "汤托国家森林：Phoenix边上巨人柱沙漠和盐河湖群。🥾路线：Saguaro Lake、Four Peaks、Superstition山；🏕️湖边营地", lat: 33.7, lng: -111.3 },
  { name: "🌲 吉拉国家森林 Gila", en: "NM · 国家森林", kind: "国家森林", borough: "新墨西哥", desc: "吉拉国家森林：美国第一个荒野区，Gila悬崖住所和野温泉。🥾路线：Cliff Dwellings、Middle Fork温泉；🏕️营地可订", lat: 33.3, lng: -108.3 },
  { name: "🌲 卡森国家森林 Carson", en: "NM · 国家森林", kind: "国家森林", borough: "新墨西哥", desc: "卡森国家森林：Taos边上Wheeler Peak新墨西哥最高峰和Manby温泉。🥾路线：Wheeler Peak、Williams Lake、Rio Grande峡谷；🏕️营地可订", lat: 36.6, lng: -105.5 },
  { name: "🌲 布里杰提顿国家森林", en: "WY · 国家森林", kind: "国家森林", borough: "怀俄明", desc: "布里杰-提顿国家森林：大提顿和黄石南边，Granite温泉池在里面。🥾路线：Granite Hot Springs、Green River Lakes、Wind River山脉西坡；🏕️营地可订", lat: 43.3, lng: -110.3 },
  { name: "🌲 肖肖尼国家森林 Shoshone", en: "WY · 国家森林", kind: "国家森林", borough: "怀俄明", desc: "肖肖尼国家森林：黄石东边，Beartooth公路和Absaroka山脉。🥾路线：Beartooth Pass、Clarks Fork峡谷；⚠️熊区带防熊喷雾", lat: 44.4, lng: -109.6 },
  { name: "🌲 弗拉特黑德国家森林 Flathead", en: "MT · 国家森林", kind: "国家森林", borough: "蒙大拿", desc: "弗拉特黑德国家森林：冰川公园西边，Jewel Basin高山湖群。🥾路线：Jewel Basin环线、Hungry Horse水库；⚠️熊区", lat: 48.3, lng: -113.9 },
  { name: "🌲 吉福德平肖国家森林", en: "WA · 国家森林", kind: "国家森林", borough: "华盛顿", desc: "吉福德平肖国家森林：圣海伦火山和雷尼尔南边老林。🥾路线：Mount St. Helens Johnston Ridge、Ape Cave熔岩洞；🏕️营地可订", lat: 46.2, lng: -122.1 },
  { name: "🌲 威拉米特国家森林 Willamette", en: "OR · 国家森林", kind: "国家森林", borough: "俄勒冈", desc: "威拉米特国家森林：McKenzie河和瀑布群，温泉多。🥾路线：Sahalie Falls、Proxy Falls、McKenzie River步道；♨️Cougar温泉", lat: 44.2, lng: -122.0 },
  { name: "🌲 德舒特国家森林 Deschutes", en: "OR · 国家森林", kind: "国家森林", borough: "俄勒冈", desc: "德舒特国家森林：Bend边上火山湖群和Smith Rock方向。🥾路线：Tumalo Falls、Green Lakes、Sparks Lake；🏕️营地可订", lat: 44.0, lng: -121.6 },
  { name: "🌲 因约国家森林 Inyo", en: "CA · 国家森林", kind: "国家森林", borough: "加州", desc: "因约国家森林：395公路沿线，Bishop和Mammoth，古松林和Mono湖。🥾路线：Bristlecone古松、Convict Lake、Hot Creek温泉；🏕️营地可订", lat: 37.6, lng: -118.9 },
  { name: "🌲 塞拉国家森林 Sierra", en: "CA · 国家森林", kind: "国家森林", borough: "加州", desc: "塞拉国家森林：优胜美地南边，Bass Lake和Shaver Lake。🥾路线：Bass Lake环湖、Nelder Grove巨杉；🏕️营地可订", lat: 37.3, lng: -119.5 },
  { name: "🌲 斯坦尼斯劳斯国家森林", en: "CA · 国家森林", kind: "国家森林", borough: "加州", desc: "斯坦尼斯劳斯国家森林：优胜美地北边，Pinecrest Lake和108公路。🥾路线：Pinecrest环湖、Kennedy Meadows；🏕️营地可订", lat: 38.3, lng: -119.9 },
  { name: "🌲 汤加斯国家森林 Tongass", en: "AK · 国家森林", kind: "国家森林", borough: "阿拉斯加", desc: "汤加斯国家森林：美国最大国家森林，温带雨林和冰川，Juneau边上。🥾路线：Mendenhall Glacier、Nugget Falls；🐻看熊要跟团", lat: 57.5, lng: -134.0 },
  { name: "🌲 楚加奇国家森林 Chugach", en: "AK · 国家森林", kind: "国家森林", borough: "阿拉斯加", desc: "楚加奇国家森林：Kenai半岛和Prince William湾，Exit Glacier在边上。🥾路线：Portage Glacier、Russian River看鲑鱼和熊；🏕️营地可订", lat: 60.5, lng: -149.0 },
  { name: "🥾 印加古道 Inca Trail", en: "🏆世界经典徒步 Top 1 · 秘鲁 · 约43公里 · 4天", kind: "世界经典徒步路线", borough: "秘鲁", desc: "🏆世界二十个经典徒步路线 Top 1，秘鲁，全程约43公里，4天，难度中-难。走印加石道翻死女人山口，最后从太阳门看马丘比丘。📅最佳季节：4-10月（2月关闭维护）。🎫预定营地/许可：许可限量，要提前几个月订；只能跟团，营地是指定营地。🎒装备：徒步鞋、保暖防雨层、头灯、水和路餐；高海拔路线提前适应海拔。⚠️注意：出发前查最新天气和步道开放状态，量力而行。", lat: -13.16, lng: -72.54 },
  { name: "🥾 环勃朗峰 Tour du Mont Blanc", en: "🏆世界经典徒步 Top 2 · 法国/意大利/瑞士 · 约170公里 · 7-11天", kind: "世界经典徒步路线", borough: "法国/意大利/瑞士", desc: "🏆世界二十个经典徒步路线 Top 2，法国/意大利/瑞士，全程约170公里，7-11天，难度中-难。绕勃朗峰一圈穿三国，阿尔卑斯最经典的长线。📅最佳季节：6月中-9月中。🎫预定营地/许可：山屋要提前预订，也可露营（各国规定不同）。🎒装备：徒步鞋、保暖防雨层、头灯、水和路餐；高海拔路线提前适应海拔。⚠️注意：出发前查最新天气和步道开放状态，量力而行。", lat: 45.83, lng: 6.86 },
  { name: "🥾 珠峰大本营 Everest Base Camp Trek", en: "🏆世界经典徒步 Top 3 · 尼泊尔 · 约130公里 · 12-14天往返", kind: "世界经典徒步路线", borough: "尼泊尔", desc: "🏆世界二十个经典徒步路线 Top 3，尼泊尔，全程约130公里，12-14天往返，难度中-难。卢卡拉飞进去，翻昆布冰川到5,364米大本营，看珠峰。📅最佳季节：3-5月、9-11月。🎫预定营地/许可：住茶馆，不用扎营；要办萨加玛塔公园和Khumbu许可。🎒装备：徒步鞋、保暖防雨层、头灯、水和路餐；高海拔路线提前适应海拔。⚠️注意：出发前查最新天气和步道开放状态，量力而行。", lat: 28.0, lng: 86.85 },
  { name: "🥾 安纳布尔纳大环线 Annapurna Circuit", en: "🏆世界经典徒步 Top 4 · 尼泊尔 · 约200公里 · 12-18天", kind: "世界经典徒步路线", borough: "尼泊尔", desc: "🏆世界二十个经典徒步路线 Top 4，尼泊尔，全程约200公里，12-18天，难度中-难。翻5,416米Thorong La山口，绕安纳布尔纳山群一圈。📅最佳季节：3-5月、9-11月。🎫预定营地/许可：住茶馆；要办ACAP和TIMS许可。🎒装备：徒步鞋、保暖防雨层、头灯、水和路餐；高海拔路线提前适应海拔。⚠️注意：出发前查最新天气和步道开放状态，量力而行。", lat: 28.6, lng: 84.0 },
  { name: "🥾 百内W线 Torres del Paine W Trek", en: "🏆世界经典徒步 Top 5 · 智利 · 约75公里 · 4-5天", kind: "世界经典徒步路线", borough: "智利", desc: "🏆世界二十个经典徒步路线 Top 5，智利，全程约75公里，4-5天，难度中-难。看百内三塔、法国谷和格雷冰川，巴塔哥尼亚招牌线。📅最佳季节：11-3月（南半球夏天）。🎫预定营地/许可：营地/山屋必须提前预订，旺季很快满。🎒装备：徒步鞋、保暖防雨层、头灯、水和路餐；高海拔路线提前适应海拔。⚠️注意：出发前查最新天气和步道开放状态，量力而行。", lat: -50.94, lng: -72.95 },
  { name: "🥾 米尔福德步道 Milford Track", en: "🏆世界经典徒步 Top 6 · 新西兰 · 约53.5公里 · 4天", kind: "世界经典徒步路线", borough: "新西兰", desc: "🏆世界二十个经典徒步路线 Top 6，新西兰，全程约53.5公里，4天，难度中。新西兰最有名的步道，瀑布峡谷到米尔福德峡湾。📅最佳季节：10月底-4月底。🎫预定营地/许可：山屋预订制，旺季要抢；只能单向走。🎒装备：徒步鞋、保暖防雨层、头灯、水和路餐；高海拔路线提前适应海拔。⚠️注意：出发前查最新天气和步道开放状态，量力而行。", lat: -44.8, lng: 167.85 },
  { name: "🥾 汤加里罗高山穿越 Tongariro Alpine Crossing", en: "🏆世界经典徒步 Top 7 · 新西兰 · 约19.4公里 · 1天", kind: "世界经典徒步路线", borough: "新西兰", desc: "🏆世界二十个经典徒步路线 Top 7，新西兰，全程约19.4公里，1天，难度中-难。火山口、翡翠湖、红火山口，一天看完火山地貌。📅最佳季节：11-4月。🎫预定营地/许可：单日穿越，要订接驳车；天气差会关闭。🎒装备：徒步鞋、保暖防雨层、头灯、水和路餐；高海拔路线提前适应海拔。⚠️注意：出发前查最新天气和步道开放状态，量力而行。", lat: -39.13, lng: 175.64 },
  { name: "🥾 约翰·缪尔步道 John Muir Trail", en: "🏆世界经典徒步 Top 8 · 美国加州 · 约340公里 · 2-3周", kind: "世界经典徒步路线", borough: "美国加州", desc: "🏆世界二十个经典徒步路线 Top 8，美国加州，全程约340公里，2-3周，难度难。优胜美地到惠特尼峰，内华达山脉湖泊花岗岩。📅最佳季节：7-9月。🎫预定营地/许可：荒野许可抽签；熊罐必带，指定营地扎营。🎒装备：徒步鞋、保暖防雨层、头灯、水和路餐；高海拔路线提前适应海拔。⚠️注意：出发前查最新天气和步道开放状态，量力而行。", lat: 37.74, lng: -119.53 },
  { name: "🥾 太平洋屋脊步道 Pacific Crest Trail", en: "🏆世界经典徒步 Top 9 · 美国西海岸 · 约4265公里 · 5-6个月全程", kind: "世界经典徒步路线", borough: "美国西海岸", desc: "🏆世界二十个经典徒步路线 Top 9，美国西海岸，全程约4265公里，5-6个月全程，难度极难。墨西哥边境到加拿大边境，美国三大长线之一。📅最佳季节：4-10月。🎫预定营地/许可：长线许可要申请；分段走也要各段许可。🎒装备：徒步鞋、保暖防雨层、头灯、水和路餐；高海拔路线提前适应海拔。⚠️注意：出发前查最新天气和步道开放状态，量力而行。", lat: 39.5, lng: -120.5 },
  { name: "🥾 阿巴拉契亚步道 Appalachian Trail", en: "🏆世界经典徒步 Top 10 · 美国东海岸 · 约3536公里 · 5-7个月全程", kind: "世界经典徒步路线", borough: "美国东海岸", desc: "🏆世界二十个经典徒步路线 Top 10，美国东海岸，全程约3536公里，5-7个月全程，难度极难。佐治亚到缅因穿14个州，美国最有名的长线。📅最佳季节：3-10月。🎫预定营地/许可：多数路段不用许可，营地/避难所先到先得。🎒装备：徒步鞋、保暖防雨层、头灯、水和路餐；高海拔路线提前适应海拔。⚠️注意：出发前查最新天气和步道开放状态，量力而行。", lat: 39.0, lng: -77.5 },
  { name: "🥾 朝圣之路 Camino de Santiago", en: "🏆世界经典徒步 Top 11 · 西班牙 · 约800公里 · 30-35天（法国之路）", kind: "世界经典徒步路线", borough: "西班牙", desc: "🏆世界二十个经典徒步路线 Top 11，西班牙，全程约800公里，30-35天（法国之路），难度易-中。从法国翻比利牛斯山走到圣地亚哥大教堂。📅最佳季节：4-10月。🎫预定营地/许可：住庇护所，带朝圣者护照盖章。🎒装备：徒步鞋、保暖防雨层、头灯、水和路餐；高海拔路线提前适应海拔。⚠️注意：出发前查最新天气和步道开放状态，量力而行。", lat: 42.88, lng: -8.54 },
  { name: "🥾 GR20 GR20", en: "🏆世界经典徒步 Top 12 · 法国科西嘉 · 约180公里 · 12-16天", kind: "世界经典徒步路线", borough: "法国科西嘉", desc: "🏆世界二十个经典徒步路线 Top 12，法国科西嘉，全程约180公里，12-16天，难度难。欧洲最难的长线之一，科西嘉山脊岩石路。📅最佳季节：6-9月。🎫预定营地/许可：山屋/营地要订；水源和补给点少。🎒装备：徒步鞋、保暖防雨层、头灯、水和路餐；高海拔路线提前适应海拔。⚠️注意：出发前查最新天气和步道开放状态，量力而行。", lat: 42.3, lng: 9.0 },
  { name: "🥾 劳加维格步道 Laugavegur Trail", en: "🏆世界经典徒步 Top 13 · 冰岛 · 约55公里 · 4天", kind: "世界经典徒步路线", borough: "冰岛", desc: "🏆世界二十个经典徒步路线 Top 13，冰岛，全程约55公里，4天，难度中-难。彩色流纹岩山、黑沙漠、冰川河，冰岛招牌线。📅最佳季节：6月底-9月初。🎫预定营地/许可：山屋要提前订，也可露营；要过河。🎒装备：徒步鞋、保暖防雨层、头灯、水和路餐；高海拔路线提前适应海拔。⚠️注意：出发前查最新天气和步道开放状态，量力而行。", lat: 63.99, lng: -19.06 },
  { name: "🥾 乞力马扎罗Machame线 Kilimanjaro Machame Route", en: "🏆世界经典徒步 Top 14 · 坦桑尼亚 · 约62公里 · 6-7天", kind: "世界经典徒步路线", borough: "坦桑尼亚", desc: "🏆世界二十个经典徒步路线 Top 14，坦桑尼亚，全程约62公里，6-7天，难度中-难。非洲最高峰5,895米，不用技术攀登、靠适应海拔登顶。📅最佳季节：1-3月、6-10月。🎫预定营地/许可：必须跟向导团，营地由团安排。🎒装备：徒步鞋、保暖防雨层、头灯、水和路餐；高海拔路线提前适应海拔。⚠️注意：出发前查最新天气和步道开放状态，量力而行。", lat: -3.07, lng: 37.35 },
  { name: "🥾 陆上步道 Overland Track", en: "🏆世界经典徒步 Top 15 · 澳大利亚塔斯马尼亚 · 约65公里 · 6天", kind: "世界经典徒步路线", borough: "澳大利亚塔斯马尼亚", desc: "🏆世界二十个经典徒步路线 Top 15，澳大利亚塔斯马尼亚，全程约65公里，6天，难度中。摇篮山到圣克莱尔湖，塔斯马尼亚荒野。📅最佳季节：10-5月。🎫预定营地/许可：预订制，旺季限流；住山屋或露营。🎒装备：徒步鞋、保暖防雨层、头灯、水和路餐；高海拔路线提前适应海拔。⚠️注意：出发前查最新天气和步道开放状态，量力而行。", lat: -41.68, lng: 145.95 },
  { name: "🥾 西海岸步道 West Coast Trail", en: "🏆世界经典徒步 Top 16 · 加拿大 · 约75公里 · 6-8天", kind: "世界经典徒步路线", borough: "加拿大", desc: "🏆世界二十个经典徒步路线 Top 16，加拿大，全程约75公里，6-8天，难度难。温哥华岛太平洋海岸，沉船海岸和雨林。📅最佳季节：5-9月。🎫预定营地/许可：许可限量要抢；看潮汐表过河、爬梯子。🎒装备：徒步鞋、保暖防雨层、头灯、水和路餐；高海拔路线提前适应海拔。⚠️注意：出发前查最新天气和步道开放状态，量力而行。", lat: 48.85, lng: -124.85 },
  { name: "🥾 多洛米蒂1号高山道 Alta Via 1", en: "🏆世界经典徒步 Top 17 · 意大利 · 约120公里 · 8-10天", kind: "世界经典徒步路线", borough: "意大利", desc: "🏆世界二十个经典徒步路线 Top 17，意大利，全程约120公里，8-10天，难度中。穿多洛米蒂核心区，每天住山屋看日照金山。📅最佳季节：6月中-9月中。🎫预定营地/许可：山屋要提前订，包吃住。🎒装备：徒步鞋、保暖防雨层、头灯、水和路餐；高海拔路线提前适应海拔。⚠️注意：出发前查最新天气和步道开放状态，量力而行。", lat: 46.5, lng: 12.0 },
  { name: "🥾 国王步道 Kungsleden", en: "🏆世界经典徒步 Top 18 · 瑞典 · 约110公里 · 7天（Abisko段）", kind: "世界经典徒步路线", borough: "瑞典", desc: "🏆世界二十个经典徒步路线 Top 18，瑞典，全程约110公里，7天（Abisko段），难度中-难。瑞典拉普兰苔原湖泊，夏天午夜太阳。📅最佳季节：6月底-9月。🎫预定营地/许可：山屋/营地，Abisko到Nikkaluokta最经典。🎒装备：徒步鞋、保暖防雨层、头灯、水和路餐；高海拔路线提前适应海拔。⚠️注意：出发前查最新天气和步道开放状态，量力而行。", lat: 68.35, lng: 18.83 },
  { name: "🥾 鲁特本步道 Routeburn Track", en: "🏆世界经典徒步 Top 19 · 新西兰 · 约32公里 · 2-3天", kind: "世界经典徒步路线", borough: "新西兰", desc: "🏆世界二十个经典徒步路线 Top 19，新西兰，全程约32公里，2-3天，难度中。高山湖泊和峡谷，新西兰Great Walks之一。📅最佳季节：10月底-4月底。🎫预定营地/许可：山屋预订制，旺季要抢。🎒装备：徒步鞋、保暖防雨层、头灯、水和路餐；高海拔路线提前适应海拔。⚠️注意：出发前查最新天气和步道开放状态，量力而行。", lat: -44.72, lng: 168.17 },
  { name: "🥾 卡拉劳步道 Kalalau Trail", en: "🏆世界经典徒步 Top 20 · 美国夏威夷考艾岛 · 约35公里 · 2-3天往返", kind: "世界经典徒步路线", borough: "美国夏威夷考艾岛", desc: "🏆世界二十个经典徒步路线 Top 20，美国夏威夷考艾岛，全程约35公里，2-3天往返，难度难。纳帕利海岸悬崖小道到卡拉劳海滩露营。📅最佳季节：5-9月。🎫预定营地/许可：要州立公园许可，营地指定。🎒装备：徒步鞋、保暖防雨层、头灯、水和路餐；高海拔路线提前适应海拔。⚠️注意：出发前查最新天气和步道开放状态，量力而行。", lat: 22.2, lng: -159.65 },
  { name: "🏔️ 阿拉巴马最高峰 Cheaha Mountain", en: "阿拉巴马 AL · 海拔2,407 ft", kind: "各州最高峰", borough: "阿拉巴马 AL", desc: "阿拉巴马 AL最高峰，海拔2,407英尺（约734米）。Cheaha州立公园里，观景塔。🥾Bald Rock步道短线易；🏕️营地小木屋 🏕️营地：附近公园营地。🅿️停车：路边/观景台停车，开车可达或短走。📅最佳季节：全年，春秋最舒服。🎒装备：运动鞋、水。🌡️温度：夏季约23℃上下。⚠️注意：私人土地的最高点别乱闯，看标识。 ⏱️时间：开车到或短走1小时内。🎫营地预订：附近州立公园营地在ReserveAmerica预订。", lat: 33.49, lng: -85.81 },
  { name: "🏔️ 阿拉斯加最高峰 Denali", en: "阿拉斯加 AK · 海拔20,310 ft", kind: "各州最高峰", borough: "阿拉斯加 AK", desc: "阿拉斯加 AK最高峰，海拔20,310英尺（约6,190米）。北美最高峰，技术攀登约3周，跟团+许可 🏕️营地：登山口营地或山上指定营地，过夜带熊罐。🅿️停车：登山口停车场，旺季凌晨到才有位。📅最佳季节：7-9月。🎒装备：登山鞋、保暖防风层、头灯、3L水、防晒。🌡️温度：夏季山顶约-15到-10℃。⚠️注意：高反、午后雷暴，凌晨出发中午前下山。 ⏱️时间：往返6-12小时（过夜2天更稳）。🎫营地预订：国家公园/国家森林营地在Recreation.gov预订，登山许可按公园官网抽签或先到先得。", lat: 63.07, lng: -151.01 },
  { name: "🏔️ 亚利桑那最高峰 Humphreys Peak", en: "亚利桑那 AZ · 海拔12,633 ft", kind: "各州最高峰", borough: "亚利桑那 AZ", desc: "亚利桑那 AZ最高峰，海拔12,633英尺（约3,851米）。Flagstaff边上。🥾往返约10迈、爬升约3300英尺、难；⚠️雷暴季凌晨出发 🏕️营地：登山口附近营地。🅿️停车：登山口停车场。📅最佳季节：6-9月。🎒装备：登山鞋、保暖层、2-3L水、防晒。🌡️温度：夏季山顶约1到6℃。⚠️注意：高反、雷暴季凌晨出发。 ⏱️时间：往返4-8小时。🎫营地预订：国家森林营地Recreation.gov预订或先到先得，州立公园营地ReserveAmerica预订。", lat: 35.35, lng: -111.68 },
  { name: "🏔️ 阿肯色最高峰 Magazine Mountain", en: "阿肯色 AR · 海拔2,753 ft", kind: "各州最高峰", borough: "阿肯色 AR", desc: "阿肯色 AR最高峰，海拔2,753英尺（约839米）。Magazine山州立公园，观景台看河谷。🥾Signal Hill短线易；🏨住山顶旅馆 🏕️营地：附近公园营地。🅿️停车：路边/观景台停车，开车可达或短走。📅最佳季节：全年，春秋最舒服。🎒装备：运动鞋、水。🌡️温度：夏季约23℃上下。⚠️注意：私人土地的最高点别乱闯，看标识。 ⏱️时间：开车到或短走1小时内。🎫营地预订：附近州立公园营地在ReserveAmerica预订。", lat: 35.17, lng: -93.64 },
  { name: "🏔️ 加州最高峰 Mount Whitney", en: "加州 CA · 海拔14,505 ft", kind: "各州最高峰", borough: "加州 CA", desc: "加州 CA最高峰，海拔14,505英尺（约4,421米）。美国本土最高峰。🥾往返约22迈极难；🎫抽签许可 🏕️营地：登山口营地或山上指定营地，过夜带熊罐。🅿️停车：登山口停车场，旺季凌晨到才有位。📅最佳季节：7-9月。🎒装备：登山鞋、保暖防风层、头灯、3L水、防晒。🌡️温度：夏季山顶约-4到1℃。⚠️注意：高反、午后雷暴，凌晨出发中午前下山。 ⏱️时间：往返6-12小时（过夜2天更稳）。🎫营地预订：国家公园/国家森林营地在Recreation.gov预订，登山许可按公园官网抽签或先到先得。", lat: 36.58, lng: -118.29 },
  { name: "🏔️ 科罗拉多最高峰 Mount Elbert", en: "科罗拉多 CO · 海拔14,440 ft", kind: "各州最高峰", borough: "科罗拉多 CO", desc: "科罗拉多 CO最高峰，海拔14,440英尺（约4,401米）。落基山脉最高。🥾往返约9.5迈难；凌晨出发防雷暴 🏕️营地：登山口营地或山上指定营地，过夜带熊罐。🅿️停车：登山口停车场，旺季凌晨到才有位。📅最佳季节：7-9月。🎒装备：登山鞋、保暖防风层、头灯、3L水、防晒。🌡️温度：夏季山顶约-4到1℃。⚠️注意：高反、午后雷暴，凌晨出发中午前下山。 ⏱️时间：往返6-12小时（过夜2天更稳）。🎫营地预订：国家公园/国家森林营地在Recreation.gov预订，登山许可按公园官网抽签或先到先得。", lat: 39.12, lng: -106.45 },
  { name: "🏔️ 康涅狄格最高点 Mount Frissell", en: "康涅狄格 CT · 海拔2,380 ft", kind: "各州最高峰", borough: "康涅狄格 CT", desc: "康涅狄格 CT最高峰，海拔2,380英尺（约725米）。最高点在Frissell山南坡（山顶在麻州）。🥾往返约3迈中；纽约开车约2.5小时 🏕️营地：附近公园营地。🅿️停车：路边/观景台停车，开车可达或短走。📅最佳季节：全年，春秋最舒服。🎒装备：运动鞋、水。🌡️温度：夏季约23℃上下。⚠️注意：私人土地的最高点别乱闯，看标识。 ⏱️时间：开车到或短走1小时内。🎫营地预订：附近州立公园营地在ReserveAmerica预订。", lat: 42.05, lng: -73.48 },
  { name: "🏔️ 特拉华最高点 Ebright Azimuth", en: "特拉华 DE · 海拔448 ft", kind: "各州最高峰", borough: "特拉华 DE", desc: "特拉华 DE最高峰，海拔448英尺（约137米）。路边标记点，448英尺。🅿️开车到，拍照打卡 🏕️营地：附近公园营地。🅿️停车：路边/观景台停车，开车可达或短走。📅最佳季节：全年，春秋最舒服。🎒装备：运动鞋、水。🌡️温度：夏季约27℃上下。⚠️注意：私人土地的最高点别乱闯，看标识。 ⏱️时间：开车到或短走1小时内。🎫营地预订：附近州立公园营地在ReserveAmerica预订。", lat: 39.84, lng: -75.79 },
  { name: "🏔️ 佛罗里达最高点 Britton Hill", en: "佛罗里达 FL · 海拔345 ft", kind: "各州最高峰", borough: "佛罗里达 FL", desc: "佛罗里达 FL最高峰，海拔345英尺（约105米）。全美最低的州最高点，345英尺小山丘。🅿️开车到公园 🏕️营地：附近公园营地。🅿️停车：路边/观景台停车，开车可达或短走。📅最佳季节：全年，春秋最舒服。🎒装备：运动鞋、水。🌡️温度：夏季约27℃上下。⚠️注意：私人土地的最高点别乱闯，看标识。 ⏱️时间：开车到或短走1小时内。🎫营地预订：附近州立公园营地在ReserveAmerica预订。", lat: 30.99, lng: -86.28 },
  { name: "🏔️ 佐治亚最高峰 Brasstown Bald", en: "佐治亚 GA · 海拔4,784 ft", kind: "各州最高峰", borough: "佐治亚 GA", desc: "佐治亚 GA最高峰，海拔4,784英尺（约1,458米）。观景塔看四州。🥾步道往返约1迈中或坐接驳车 🏕️营地：附近公园营地/小木屋。🅿️停车：登山口/观景台停车场。📅最佳季节：4-11月，秋天看红叶最好。🎒装备：徒步鞋、水、薄外套。🌡️温度：夏季山顶约17到22℃。⚠️注意：湿滑石头、带够水。 ⏱️时间：往返1-4小时。🎫营地预订：州立公园营地/小木屋在ReserveAmerica或州公园官网提前预订，周末很快满。", lat: 34.87, lng: -83.81 },
  { name: "🏔️ 夏威夷最高峰 Mauna Kea", en: "夏威夷 HI · 海拔13,803 ft", kind: "各州最高峰", borough: "夏威夷 HI", desc: "夏威夷 HI最高峰，海拔13,803英尺（约4,207米）。天文台山顶看日落星空。🛻四驱上山，要适应海拔停留；⚠️高反 🏕️营地：登山口附近营地。🅿️停车：登山口停车场。📅最佳季节：6-9月。🎒装备：登山鞋、保暖层、2-3L水、防晒。🌡️温度：夏季山顶约-1到4℃。⚠️注意：高反、雷暴季凌晨出发。 ⏱️时间：往返4-8小时。🎫营地预订：国家森林营地Recreation.gov预订或先到先得，州立公园营地ReserveAmerica预订。", lat: 19.82, lng: -155.47 },
  { name: "🏔️ 爱达荷最高峰 Borah Peak", en: "爱达荷 ID · 海拔12,662 ft", kind: "各州最高峰", borough: "爱达荷 ID", desc: "爱达荷 ID最高峰，海拔12,662英尺（约3,859米）。🥾往返约7.3迈、爬升约5300英尺、极难（碎石坡） 🏕️营地：登山口附近营地。🅿️停车：登山口停车场。📅最佳季节：6-9月。🎒装备：登山鞋、保暖层、2-3L水、防晒。🌡️温度：夏季山顶约1到6℃。⚠️注意：高反、雷暴季凌晨出发。 ⏱️时间：往返4-8小时。🎫营地预订：国家森林营地Recreation.gov预订或先到先得，州立公园营地ReserveAmerica预订。", lat: 44.14, lng: -113.78 },
  { name: "🏔️ 伊利诺伊最高点 Charles Mound", en: "伊利诺伊 IL · 海拔1,235 ft", kind: "各州最高峰", borough: "伊利诺伊 IL", desc: "伊利诺伊 IL最高峰，海拔1,235英尺（约376米）。私人农场里，每年只开放几个周末。⚠️查开放日再去 🏕️营地：附近公园营地。🅿️停车：路边/观景台停车，开车可达或短走。📅最佳季节：全年，春秋最舒服。🎒装备：运动鞋、水。🌡️温度：夏季约26℃上下。⚠️注意：私人土地的最高点别乱闯，看标识。 ⏱️时间：开车到或短走1小时内。🎫营地预订：附近州立公园营地在ReserveAmerica预订。", lat: 42.5, lng: -90.24 },
  { name: "🏔️ 印第安纳最高点 Hoosier Hill", en: "印第安纳 IN · 海拔1,257 ft", kind: "各州最高峰", borough: "印第安纳 IN", desc: "印第安纳 IN最高峰，海拔1,257英尺（约383米）。林间小丘标记。🥾短走易 🏕️营地：附近公园营地。🅿️停车：路边/观景台停车，开车可达或短走。📅最佳季节：全年，春秋最舒服。🎒装备：运动鞋、水。🌡️温度：夏季约26℃上下。⚠️注意：私人土地的最高点别乱闯，看标识。 ⏱️时间：开车到或短走1小时内。🎫营地预订：附近州立公园营地在ReserveAmerica预订。", lat: 40.0, lng: -84.85 },
  { name: "🏔️ 艾奥瓦最高点 Hawkeye Point", en: "艾奥瓦 IA · 海拔1,670 ft", kind: "各州最高峰", borough: "艾奥瓦 IA", desc: "艾奥瓦 IA最高峰，海拔1,670英尺（约509米）。路边小公园标记点。🅿️开车到 🏕️营地：附近公园营地。🅿️停车：路边/观景台停车，开车可达或短走。📅最佳季节：全年，春秋最舒服。🎒装备：运动鞋、水。🌡️温度：夏季约25℃上下。⚠️注意：私人土地的最高点别乱闯，看标识。 ⏱️时间：开车到或短走1小时内。🎫营地预订：附近州立公园营地在ReserveAmerica预订。", lat: 43.46, lng: -95.71 },
  { name: "🏔️ 堪萨斯最高点 Mount Sunflower", en: "堪萨斯 KS · 海拔4,039 ft", kind: "各州最高峰", borough: "堪萨斯 KS", desc: "堪萨斯 KS最高峰，海拔4,039英尺（约1,231米）。大平原上的小丘，标记碑。🅿️土路开车到 🏕️营地：附近公园营地/小木屋。🅿️停车：登山口/观景台停车场。📅最佳季节：4-11月，秋天看红叶最好。🎒装备：徒步鞋、水、薄外套。🌡️温度：夏季山顶约18到23℃。⚠️注意：湿滑石头、带够水。 ⏱️时间：往返1-4小时。🎫营地预订：州立公园营地/小木屋在ReserveAmerica或州公园官网提前预订，周末很快满。", lat: 38.02, lng: -102.04 },
  { name: "🏔️ 肯塔基最高峰 Black Mountain", en: "肯塔基 KY · 海拔4,145 ft", kind: "各州最高峰", borough: "肯塔基 KY", desc: "肯塔基 KY最高峰，海拔4,145英尺（约1,263米）。煤矿区山脊。🥾往返约2迈中；路况查最新 🏕️营地：附近公园营地/小木屋。🅿️停车：登山口/观景台停车场。📅最佳季节：4-11月，秋天看红叶最好。🎒装备：徒步鞋、水、薄外套。🌡️温度：夏季山顶约18到23℃。⚠️注意：湿滑石头、带够水。 ⏱️时间：往返1-4小时。🎫营地预订：州立公园营地/小木屋在ReserveAmerica或州公园官网提前预订，周末很快满。", lat: 36.91, lng: -82.89 },
  { name: "🏔️ 路易斯安那最高点 Driskill Mountain", en: "路易斯安那 LA · 海拔535 ft", kind: "各州最高峰", borough: "路易斯安那 LA", desc: "路易斯安那 LA最高峰，海拔535英尺（约163米）。林间小山。🥾短线易 🏕️营地：附近公园营地。🅿️停车：路边/观景台停车，开车可达或短走。📅最佳季节：全年，春秋最舒服。🎒装备：运动鞋、水。🌡️温度：夏季约27℃上下。⚠️注意：私人土地的最高点别乱闯，看标识。 ⏱️时间：开车到或短走1小时内。🎫营地预订：附近州立公园营地在ReserveAmerica预订。", lat: 32.35, lng: -92.9 },
  { name: "🏔️ 缅因最高峰 Katahdin", en: "缅因 ME · 海拔5,269 ft", kind: "各州最高峰", borough: "缅因 ME", desc: "缅因 ME最高峰，海拔5,269英尺（约1,606米）。AT北终点，刀锋脊Knife Edge。🥾往返约10.4迈极难；🅿️停车预约 🏕️营地：附近公园营地/小木屋。🅿️停车：登山口/观景台停车场。📅最佳季节：4-11月，秋天看红叶最好。🎒装备：徒步鞋、水、薄外套。🌡️温度：夏季山顶约16到21℃。⚠️注意：湿滑石头、带够水。 ⏱️时间：往返1-4小时。🎫营地预订：州立公园营地/小木屋在ReserveAmerica或州公园官网提前预订，周末很快满。", lat: 45.9, lng: -68.92 },
  { name: "🏔️ 马里兰最高峰 Backbone Mountain", en: "马里兰 MD · 海拔3,360 ft", kind: "各州最高峰", borough: "马里兰 MD", desc: "马里兰 MD最高峰，海拔3,360英尺（约1,024米）。Hoye Crest标记，私人地但允许徒步。🥾往返约2迈中 🏕️营地：附近公园营地/小木屋。🅿️停车：登山口/观景台停车场。📅最佳季节：4-11月，秋天看红叶最好。🎒装备：徒步鞋、水、薄外套。🌡️温度：夏季山顶约19到24℃。⚠️注意：湿滑石头、带够水。 ⏱️时间：往返1-4小时。🎫营地预订：州立公园营地/小木屋在ReserveAmerica或州公园官网提前预订，周末很快满。", lat: 39.24, lng: -79.48 },
  { name: "🏔️ 马萨诸塞最高峰 Mount Greylock", en: "马萨诸塞 MA · 海拔3,491 ft", kind: "各州最高峰", borough: "马萨诸塞 MA", desc: "马萨诸塞 MA最高峰，海拔3,491英尺（约1,064米）。山顶纪念塔，开车可上。🥾Overlook步道往返约6.6迈中 🏕️营地：附近公园营地/小木屋。🅿️停车：登山口/观景台停车场。📅最佳季节：4-11月，秋天看红叶最好。🎒装备：徒步鞋、水、薄外套。🌡️温度：夏季山顶约19到24℃。⚠️注意：湿滑石头、带够水。 ⏱️时间：往返1-4小时。🎫营地预订：州立公园营地/小木屋在ReserveAmerica或州公园官网提前预订，周末很快满。", lat: 42.64, lng: -73.17 },
  { name: "🏔️ 密歇根最高峰 Mount Arvon", en: "密歇根 MI · 海拔1,979 ft", kind: "各州最高峰", borough: "密歇根 MI", desc: "密歇根 MI最高峰，海拔1,979英尺（约603米）。上半岛林间。🥾往返约2迈易-中 🏕️营地：附近公园营地。🅿️停车：路边/观景台停车，开车可达或短走。📅最佳季节：全年，春秋最舒服。🎒装备：运动鞋、水。🌡️温度：夏季约24℃上下。⚠️注意：私人土地的最高点别乱闯，看标识。 ⏱️时间：开车到或短走1小时内。🎫营地预订：附近州立公园营地在ReserveAmerica预订。", lat: 46.76, lng: -88.15 },
  { name: "🏔️ 明尼苏达最高峰 Eagle Mountain", en: "明尼苏达 MN · 海拔2,301 ft", kind: "各州最高峰", borough: "明尼苏达 MN", desc: "明尼苏达 MN最高峰，海拔2,301英尺（约701米）。Boundary Waters边上。🥾往返约7迈中 🏕️营地：附近公园营地。🅿️停车：路边/观景台停车，开车可达或短走。📅最佳季节：全年，春秋最舒服。🎒装备：运动鞋、水。🌡️温度：夏季约23℃上下。⚠️注意：私人土地的最高点别乱闯，看标识。 ⏱️时间：开车到或短走1小时内。🎫营地预订：附近州立公园营地在ReserveAmerica预订。", lat: 47.9, lng: -90.56 },
  { name: "🏔️ 密西西比最高点 Woodall Mountain", en: "密西西比 MS · 海拔807 ft", kind: "各州最高峰", borough: "密西西比 MS", desc: "密西西比 MS最高峰，海拔807英尺（约246米）。路边小丘标记。🅿️开车到 🏕️营地：附近公园营地。🅿️停车：路边/观景台停车，开车可达或短走。📅最佳季节：全年，春秋最舒服。🎒装备：运动鞋、水。🌡️温度：夏季约26℃上下。⚠️注意：私人土地的最高点别乱闯，看标识。 ⏱️时间：开车到或短走1小时内。🎫营地预订：附近州立公园营地在ReserveAmerica预订。", lat: 34.79, lng: -88.24 },
  { name: "🏔️ 密苏里最高峰 Taum Sauk Mountain", en: "密苏里 MO · 海拔1,772 ft", kind: "各州最高峰", borough: "密苏里 MO", desc: "密苏里 MO最高峰，海拔1,772英尺（约540米）。Taum Sauk州立公园，边上有Mina Sauk瀑布。🥾环线约3迈中 🏕️营地：附近公园营地。🅿️停车：路边/观景台停车，开车可达或短走。📅最佳季节：全年，春秋最舒服。🎒装备：运动鞋、水。🌡️温度：夏季约24℃上下。⚠️注意：私人土地的最高点别乱闯，看标识。 ⏱️时间：开车到或短走1小时内。🎫营地预订：附近州立公园营地在ReserveAmerica预订。", lat: 37.57, lng: -90.73 },
  { name: "🏔️ 蒙大拿最高峰 Granite Peak", en: "蒙大拿 MT · 海拔12,807 ft", kind: "各州最高峰", borough: "蒙大拿 MT", desc: "蒙大拿 MT最高峰，海拔12,807英尺（约3,904米）。全美最难的州最高峰之一。🥾往返约23迈极难技术攀爬，一般3天 🏕️营地：登山口附近营地。🅿️停车：登山口停车场。📅最佳季节：6-9月。🎒装备：登山鞋、保暖层、2-3L水、防晒。🌡️温度：夏季山顶约1到6℃。⚠️注意：高反、雷暴季凌晨出发。 ⏱️时间：往返4-8小时。🎫营地预订：国家森林营地Recreation.gov预订或先到先得，州立公园营地ReserveAmerica预订。", lat: 45.16, lng: -109.81 },
  { name: "🏔️ 内布拉斯加最高点 Panorama Point", en: "内布拉斯加 NE · 海拔5,424 ft", kind: "各州最高峰", borough: "内布拉斯加 NE", desc: "内布拉斯加 NE最高峰，海拔5,424英尺（约1,653米）。高原牧场标记点。🅿️土路开车到 🏕️营地：附近公园营地/小木屋。🅿️停车：登山口/观景台停车场。📅最佳季节：4-11月，秋天看红叶最好。🎒装备：徒步鞋、水、薄外套。🌡️温度：夏季山顶约15到20℃。⚠️注意：湿滑石头、带够水。 ⏱️时间：往返1-4小时。🎫营地预订：州立公园营地/小木屋在ReserveAmerica或州公园官网提前预订，周末很快满。", lat: 41.01, lng: -104.03 },
  { name: "🏔️ 内华达最高峰 Boundary Peak", en: "内华达 NV · 海拔13,147 ft", kind: "各州最高峰", borough: "内华达 NV", desc: "内华达 NV最高峰，海拔13,147英尺（约4,007米）。🥾往返约8迈、爬升约4000英尺、极难；四驱到登山口 🏕️营地：登山口附近营地。🅿️停车：登山口停车场。📅最佳季节：6-9月。🎒装备：登山鞋、保暖层、2-3L水、防晒。🌡️温度：夏季山顶约0到5℃。⚠️注意：高反、雷暴季凌晨出发。 ⏱️时间：往返4-8小时。🎫营地预订：国家森林营地Recreation.gov预订或先到先得，州立公园营地ReserveAmerica预订。", lat: 37.59, lng: -118.31 },
  { name: "🏔️ 新罕布什尔最高峰 Mount Washington", en: "新罕布什尔 NH · 海拔6,288 ft", kind: "各州最高峰", borough: "新罕布什尔 NH", desc: "新罕布什尔 NH最高峰，海拔6,288英尺（约1,917米）。东北最高，天气极端。🥾往返约8.4迈极难；开车/小火车也可上 🏕️营地：山下州立/国家公园营地。🅿️停车：登山口停车场。📅最佳季节：5-10月。🎒装备：登山鞋、防风外套、2L水。🌡️温度：夏季山顶约14到19℃。⚠️注意：天气变化快、带雨衣。 ⏱️时间：往返3-6小时。🎫营地预订：州立公园营地在ReserveAmerica或州公园官网预订，国家公园营地Recreation.gov。", lat: 44.27, lng: -71.3 },
  { name: "🏔️ 新泽西最高点 High Point", en: "新泽西 NJ · 海拔1,803 ft", kind: "各州最高峰", borough: "新泽西 NJ", desc: "新泽西 NJ最高峰，海拔1,803英尺（约550米）。High Point纪念碑。🥾短线易；纽约开车约1.5小时 🏕️营地：附近公园营地。🅿️停车：路边/观景台停车，开车可达或短走。📅最佳季节：全年，春秋最舒服。🎒装备：运动鞋、水。🌡️温度：夏季约24℃上下。⚠️注意：私人土地的最高点别乱闯，看标识。 ⏱️时间：开车到或短走1小时内。🎫营地预订：附近州立公园营地在ReserveAmerica预订。", lat: 41.32, lng: -74.66 },
  { name: "🏔️ 新墨西哥最高峰 Wheeler Peak", en: "新墨西哥 NM · 海拔13,161 ft", kind: "各州最高峰", borough: "新墨西哥 NM", desc: "新墨西哥 NM最高峰，海拔13,161英尺（约4,011米）。Taos滑雪场边上。🥾往返约8.2迈难 🏕️营地：登山口附近营地。🅿️停车：登山口停车场。📅最佳季节：6-9月。🎒装备：登山鞋、保暖层、2-3L水、防晒。🌡️温度：夏季山顶约0到5℃。⚠️注意：高反、雷暴季凌晨出发。 ⏱️时间：往返4-8小时。🎫营地预订：国家森林营地Recreation.gov预订或先到先得，州立公园营地ReserveAmerica预订。", lat: 36.56, lng: -105.42 },
  { name: "🏔️ 纽约最高峰 Mount Marcy", en: "纽约 NY · 海拔5,344 ft", kind: "各州最高峰", borough: "纽约 NY", desc: "纽约 NY最高峰，海拔5,344英尺（约1,629米）。Adirondacks最高。🥾往返约14.8迈、爬升约3166英尺、难 🏕️营地：附近公园营地/小木屋。🅿️停车：登山口/观景台停车场。📅最佳季节：4-11月，秋天看红叶最好。🎒装备：徒步鞋、水、薄外套。🌡️温度：夏季山顶约15到20℃。⚠️注意：湿滑石头、带够水。 ⏱️时间：往返1-4小时。🎫营地预订：州立公园营地/小木屋在ReserveAmerica或州公园官网提前预订，周末很快满。", lat: 44.11, lng: -73.92 },
  { name: "🏔️ 北卡最高峰 Mount Mitchell", en: "北卡 NC · 海拔6,684 ft", kind: "各州最高峰", borough: "北卡 NC", desc: "北卡 NC最高峰，海拔6,684英尺（约2,037米）。密西西比河东最高峰，开车到停车场走短线。🥾往返约0.8迈易 🏕️营地：山下州立/国家公园营地。🅿️停车：登山口停车场。📅最佳季节：5-10月。🎒装备：登山鞋、防风外套、2L水。🌡️温度：夏季山顶约13到18℃。⚠️注意：天气变化快、带雨衣。 ⏱️时间：往返3-6小时。🎫营地预订：州立公园营地在ReserveAmerica或州公园官网预订，国家公园营地Recreation.gov。", lat: 35.76, lng: -82.27 },
  { name: "🏔️ 北达科他最高点 White Butte", en: "北达科他 ND · 海拔3,506 ft", kind: "各州最高峰", borough: "北达科他 ND", desc: "北达科他 ND最高峰，海拔3,506英尺（约1,069米）。荒原小丘。🥾往返约3迈中；私人地捐款箱 🏕️营地：附近公园营地/小木屋。🅿️停车：登山口/观景台停车场。📅最佳季节：4-11月，秋天看红叶最好。🎒装备：徒步鞋、水、薄外套。🌡️温度：夏季山顶约19到24℃。⚠️注意：湿滑石头、带够水。 ⏱️时间：往返1-4小时。🎫营地预订：州立公园营地/小木屋在ReserveAmerica或州公园官网提前预订，周末很快满。", lat: 46.39, lng: -103.3 },
  { name: "🏔️ 俄亥俄最高点 Campbell Hill", en: "俄亥俄 OH · 海拔1,549 ft", kind: "各州最高峰", borough: "俄亥俄 OH", desc: "俄亥俄 OH最高峰，海拔1,549英尺（约472米）。小镇边标记点。🅿️开车到 🏕️营地：附近公园营地。🅿️停车：路边/观景台停车，开车可达或短走。📅最佳季节：全年，春秋最舒服。🎒装备：运动鞋、水。🌡️温度：夏季约25℃上下。⚠️注意：私人土地的最高点别乱闯，看标识。 ⏱️时间：开车到或短走1小时内。🎫营地预订：附近州立公园营地在ReserveAmerica预订。", lat: 40.37, lng: -83.72 },
  { name: "🏔️ 俄克拉荷马最高点 Black Mesa", en: "俄克拉荷马 OK · 海拔4,973 ft", kind: "各州最高峰", borough: "俄克拉荷马 OK", desc: "俄克拉荷马 OK最高峰，海拔4,973英尺（约1,516米）。Black Mesa台地。🥾往返约8.4迈中；⚠️无遮阴 🏕️营地：附近公园营地/小木屋。🅿️停车：登山口/观景台停车场。📅最佳季节：4-11月，秋天看红叶最好。🎒装备：徒步鞋、水、薄外套。🌡️温度：夏季山顶约16到21℃。⚠️注意：湿滑石头、带够水。 ⏱️时间：往返1-4小时。🎫营地预订：州立公园营地/小木屋在ReserveAmerica或州公园官网提前预订，周末很快满。", lat: 37.0, lng: -103.0 },
  { name: "🏔️ 俄勒冈最高峰 Mount Hood", en: "俄勒冈 OR · 海拔11,249 ft", kind: "各州最高峰", borough: "俄勒冈 OR", desc: "俄勒冈 OR最高峰，海拔11,249英尺（约3,429米）。冰川火山，技术攀登。🥾South Side路线约2天，冰爪冰镐；跟团 🏕️营地：登山口附近营地。🅿️停车：登山口停车场。📅最佳季节：6-9月。🎒装备：登山鞋、保暖层、2-3L水、防晒。🌡️温度：夏季山顶约4到9℃。⚠️注意：高反、雷暴季凌晨出发。 ⏱️时间：往返4-8小时。🎫营地预订：国家森林营地Recreation.gov预订或先到先得，州立公园营地ReserveAmerica预订。", lat: 45.37, lng: -121.7 },
  { name: "🏔️ 宾州最高峰 Mount Davis", en: "宾州 PA · 海拔3,213 ft", kind: "各州最高峰", borough: "宾州 PA", desc: "宾州 PA最高峰，海拔3,213英尺（约979米）。观景台。🥾短线易；纽约开车约4小时 🏕️营地：附近公园营地/小木屋。🅿️停车：登山口/观景台停车场。📅最佳季节：4-11月，秋天看红叶最好。🎒装备：徒步鞋、水、薄外套。🌡️温度：夏季山顶约20到25℃。⚠️注意：湿滑石头、带够水。 ⏱️时间：往返1-4小时。🎫营地预订：州立公园营地/小木屋在ReserveAmerica或州公园官网提前预订，周末很快满。", lat: 39.79, lng: -79.18 },
  { name: "🏔️ 罗得岛最高点 Jerimoth Hill", en: "罗得岛 RI · 海拔812 ft", kind: "各州最高峰", borough: "罗得岛 RI", desc: "罗得岛 RI最高峰，海拔812英尺（约247米）。路边林间标记。🥾短走易 🏕️营地：附近公园营地。🅿️停车：路边/观景台停车，开车可达或短走。📅最佳季节：全年，春秋最舒服。🎒装备：运动鞋、水。🌡️温度：夏季约26℃上下。⚠️注意：私人土地的最高点别乱闯，看标识。 ⏱️时间：开车到或短走1小时内。🎫营地预订：附近州立公园营地在ReserveAmerica预订。", lat: 41.85, lng: -71.78 },
  { name: "🏔️ 南卡最高峰 Sassafras Mountain", en: "南卡 SC · 海拔3,560 ft", kind: "各州最高峰", borough: "南卡 SC", desc: "南卡 SC最高峰，海拔3,560英尺（约1,085米）。观景台看蓝岭山。🅿️开车到，短走 🏕️营地：附近公园营地/小木屋。🅿️停车：登山口/观景台停车场。📅最佳季节：4-11月，秋天看红叶最好。🎒装备：徒步鞋、水、薄外套。🌡️温度：夏季山顶约19到24℃。⚠️注意：湿滑石头、带够水。 ⏱️时间：往返1-4小时。🎫营地预订：州立公园营地/小木屋在ReserveAmerica或州公园官网提前预订，周末很快满。", lat: 35.07, lng: -82.78 },
  { name: "🏔️ 南达科他最高峰 Black Elk Peak", en: "南达科他 SD · 海拔7,244 ft", kind: "各州最高峰", borough: "南达科他 SD", desc: "南达科他 SD最高峰，海拔7,244英尺（约2,208米）。黑山最高，山顶瞭望塔。🥾往返约7迈中 🏕️营地：山下州立/国家公园营地。🅿️停车：登山口停车场。📅最佳季节：5-10月。🎒装备：登山鞋、防风外套、2L水。🌡️温度：夏季山顶约12到17℃。⚠️注意：天气变化快、带雨衣。 ⏱️时间：往返3-6小时。🎫营地预订：州立公园营地在ReserveAmerica或州公园官网预订，国家公园营地Recreation.gov。", lat: 43.87, lng: -103.53 },
  { name: "🏔️ 田纳西最高峰 Kuwohi", en: "田纳西 TN · 海拔6,643 ft", kind: "各州最高峰", borough: "田纳西 TN", desc: "田纳西 TN最高峰，海拔6,643英尺（约2,025米）。大烟山观景塔，AT穿过。🥾往返约1迈易-中（铺装坡道） 🏕️营地：山下州立/国家公园营地。🅿️停车：登山口停车场。📅最佳季节：5-10月。🎒装备：登山鞋、防风外套、2L水。🌡️温度：夏季山顶约13到18℃。⚠️注意：天气变化快、带雨衣。 ⏱️时间：往返3-6小时。🎫营地预订：州立公园营地在ReserveAmerica或州公园官网预订，国家公园营地Recreation.gov。", lat: 35.56, lng: -83.5 },
  { name: "🏔️ 德州最高峰 Guadalupe Peak", en: "德州 TX · 海拔8,751 ft", kind: "各州最高峰", borough: "德州 TX", desc: "德州 TX最高峰，海拔8,751英尺（约2,667米）。Guadalupe山国家公园。🥾往返约8.4迈、爬升约3000英尺、难 🏕️营地：山下州立/国家公园营地。🅿️停车：登山口停车场。📅最佳季节：5-10月。🎒装备：登山鞋、防风外套、2L水。🌡️温度：夏季山顶约9到14℃。⚠️注意：天气变化快、带雨衣。 ⏱️时间：往返3-6小时。🎫营地预订：州立公园营地在ReserveAmerica或州公园官网预订，国家公园营地Recreation.gov。", lat: 31.89, lng: -104.86 },
  { name: "🏔️ 犹他最高峰 Kings Peak", en: "犹他 UT · 海拔13,528 ft", kind: "各州最高峰", borough: "犹他 UT", desc: "犹他 UT最高峰，海拔13,528英尺（约4,123米）。Uinta山脉深处。🥾往返约29迈极难，一般2-3天 🏕️营地：登山口附近营地。🅿️停车：登山口停车场。📅最佳季节：6-9月。🎒装备：登山鞋、保暖层、2-3L水、防晒。🌡️温度：夏季山顶约-1到4℃。⚠️注意：高反、雷暴季凌晨出发。 ⏱️时间：往返4-8小时。🎫营地预订：国家森林营地Recreation.gov预订或先到先得，州立公园营地ReserveAmerica预订。", lat: 40.78, lng: -110.37 },
  { name: "🏔️ 佛蒙特最高峰 Mount Mansfield", en: "佛蒙特 VT · 海拔4,395 ft", kind: "各州最高峰", borough: "佛蒙特 VT", desc: "佛蒙特 VT最高峰，海拔4,395英尺（约1,340米）。山脊像人脸。🥾往返约4.6迈中-难；缆车也可上 🏕️营地：附近公园营地/小木屋。🅿️停车：登山口/观景台停车场。📅最佳季节：4-11月，秋天看红叶最好。🎒装备：徒步鞋、水、薄外套。🌡️温度：夏季山顶约17到22℃。⚠️注意：湿滑石头、带够水。 ⏱️时间：往返1-4小时。🎫营地预订：州立公园营地/小木屋在ReserveAmerica或州公园官网提前预订，周末很快满。", lat: 44.54, lng: -72.81 },
  { name: "🏔️ 弗吉尼亚最高峰 Mount Rogers", en: "弗吉尼亚 VA · 海拔5,729 ft", kind: "各州最高峰", borough: "弗吉尼亚 VA", desc: "弗吉尼亚 VA最高峰，海拔5,729英尺（约1,746米）。Grayson Highlands野马草甸边上。🥾往返约8.5迈中 🏕️营地：附近公园营地/小木屋。🅿️停车：登山口/观景台停车场。📅最佳季节：4-11月，秋天看红叶最好。🎒装备：徒步鞋、水、薄外套。🌡️温度：夏季山顶约15到20℃。⚠️注意：湿滑石头、带够水。 ⏱️时间：往返1-4小时。🎫营地预订：州立公园营地/小木屋在ReserveAmerica或州公园官网提前预订，周末很快满。", lat: 36.66, lng: -81.54 },
  { name: "🏔️ 华盛顿最高峰 Mount Rainier", en: "华盛顿 WA · 海拔14,411 ft", kind: "各州最高峰", borough: "华盛顿 WA", desc: "华盛顿 WA最高峰，海拔14,411英尺（约4,392米）。冰川火山技术攀登2-3天，跟团 🏕️营地：登山口营地或山上指定营地，过夜带熊罐。🅿️停车：登山口停车场，旺季凌晨到才有位。📅最佳季节：7-9月。🎒装备：登山鞋、保暖防风层、头灯、3L水、防晒。🌡️温度：夏季山顶约-4到1℃。⚠️注意：高反、午后雷暴，凌晨出发中午前下山。 ⏱️时间：往返6-12小时（过夜2天更稳）。🎫营地预订：国家公园/国家森林营地在Recreation.gov预订，登山许可按公园官网抽签或先到先得。", lat: 46.85, lng: -121.76 },
  { name: "🏔️ 西弗吉尼亚最高峰 Spruce Knob", en: "西弗吉尼亚 WV · 海拔4,863 ft", kind: "各州最高峰", borough: "西弗吉尼亚 WV", desc: "西弗吉尼亚 WV最高峰，海拔4,863英尺（约1,482米）。观景塔看 Allegheny 山地。🅿️开车到，短走 🏕️营地：附近公园营地/小木屋。🅿️停车：登山口/观景台停车场。📅最佳季节：4-11月，秋天看红叶最好。🎒装备：徒步鞋、水、薄外套。🌡️温度：夏季山顶约16到21℃。⚠️注意：湿滑石头、带够水。 ⏱️时间：往返1-4小时。🎫营地预订：州立公园营地/小木屋在ReserveAmerica或州公园官网提前预订，周末很快满。", lat: 38.7, lng: -79.53 },
  { name: "🏔️ 威斯康星最高点 Timms Hill", en: "威斯康星 WI · 海拔1,951 ft", kind: "各州最高峰", borough: "威斯康星 WI", desc: "威斯康星 WI最高峰，海拔1,951英尺（约595米）。瞭望塔。🥾短线易 🏕️营地：附近公园营地。🅿️停车：路边/观景台停车，开车可达或短走。📅最佳季节：全年，春秋最舒服。🎒装备：运动鞋、水。🌡️温度：夏季约24℃上下。⚠️注意：私人土地的最高点别乱闯，看标识。 ⏱️时间：开车到或短走1小时内。🎫营地预订：附近州立公园营地在ReserveAmerica预订。", lat: 45.45, lng: -90.19 },
  { name: "🏔️ 怀俄明最高峰 Gannett Peak", en: "怀俄明 WY · 海拔13,810 ft", kind: "各州最高峰", borough: "怀俄明 WY", desc: "怀俄明 WY最高峰，海拔13,810英尺（约4,209米）。Wind River冰川峰，技术攀登。🥾往返约40迈极难，一般4-5天 🏕️营地：登山口附近营地。🅿️停车：登山口停车场。📅最佳季节：6-9月。🎒装备：登山鞋、保暖层、2-3L水、防晒。🌡️温度：夏季山顶约-1到4℃。⚠️注意：高反、雷暴季凌晨出发。 ⏱️时间：往返4-8小时。🎫营地预订：国家森林营地Recreation.gov预订或先到先得，州立公园营地ReserveAmerica预订。", lat: 43.18, lng: -109.65 },
  // ===== 法拉盛北方大道 Northern Blvd 餐馆（2026-12 网上核对） =====
  // ===== 自助餐厅：有名的连锁自助（纽约/新泽西/宾州，2026-12 网上核对地址） =====
  // ===== 探索 · 自驾游：美国+加拿大经典自驾公路（2026-12 整理，照片见 spot-covers） =====
  { name: "🚗 66号公路 Route 66", en: "芝加哥 → 圣莫尼卡 · 约2,448迈 · 8个州", kind: "自驾游", borough: "美国中西部", desc: "美国母亲之路：1926年开通，芝加哥一路开到加州圣莫尼卡海边，穿过伊利诺伊、密苏里、堪萨斯、俄克拉荷马、德州、新墨西哥、亚利桑那、加州。📍沿途：圣路易斯大拱门、凯迪拉克农场、Petrified Forest石化林、Seligman小镇、圣莫尼卡码头终点牌。🗓️全程慢慢开7-14天，只开亚利桑那段（Seligman→Kingman→Oatman）2-3天最精华。⚠️老路很多段已并入高速，认准Historic Route 66棕色牌子走", lat: 35.2, lng: -101.8 },
  { name: "🚗 加州一号公路 California SR-1", en: "旧金山 → 洛杉矶 · Big Sur大苏尔段最经典", kind: "自驾游", borough: "加州", desc: "太平洋海岸公路：悬崖贴着大海开，全长约656迈。📍精华段：旧金山→半月湾→蒙特雷→Big Sur大苏尔（Bixby Creek Bridge比克斯比桥、McWay Falls入海瀑布、Pfeiffer Beach紫沙滩）→Hearst Castle赫斯特城堡→圣路易斯奥比斯波→圣巴巴拉→洛杉矶。🗓️旧金山到洛杉矶建议2-3天，南下开靠海一侧。⚠️Big Sur段常因塌方封路，出发前查Caltrans路况；加油站少，蒙特雷先加满", lat: 36.37, lng: -121.9 },
  { name: "🚗 佛罗里达一号公路 Overseas Highway", en: "迈阿密 → Key West · 约113迈 · 42座桥", kind: "自驾游", borough: "佛罗里达", desc: "海上公路：US-1从迈阿密跨海跳岛到美国大陆最南端Key West，两边都是蓝绿色海水。📍沿途：Key Largo潜水、Islamorada喂海鲢、Marathon、Seven Mile Bridge七英里桥（全程最震撼一段）、Bahia Honda州立公园海滩、Key West日落广场和海明威故居。🗓️单程约3.5-4小时，建议住一晚Key West。⚠️节假日堵车，飓风季留意疏散通知", lat: 24.7, lng: -81.2 },
  { name: "🚗 蓝岭公路 Blue Ridge Parkway", en: "弗吉尼亚 → 北卡 · 469迈山脊公路", kind: "自驾游", borough: "弗吉尼亚/北卡", desc: "全美最受欢迎的景观公路：沿蓝岭山脊串联仙纳杜国家公园和大雾山国家公园，限速45迈、无红绿灯、无商业车。📍沿途：Mabry Mill老磨坊、Linville Falls瀑布、Linn Cove Viaduct悬空高架桥、Craggy Gardens杜鹃花、Mount Mitchell密切尔山（东部最高峰）。🗓️秋天10月中下旬红叶最美，全程3-5天。⚠️冬天高海拔段封路，园内无加油站", lat: 36.4, lng: -81.1 },
  { name: "🚗 冰原大道 Icefields Parkway", en: "班夫 → 贾斯珀 · 232公里 · 加拿大落基山", kind: "自驾游", borough: "加拿大阿尔伯塔", desc: "加拿大国家公园自驾天花板：HWY-93从Lake Louise露易丝湖开到Jasper贾斯珀，一路雪山、冰川、奶蓝色湖。📍沿途：Bow Lake弓湖、Peyto Lake佩托湖（狼头形湖）、Columbia Icefield哥伦比亚冰原（可坐冰原车上Athabasca Glacier）、Sunwapta Falls、Athabasca Falls。🗓️单程约3小时，边停边拍一整天。⚠️要加拿大国家公园通行证；园内无信号、加油站只有Saskatchewan River Crossing一处，先加满油", lat: 52.2, lng: -117.2 },
  { name: "🚗 天际线公路 Skyline Drive", en: "仙纳杜国家公园 · 105迈 · 75个观景台", kind: "自驾游", borough: "弗吉尼亚", desc: "仙纳杜国家公园山脊公路：Front Royal到Rockfish Gap，75个观景台看谢南多厄河谷，接到蓝岭公路。📍沿途：Stony Man、Hawksbill（园内最高峰）、Dark Hollow Falls瀑布、Big Meadows草甸看鹿。🗓️秋天红叶季最火，单程约3小时。⚠️国家公园门票/年票，限速35迈，黄昏注意鹿上路", lat: 38.6, lng: -78.5 },
  { name: "🚗 Kancamagus 公路", en: "新罕布什尔 NH-112 · 34.5迈 · 白山红叶", kind: "自驾游", borough: "新罕布什尔", desc: "新英格兰红叶第一路：Lincoln到Conway穿白山国家森林，全程无加油站无商店，纯山林溪流。📍沿途：Sabbaday Falls瀑布、Rocky Gorge峡谷、Lower Falls、Kancamagus Pass垭口观景台。🗓️10月初到中旬红叶巅峰，从纽约开过去约5.5小时，周末住Conway或Lincoln。⚠️红叶季堵车，停车要白山停车证", lat: 44.0, lng: -71.4 },
  { name: "🚗 Acadia 公园环路 Park Loop Road", en: "缅因 Acadia 国家公园 · 27迈海岸环路", kind: "自驾游", borough: "缅因", desc: "大西洋海岸国家公园环路：礁石、灯塔、山顶日出。📍沿途：Sand Beach沙滩、Thunder Hole雷洞（涨潮轰鸣）、Otter Cliffs悬崖、Jordan Pond湖边茶屋、Cadillac Mountain山顶（美国东部最早日出之一，要预约车辆通行证）。🗓️环路约1小时，边停边玩半天到一天；Bar Harbor小镇吃龙虾。⚠️旺季单行段多，Cadillac山顶5-10月要提前订票", lat: 44.34, lng: -68.2 },
  { name: "🚗 纳切兹小道 Natchez Trace Parkway", en: "纳什维尔 → 纳切兹 · 444迈", kind: "自驾游", borough: "田纳西/密西西比", desc: "沿古印第安小道的景观公路：田纳西、阿拉巴马、密西西比三州，限速50迈、无货车、满眼绿隧道。📍沿途：Loveless Cafe、Double Arch Bridge双拱桥、Meriwether Lewis纪念地、Tupelo（猫王出生地）、Cypress Swamp落羽杉沼泽、Natchez老庄园。🗓️全程2-3天，春天野花、秋天红叶。⚠️园内无加油站，看牌下高速加油", lat: 34.5, lng: -88.5 },
  { name: "🚗 大雾山 Newfound Gap 公路", en: "US-441 · Gatlinburg → Cherokee · 31迈", kind: "自驾游", borough: "田纳西/北卡", desc: "穿越大雾山国家公园的山路：从田纳西Gatlinburg翻过山口到北卡Cherokee。📍沿途：Sugarlands游客中心、Chimney Tops观景台、Newfound Gap山口（海拔5,046英尺，州界打卡）、Clingmans Dome/Kuwohi瞭望塔（东部最高点之一）、Mingus Mill老磨坊。🗓️单程约1小时，秋天红叶、清晨云雾最美。⚠️冬天山口段可能临时封路，园内停车要停车证", lat: 35.61, lng: -83.43 },
  { name: "🚗 Needles 公路 SD-87", en: "南达科他 Custer 州立公园 · 14迈针岩隧道", kind: "自驾游", borough: "南达科他", desc: "花岗岩针林里的窄隧道公路：一个个单车道石隧道从针状岩峰中穿过，Needles Eye针眼岩最有名。📍串联：Sylvan Lake湖、Cathedral Spires大教堂尖塔步道、Custer州立公园野生动物环路看野牛、总统山Mount Rushmore。🗓️半天到一天，冬天封路。⚠️隧道又窄又矮，大房车/拖车过不去，先查限高限宽", lat: 43.85, lng: -103.53 },
  { name: "🚗 黄石大环线 Grand Loop Road", en: "黄石国家公园 · 142迈8字环线", kind: "自驾游", borough: "怀俄明", desc: "黄石园内主环线：8字形串起间歇泉、峡谷、湖泊和野生动物谷。📍沿途：老忠实间歇泉、大棱镜温泉、猛犸温泉台地、黄石大峡谷下瀑布、Hayden Valley和Lamar Valley看野牛狼群、黄石湖。🗓️至少2-3天，清晨黄昏看动物。⚠️冬天多数路段封路只通雪地车；动物堵车是常态，离野牛至少25码", lat: 44.6, lng: -110.5 },
  { name: "🚗 Beartooth 公路 US-212", en: "Red Lodge → 黄石东北门 · 68迈 · 海拔10,947英尺", kind: "自驾游", borough: "蒙大拿/怀俄明", desc: "被称作美国最美公路之一：从蒙大拿Red Lodge盘山上到Beartooth Pass垭口（10,947英尺），高山湖泊和雪原一路到黄石东北门Cooke City。📍沿途：Rock Creek Vista观景台、Beartooth Lake、Top of the World商店。🗓️只开夏秋（约5月底-10月中），单程约2-3小时。⚠️弯多坡陡，拖车慎行；垭口天气说变就变", lat: 45.0, lng: -109.5 },
  { name: "🚗 向阳大道 Going-to-the-Sun Road", en: "冰川国家公园 · 50迈 · Logan Pass", kind: "自驾游", borough: "蒙大拿", desc: "冰川国家公园横贯公路：贴着悬崖凿出来的工程奇迹，翻过Logan Pass（6,646英尺）。📍沿途：Lake McDonald湖、Weeping Wall哭墙瀑布、Logan Pass游客中心（Hidden Lake步道看山羊）、St. Mary Lake、Wild Goose Island观景台。🗓️只开夏季约6月底-10月，单程约2小时。⚠️旺季要车辆预约通行证（或坐园内免费班车），限长限高", lat: 48.7, lng: -113.75 },
  { name: "🚗 Trail Ridge 公路 US-34", en: "落基山国家公园 · 48迈 · 最高12,183英尺", kind: "自驾游", borough: "科罗拉多", desc: "美国最高铺装贯通公路：Estes Park翻过大陆分水岭到Grand Lake，11迈在树线以上的高山苔原开。📍沿途：Many Parks Curve、Rainbow Curve、Alpine Visitor Center高山游客中心、Milner Pass分水岭。🗓️只开约5月底-10月中，单程约2小时。⚠️旺季要落基山入园预约；高海拔注意高反和午后雷暴", lat: 40.4, lng: -105.75 },
  { name: "🚗 百万公路 Million Dollar Highway", en: "US-550 Ouray → Silverton · 25迈悬崖路", kind: "自驾游", borough: "科罗拉多", desc: "圣胡安山脉悬崖公路：Ouray到Silverton翻Red Mountain Pass（11,018英尺），一边贴山一边临崖，很多段没护栏。📍沿途：Bear Creek Falls、Red Mountain红色矿渣山、Idarado矿场遗址、Silverton老矿镇（可坐蒸汽火车到Durango）。🗓️单程约1小时，秋天金杨最美。⚠️冬天雪崩封路常见；恐高慎开，南下靠崖一侧", lat: 37.9, lng: -107.7 },
  { name: "🚗 犹他12号公路 Utah SR-12", en: "Panguitch → Torrey · 124迈红岩景观道", kind: "自驾游", borough: "犹他", desc: "犹他红岩景观道：串起布莱斯峡谷和圆顶礁两个国家公园。📍沿途：Red Canyon红峡谷隧道、布莱斯峡谷石林、Escalante小镇、Hogback刀背梁（两边都是峡谷的窄山脊路）、Calf Creek Falls瀑布、圆顶礁果园。🗓️全程1-2天，配布莱斯日出。⚠️沿途加油站稀少，Escalante加满", lat: 37.85, lng: -111.6 },
  { name: "🚗 纪念碑谷163号公路 US-163", en: "Kayenta → Mexican Hat · 阿甘正传取景地", kind: "自驾游", borough: "亚利桑那/犹他", desc: "西部片经典画面：笔直公路冲向纪念碑谷的红色孤峰，《阿甘正传》跑步停下那一幕就在13迈里程牌附近（Forrest Gump Point）。📍沿途：Monument Valley纳瓦霍部落公园观景台和17迈土路环线（建议跟当地向导）、Goosenecks鹅颈弯、Mexican Hat墨西哥帽岩。🗓️半天，日出日落光线最绝。⚠️部落公园另收费，土路雨天别开", lat: 37.0, lng: -110.1 },
  { name: "🚗 Sedona 红岩89A公路", en: "Flagstaff → Sedona · Oak Creek Canyon 27迈", kind: "自驾游", borough: "亚利桑那", desc: "橡树溪峡谷盘山路：从Flagstaff松林发卡弯下到Sedona红岩镇，溪水一路相伴。📍沿途：Oak Creek Vista观景台、Slide Rock州立公园天然滑水岩、West Fork步道、Sedona红岩（Cathedral Rock、Bell Rock、Chapel of the Holy Cross）。🗓️单程约1小时，配Sedona住一晚看日落。⚠️周末Sedona堵车，步道停车场要Red Rock Pass", lat: 34.95, lng: -111.75 },
  { name: "🚗 Tioga 公路 CA-120", en: "优胜美地 → Tioga Pass · 海拔9,943英尺", kind: "自驾游", borough: "加州", desc: "优胜美地高山公路：从优胜美地山谷爬上Tuolumne Meadows高山草甸，翻Tioga Pass出东门到Mono Lake。📍沿途：Olmsted Point、Tenaya Lake特纳亚湖、Tuolumne Meadows、Lembert Dome、Mono Lake凝灰岩塔。🗓️只开约6月-10月（雪大年份更晚），单程约1.5-2小时。⚠️旺季优胜美地要入园预约；东门外Lee Vining加油贵，提前加", lat: 37.9, lng: -119.35 },
  { name: "🚗 俄勒冈海岸101公路 US-101", en: "Astoria → Brookings · 俄勒冈363迈海岸线", kind: "自驾游", borough: "俄勒冈", desc: "俄勒冈整条海岸线都是州立公园：海蚀柱、灯塔、沙丘连成串。📍沿途：Cannon Beach炮滩（Haystack Rock草垛岩）、Tillamook奶酪厂、Yaquina Head灯塔、Heceta Head灯塔、俄勒冈沙丘、Samuel H. Boardman走廊天然桥。🗓️全程3-4天，夏天避暑、冬天看风暴浪。⚠️海边风大雾多，州立公园停车证提前买", lat: 44.6, lng: -124.05 },
  { name: "🚗 北喀斯喀特20号公路 SR-20", en: "华盛顿州 · Diablo Lake奶绿湖", kind: "自驾游", borough: "华盛顿", desc: "北喀斯喀特国家公园景观道：雪山冰川和奶绿色Diablo Lake。📍沿途：Diablo Lake观景台、Ross Lake、Washington Pass垭口（Liberty Bell山）、Winthrop西部小镇。🗓️只开约4月底-11月，单程约2.5小时（Marblemount到Winthrop）。⚠️园内无加油站无信号，Marblemount加满", lat: 48.7, lng: -121.1 },
  { name: "🚗 Seward 公路 Alaska", en: "Anchorage → Seward · 127迈", kind: "自驾游", borough: "阿拉斯加", desc: "阿拉斯加最美公路之一：沿Turnagain Arm海湾和雪山开到基奈峡湾门户Seward。📍沿途：Beluga Point看白鲸（涨潮时）、Alyeska滑雪场、Alaska Wildlife Conservation Center看麋鹿棕熊、Exit Glacier冰川、Seward出海看鲸和冰川。🗓️单程约2.5小时，夏天鲸鱼季。⚠️注意涨潮大潮和落石，野生动物别下车靠近", lat: 60.6, lng: -149.4 },
  { name: "🚗 哈纳之路 Road to Hana", en: "夏威夷 Maui · 64迈 · 620个弯59座桥", kind: "自驾游", borough: "夏威夷", desc: "茂宜岛雨林海岸路：单车道桥、瀑布、黑沙滩一路到Hana小镇。📍沿途：Twin Falls双瀑布、Garden of Eden、Keanae半岛、Wai'anapanapa黑沙滩（要预约）、Hana镇、Pipiwai Trail竹林和Waimoku Falls。🗓️往返一整天，早出发。⚠️弯多路窄别赶时间，让本地车先过；黑沙滩提前订票", lat: 20.8, lng: -156.1 },
  // ===== 探索 · 皮筏艇：大峡谷多日漂流 =====
  { name: "🌊 大峡谷科罗拉多河漂流", en: "Grand Canyon · Lees Ferry → Diamond Creek · 6天7夜起", kind: "皮筏艇", borough: "亚利桑那", desc: "全美漂流天花板：在大峡谷谷底坐皮筏艇漂科罗拉多河，睡沙滩、看星空、穿IV-V级大浪（Crystal、Lava Falls）。📍玩法：商业团6-18天（6天7夜是常见下半程/上半程团），大筏Motor Trip或桨筏Oar Trip；自己组队要抽签许可等很多年。🗓️4-10月，夏天谷底40°C+。⚠️必须提前一年左右订商业团，体力要求高，手机全程无信号", lat: 36.1, lng: -112.1 },
  // ===== 探索 · 钓鱼：洛杉矶 / 湾区 / 中部湖泊 =====
  { name: "🎣 Santa Monica Pier 钓鱼", en: "Santa Monica Pier, Los Angeles · 洛杉矶", kind: "钓鱼", borough: "洛杉矶", desc: "洛杉矶最有名的码头钓鱼：码头尽头钓鲭鱼、沙鲈、比目鱼，边上就是摩天轮和66号公路终点牌。码头钓鱼不用钓鱼证（加州公共码头免证），自带竿或码头租。🅿️停车：码头停车场收费，附近街道表位", lat: 34.01, lng: -118.5 },
  { name: "🎣 Redondo Beach Pier 钓鱼", en: "Redondo Beach Pier / King Harbor · 洛杉矶南湾", kind: "钓鱼", borough: "洛杉矶", desc: "南湾大码头：环形码头钓鲭鱼、鲈鱼、螃蟹，King Harbor有出海钓鱼船（半日/全日船钓石斑、鲈鱼、黄尾）。码头免钓鱼证，出海船上可买一日证。🅿️King Harbor停车楼", lat: 33.84, lng: -118.39 },
  { name: "🎣 Marina del Rey 钓鱼船", en: "Marina del Rey Sportfishing · 洛杉矶", kind: "钓鱼", borough: "洛杉矶", desc: "洛杉矶西边出海钓鱼船码头：半日船钓近海鲈鱼、石斑、鲭鱼，新手友好，船上租竿买饵一条龙。🗓️旺季提前网上订位，早上船渔获通常更好", lat: 33.98, lng: -118.45 },
  { name: "🎣 San Pedro 22街钓鱼船", en: "22nd Street Landing, San Pedro · 洛杉矶港", kind: "钓鱼", borough: "洛杉矶", desc: "洛杉矶港老牌钓鱼船码头：全日船去Catalina岛钓黄尾、鲈鱼、石斑，过夜船去外海。🅿️码头大停车场。⚠️出海前看海况晕船药备好", lat: 33.72, lng: -118.28 },
  { name: "🎣 Belmont Pier 钓鱼", en: "Belmont Veterans Memorial Pier, Long Beach · 长滩", kind: "钓鱼", borough: "洛杉矶", desc: "长滩海边长码头：钓鲭鱼、沙鲈、鳐鱼，看Queen Mary玛丽皇后号和港口日落。码头免钓鱼证，夜钓灯光好。🅿️码头边停车场", lat: 33.76, lng: -118.14 },
  { name: "🎣 Manhattan Beach Pier 钓鱼", en: "Manhattan Beach Pier · 洛杉矶南湾", kind: "钓鱼", borough: "洛杉矶", desc: "南湾精致小码头：钓鲭鱼、鲈鱼，码头尽头是水族馆，周边餐厅咖啡多，适合边钓边逛。码头免钓鱼证", lat: 33.88, lng: -118.41 },
  { name: "🎣 旧金山渔人码头钓鱼船", en: "Fisherman's Wharf / Pier 39, San Francisco · 湾区", kind: "钓鱼", borough: "湾区", desc: "湾区出海钓鱼大本营：渔人码头多家船钓鲑鱼（季节限定）、石斑、比目鱼、大螃蟹（蟹季），去Farallon群岛全日船。📍Pier 39看海狮顺路。⚠️鲑鱼季和蟹季年份不同先查加州渔猎局规定", lat: 37.81, lng: -122.42 },
  { name: "🎣 Berkeley Marina 钓鱼", en: "Berkeley Marina / Berkeley Pier · 湾区东湾", kind: "钓鱼", borough: "湾区", desc: "东湾出海船和岸钓：Berkeley Marina多艘钓鱼船出海钓石斑、比目鱼、鲑鱼；岸边钓鲈鱼、鲟鱼（要证和标签）。看旧金山天际线日落一流", lat: 37.87, lng: -122.31 },
  { name: "🎣 Pacifica Pier 钓鱼", en: "Pacifica Municipal Pier · 湾区海岸", kind: "钓鱼", borough: "湾区", desc: "湾区最有名的海钓码头：长码头伸进太平洋，钓螃蟹（珍宝蟹旺季人挤人）、鲭鱼、鲈鱼。码头免钓鱼证。⚠️浪大风大，螃蟹笼要看季节和尺寸规定", lat: 37.63, lng: -122.5 },
  { name: "🎣 Pillar Point Harbor 钓鱼船", en: "Pillar Point Harbor, Half Moon Bay · 湾区", kind: "钓鱼", borough: "湾区", desc: "半月湾渔港：出海船钓石斑、比目鱼、鲑鱼，码头买渔民直销的螃蟹和鱼。边上Mavericks巨浪点冬天看冲浪。🅿️渔港停车场", lat: 37.5, lng: -122.48 },
  { name: "🎣 Emeryville Marina 钓鱼船", en: "Emeryville Marina / Emeryville Sportfishing · 湾区", kind: "钓鱼", borough: "湾区", desc: "东湾老牌钓鱼船码头：Emeryville Sportfishing多艘船出海，石斑、比目鱼、鲑鱼、螃蟹季都有团。离旧金山开车过桥就到", lat: 37.84, lng: -122.31 },
  { name: "🎣 Lake Chabot 钓鱼", en: "Lake Chabot, Castro Valley · 湾区东湾", kind: "钓鱼", borough: "湾区", desc: "湾区淡水钓：水库放养虹鳟、鲈鱼、鲶鱼，可租船、岸钓，环湖步道徒步。⚠️要加州钓鱼证+园区钓鱼许可，禁下水游泳", lat: 37.72, lng: -122.1 },
  { name: "🎣 Lake of the Ozarks 钓鱼", en: "Lake of the Ozarks, Missouri · 中部", kind: "钓鱼", borough: "密苏里", desc: "中部大湖：密苏里欧扎克湖，鲈鱼、鲶鱼、crappie都出名，湖岸度假屋和码头餐厅连成片，钓鱼度假一条龙。🗓️春秋鲈鱼季最好", lat: 38.2, lng: -92.65 },
  { name: "🎣 Table Rock Lake 钓鱼", en: "Table Rock Lake, Branson, Missouri · 中部", kind: "钓鱼", borough: "密苏里", desc: "清澈大湖：Branson边上，大小嘴鲈、斑点鲈、crappie，湖水清能见度高，租船带向导很成熟。顺路看Branson演出", lat: 36.6, lng: -93.3 },
  { name: "🎣 Lake Fork 钓鱼", en: "Lake Fork, Texas · 德州大嘴鲈圣地", kind: "钓鱼", borough: "德州", desc: "全美大嘴鲈圣地：德州记录大鲈大半出自这里，淹没林和草床钓巨鲈。🗓️2-4月产卵季最火，向导船提前订。⚠️湖面木桩多，行船走标记航道", lat: 32.83, lng: -95.6 },
  { name: "🎣 Toledo Bend 钓鱼", en: "Toledo Bend Reservoir, TX/LA · 中部南部", kind: "钓鱼", borough: "德州/路易斯安那", desc: "德州路州界河大水库：全美顶级鲈鱼湖之一，crappie和鲶鱼也多，湖岸营地和度假屋便宜。🗓️春秋最佳", lat: 31.6, lng: -93.7 },
  { name: "🎣 Lake Texoma 钓鱼", en: "Lake Texoma, TX/OK · 条纹鲈", kind: "钓鱼", borough: "德州/俄克拉荷马", desc: "条纹鲈大本营：德州俄州界湖，striper成群，带向导活饵钓几乎保底，鲶鱼也大。⚠️两州钓鱼证规定不同，Texoma有专用证", lat: 33.85, lng: -96.6 },
  { name: "🎣 Lake Ouachita 钓鱼", en: "Lake Ouachita, Arkansas · 中部", kind: "钓鱼", borough: "阿肯色", desc: "阿肯色最清澈的大湖：岛屿星罗棋布，鲈鱼、条纹鲈、crappie，湖边营地和船屋度假。Hot Springs温泉镇在边上", lat: 34.6, lng: -93.6 },
  { name: "🎣 Mille Lacs Lake 钓鱼", en: "Mille Lacs Lake, Minnesota · 中部北部", kind: "钓鱼", borough: "明尼苏达", desc: "明尼苏达大湖：梭鲈walleye和小嘴鲈全国有名，冬天冰钓小屋成村。🗓️开湖季和冰钓季都火。⚠️梭鲈限额规定严，先查明州DNR", lat: 46.2, lng: -93.6 },
  { name: "🎣 Devils Lake 钓鱼", en: "Devils Lake, North Dakota · 梭鲈之都", kind: "钓鱼", borough: "北达科他", desc: "自称世界梭鲈之都：北达科他大湖，walleye、狗鱼、鲈鱼量大，冬天冰钓。向导和度假屋成熟，适合专程钓鱼 trip", lat: 48.05, lng: -98.85 },
  { name: "🎣 Lake Erie 伊利湖钓鱼", en: "Lake Erie, Port Clinton, Ohio · 五大湖", kind: "钓鱼", borough: "俄亥俄", desc: "五大湖梭鲈工厂：伊利湖西岸Port Clinton出船钓walleye，春天产卵季爆钓，黄鲈perch也出名。🗓️4-6月最佳。⚠️湖面天气变得快，看风浪预报", lat: 41.55, lng: -82.9 },
  { name: "🎣 Lake St. Clair 钓鱼", en: "Lake St. Clair, Michigan · 小嘴鲈", kind: "钓鱼", borough: "密歇根", desc: "小嘴鲈天堂：底特律边上浅水大湖，小嘴鲈密度全美顶级，麝香狗鱼muskie也大。🗓️5-6月小嘴鲈季最火", lat: 42.55, lng: -82.6 },
  // ===== 探索 · 羽毛球：洛杉矶 / 湾区 =====
  { name: "🏸 SGV 羽毛球俱乐部（El Monte）", en: "San Gabriel Valley Badminton Club, El Monte · 洛杉矶华人区", kind: "羽毛球", borough: "洛杉矶", desc: "洛杉矶华人区老牌羽毛球馆：El Monte，场地多、华人球友多，open gym和课程都有，去之前查开放时间", lat: 34.07, lng: -118.03 },
  { name: "🏸 洛杉矶羽毛球俱乐部 LABC", en: "Los Angeles Badminton Club, El Monte · 洛杉矶", kind: "羽毛球", borough: "洛杉矶", desc: "洛杉矶羽毛球俱乐部：El Monte专业馆，木地板减震场地，训练课和自由打都有，华人区打球聚集地", lat: 34.06, lng: -118.04 },
  { name: "🏸 OC 羽毛球俱乐部（Orange）", en: "OC Badminton Club, Orange · 橙县", kind: "羽毛球", borough: "洛杉矶", desc: "橙县羽毛球大馆：Orange市，全美有名的专业羽毛球中心之一，办过很多比赛，场地和教练都专业", lat: 33.81, lng: -117.86 },
  { name: "🏸 Bay Badminton Center（Burlingame）", en: "Bay Badminton Center, Burlingame · 湾区半岛", kind: "羽毛球", borough: "湾区", desc: "湾区半岛羽毛球馆：Burlingame近旧金山机场，场地多、球友水平高，open gym和私教都有", lat: 37.58, lng: -122.35 },
  { name: "🏸 Bintang 羽毛球（South SF）", en: "Bintang Badminton, South San Francisco · 湾区", kind: "羽毛球", borough: "湾区", desc: "湾区连锁羽毛球馆：南旧金山店（另有Dublin、Campbell等分店），青训和成人课程都出名，华人球友多", lat: 37.65, lng: -122.4 },
  { name: "🏸 California Badminton Academy（Fremont）", en: "California Badminton Academy, Fremont · 湾区东湾", kind: "羽毛球", borough: "湾区", desc: "东湾羽毛球学院：Fremont大馆，专业地胶场地，青训梯队和成人open gym，华人家庭多", lat: 37.48, lng: -121.93 },
  { name: "🏸 Synergy 羽毛球（Menlo Park）", en: "Synergy Badminton Academy, Menlo Park · 湾区半岛", kind: "羽毛球", borough: "湾区", desc: "半岛羽毛球学院：Menlo Park，场地新、教练专业，硅谷球友聚集地，课程和自由打都有", lat: 37.47, lng: -122.17 },
  { name: "🏸 Smash City 羽毛球（Milpitas）", en: "Smash City Badminton, Milpitas · 湾区南湾", kind: "羽毛球", borough: "湾区", desc: "南湾羽毛球馆：Milpitas，蓝墙专业馆，open gym人气旺，华人球友多，晚上场要早点去", lat: 37.42, lng: -121.92 },
  { name: "🏸 East Bay 羽毛球（Emeryville）", en: "East Bay Badminton Association, Emeryville · 湾区东湾", kind: "羽毛球", borough: "湾区", desc: "东湾羽毛球协会馆：Emeryville近Oakland，老牌球馆，自由打和课程都有，价格实在", lat: 37.83, lng: -122.29 },
  // ===== 美食地图 · 中超（纽约的，图标用店自己的招牌 logo） =====
  // ===== 美食地图补齐：意大利/南美洲/法餐/自助/海鲜/火锅/拉面/寿司/韩餐/牛排/汉堡/米其林全名单 =====
];

const NY_KIND_ICON: Record<string, string> = {
  博物馆: "🏛️", 地标: "🗽", 景点: "🎡", 公园: "🌳", 州立公园: "🌲", 烧烤: "🍢", 沙滩: "🏖️", 钓鱼: "🎣", 攀岩馆: "🧗", 餐馆: "🍴", 游行: "🎉", 交通: "🚇", 爬山: "⛰️", 华人区: "👨‍🍳", 饮品: "🧋", SPA: "♨️", 自驾游: "🚗", 皮筏艇: "🛶", 购物: "🛍️", 酒店: "🏨", 超市: "🛒", 中超: "🛒", 意大利餐: "🍝", 南美洲餐: "🌎", 法餐: "🇫🇷", 海鲜店: "🦞", 米其林餐厅: "⭐", 网红打卡店: "📸", 火锅: "🍲", 日料: "🍣", 韩餐: "🇰🇷", 牛排馆: "🥩", 汉堡: "🍔", 烧烤店: "🍢", 韩国街: "🇰🇷", 曼哈顿分区: "🏙️", 周边活动: "🎈", 宾州美食: "🔔", 冰淇淋: "🍦", 自助餐厅: "🍴", 羽毛球: "🏸", 滑雪: "🎿", 农场: "🚜", 露营: "🏕️", 经典路线: "⛰️", 徒步: "🥾", 骑行: "🚴", 越野: "🛻", 国家公园: "🏞️", 全美经典路线: "🏜️", 国家森林: "🌲", 森林公园: "🌲", 世界最高峰: "🏔️", "各州最高峰": "🏔️", 世界经典徒步路线: "🥾",
};

// 每个地标自己的图标：文字处用专属 emoji，格子里画它自己的样子（大都会门面+红旗、
// 自然历史博物馆蓝鲸、自由女神、圣帕特里克双尖塔、布鲁克林大桥石塔、中央公园绿地）
const NY_SPOT_EMOJI: Record<string, string> = {
  "中央公园环线": "🚴",
  "哈德逊河绿道": "🌊",
  "布鲁克林大桥骑行": "🌉",
  "展望公园环线": "🌳",
  "法拉盛草原骑行": "🎡",
  "海岸大道绿道": "🏖️",
  "牙买加湾环线": "🦆",
  "布朗克斯河绿道": "🌿",
  "老克罗顿水道": "🏞️",
  "南县步道": "🛤️",
  "琼斯海滩自行车道": "🐚",
  "贝斯佩奇自行车道": "🌲",
  "Rausch Creek越野公园": "🛻",
  "AOAA越野区": "⛰️",
  "Reading越野区": "🪨",
  "沃顿州立森林": "🌲",
  "巴斯河州立森林": "🏕️",
  "布伦丹伯恩森林": "🦌",
  "Brendan T. Byrne State Forest Campground": "🛻",
  "Penn State Forest": "🌲",
  "Rock Run Recreation Area": "🛻",
  "Mountain Ridge ATV Park": "🛻",
  "Mines & Meadows ATV Resort": "🛻",
  "Smith Point Outer Beach 越野沙滩": "🛻",
  "Cupsogue Beach 越野沙滩": "🛻",
  "Shinnecock East 越野沙滩": "🛻",
  "Montauk County Park 越野沙滩": "🛻",
  "Democrat Point / Sore Thumb 越野沙滩": "🛻",
  "Gilgo Beach 越野沙滩": "🛻",
  "Napeague 越野沙滩": "🛻",
  "Cedar Point County Park 越野沙滩": "🛻",
  "Shinnecock West 越野沙滩": "🛻",
  "Orient Point 越野沙滩": "🛻",
  "Hither Hills 越野沙滩": "🛻",
  "Montauk Point 越野沙滩": "🛻",
  "Fire Island Wilderness 越野沙滩": "🛻",
  "Mettowee越野公园": "🧗",
  "Tall Pines越野": "🌲",
  "斯托克斯州立森林": "🍁",
  "沃辛顿州立森林": "🏔️",
  "哈里曼土路": "🗺️",
  "卡茨基尔山路": "🌄",
  大都会: "🏛️",
  自然历史: "🦕",
  自由女神像: "🗽",
  圣帕特里克大教堂: "⛪",
  布鲁克林大桥: "🌉",
  中央公园: "🌳",
  帝国大厦: "🏙️",
  时代广场: "🌆",
  洛克菲勒中心: "🎄",
  大中央车站: "🚉",
  纽约公共图书馆: "🦁",
  世贸一号观景台: "🗼",
  华尔街铜牛: "🐂",
  老唐人街: "🗿", 法拉盛: "🚏", 科罗娜: "🌐", Elmhurst: "🚉", 八大道: "8️⃣",
  "86街": "🚇", "Kings Highway": "👑", 艾迪森: "💡", "Long Island City": "🌃", JC: "🌆",
  "Fort Lee": "🌉", 贝赛: "⛵", 长岛: "🗼", "史丹顿岛": "⛴️",
  "现代艺术": "🎨",
  古根海姆: "🌀",
  惠特尼美国艺术: "🖼️",
  "911 纪念": "🕊️",
  无畏号航母: "🚢",
  布鲁克林: "🏺",
  麦迪逊广场花园: "🏟️",
  切尔西市场: "🦞",
  DUMBO: "🧱",
  康尼岛: "🎡",
  "Scream Zone at Luna Park": "😱",
  "🎢 Luna Park 康尼岛": "🎡",
  "🎢 Deno's Wonder Wheel": "☸️",
  "🎢 Adventureland 长岛": "🏰",
  "🎢 Splish Splash 水上乐园": "🛝",
  "🎢 Rye Playland": "🐉",
  "🎢 Six Flags Great Adventure": "🦁",
  "🎢 Six Flags Hurricane Harbor NJ": "🌊",
  "🎢 Morey's Piers": "🎠",
  "🎢 Steel Pier": "🎢",
  "🎢 Casino Pier": "🎰",
  "🎢 Jenkinson's Boardwalk": "🐠",
  "🎢 Keansburg Amusement Park": "🏖️",
  "🎢 Clementon Park": "🎪",
  "🎢 Land of Make Believe": "🧚",
  "🎢 Storybook Land": "📖",
  "🎢 iPlay America": "🏎️",
  "🎢 Nickelodeon Universe": "🧽",
  "🎢 DreamWorks Water Park": "🛟",
  "🎢 The Great Escape": "🎿",
  "🎢 Sylvan Beach Amusement Park": "🌅",
  布朗克斯动物园: "🦁",
  洋基体育场: "⚾",
  "Snug Harbor 文化中心": "⚓",
  历史里士满镇: "🏠",
  "Staten Island动物园": "🦎",
  布鲁克林植物园: "🌸",
  "埃利斯岛 Ellis Island": "🧳",
  林肯中心: "🎭",
  卡内基音乐厅: "🎻",
  联合国总部: "🇺🇳",
  克莱斯勒大厦: "🏢",
  "熨斗大厦 Flatiron": "🔺",
  "Edge 观景台": "🔭",
  "SUMMIT 观景台": "🪞",
  纽约水族馆: "🐙",
  "绿木公墓 Green-Wood": "🪦",
  "修道院": "🏰",
  "罗斯福岛 Roosevelt Island": "🚠",
  日落公园观景台: "🌇",
  "飞龙超市 Fei Long Market": "🐉",
  "哥伦布公园 Columbus Park": "🀄",
  "勿街 Doyers Street": "🏮",
  孔子广场: "🧧",
  布莱恩特公园: "📚",
  华盛顿广场公园: "⛲",
  高线公园: "🛤️",
  展望公园: "🚣",
  法拉盛草原可乐娜公园: "🌐",
  纽约植物园: "🌺",
  "炮台公园 Battery Park": "🔋",
  哈德逊河公园: "🌊",
  "小岛 Little Island": "🏝️",
  麦迪逊广场公园: "🗿",
  "联合广场 Union Square": "🥕",
  "河滨公园 Riverside Park": "🚴",
  "特赖恩堡公园 Fort Tryon": "🏯",
  因伍德山公园: "🌳",
  布鲁克林大桥公园: "🌉",
  "Domino 公园": "🍬",
  "麦卡伦公园 McCarren": "🏊",
  "海洋公园 Marine Park": "🦆",
  阿斯托里亚公园: "🏊‍♂️",
  "森林公园 Forest Park": "🌙",
  "小巷池塘公园 Alley Pond": "🦢",
  "吻公园 Kissena Park": "🎾",
  龙门广场州立公园: "🐲",
  皇后植物园: "🌷",
  "Wave Hill 花园": "🌿",
  克罗托纳公园: "🏃",
  "银湖公园 Silver Lake": "🦆",
  "丁香湖公园 Clove Lakes": "💜",
  "总督岛 Governors Island": "⛴️",
  熊山州立公园: "🐻",
  哈里曼州立公园: "🥾",
  范科特兰公园: "🦌",
  佩勒姆湾公园: "🏖️",
  "Bayville Adventure Park": "🎢",
  "Planting Fields 植物园": "🌳",
  老韦斯特伯里花园: "🌹",
  "Caumsett State Historic Park Preserve": "🐎",
  "Sunken Meadow 州立公园": "🏐",
  "East Orchard Pavilion": "🍎",
  "Connetquot 河州立公园": "🎣",
  "Heckscher 州立公园": "🏕️",
  "Blydenburgh Boat Launch and Parking": "🛶",
  "Napeague State Park": "🦌",
  "Minnewaska 州立公园": "💧",
  "Sterling Forest 州立公园": "🌲",
  "Rockland Lake 州立公园": "🏊",
  "Tallman Mountain 州立公园": "⛰️",
  "Nyack Beach 州立公园": "🏖️",
  "Hook Mountain 州立公园": "🪝",
  "Hudson Highlands 州立公园": "🏞️",
  "Storm King 州立公园": "🌩️",
  "Schunnemunk 州立公园": "🧗",
  "Ringwood 州立公园": "💍",
  "自由州立公园 Liberty State Park": "🗽",
  "Bethpage 州立公园": "⛳",
  "Belmont Lake 州立公园": "🦢",
  "Valley Stream 州立公园": "🏊‍♀️",
  "Hempstead Lake 州立公园": "🎠",
  "Wildwood 州立公园": "🦉",
  "Orient Beach 州立公园": "🐚",
  "Hither Hills 州立公园": "🏕️",
  "Montauk Point 州立公园": "🗼",
  "Clay Pit Ponds 州立公园": "🐸",
  "Gantry Plaza 州立公园": "🏗️",
  "Riverbank 州立公园": "🏃‍♂️",
  "Fahnestock 州立公园": "🍂",
  "琼斯海滩 Jones Beach": "🏖️",
  罗伯特·摩西州立公园沙滩: "🌊",
  洛克威海滩: "🏄",
  布莱顿海滩: "🇷🇺",
  "果园海滩 Orchard Beach": "🍎",
  "长滩 Long Beach": "🌴",
  "火岛 Fire Island": "🦌",
  "蒙托克角燈塔 Montauk Point Lighthouse Museum": "🗼",
  "Gilgo 海滩（越野沙滩）": "🚙",
  "Cedar 海滩（越野沙滩）": "🌲",
  "Smith Point 县公园（越野沙滩）": "🏕️",
  "Ditch Plains Beach": "🏄‍♂️",
  "Shadmoor State Park Beach": "🌾",
  "Edward Vincent Ecker, Sr. County Park": "⛱️",
  "🎣 Canarsie Pier 钓鱼码头": "🎣",
  "🎣 69街钓鱼码头": "🌉",
  "🎣 Sheepshead Bay 钓鱼船": "⛵",
  "🎣 Captree State Park 钓鱼": "🐟",
  // 烧烤公园：每个公园一个不同的烧烤图标，不再全是同一块肉
  "展望公园 Prospect Park（烧烤区）": "🍖",
  "法拉盛草原可乐娜公园（烧烤）": "🍗",
  "Cunningham Park（烧烤）": "🥩",
  "Alley Pond Park（烧烤）": "🍢",
  "Forest Park 森林公园（烧烤）": "🌭",
  "Pelham Bay Park（烧烤）": "🍔",
  "Van Cortlandt Park（烧烤）": "🥓",
  "Crotona Park（烧烤）": "🍤",
  "Marine Park（烧烤）": "🦐",
  "Canarsie Park（烧烤）": "🦞",
  "Highland Park（烧烤）": "🌽",
  "Inwood Hill Park（烧烤）": "🍄",
  "Clove Lakes Park（烧烤）": "🍆",
  "Wolfe's Pond Park（烧烤）": "🦑",
  "Sunken Meadow 州立公园（烧烤）": "🍍",
  "Heckscher 州立公园（烧烤）": "🍉",
  "Belmont Lake 州立公园（烧烤）": "🐟",
  "Bethpage 州立公园（烧烤）": "🥔",
  "Jones Beach 州立公园（烧烤）": "🦪",
  "Robert Moses 州立公园（烧烤）": "🐙",
  "Valley Stream 州立公园（烧烤）": "🧅",
  "Hempstead Lake 州立公园（烧烤）": "🫑",
  "Eisenhower Park（烧烤）": "🍠",
  "Cantiague Park（烧烤）": "🧄",
  "Cedar Creek Park（烧烤）": "🧀",
  "Christopher Morley Park（烧烤）": "🍳",
  "Wantagh Park（烧烤）": "🥖",
  "Nickerson Beach Park（烧烤）": "🍺",
  "Wildwood 州立公园（烧烤）": "🪵",
  "Hither Hills 州立公园（烧烤）": "🔥",
  "Blydenburgh County Park（烧烤）": "🧂",
  "Southaven County Park（烧烤）": "🥤",
  "Smith Point County Park（烧烤）": "🧊",
  "Indian Island County Park（烧烤）": "🥗",
  "Cedar Beach（烧烤）": "🍋",
  "Crab Meadow Beach（烧烤）": "🦀",
  // 韩国 Spa：每家店自己的图标（楼顶泳池 / King / 城堡 / Island / 纽约 / 韩国城 / 按摩）
  "♨️ SoJo Spa Club": "🏊",
  "♨️ King Spa & Sauna": "👑",
  "♨️ Spa Castle": "🏰",
  "♨️ Island Spa & Sauna": "🏝️",
  "♨️ New York Spa & Sauna": "🗽",
  "♨️ The SPA Club": "🇰🇷",
  "♨️ Juvenex Spa": "💆",
  // 购物：每个商场/购物街自己的图标
  "第五大道 Fifth Avenue": "👠",
  "SoHo 逛街区": "👕",
  "梅西百货 Herald Square": "⭐",
  "Hudson Yards 商场": "🛍️",
  "Brookfield Place": "🌴",
  "世贸中心 Oculus 商场": "🕊️",
  "哥伦布圆环商场": "🛒",
  "麦迪逊大道 Madison Ave": "👜",
  "钻石街 Diamond District": "💎",
  "韩国城 Koreatown": "💄",
  "坚尼街 Canal Street": "🎁",
  "Tangram 商场": "🧩",
  "SkyView Center 商场": "🎯",
  "Queens Center 商场": "👸",
  "Roosevelt Field 商场": "🏬",
  "Americana Manhasset": "👗",
  "Woodbury 奥特莱斯": "🏷️",
  "Empire Outlets": "👟",
  "Kings Plaza 商场": "👑",
  "Atlantic Terminal 商场": "🏀",
  "富尔顿街 Fulton Street": "👖",
  "威廉斯堡 Bedford Ave": "🧥",
  "🧺 Brooklyn Flea 跳蚤市场": "🪑",
  "🧺 Chelsea Flea 跳蚤市场": "🏺",
  "🧺 Grand Bazaar 跳蚤市场": "🖼️",
  "🧺 Artists & Fleas 威廉斯堡": "🎨",
  "🧺 Artists & Fleas 切尔西": "🧵",
  "🧺 Ludlow Flea 跳蚤市场": "🕶️",
  "🧺 BQ Flea 跳蚤市场": "📻",
  // 游行活动：每个活动自己的图标
  "时代广场跨年倒数": "🪩",
  "梅西感恩节大游行": "🦃",
  "圣帕特里克节游行": "☘️",
  "老唐人街农历新年游行": "🐉",
  "万圣节大游行": "🎃",
  "洛克菲勒圣诞树点灯": "🎄",
  "纽约马拉松": "🏃",
  "餐馆周 Restaurant Week": "🍴",
  "康尼岛美人鱼游行": "🧜‍♀️",
  "美国网球公开赛": "🎾",
  "复活节花帽游行": "👒",
  "希腊独立日游行": "🇬🇷",
  "日本日游行 Japan Day": "🇯🇵",
  "五区自行车骑行": "🚴",
  "海军周 Fleet Week": "⚓",
  "波多黎各日大游行": "🇵🇷",
  "骄傲大游行 Pride March": "🏳️‍🌈",
  "博物馆一英里节": "🏛️",
  "夏至时报广场瑜伽": "🧘",
  "独立日烟花": "🎆",
  "皇后区夜市 Queens Night Market": "🏮",
  "端午龙舟节": "🐲",
  "多米尼加日游行": "🇩🇴",
  "印度日游行": "🇮🇳",
  "夏日街道 Summer Streets": "🚶",
  "西印度群岛嘉年华游行": "🪶",
  "圣热纳罗节 San Gennaro": "🌭",
  "德国日游行 Steuben Parade": "🇩🇪",
  "9/11 纪念灯光": "🕯️",
  "哥伦布日游行": "⛵",
  "韩国日游行": "🇰🇷",
  "退伍军人节游行": "🎖️",
  "感恩节气球充气": "🎈",
  "布莱恩特公园冬日集市": "⛸️",
  "联合广场假日集市": "🎁",
  "圣诞老人大狂欢 SantaCon": "🎅",
  "康尼岛北极熊冬泳": "🐻‍❄️",
  "法拉盛农历新年游行": "🦁",
  "八大道农历新年游行": "🧨",
  "纽约半程马拉松": "🏃‍♀️",
  "樱花节 Sakura Matsuri": "🌸",
  // 纽约周边活动：每个活动自己的图标
  "🎈 新泽西热气球节": "🎈",
  "🎈 Warren County 农场博览会热气球": "🎪",
  "🎈 宾州 Chester County 热气球节": "🐴",
  "🏮 放天灯 Night Lights": "🏮",
  "🚴 NYC Century 百英里骑行": "💯",
  "🚴 Escape New York 骑行": "🌉",
  // 农场：按每家主打的农产品/动物给图标（苹果、玉米、南瓜、草莓……）
  "🚜 Queens County Farm Museum": "🦙",
  "🚜 Stone Barns Center 农场": "🥬",
  "🚜 Fishkill Farms": "🍎",
  "🚜 Barton Orchards": "🍑",
  "🚜 Ochs Orchard": "⛰️",
  "🚜 Pennings Farm": "🍏",
  "🚜 Alstede Farms": "🍓",
  "🚜 Ort Farms": "🐄",
  "🚜 Wightman Farms": "🥧",
  "🚜 Battleview Orchards": "🍩",
  "🚜 White Post Farms": "🦒",
  "🚜 Schmitt's Family Farm": "🌽",
  "🚜 Harbes Family Farm": "🎃",
  "🚜 Lewin Farms": "🍅",
  "🚜 Silverman's Farm": "🐐",
  "🚜 Lyman Orchards": "🍐",
  // 交通：地铁/公交/巴士/缆车/轮渡各用各的，三个机场各一个
  "曼哈顿渡轮 · Staten Island渡轮": "⛴️",
  "纽约地铁 Subway": "🚇",
  "纽约公交 Bus": "🚌",
  "宾州车站 Penn Station": "🚆",
  "港务局巴士总站": "🚍",
  "旅游观光巴士": "🎫",
  "罗斯福岛缆车": "🚠",
  "肯尼迪机场 JFK": "✈️",
  "拉瓜迪亚机场 LGA": "🛬",
  "纽瓦克机场 EWR": "🛫",
  // 滑雪场：每个雪场自己的图标（按名字/特点：骆驼、雷、蓝山、猎人……）
  "🎿 Big SNOW 室内滑雪": "❄️",
  "🎿 Campgaw Mountain": "🏕️",
  "🎿 Mountain Creek": "🌊",
  "🎿 Mount Peter": "🎿",
  "🎿 Thunder Ridge": "⚡",
  "🎿 Holiday Mountain": "🎉",
  "🎿 Camelback Mountain": "🐫",
  "🎿 Shawnee Mountain": "🪶",
  "🎿 Blue Mountain": "💙",
  "🎿 Jack Frost / Big Boulder": "🥶",
  "🎿 Montage Mountain": "🎬",
  "🎿 Elk Mountain": "🦌",
  "🎿 Hunter Mountain": "🏹",
  "🎿 Windham Mountain": "🌬️",
  "🎿 Belleayre Mountain": "🏔️",
  "🎿 Plattekill Mountain": "🌨️",
  "🎿 Catamount Mountain": "🐱",
  "🎿 Ski Butternut": "🧈",
  "🎿 Mohawk Mountain": "🪓",
  "🎿 Ski Sundown": "🌇",
  "🎿 Mount Southington": "🧭",
  "🎿 Powder Ridge": "🏂",
  "🎿 Mount Snow": "⛄",
  "🎿 Stratton Mountain": "🏘️",
  "🎿 Okemo Mountain": "🌲",
  "🎿 Killington Resort": "👑",
  "🎿 Gore Mountain": "🐻",
  "🎿 Whiteface Mountain": "🏅",
  // 攀岩馆：每家馆自己的图标
  "🧗 Movement LIC": "🏙️",
  "🧗 VITAL Brooklyn": "🌇",
  "🧗 Movement Gowanus": "3️⃣",
  "🧗 Central Rock Gym Manhattan": "🪨",
  "🧗 Brooklyn Boulders Queensbridge": "🌉",
  "🧗 MetroRock Bushwick": "🚇",
  "🧗 Bouldering Project Brooklyn": "🛠️",
  "🧗 Movement Harlem": "🎷",
  "🧗 VITAL Lower East Side": "🌙",
  "🧗 VITAL Upper East": "🌅",
  "🧗 VITAL West Harlem": "💓",
  "🧗 Central Rock Gym Chelsea": "🎨",
  "🧗 GP81": "🏁",
  "🧗 HAPIK Industry City": "🌈",
  // 羽毛球馆：每家馆自己的图标
  "🏸 纽约羽毛球中心（法拉盛）": "🏮",
  "🏸 Sunset Park 羽毛球中心": "🌇",
  "🏸 Brooklyn Badminton Center": "✨",
  "🏸 Kotofit 法拉盛": "📹",
  "🏸 Tiger Badminton": "🐯",
  "🏸 曼哈顿羽毛球俱乐部（18街）": "🏫",
  "🏸 曼哈顿羽毛球俱乐部（上东76街）": "🌳",
  "🏸 Brooklyn Badminton": "🚇",
  "🏸 International Badminton Center（艾迪森）": "🌐",
  "🏸 Jersey City 羽毛球俱乐部": "🗽",
  "🏸 Long Island Badminton Center（长岛）": "🏸",
  "🏸 Long Island Sports Center（长岛 Roslyn）": "🏅",
  "🏸 Chelsea Piers 羽毛球（Stamford）": "⚓",
  "🏸 Racquet Club of Stamford 羽毛球": "🤝",
  "🏸 Stamford YMCA 羽毛球": "💪",
  "🏸 Bensonhurst Dragon 羽毛球俱乐部（布鲁克林）": "🐲",
  // 钓鱼补全：每个钓鱼点自己的图标
  "🎣 Jones Beach 钓鱼码头": "🐠",
  "🎣 Point Lookout 钓鱼船 Super Hawk": "🦈",
  "🎣 City Island 钓鱼船 Island Current": "🦀",
  "🎣 Breezy Point / Fort Tilden 岸钓": "🦐",
  "🎣 Inwood Hill / Dyckman 码头钓鱼": "🐙",
  "🎣 中央公园 Harlem Meer 钓鱼": "🪱",
  "🎣 展望公园湖钓鱼": "🎏",
  "🎣 Kensico 水库钓鱼": "🐡",
  // 露营：每个营地自己的图标
  "🏕️ Battle Row 营地": "⛺",
  "🏕️ Smith Point 县公园营地": "🏖️",
  "🏕️ Wildwood 州立公园营地": "🌅",
  "🏕️ Indian Island 县公园营地": "🦚",
  "🏕️ Cedar Point 县公园营地": "🌲",
  "🏕️ Hither Hills 州立公园营地": "🌊",
  "🏕️ Beaver Pond 营地（哈里曼）": "🦫",
  "🏕️ Kenneth L. Wilson 营地": "🛶",
  "🏕️ Woodland Valley 营地": "🏞️",
  "🏕️ North-South Lake 营地": "💧",
  "🏕️ Cheesequake 州立公园营地": "🧀",
  "🏕️ Worthington 州立森林营地": "🎣",
  "🏕️ Stokes 州立森林营地": "🦌",
  "🏕️ Dingmans 营地": "🔥",
  "🏕️ Promised Land 州立公园营地": "🌌",
  "🏕️ Hickory Run 州立公园营地": "🪨",
  // 经典路线：每条路线自己的图标
  "⛰️ Breakneck Ridge 断脖子环线": "🧗",
  "⛰️ Anthony's Nose": "👃",
  "⛰️ 熊山 Major Welch 环线": "🐻",
  "⛰️ Giant Stairs 巨石阵（Palisades）": "🪜",
  "⛰️ Schunnemunk 徒步环线": "🪨",
  "⛰️ 州立斯特林湖环线徒步": "🏞️",
  "⛰️ 丛林密溪环线徒步": "🌿",
  "⛰️ Mohonk Preserve Coxing Trailhead 路线": "💧",
  "⛰️ 康州鹅卵石环线": "🪨",
  "⛰️ 蓝湖环线": "💙",
  "⛰️ 七星湖东南环线拼车表": "⭐",
  "⛰️ 七星中部大环线": "🌟",
  "⛰️ 七星湖红色草甸环线": "🌾",
  "⛰️ 滨州最美瀑布群看枫叶": "🍁",
  "⛰️ 特拉华瀑布群环线徒步-后半段": "🌊",
  "⛰️ NJ日出岩AT环线徒步": "🌅",
  "⛰️ 水门溪环线徒步+泡水": "💦",
  "⛰️ 谷溯溪探险徒步": "🌊",
  "⛰️ 最难魔鬼谷第二环Twin Mountain and Iadain Head Mountain": "😈",
  "⛰️ 杰纳西大峡谷赏枫叶": "🍁",
  "⛰️ 灯塔观景台环线徒步": "🗼",
  "⛰️ 熊山西北大环线拉练": "🐻",
  "⛰️ Hawk老鹰涧-石头河环线": "🦅",
  "⛰️ Kaaterskill Falls 瀑布线": "💦",
  "⛰️ Sam's Point 冰洞环线": "🧊",
  "⛰️ Lemon Squeezer 柠檬挤环线": "🍋",
  "⛰️ Storm King 山环线": "👑",
  "⛰️ Mount Tammany 环线": "🦅",
  "⛰️ Gertrude's Nose 悬崖环线": "🌄",
  "⛰️ Rosendale高架桥石灰窑环线": "🚂",
  "⛰️ 大蓝洞 Peekamoose Blue Hole": "🌀",
  "⛰️ 宾州最美瀑布群环线": "🌊",
  "⛰️ 长岛徒步海岸线 Fire Island": "🗼",
  "⛰️ 黑岩森林环湖徒步": "🪨",
  "⛰️ 天空之城看花环线": "🌸",
  "⛰️ 魔鬼谷双包胎A环线": "😈",
  "⛰️ NJ铜矿区看枫叶环线": "⛏️",
  "⛰️ 天鹅堡一线天看枫叶 Mohonk": "🦢",
  "⛰️ 牧羊小道看花环线": "🐑",
  "⛰️ 州立公园环十湖看枫叶": "🛶",
  "⛰️ 宾州3号瀑布环线+玩水": "🛟",
  "🌲 Fort Tryon Park": "🍃",
  "🌲 Staten Island Greenbelt": "🌿",
  "🌲 Ward Pound Ridge Reservation": "🌱",
  "🌲 Rockefeller State Park Preserve": "🪵",
  "🌲 Teatown Lake Reservation": "🌴",
  "🌲 Mianus River Gorge Preserve": "🎋",
  "🌲 Blue Mountain Reservation": "🍁",
  "🌲 Cranberry Lake Preserve": "🌰",
  "🌲 Sterling Forest State Park": "🫐",
  "🌲 Bear Mountain State Park": "🦊",
  "🌲 Storm King State Park": "🐿️",
  "🌲 Minnewaska State Park Preserve": "🦝",
  "🌲 Connetquot River State Park Preserve": "🐢",
  "🌲 Caleb Smith State Park Preserve": "🦋",
  "🌲 Ringwood State Park": "🐝",
  "🌲 Ramapo Mountain State Forest": "🌼",
  "🌲 Norvin Green State Forest": "🌻",
  "🌲 Wawayanda State Park": "🍄",
  "🌲 High Point State Park": "🪨",
  "🌲 Stokes State Forest": "🌄",
  "🌲 Worthington State Forest": "🌅",
  "🌲 Cheesequake State Park": "🏕️",
  "🌲 Eagle Rock Reservation": "🔥",
  "🌲 Watchung Reservation": "🪓",
  "🌲 Great Swamp National Wildlife Refuge": "🧭",
  "🌲 Pyramid Mountain Natural Historic Area": "🗺️",
  "🌲 Tourne County Park": "🎒",
  "🌲 Hacklebarney State Park": "🔭",
  "🌲 Allamuchy Mountain State Park": "🌌",
  "🌲 Kittatinny Valley State Park": "⭐",
  "🏕️ Wildwood State Park": "🌳",
  "🏕️ Nickerson Beach Campground": "🍃",
  "🏕️ Blydenburgh County Park": "🌿",
  "🏕️ Cathedral Pines County Park": "🍂",
  "🏕️ Southaven County Park": "🌱",
  "🏕️ Sears Bellows County Park": "🪵",
  "🏕️ Cupsogue Beach County Park": "🌴",
  "🏕️ Clarence Fahnestock State Park": "🎋",
  "🏕️ Taconic State Park – Copake Falls": "🍁",
  "🏕️ Taconic State Park – Rudd Pond": "🌰",
  "🏕️ Lake Taghkanic State Park": "🫐",
  "🏕️ Mills Norrie State Park": "🦉",
  "🏕️ Croton Point Park": "🦊",
  "🏕️ Ward Pound Ridge Reservation": "🐿️",
  "🏕️ Mongaup Pond Campground": "🦝",
  "🏕️ Little Pond Campground": "🐢",
  "🏕️ Bear Spring Mountain Campground": "🦋",
  "🏕️ Beaverkill Campground": "🐝",
  "🏕️ Devil's Tombstone Campground": "🌼",
  "🏕️ Cheesequake State Park": "🌻",
  "🏕️ Worthington State Forest": "🍄",
  "🏕️ Stokes State Forest": "⛰️",
  "🏕️ High Point State Park": "🌄",
  "🏕️ Wawayanda State Park": "🏕️",
  "🏕️ Jenny Jump State Forest": "🪓",
  "🏕️ Voorhees State Park": "🧭",
  "🏕️ Spruce Run Recreation Area": "🗺️",
  "🏕️ Round Valley Recreation Area": "🥾",
  "🏕️ Bass River State Forest": "🎒",
  "🏕️ Belleplain State Forest": "🔭",
  "🏕️ Parvin State Park": "⭐",
  "🏕️ Wharton State Forest (Atsion)": "🌙",
  "🏕️ Allaire State Park": "☀️",
  "🏕️ Brendan T. Byrne State Forest": "🌈",
  "🏕️ Stephens State Park": "🐚",
  "🏕️ Swartswood State Park": "🦀",
  "🏕️ Tobyhanna State Park": "🐟",
  "🏕️ Lackawanna State Park": "🦆",
  "🏕️ Frances Slocum State Park": "🦢",
  "🏕️ Ricketts Glen State Park": "🕊️",
  "🏕️ Worlds End State Park": "🦅",
  "🏕️ French Creek State Park": "🐻",
  "🏕️ Locust Lake State Park": "🐺",
  "🏕️ Dingmans Campground": "🦦",
  "🏕️ New York City North / Newburgh KOA Holiday": "🐸",
  "🏕️ Delaware Water Gap / Pocono Mountain KOA Holiday": "🦎",
  "🏕️ Allentown KOA Journey": "🐍",
  "🏕️ Honesdale / Pocono KOA Holiday": "🦇",
  "🏕️ Philadelphia South / Clarksboro KOA Holiday": "🦔",
  "🏕️ Philadelphia / West Chester KOA Holiday": "🐇",
  "🏕️ Jonestown / Hershey NE KOA Journey": "🦃",
  "🏕️ Catskill Mountains / Gilboa KOA Holiday": "🦩",
  "🥾 中央公园徒步环线": "🌳",
  "🥾 Caesars Bay 海湾步道": "🍃",
  "🥾 展望公园森林步道": "🌿",
  "🥾 森林公园林间步道": "🍂",
  "🥾 因伍德山森林步道": "🌱",
  "🥾 范科特兰公园步道": "🪵",
  "🥾 佩勒姆湾猎人岛步道": "🌴",
  "🥾 小巷池塘森林步道": "🎋",
  "🥾 法拉盛草原湖边步道": "🍁",
  "🥾 河滨公园河岸步道": "🌰",
  "🥾 特赖恩堡公园步道": "🫐",
  "🥾 吻公园湖边步道": "🦉",
  "🥾 银湖公园步道": "🦊",
  "🥾 丁香湖公园步道": "🐿️",
  "🥾 史泰登岛绿带步道": "🦝",
  "🥾 高线公园空中步道": "🚂",
  "哈里曼 Harriman State Park": "🦉",
  "🌲 Blydenburgh County Park": "🦫",
  "🥾 Father Capodanno 海滨步道": "🛟",
  "🥾 Verrazano Lookout 步道": "🔭",
  "🥾 Kissena Lake 环湖步道": "🦆",
  "🥾 Turtle Pond 步道": "🐢",
  "🥾 Alley Pond Park Trail": "🍃",
  "🥾 Hempstead Lake Fishing Pier": "🎣",
  // 徒步：每条步道自己的图标
  "🥾 Walkway Over the Hudson 空中步道": "🌉",
  "🥾 Old Croton Aqueduct 引水渠步道": "💧",
  "🥾 Rockefeller 庄园步道": "🦢",
  "🥾 Teatown Lake 湖边步道": "🌸",
  "🥾 Ward Pound Ridge 步道": "🌾",
  "🥾 Mianus River Gorge 峡谷步道": "🌲",
  "🥾 South Mountain 瀑布步道": "💦",
  "🥾 Eagle Rock 眺望步道": "🦅",
  "🥾 Palisades 河岸步道": "🏞️",
  "🥾 Nyack Beach 河边步道": "🌊",
};
function spotEmoji(sp: { name: string; kind: string }): string {
  return NY_SPOT_EMOJI[sp.name] ?? NY_KIND_ICON[sp.kind] ?? "📍";
}

// 显示名字时去掉名字前面自带的分类小图标（格子上面已经有大图标，不重复）；
// 米其林星星（⭐⭐⭐ Per Se）是评级不是图标，保留
function displaySpotName(name: string): string {
  if (name.startsWith("⭐")) return name;
  return name.replace(/^[^\p{L}\p{N}]+\s+/u, "");
}

// 预定营地直达各自营地：州立公园→ReserveAmerica 里这个公园，国家公园每个营地→Recreation.gov 搜这个营地，
// 国家森林/各州最高峰→Recreation.gov 这个地方的营地，世界最高峰→它的大本营位置（大本营跟向导团订）
function englishNameOf(sp: { name: string; en: string }): string {
  const latin = (t: string) =>
    (t.match(/[A-Za-z][A-Za-z'’.-]*(?: [A-Za-z][A-Za-z'’.-]*)*/g) ?? [])
      .map((x) => x.trim()).filter((x) => x.length > 2)
      .sort((a, b) => b.length - a.length)[0] ?? "";
  return latin(sp.name) || latin(sp.en);
}
function reserveAmericaUrl(term: string): string {
  return `https://www.reserveamerica.com/explore/search-results?searchTerm=${encodeURIComponent(term)}`;
}
function recreationGovUrl(query: string, lat?: number, lng?: number): string {
  const near = lat !== undefined && lng !== undefined ? `&lat=${lat}&lng=${lng}&radius=50` : "";
  return `https://www.recreation.gov/search?q=${encodeURIComponent(query)}&inventory_type=camping${near}`;
}
function airbnbUrl(sp: NySpot): string {
  const place = englishNameOf(sp) || displaySpotName(sp.name);
  return `https://www.airbnb.com/s/${encodeURIComponent(place)}/homes?query=${encodeURIComponent(place)}`;
}
function campBooking(sp: NySpot): { url: string; label: string; note: string } | null {
  const en = englishNameOf(sp);
  if (sp.kind === "州立公园") {
    const term = en && !/state park/i.test(en) ? `${en} State Park` : en || displaySpotName(sp.name);
    return { url: reserveAmericaUrl(term), label: "🏕️ 去 ReserveAmerica 预订这个公园的营地",
      note: "点开是 ReserveAmerica 里这个公园的营地预订页（按公园名直达搜索结果），选日期订位；没营地或先到先得的公园，页面里会写明。" };
  }
  if (sp.kind === "国家森林") {
    return { url: recreationGovUrl(`${en} National Forest campground`, sp.lat, sp.lng),
      label: "🏕️ 去 Recreation.gov 预订这个国家森林的营地",
      note: "点开是这个国家森林的营地列表，选营地和日期预订。" };
  }
  if (sp.kind === "各州最高峰") {
    return { url: recreationGovUrl(`${en} campground`, sp.lat, sp.lng),
      label: "🏕️ 预定营地（Recreation.gov 山下营地）",
      note: "山上高山营地先到先扎不用订；山下正式营地在这里订，点开是这座山附近的营地。" };
  }
  if (sp.kind === "世界最高峰") {
    return { url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${en} Base Camp`)}`,
      label: "🏕️ 看这座山的大本营位置",
      note: "世界最高峰的大本营和高山营地跟登山向导团一起订（许可+向导+营地打包），不能单独在网上订营位；点开看大本营在哪。" };
  }
  if (sp.kind === "国家公园") {
    return { url: recreationGovUrl(`${en || displaySpotName(sp.name)} campground`, sp.lat, sp.lng),
      label: "🏕️ 去 Recreation.gov 预订这个公园的营地",
      note: "点开是这个公园的营地列表，选营地和日期预订。" };
  }
  if (sp.kind === "露营") {
    const term = en || displaySpotName(sp.name);
    return { url: reserveAmericaUrl(term), label: "🏕️ 去 ReserveAmerica 预订这个营地",
      note: "点开是 ReserveAmerica 里这个营地的预订页（按营地名直达搜索结果），选日期订位。" };
  }
  return null;
}

// 本地自动切换：先按注册/资料城市，再按设备定位（落地哪个城市就切到哪个），也可手动选

// 交通详情：地铁路线、宾州车站各方向路线、三个机场各航站楼航班（2026-12-23 核对）

// 餐厅评价：每家餐厅下面打几个星 + 写评价文字
// 攻略标题去掉后面的英文：大蓝洞溯溪徒步探险 Peekamoose Blue Hole -> 大蓝洞溯溪徒步探险
function guideDisplayTitle(title: string): string {
  const t = title.replace(/\s*[(（][A-Za-z][^)）]*[)）]\s*$/, "").trim();
  const m = t.match(/^(.*[\u4e00-\u9fff])\s+[A-Za-z][A-Za-z0-9 .,'&()/-]*$/);
  return m?.[1] ? m[1].trim() : t;
}


// 定位蓝点带方向阴影：蓝点 + 朝向的扇形阴影（heading 是朝向角度，0=北）
function blueDotMarker(heading: number | null, label?: string): string {
  const deg = heading ?? 0;
  const cone = `<svg width="110" height="110" viewBox="0 0 110 110" style="position:absolute;left:0;top:0;transform:rotate(${deg}deg)" aria-hidden>`
    + `<defs><radialGradient id="hdg" cx="50%" cy="50%" r="50%">`
    + `<stop offset="0%" stop-color="rgba(25,113,194,.55)"/>`
    + `<stop offset="70%" stop-color="rgba(25,113,194,.28)"/>`
    + `<stop offset="100%" stop-color="rgba(25,113,194,0)"/>`
    + `</radialGradient></defs>`
    + `<path d="M55 55 L30 6 A54 54 0 0 1 80 6 Z" fill="url(#hdg)"/></svg>`;
  return `<div style="position:relative;width:110px;height:110px">`
    + cone
    + `<div style="position:absolute;left:50%;top:50%;width:24px;height:24px;transform:translate(-50%,-50%);border-radius:50%;background:#1971c2;border:3.5px solid #fff;box-shadow:0 3px 12px rgba(25,113,194,.55)"></div>`
    + (label
      ? `<div style="position:absolute;left:50%;top:calc(50% + 16px);transform:translateX(-50%);padding:1px 9px;border-radius:999px;background:#1971c2;color:#fff;font-size:13px;font-weight:900;box-shadow:0 3px 10px rgba(0,0,0,.35);white-space:nowrap">${label}</div>`
      : "")
    + `</div>`;
}

// 路线数据解析：距离（迈）、爬升（ft）、预计时间、难度
function parseRangeMid(text: string | undefined): number | null {
  if (!text) return null;
  const nums = (text.match(/\d+(?:\.\d+)?/g) ?? []).map(Number).filter((n) => n > 0);
  if (!nums.length) return null;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}
function guideMiles(g: RouteGuide): number | null {
  const mid = parseRangeMid(g.routeLength);
  if (mid === null) return null;
  return /公里|km/i.test(g.routeLength ?? "") ? mid * 0.621371 : mid;
}
function guideGainFt(g: RouteGuide): number | null {
  const mid = parseRangeMid(g.elevation);
  if (mid === null) return null;
  return /米|m(?!i)/i.test(g.elevation ?? "") && !/ft/i.test(g.elevation ?? "")
    ? Math.round(mid * 3.28084) : Math.round(mid);
}
function guideEstTime(g: RouteGuide): string | null {
  const mi = guideMiles(g);
  if (mi === null) return null;
  const gain = guideGainFt(g) ?? 0;
  const hours = mi / 2.5 + gain / 2000;
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  return h > 0 ? `预计 ${h}小时${m > 0 ? `${m}分` : ""}` : `预计 ${Math.max(m, 5)}分钟`;
}
export function guideDifficulty(g: RouteGuide): { label: string; color: string } | null {
  if (!g.level) return null;
  const label = g.level.split("/")[0]?.trim() ?? g.level;
  const color = /难|探险|挑战/.test(g.level) ? "#e03131"
    : /中/.test(g.level) ? "#f08c00" : "#2f9e44";
  return { label, color };
}
function guideIsLoop(g: RouteGuide): boolean {
  return /环线|环路|loop/i.test(`${g.title} ${g.spots ?? ""}`);
}

// 海拔图：按攻略的距离和爬升画的示意曲线（环线回到起点高度）
function ElevationProfile({ guide }: { guide: RouteGuide }) {
  const mi = guideMiles(guide);
  const gain = guideGainFt(guide);
  if (mi === null || gain === null || gain <= 0) return null;
  const loop = guideIsLoop(guide);
  const seed = [...guide.key].reduce((a, c) => a + c.charCodeAt(0), 0);
  const pts: [number, number][] = [];
  const N = 48;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const base = loop ? Math.sin(Math.PI * t) : Math.min(1, t * 1.6) * (1 - 0.35 * Math.max(0, t - 0.7) / 0.3);
    const wiggle = 0.16 * Math.sin(t * 9 + seed) + 0.1 * Math.sin(t * 17 + seed * 2);
    const y = Math.max(0, Math.min(1.08, base * (0.88 + wiggle)));
    pts.push([t * 320, 84 - y * 68]);
  }
  const line = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const fmtMi = (v: number) => `${v % 1 === 0 ? v.toFixed(0) : v.toFixed(1)} 迈`;
  return (
    <figure className="mt-3" aria-label={`海拔图：全长 ${fmtMi(mi)}，爬升约 ${gain} ft`}>
      <svg viewBox="0 0 320 96" className="w-full" role="img" aria-hidden>
        <polygon points={`0,88 ${line} 320,88`} fill="rgba(47,158,68,.16)" />
        <polyline points={line} fill="none" stroke="var(--text)" strokeWidth="2"
          strokeLinejoin="round" strokeLinecap="round" />
        <line x1="0" y1="88" x2="320" y2="88" stroke="var(--border)" strokeWidth="1.5" />
      </svg>
      <figcaption className="mt-0.5 flex items-baseline justify-between text-xs font-bold text-[var(--dim)]">
        <span>0 迈</span>
        <span>海拔示意 · 爬升约 {gain} ft</span>
        <span>{fmtMi(mi / 2)}</span>
        <span>{fmtMi(mi)}</span>
      </figcaption>
    </figure>
  );
}

function dotMarker(color: string, selected: boolean): string {
  const size = selected ? 16 : 11;
  return `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${color};border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4)"></div>`;
}
function recreationNearbyUrl(lat: number, lng: number): string {
  return `https://www.recreation.gov/search?inventory_type=camping&lat=${lat}&lng=${lng}&radius=50`;
}
function koaSearchUrl(place: string): string {
  return `https://koa.com/campgrounds/?txtLocation=${encodeURIComponent(place)}`;
}
function CampBooking({ spot, lines }: { spot: NySpot; lines?: string[] }) {
  const [open, setOpen] = useState(false);
  const place = englishNameOf(spot) || displaySpotName(spot.name);
  const links = [
    { label: "🏕️ Recreation.gov（附近营地）", url: recreationNearbyUrl(spot.lat, spot.lng) },
    { label: "🏕️ ReserveAmerica（州立公园营地）", url: reserveAmericaUrl(place) },
    { label: "🏕️ KOA（连锁营地）", url: koaSearchUrl(place) },
  ];
  return (
    <div className="mt-4">
      {lines?.map((line) => (
        <p key={line} className="mb-1.5 text-sm font-semibold text-[var(--dim)]">{line}</p>
      ))}
      <button type="button" aria-expanded={open} aria-label={`预订 ${displaySpotName(spot.name)} 附近的营地`}
        onClick={() => setOpen((v) => !v)}
        className="w-full rounded-full py-3 text-center font-black text-white shadow"
        style={{ background: "#2b8a3e" }}>
        🏕️ 预订营地 {open ? "▲" : "▼"}
      </button>
      {open && (
        <div className="mt-2 space-y-2">
          {links.map((l) => (
            <a key={l.label} href={l.url} target="_blank" rel="noreferrer"
              aria-label={`${l.label} ${displaySpotName(spot.name)}`}
              className="block rounded-full bg-[var(--bg)] py-2.5 text-center text-sm font-black text-[var(--text)] shadow-sm"
              style={{ border: "1.5px solid var(--border)" }}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------- 我的 ----------

// 赞：像抖音点赞那样的大红心，旁边显示赞的数量

const PARK_CAMPS: Record<string, [string, string, string][]> = {
  "黄石": [["Madison Campground", "Madison Junction, Yellowstone NP, WY 82190", "Recreation.gov 预订"], ["Grant Village Campground", "Grant Village, Yellowstone Lake, WY 82190", "Yellowstone National Park Lodges 预订"], ["Bridge Bay Campground", "Bridge Bay, Yellowstone Lake, WY 82190", "Recreation.gov 预订"], ["Canyon Campground", "Canyon Village, Yellowstone NP, WY 82190", "Yellowstone National Park Lodges 预订"], ["Fishing Bridge RV Park", "Fishing Bridge, Yellowstone Lake, WY 82190", "Yellowstone National Park Lodges 预订（RV全接驳）"], ["Mammoth Campground", "Mammoth Hot Springs, WY 82190", "Recreation.gov 预订"]],
  "大峡谷": [["Mather Campground", "Grand Canyon Village, South Rim, AZ 86023", "Recreation.gov 预订"], ["Trailer Village RV Park", "Grand Canyon Village, South Rim, AZ 86023", "预订（RV全接驳）"], ["Desert View Campground", "Desert View, East Rim, AZ 86023", "Recreation.gov 预订"], ["North Rim Campground", "North Rim, AZ 86052", "Recreation.gov 预订"]],
  "优胜美地": [["Upper Pines Campground", "Yosemite Valley, CA 95389", "Recreation.gov 预订"], ["Lower Pines Campground", "Yosemite Valley, CA 95389", "Recreation.gov 预订"], ["North Pines Campground", "Yosemite Valley, CA 95389", "Recreation.gov 预订"], ["Camp 4", "Yosemite Valley, CA 95389", "Recreation.gov 抽签"], ["Wawona Campground", "Wawona, CA 95389", "Recreation.gov 预订"], ["Tuolumne Meadows Campground", "Tioga Rd, Tuolumne Meadows, CA 95389", "Recreation.gov 预订"]],
  "锡安": [["Watchman Campground", "Springdale, UT 84767（南门内）", "Recreation.gov 预订"], ["South Campground", "Springdale, UT 84767", "Recreation.gov 预订"], ["Lava Point Campground", "Kolob Terrace Rd, Virgin, UT", "先到先得"]],
  "大提顿": [["Jenny Lake Campground", "Jenny Lake, Moose, WY 83012", "Recreation.gov 预订（只帐篷）"], ["Colter Bay Campground", "Colter Bay Village, WY 83013", "Recreation.gov 预订"], ["Signal Mountain Campground", "Signal Mountain, WY 83013", "Recreation.gov 预订"], ["Gros Ventre Campground", "Gros Ventre Rd, Jackson, WY 83001", "Recreation.gov 预订"]],
  "冰川": [["Apgar Campground", "Apgar Village, West Glacier, MT 59936", "Recreation.gov 预订"], ["Many Glacier Campground", "Many Glacier, Babb, MT 59411", "Recreation.gov 预订"], ["St. Mary Campground", "St. Mary, MT 59417", "Recreation.gov 预订"], ["Two Medicine Campground", "Two Medicine, East Glacier, MT 59434", "先到先得"]],
  "落基山": [["Moraine Park Campground", "Estes Park, CO 80517", "Recreation.gov 预订"], ["Glacier Basin Campground", "Bear Lake Rd, Estes Park, CO 80517", "Recreation.gov 预订"], ["Aspenglen Campground", "Fall River Rd, Estes Park, CO 80517", "Recreation.gov 预订"], ["Timber Creek Campground", "Grand Lake, CO 80447", "Recreation.gov 预订"]],
  "拱门": [["Devils Garden Campground", "Devils Garden, Moab, UT 84532", "Recreation.gov 预订"]],
  "布莱斯峡谷": [["North Campground", "Bryce Canyon NP, UT 84764", "Recreation.gov 预订"], ["Sunset Campground", "Bryce Canyon NP, UT 84764", "先到先得/部分预订"]],
  "约书亚树": [["Jumbo Rocks Campground", "Park Blvd, Joshua Tree NP, CA 92252", "Recreation.gov 预订"], ["Black Rock Campground", "Yucca Valley, CA 92284", "Recreation.gov 预订"], ["Hidden Valley Campground", "Park Blvd, Joshua Tree NP, CA", "先到先得"], ["Indian Cove Campground", "Twentynine Palms, CA 92277", "Recreation.gov 预订"]],
  "死亡谷": [["Furnace Creek Campground", "Furnace Creek, CA 92328", "Recreation.gov 预订"], ["Mesquite Spring Campground", "Scotty's Castle Rd, CA 92328", "先到先得"], ["Stovepipe Wells Campground", "Stovepipe Wells, CA 92328", "先到先得"]],
  "红杉": [["Lodgepole Campground", "Generals Hwy, Sequoia NP, CA 93262", "Recreation.gov 预订"], ["Dorst Creek Campground", "Generals Hwy, Sequoia NP, CA", "Recreation.gov 预订"], ["Potwisha Campground", "Ash Mountain, Three Rivers, CA 93271", "Recreation.gov 预订"]],
  "国王峡谷": [["Azalea Campground", "Grant Grove, Kings Canyon NP, CA 93633", "先到先得"], ["Cedar Grove Campgrounds", "Cedar Grove, Kings Canyon NP, CA", "Recreation.gov 预订"]],
  "奥林匹克": [["Kalaloch Campground", "Kalaloch, Forks, WA 98331", "Recreation.gov 预订"], ["Hoh Rain Forest Campground", "Hoh River Rd, Forks, WA 98331", "Recreation.gov 预订"], ["Sol Duc Campground", "Sol Duc Hot Springs Rd, Port Angeles, WA 98363", "Recreation.gov 预订"], ["Heart O' the Hills Campground", "Hurricane Ridge Rd, Port Angeles, WA", "先到先得"]],
  "雷尼尔山": [["Cougar Rock Campground", "Paradise Rd, Ashford, WA 98304", "Recreation.gov 预订"], ["Ohanapecosh Campground", "Stevens Canyon Rd, Packwood, WA 98361", "Recreation.gov 预订"], ["White River Campground", "Sunrise Rd, Enumclaw, WA 98022", "先到先得"]],
  "大雾山": [["Elkmont Campground", "Elkmont Rd, Gatlinburg, TN 37738", "Recreation.gov 预订"], ["Cades Cove Campground", "Cades Cove, Townsend, TN 37882", "Recreation.gov 预订"], ["Smokemont Campground", "Newfound Gap Rd, Cherokee, NC 28719", "Recreation.gov 预订"]],
  "阿卡迪亚": [["Blackwoods Campground", "Bar Harbor, ME 04609", "Recreation.gov 预订"], ["Seawall Campground", "Southwest Harbor, ME 04679", "Recreation.gov 预订"], ["Schoodic Woods Campground", "Winter Harbor, ME 04693", "Recreation.gov 预订"]],
  "沼泽地": [["Long Pine Key Campground", "Main Park Rd, Homestead, FL 33034", "Recreation.gov 预订"], ["Flamingo Campground", "Flamingo, Everglades NP, FL 33034", "Recreation.gov 预订"]],
  "仙人掌": [["无园内营地", "Saguaro NP, Tucson, AZ 85743", "园内不能露营，住Tucson或周边州立公园营地ReserveAmerica预订"]],
  "峡谷地": [["Willow Flat Campground", "Island in the Sky, Moab, UT 84532", "先到先得"], ["Squaw Flat Campground", "Needles District, Monticello, UT 84535", "Recreation.gov 预订"]],
  "圆顶礁": [["Fruita Campground", "Fruita, Capitol Reef NP, UT 84775", "Recreation.gov 预订"]],
  "大沙丘": [["Piñon Flats Campground", "Mosca, CO 81146", "Recreation.gov 预订"]],
  "梅萨维德": [["Morefield Campground", "Mesa Verde NP, CO 81330", "预订（Aramark）"]],
  "火山口湖": [["Mazama Campground", "Crater Lake NP, OR 97604", "Recreation.gov 预订"], ["Lost Creek Campground", "Pinnacles Rd, Crater Lake NP, OR", "先到先得（只帐篷）"]],
  "北瀑布": [["Colonial Creek Campground", "Diablo Lake, SR-20, WA 98283", "Recreation.gov 预订"], ["Newhalem Creek Campground", "Newhalem, SR-20, WA 98283", "Recreation.gov 预订"]],
  "红木": [["Elk Prairie Campground", "Prairie Creek, Orick, CA 95555", "ReserveAmerica 预订（加州州立公园系统）"], ["Jedediah Smith Campground", "Crescent City, CA 95531", "ReserveAmerica 预订"], ["Gold Bluffs Beach Campground", "Orick, CA 95555", "ReserveAmerica 预订"]],
  "海峡群岛": [["Scorpion Canyon Campground", "Santa Cruz Island, CA", "Recreation.gov 预订+船票"], ["Water Canyon Campground", "Santa Rosa Island, CA", "Recreation.gov 预订+船票"]],
  "德纳里": [["Riley Creek Campground", "Denali Park Rd Mile 0.25, AK 99755", "Recreation.gov 预订"], ["Savage River Campground", "Denali Park Rd Mile 13, AK", "Recreation.gov 预订"], ["Teklanika River Campground", "Denali Park Rd Mile 29, AK", "Recreation.gov 预订"], ["Wonder Lake Campground", "Denali Park Rd Mile 85, AK", "Recreation.gov 预订"]],
  "基奈峡湾": [["Exit Glacier Campground", "Exit Glacier Rd, Seward, AK 99664", "先到先得（只帐篷）"]],
  "夏威夷火山": [["Nāmakanipaio Campground", "Hawaii Volcanoes NP, HI 96718", "先到先得"], ["Kulanaokuaiki Campground", "Hilina Pali Rd, HI 96718", "先到先得"]],
  "哈雷阿卡拉": [["Hosmer Grove Campground", "Haleakalā Hwy, Kula, HI 96790", "先到先得"], ["Kīpahulu Campground", "Hana Hwy, Hana, HI 96713", "先到先得"]],
  "白沙": [["无园内营地", "White Sands NP, Alamogordo, NM 88310", "园内不能露营，住Alamogordo或Oliver Lee州立公园营地ReserveAmerica预订"]],
  "卡尔斯巴德洞窟": [["无园内营地", "Carlsbad Caverns NP, NM 88220", "住White's City或周边营地"]],
  "风洞": [["Elk Mountain Campground", "Wind Cave NP, Hot Springs, SD 57747", "先到先得"]],
  "恶地": [["Cedar Pass Campground", "Cedar Pass, Interior, SD 57750", "预订"], ["Sage Creek Campground", "Sage Creek Rim Rd, SD", "先到先得（免费）"]],
  "大本德": [["Chisos Basin Campground", "Chisos Basin, Big Bend NP, TX 79834", "Recreation.gov 预订"], ["Rio Grande Village Campground", "Rio Grande Village, TX 79834", "Recreation.gov 预订"], ["Cottonwood Campground", "Castolon, Big Bend NP, TX", "Recreation.gov 预订"]],
  "瓜达卢佩山": [["Pine Springs Campground", "Pine Springs, Salt Flat, TX 79847", "Recreation.gov 预订"], ["Dog Canyon Campground", "Dog Canyon, NM", "先到先得"]],
  "温泉": [["Gulpha Gorge Campground", "Gulpha Gorge Rd, Hot Springs, AR 71901", "Recreation.gov 预订"]],
  "猛犸洞": [["Mammoth Cave Campground", "Mammoth Cave NP, KY 42259", "Recreation.gov 预订"], ["Houchin Ferry Campground", "Houchin Ferry Rd, KY", "先到先得"]],
  "谢南多厄": [["Big Meadows Campground", "Skyline Drive Mile 51, VA 22835", "Recreation.gov 预订"], ["Loft Mountain Campground", "Skyline Drive Mile 79.5, VA", "Recreation.gov 预订"], ["Mathews Arm Campground", "Skyline Drive Mile 22.1, VA", "Recreation.gov 预订"], ["Lewis Mountain Campground", "Skyline Drive Mile 57.5, VA", "先到先得"]],
  "印第安纳沙丘": [["Dunewood Campground", "Beverly Shores, IN 46301", "Recreation.gov 预订"]],
  "皇家岛": [["Rock Harbor Campground", "Rock Harbor, Isle Royale NP, MI", "先到先得+渡轮"], ["Windigo Campground", "Washington Creek, Isle Royale NP, MI", "先到先得+渡轮"]],
  "航行者": [["湖边野营地", "Voyageurs NP, International Falls, MN 56649", "Recreation.gov 预订（划船到达）"]],
  "西奥多罗斯福": [["Cottonwood Campground", "South Unit, Medora, ND 58645", "Recreation.gov 预订"], ["Juniper Campground", "North Unit, Watford City, ND 58854", "先到先得"]],
  "化石森林": [["无园内营地", "Petrified Forest NP, AZ 86028", "住Holbrook或园外营地"]],
  "大盆地": [["Upper Lehman Creek Campground", "Baker, NV 89311", "Recreation.gov 预订"], ["Wheeler Peak Campground", "Wheeler Peak Scenic Dr, Baker, NV", "先到先得"]],
  "尖顶": [["Pinnacles Campground", "Paicines, CA 95043（东门）", "Recreation.gov 预订"]],
  "拉森火山": [["Manzanita Lake Campground", "Manzanita Lake, Lassen NP, CA 96063", "Recreation.gov 预订"], ["Summit Lake Campground", "Lassen Park Hwy, CA", "先到先得"]],
  "干龟岛": [["Garden Key Campground", "Garden Key, Dry Tortugas NP, FL", "先到先得+渡轮/水上飞机"]],
  "美属萨摩亚": [["无正式营地", "Pago Pago, American Samoa 96799", "住当地民宿"]],
  "维尔京群岛": [["Cinnamon Bay Campground", "Cinnamon Bay, St. John, USVI 00830", "预订"]],
  "比斯坎": [["Elliott Key Campground", "Elliott Key, Biscayne NP, FL", "先到先得+船"], ["Boca Chita Key Campground", "Boca Chita Key, FL", "先到先得+船"]],
  "黑峡谷": [["South Rim Campground", "South Rim Rd, Montrose, CO 81401", "Recreation.gov 预订"], ["North Rim Campground", "North Rim Rd, Crawford, CO", "先到先得"]],
  "康加里": [["Longleaf Campground", "Congaree NP, Hopkins, SC 29061", "Recreation.gov 预订"]],
  "凯霍加谷": [["无园内营地", "Cuyahoga Valley NP, Brecksville, OH 44141", "住周边州立公园营地ReserveAmerica预订"]],
  "北极之门": [["野外露营", "Gates of the Arctic NP, AK", "无营地无步道，飞机进山野营"]],
  "冰川湾": [["Bartlett Cove Campground", "Bartlett Cove, Gustavus, AK 99826", "先到先得（免费）"]],
  "卡特迈": [["Brooks Camp Campground", "Brooks Falls, Katmai NP, AK", "Recreation.gov 预订+飞机"]],
  "科伯克谷": [["野外露营", "Kobuk Valley NP, AK", "无营地，飞机进山野营"]],
  "克拉克湖": [["野外露营", "Lake Clark NP, Port Alsworth, AK 99653", "飞机进山野营/小木屋预订"]],
  "新河峡谷": [["Glade Creek Campground", "Glade Creek, Beckley, WV 25801", "先到先得（免费）"], ["Grandview Sandbar Campground", "New River, WV", "先到先得（免费）"]],
  "兰格尔圣伊利亚斯": [["Kendesnii Campground", "Nabesna Rd, AK", "先到先得（免费）"], ["野外露营", "Wrangell-St. Elias NP, AK", "飞机进山野营"]],
};

const NATIONAL_PARKS: { name: string; code: string; icon: string; spot: string; bg: string }[] = [
  { name: "黄石", code: "YELL", icon: "🌋", spot: "老忠实间歇泉", bg: "#fef9c3" },
  { name: "大峡谷", code: "GRCA", icon: "🏜️", spot: "大峡谷", bg: "#ffedd5" },
  { name: "优胜美地", code: "YOSE", icon: "🧗", spot: "酋长岩", bg: "#dcfce7" },
  { name: "锡安", code: "ZION", icon: "🪨", spot: "天使降临", bg: "#ffe4e6" },
  { name: "大提顿", code: "GRTE", icon: "🏔️", spot: "提顿山", bg: "#dbeafe" },
  { name: "冰川", code: "GLAC", icon: "🧊", spot: "冰川", bg: "#e0f2fe" },
  { name: "落基山", code: "ROMO", icon: "🦌", spot: "麋鹿", bg: "#dcfce7" },
  { name: "拱门", code: "ARCH", icon: "🌈", spot: "精致拱门", bg: "#ffedd5" },
  { name: "布莱斯峡谷", code: "BRCA", icon: "🗼", spot: "石林", bg: "#fce7f3" },
  { name: "约书亚树", code: "JOTR", icon: "🌵", spot: "约书亚树", bg: "#fef9c3" },
  { name: "死亡谷", code: "DEVA", icon: "☀️", spot: "恶水盆地", bg: "#ffedd5" },
  { name: "红杉", code: "SEKI", icon: "🌲", spot: "巨杉", bg: "#dcfce7" },
  { name: "奥林匹克", code: "OLYM", icon: "🌧️", spot: "雨林", bg: "#ccfbf1" },
  { name: "雷尼尔山", code: "MORA", icon: "🗻", spot: "雷尼尔雪山", bg: "#e0e7ff" },
  { name: "大雾山", code: "GRSM", icon: "🌫️", spot: "云雾山", bg: "#e0f2fe" },
  { name: "阿卡迪亚", code: "ACAD", icon: "🦞", spot: "缅因海岸龙虾", bg: "#ffe4e6" },
  { name: "沼泽地", code: "EVER", icon: "🐊", spot: "鳄鱼", bg: "#dcfce7" },
  { name: "仙人掌", code: "SAGU", icon: "🌼", spot: "巨人柱", bg: "#fef9c3" },
  { name: "峡谷地", code: "CANY", icon: "🏞️", spot: "梅萨拱门", bg: "#ffedd5" },
  { name: "圆顶礁", code: "CARE", icon: "🍎", spot: "果园", bg: "#ffe4e6" },
  { name: "大沙丘", code: "GRSA", icon: "⏳", spot: "沙丘", bg: "#fef9c3" },
  { name: "梅萨维德", code: "MEVE", icon: "🏺", spot: "悬崖宫殿", bg: "#ffedd5" },
  { name: "火山口湖", code: "CRLA", icon: "💙", spot: "火山口湖", bg: "#dbeafe" },
  { name: "北瀑布", code: "NOCA", icon: "❄️", spot: "雪峰", bg: "#e0f2fe" },
  { name: "红木", code: "REDW", icon: "🦕", spot: "红木林", bg: "#dcfce7" },
  { name: "海峡群岛", code: "CHIS", icon: "🦭", spot: "海狮", bg: "#ccfbf1" },
  { name: "德纳利", code: "DENA", icon: "🐻", spot: "灰熊", bg: "#e0e7ff" },
  { name: "基奈峡湾", code: "KEFJ", icon: "🐋", spot: "鲸鱼", bg: "#dbeafe" },
  { name: "夏威夷火山", code: "HAVO", icon: "🌺", spot: "基拉韦厄火山", bg: "#ffe4e6" },
  { name: "哈雷阿卡拉", code: "HALE", icon: "🌅", spot: "云海日出", bg: "#fef9c3" },
  { name: "白沙", code: "WHSA", icon: "🤍", spot: "白石膏沙丘", bg: "#f8fafc" },
  { name: "卡尔斯巴德洞窟", code: "CAVE", icon: "🦇", spot: "蝙蝠洞", bg: "#e0e7ff" },
  { name: "风洞", code: "WICA", icon: "🕳️", spot: "风洞", bg: "#f1f5f9" },
  { name: "恶地", code: "BADL", icon: "🦬", spot: "野牛", bg: "#ffedd5" },
  { name: "大本德", code: "BIBE", icon: "🌌", spot: "星空", bg: "#e0e7ff" },
  { name: "瓜达卢佩山", code: "GUMO", icon: "⛰️", spot: "德州最高峰", bg: "#dcfce7" },
  { name: "温泉", code: "HOSP", icon: "♨️", spot: "温泉浴场", bg: "#ccfbf1" },
  { name: "猛犸洞", code: "MACA", icon: "🦣", spot: "猛犸洞穴", bg: "#f1f5f9" },
  { name: "谢南多厄", code: "SHEN", icon: "🍂", spot: "天际线大道", bg: "#ffedd5" },
  { name: "印第安纳沙丘", code: "INDU", icon: "🏖️", spot: "密歇根湖沙丘", bg: "#fef9c3" },
  { name: "皇家岛", code: "ISRO", icon: "🫎", spot: "驼鹿", bg: "#dcfce7" },
  { name: "航行者", code: "VOYA", icon: "🛶", spot: "独木舟", bg: "#dbeafe" },
  { name: "西奥多罗斯福", code: "THRO", icon: "🐴", spot: "野马", bg: "#ffedd5" },
  { name: "化石森林", code: "PEFO", icon: "🪵", spot: "石化木", bg: "#fce7f3" },
  { name: "大盆地", code: "GRBA", icon: "🔭", spot: "暗夜星空", bg: "#e0e7ff" },
  { name: "尖顶", code: "PINN", icon: "🦅", spot: "加州神鹫", bg: "#fef9c3" },
  { name: "拉森火山", code: "LAVO", icon: "🔥", spot: "拉森峰", bg: "#ffe4e6" },
  { name: "干龟岛", code: "DRTO", icon: "🐢", spot: "海龟", bg: "#ccfbf1" },
  { name: "美属萨摩亚", code: "NPSA", icon: "🥥", spot: "南太平洋岛屿", bg: "#dcfce7" },
  { name: "维尔京群岛", code: "VIIS", icon: "🤿", spot: "浮潜", bg: "#e0f2fe" },
  { name: "比斯坎", code: "BISC", icon: "🐠", spot: "珊瑚礁浮潜", bg: "#ccfbf1" },
  { name: "黑峡谷", code: "BLCA", icon: "🕳️", spot: "甘尼森黑峡谷", bg: "#f1f5f9" },
  { name: "康加里", code: "CONG", icon: "🌳", spot: "原始洪泛森林", bg: "#dcfce7" },
  { name: "凯霍加谷", code: "CUVA", icon: "🌉", spot: "布兰迪万瀑布", bg: "#dcfce7" },
  { name: "北极之门", code: "GAAR", icon: "🏔️", spot: "布鲁克斯山脉荒野", bg: "#e0e7ff" },
  { name: "冰川湾", code: "GLBA", icon: "🧊", spot: "潮汐冰川", bg: "#e0f2fe" },
  { name: "卡特迈", code: "KATM", icon: "🐻", spot: "布鲁克斯瀑布棕熊", bg: "#ffedd5" },
  { name: "国王峡谷", code: "KICA", icon: "👑", spot: "国王峡谷巨杉", bg: "#dcfce7" },
  { name: "科伯克谷", code: "KOVA", icon: "🏜️", spot: "北极沙丘", bg: "#fef9c3" },
  { name: "克拉克湖", code: "LACL", icon: "🌋", spot: "火山湖熊", bg: "#e0f2fe" },
  { name: "新河峡谷", code: "NERI", icon: "🌉", spot: "新河大桥漂流", bg: "#dcfce7" },
  { name: "兰格尔圣伊利亚斯", code: "WRST", icon: "🏔️", spot: "北美最大国家公园", bg: "#e0e7ff" },
];

// 城市印章：全世界主要旅游城市的地标小图标，一排排排列，不写中文标签；参加过该城市活动就点亮
const CITY_LANDMARKS: { city: string; code: string; country: string; icon: string; spot: string; bg: string }[] = [
  { city: "纽约", code: "NYC", country: "美国", icon: "🗽", spot: "自由女神像", bg: "#dbeafe" },
  { city: "洛杉矶", code: "LAX", country: "美国", icon: "🎬", spot: "好莱坞", bg: "#fce7f3" },
  { city: "旧金山", code: "SFO", country: "美国", icon: "🌉", spot: "金门大桥", bg: "#ffedd5" },
  { city: "芝加哥", code: "CHI", country: "美国", icon: "🫘", spot: "云门", bg: "#dcfce7" },
  { city: "华盛顿", code: "WAS", country: "美国", icon: "🏛️", spot: "国会大厦", bg: "#fef9c3" },
  { city: "迈阿密", code: "MIA", country: "美国", icon: "🌴", spot: "海滩棕榈", bg: "#e0e7ff" },
  { city: "拉斯维加斯", code: "LAS", country: "美国", icon: "🎰", spot: "大道", bg: "#ccfbf1" },
  { city: "多伦多", code: "YYZ", country: "加拿大", icon: "🍁", spot: "枫叶", bg: "#ffe4e6" },
  { city: "温哥华", code: "YVR", country: "加拿大", icon: "🌲", spot: "斯坦利公园", bg: "#dbeafe" },
  { city: "墨西哥城", code: "MEX", country: "墨西哥", icon: "🌮", spot: "塔可", bg: "#fce7f3" },
  { city: "哈瓦那", code: "HAV", country: "古巴", icon: "🚙", spot: "复古车", bg: "#ffedd5" },
  { city: "里约热内卢", code: "GIG", country: "巴西", icon: "🏖️", spot: "科帕卡巴纳海滩", bg: "#dcfce7" },
  { city: "布宜诺斯艾利斯", code: "EZE", country: "阿根廷", icon: "💃", spot: "探戈", bg: "#fef9c3" },
  { city: "利马", code: "LIM", country: "秘鲁", icon: "🦙", spot: "羊驼", bg: "#e0e7ff" },
  { city: "巴黎", code: "PAR", country: "法国", icon: "🗼", spot: "埃菲尔铁塔", bg: "#ccfbf1" },
  { city: "伦敦", code: "LON", country: "英国", icon: "🎡", spot: "伦敦眼", bg: "#ffe4e6" },
  { city: "罗马", code: "ROM", country: "意大利", icon: "🏟️", spot: "斗兽场", bg: "#dbeafe" },
  { city: "威尼斯", code: "VCE", country: "意大利", icon: "🛶", spot: "贡多拉", bg: "#fce7f3" },
  { city: "巴塞罗那", code: "BCN", country: "西班牙", icon: "⛪", spot: "圣家堂", bg: "#ffedd5" },
  { city: "马德里", code: "MAD", country: "西班牙", icon: "⚽", spot: "足球", bg: "#dcfce7" },
  { city: "里斯本", code: "LIS", country: "葡萄牙", icon: "🥧", spot: "蛋挞", bg: "#fef9c3" },
  { city: "阿姆斯特丹", code: "AMS", country: "荷兰", icon: "🚲", spot: "自行车", bg: "#e0e7ff" },
  { city: "柏林", code: "BER", country: "德国", icon: "🐻", spot: "柏林熊", bg: "#ccfbf1" },
  { city: "慕尼黑", code: "MUC", country: "德国", icon: "🍺", spot: "啤酒节", bg: "#ffe4e6" },
  { city: "布拉格", code: "PRG", country: "捷克", icon: "🏰", spot: "布拉格城堡", bg: "#dbeafe" },
  { city: "维也纳", code: "VIE", country: "奥地利", icon: "🎻", spot: "音乐之都", bg: "#fce7f3" },
  { city: "布达佩斯", code: "BUD", country: "匈牙利", icon: "♨️", spot: "温泉", bg: "#ffedd5" },
  { city: "雅典", code: "ATH", country: "希腊", icon: "🏺", spot: "卫城", bg: "#dcfce7" },
  { city: "圣托里尼", code: "JTR", country: "希腊", icon: "🏝️", spot: "爱琴海", bg: "#fef9c3" },
  { city: "哥本哈根", code: "CPH", country: "丹麦", icon: "🧜‍♀️", spot: "小美人鱼", bg: "#e0e7ff" },
  { city: "斯德哥尔摩", code: "STO", country: "瑞典", icon: "👑", spot: "王宫", bg: "#ccfbf1" },
  { city: "雷克雅未克", code: "KEF", country: "冰岛", icon: "🌋", spot: "火山", bg: "#ffe4e6" },
  { city: "都柏林", code: "DUB", country: "爱尔兰", icon: "🍀", spot: "三叶草", bg: "#dbeafe" },
  { city: "伊斯坦布尔", code: "IST", country: "土耳其", icon: "🕌", spot: "清真寺", bg: "#fce7f3" },
  { city: "迪拜", code: "DXB", country: "阿联酋", icon: "🏙️", spot: "哈利法塔", bg: "#ffedd5" },
  { city: "开罗", code: "CAI", country: "埃及", icon: "🐪", spot: "金字塔", bg: "#dcfce7" },
  { city: "马拉喀什", code: "RAK", country: "摩洛哥", icon: "🧺", spot: "市集", bg: "#fef9c3" },
  { city: "开普敦", code: "CPT", country: "南非", icon: "🐧", spot: "企鹅海滩", bg: "#e0e7ff" },
  { city: "内罗毕", code: "NBO", country: "肯尼亚", icon: "🦓", spot: "草原", bg: "#ccfbf1" },
  { city: "北京", code: "BJS", country: "中国", icon: "🧱", spot: "长城", bg: "#ffe4e6" },
  { city: "上海", code: "SHA", country: "中国", icon: "🌆", spot: "外滩", bg: "#dbeafe" },
  { city: "香港", code: "HKG", country: "中国", icon: "🚠", spot: "太平山缆车", bg: "#fce7f3" },
  { city: "台北", code: "TPE", country: "中国", icon: "🧋", spot: "珍珠奶茶", bg: "#ffedd5" },
  { city: "东京", code: "TYO", country: "日本", icon: "🌸", spot: "樱花", bg: "#dcfce7" },
  { city: "京都", code: "KYO", country: "日本", icon: "⛩️", spot: "伏见稻荷", bg: "#fef9c3" },
  { city: "大阪", code: "OSA", country: "日本", icon: "🐙", spot: "章鱼烧", bg: "#e0e7ff" },
  { city: "首尔", code: "SEL", country: "韩国", icon: "🏯", spot: "景福宫", bg: "#ccfbf1" },
  { city: "曼谷", code: "BKK", country: "泰国", icon: "🛺", spot: "嘟嘟车", bg: "#ffe4e6" },
  { city: "新加坡", code: "SIN", country: "新加坡", icon: "🦁", spot: "鱼尾狮", bg: "#dbeafe" },
  { city: "吉隆坡", code: "KUL", country: "马来西亚", icon: "🌇", spot: "双子塔", bg: "#fce7f3" },
  { city: "巴厘岛", code: "DPS", country: "印度尼西亚", icon: "🌺", spot: "海岛", bg: "#ffedd5" },
  { city: "河内", code: "HAN", country: "越南", icon: "🍜", spot: "河粉", bg: "#dcfce7" },
  { city: "孟买", code: "BOM", country: "印度", icon: "🎥", spot: "宝莱坞", bg: "#fef9c3" },
  { city: "斋浦尔", code: "JAI", country: "印度", icon: "🐘", spot: "粉红之城", bg: "#e0e7ff" },
  { city: "加德满都", code: "KTM", country: "尼泊尔", icon: "🙏", spot: "寺庙", bg: "#ccfbf1" },
  { city: "悉尼", code: "SYD", country: "澳大利亚", icon: "🐚", spot: "歌剧院", bg: "#ffe4e6" },
  { city: "墨尔本", code: "MEL", country: "澳大利亚", icon: "🚋", spot: "电车", bg: "#dbeafe" },
  { city: "奥克兰", code: "AKL", country: "新西兰", icon: "⛵", spot: "帆船之都", bg: "#fce7f3" },
  { city: "皇后镇", code: "ZQN", country: "新西兰", icon: "🏔️", spot: "南阿尔卑斯山", bg: "#ffedd5" },
  { city: "西雅图", code: "SEA", country: "美国", icon: "🗼", spot: "太空针塔", bg: "#dbeafe" },
];


// 优质搭子：两个人走路爬山，白底黑边、中心白色（不要黑色实心），无背景


// 去过的州徽章：按用户发的参考图样式自己画——每个州自己的州形轮廓，
// 里面填该州州旗图案（本地州旗图裁进州形里），挖出来一个个排。
// 去过的彩色，没去过的黑白。探索选州、各州景点印章也用同一套。
function StateBadge({ abbr, name, size = 24, lit = true }: { abbr: string; name: string; size?: number; lit?: boolean }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const clipId = `state-${abbr}-${uid}`;
  const shape = STATE_SHAPE_PATH[abbr];
  const flag = STATE_FLAGS[abbr];
  if (!shape || !flag) return null;
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} role="img" aria-label={`${name}州徽章`}
      className="shrink-0"
      style={lit ? undefined : { filter: "grayscale(1)", opacity: 0.72 }}>
      <defs><clipPath id={clipId}><path d={shape} /></clipPath></defs>
      <image href={flag} x="0" y="0" width="64" height="64"
        preserveAspectRatio="xMidYMid slice" clipPath={`url(#${clipId})`} />
      <path d={shape} fill="none" stroke={lit ? "#3f3a33" : "#6b7280"}
        strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
const US_STATES: { abbr: string; name: string; icon: string; spot: string }[] = [
  { abbr: "AL", name: "阿拉巴马", icon: "🚀", spot: "美国太空火箭中心" },
  { abbr: "AK", name: "阿拉斯加", icon: "🏔️", spot: "迪纳利峰" },
  { abbr: "AZ", name: "亚利桑那", icon: "🏜️", spot: "大峡谷" },
  { abbr: "AR", name: "阿肯色", icon: "♨️", spot: "温泉国家公园" },
  { abbr: "CA", name: "加利福尼亚", icon: "🌉", spot: "金门大桥" },
  { abbr: "CO", name: "科罗拉多", icon: "🏔️", spot: "落基山" },
  { abbr: "CT", name: "康涅狄格", icon: "🏫", spot: "耶鲁大学" },
  { abbr: "DE", name: "特拉华", icon: "🏖️", spot: "雷霍博斯海滩" },
  { abbr: "FL", name: "佛罗里达", icon: "🐊", spot: "大沼泽地" },
  { abbr: "GA", name: "佐治亚", icon: "⛰️", spot: "石头山" },
  { abbr: "HI", name: "夏威夷", icon: "🌋", spot: "夏威夷火山" },
  { abbr: "ID", name: "爱达荷", icon: "🎿", spot: "太阳谷" },
  { abbr: "IL", name: "伊利诺伊", icon: "🏙️", spot: "芝加哥天际线" },
  { abbr: "IN", name: "印第安纳", icon: "🏎️", spot: "印第安纳波利斯赛车场" },
  { abbr: "IA", name: "艾奥瓦", icon: "🏛️", spot: "州议会大厦" },
  { abbr: "KS", name: "堪萨斯", icon: "🌾", spot: "弗林特丘陵" },
  { abbr: "KY", name: "肯塔基", icon: "🐎", spot: "丘吉尔唐斯赛马场" },
  { abbr: "LA", name: "路易斯安那", icon: "🎷", spot: "新奥尔良法国区" },
  { abbr: "ME", name: "缅因", icon: "🏞️", spot: "阿卡迪亚国家公园" },
  { abbr: "MD", name: "马里兰", icon: "⚓", spot: "巴尔的摩内港" },
  { abbr: "MA", name: "马萨诸塞", icon: "🎓", spot: "哈佛大学" },
  { abbr: "MI", name: "密歇根", icon: "🌉", spot: "麦基诺桥" },
  { abbr: "MN", name: "明尼苏达", icon: "🛶", spot: "明尼苏达湖区" },
  { abbr: "MS", name: "密西西比", icon: "🎸", spot: "猫王出生地" },
  { abbr: "MO", name: "密苏里", icon: "🏛️", spot: "圣路易斯大拱门" },
  { abbr: "MT", name: "蒙大拿", icon: "🏔️", spot: "冰川国家公园" },
  { abbr: "NE", name: "内布拉斯加", icon: "🪨", spot: "烟囱岩" },
  { abbr: "NV", name: "内华达", icon: "🎰", spot: "拉斯维加斯大道" },
  { abbr: "NH", name: "新罕布什尔", icon: "⛰️", spot: "白山" },
  { abbr: "NJ", name: "新泽西", icon: "🎡", spot: "大西洋城木板路" },
  { abbr: "NM", name: "新墨西哥", icon: "🏜️", spot: "白沙" },
  { abbr: "NY", name: "纽约", icon: "🗽", spot: "自由女神像" },
  { abbr: "NC", name: "北卡罗来纳", icon: "✈️", spot: "莱特兄弟纪念碑" },
  { abbr: "ND", name: "北达科他", icon: "🦬", spot: "西奥多·罗斯福国家公园" },
  { abbr: "OH", name: "俄亥俄", icon: "🎢", spot: "雪松点游乐园" },
  { abbr: "OK", name: "俄克拉荷马", icon: "🤠", spot: "牛仔名人堂" },
  { abbr: "OR", name: "俄勒冈", icon: "🏞️", spot: "火山口湖" },
  { abbr: "PA", name: "宾夕法尼亚", icon: "🔔", spot: "自由钟" },
  { abbr: "RI", name: "罗得岛", icon: "⛵", spot: "纽波特帆船" },
  { abbr: "SC", name: "南卡罗来纳", icon: "🌴", spot: "查尔斯顿" },
  { abbr: "SD", name: "南达科他", icon: "🗿", spot: "拉什莫尔山" },
  { abbr: "TN", name: "田纳西", icon: "🎤", spot: "纳什维尔音乐街" },
  { abbr: "TX", name: "得克萨斯", icon: "🏛️", spot: "阿拉莫" },
  { abbr: "UT", name: "犹他", icon: "🏜️", spot: "拱门国家公园" },
  { abbr: "VT", name: "佛蒙特", icon: "🍁", spot: "佛蒙特秋色" },
  { abbr: "VA", name: "弗吉尼亚", icon: "🏛️", spot: "蒙蒂塞洛" },
  { abbr: "WA", name: "华盛顿州", icon: "🗼", spot: "太空针塔" },
  { abbr: "WV", name: "西弗吉尼亚", icon: "🌉", spot: "新河峡大桥" },
  { abbr: "WI", name: "威斯康星", icon: "🏞️", spot: "威斯康星德尔斯" },
  { abbr: "WY", name: "怀俄明", icon: "♨️", spot: "黄石老忠实泉" },
];
const CITY_STATE: Record<string, string> = {
  "纽约": "NY", "法拉盛": "NY", "曼哈顿": "NY", "布鲁克林": "NY", "皇后区": "NY",
  "布朗克斯": "NY", "长岛": "NY", "Staten Island": "NY", "水牛城": "NY", "罗切斯特": "NY",
  "新泽西": "NJ", "泽西": "NJ", "纽瓦克": "NJ", "普林斯顿": "NJ",
  "洛杉矶": "CA", "旧金山": "CA", "湾区": "CA", "圣何塞": "CA", "圣地亚哥": "CA",
  "萨克拉门托": "CA", "弗雷斯诺": "CA", "长滩": "CA", "奥克兰": "CA", "尔湾": "CA",
  "芝加哥": "IL", "迈阿密": "FL", "奥兰多": "FL", "坦帕": "FL", "杰克逊维尔": "FL",
  "西雅图": "WA", "斯波坎": "WA", "波士顿": "MA", "伍斯特": "MA",
  "休斯顿": "TX", "达拉斯": "TX", "奥斯汀": "TX", "圣安东尼奥": "TX", "沃斯堡": "TX",
  "费城": "PA", "匹兹堡": "PA", "亚特兰大": "GA", "萨凡纳": "GA",
  "拉斯维加斯": "NV", "里诺": "NV", "丹佛": "CO", "博尔德": "CO", "科罗拉多斯普林斯": "CO",
  "凤凰城": "AZ", "图森": "AZ", "檀香山": "HI", "夏威夷": "HI", "安克雷奇": "AK", "阿拉斯加": "AK",
  "新奥尔良": "LA", "纳什维尔": "TN", "孟菲斯": "TN", "波特兰": "OR", "尤金": "OR",
  "盐湖城": "UT", "底特律": "MI", "大急流城": "MI", "明尼阿波利斯": "MN", "圣保罗": "MN",
  "夏洛特": "NC", "罗利": "NC", "哥伦布": "OH", "克利夫兰": "OH", "辛辛那提": "OH",
  "印第安纳波利斯": "IN", "堪萨斯城": "MO", "圣路易斯": "MO", "密尔沃基": "WI",
  "巴尔的摩": "MD", "里士满": "VA", "弗吉尼亚海滩": "VA", "哈特福德": "CT", "纽黑文": "CT",
  "普罗维登斯": "RI", "伯灵顿": "VT", "阿尔伯克基": "NM", "圣达菲": "NM", "博伊西": "ID",
  "比灵斯": "MT", "夏延": "WY", "法戈": "ND", "苏福尔斯": "SD", "奥马哈": "NE", "林肯": "NE",
  "威奇托": "KS", "俄克拉荷马城": "OK", "塔尔萨": "OK", "小石城": "AR", "杰克逊": "MS",
  "伯明翰": "AL", "路易斯维尔": "KY", "列克星敦": "KY", "查尔斯顿": "WV", "哥伦比亚": "SC",
  "威尔明顿": "DE", "得梅因": "IA", "缅因": "ME", "曼彻斯特": "NH",
};
function visitedStates(stamps: string[]): Set<string> {
  const states = new Set<string>();
  for (const st of stamps) {
    const byCity = Object.entries(CITY_STATE).find(([city]) => st.includes(city));
    if (byCity) { states.add(byCity[1]); continue; }
    const byName = US_STATES.find((x) => st.includes(x.name));
    if (byName) { states.add(byName.abbr); continue; }
    const abbr = st.match(/\b([A-Z]{2})\b/)?.[1];
    if (abbr && US_STATES.some((x) => x.abbr === abbr)) states.add(abbr);
  }
  return states;
}
const STATE_ICON_BG = ["#dbeafe", "#dcfce7", "#fef3c7", "#ffe4e6", "#e0e7ff", "#ffedd5", "#ccfbf1", "#fae8ff"];
// 公园印章墙：美国国家公园（63个）、州立公园、各州景点、各州高峰（五十州最高峰），
// 每个公园/景点都有自己特色的印章（图标+名字+特色），一排排可以拉，点开看说明。
// 点亮：参加过的活动城市/地点对得上就点亮，没对上的灰着，不编造去过。
type ParkStamp = { key: string; name: string; icon: string; spot: string; bg: string; lit: boolean; abbr?: string };
function parkStampIcon(name: string, desc: string): string {
  const t = `${name} ${desc}`;
  if (/灯塔/.test(t)) return "🗼";
  if (/海滩|沙滩|海边|海岸/.test(t)) return "🏖️";
  if (/瀑布/.test(t)) return "💦";
  if (/湖/.test(t)) return "🌊";
  if (/山|峰|岭/.test(t)) return "⛰️";
  if (/森林|林/.test(t)) return "🌲";
  if (/庄园|花园/.test(t)) return "🌷";
  if (/河/.test(t)) return "🏞️";
  if (/岛/.test(t)) return "🏝️";
  if (/湿地|沼泽/.test(t)) return "🦆";
  if (/草坪|野餐|烧烤/.test(t)) return "🧺";
  return "🌳";
}
function ParkStampRow({ title, stamps }: { title: string; stamps: ParkStamp[] }) {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const ordered = [...stamps.filter((x) => x.lit), ...stamps.filter((x) => !x.lit)];
  const open = ordered.find((x) => x.key === openKey) ?? null;
  return (
    <div className="mt-3">
      <p className="text-sm font-black text-[var(--text)]">
        {title} <span className="font-bold text-[var(--dim)]">{stamps.filter((x) => x.lit).length}/{stamps.length}</span>
      </p>
      <span className="mt-1.5 flex flex-nowrap gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label={title}>
        {ordered.map((x) => (
          <button key={x.key} type="button"
            aria-label={x.name}
            aria-expanded={openKey === x.key}
            onClick={() => setOpenKey(openKey === x.key ? null : x.key)}
            className="flex w-16 shrink-0 flex-col items-center gap-1">
            {x.abbr ? (
              <span aria-hidden className="flex h-14 w-14 items-center justify-center"
                style={{ transform: openKey === x.key ? "scale(1.12)" : undefined }}>
                <StateBadge abbr={x.abbr} name={x.name} size={32} lit={x.lit} />
              </span>
            ) : (
              <span aria-hidden
                className="flex h-14 w-14 items-center justify-center rounded-full text-[27px] leading-none"
                style={{
                  background: x.bg,
                  border: openKey === x.key ? "2.5px solid #c2703d" : x.lit ? "2px dashed #c2703d" : "1.5px dashed var(--border)",
                  filter: x.lit ? undefined : "grayscale(1)",
                  opacity: x.lit ? 1 : 0.5,
                }}>
                {x.icon}
              </span>
            )}
            <span className="w-full text-center text-[11px] font-extrabold leading-tight"
              style={{ color: x.lit ? "var(--text)" : "var(--dim)" }}>
              {x.name}
            </span>
          </button>
        ))}
      </span>
      {open && (
        <span role="status" className="mt-1.5 block rounded-2xl px-3.5 py-2 text-center text-[13px] font-bold"
          style={{ border: "2px dashed #c2703d", color: "#b45309", background: "#fff7ed" }}>
          <span className="inline-flex items-center gap-1.5 align-middle">
            {open.abbr ? <StateBadge abbr={open.abbr} name={open.name} size={18} lit={open.lit} /> : open.icon}
            {open.name}
          </span>
          {open.spot && open.spot !== open.name && (
            <span className="mt-0.5 block text-[12px] font-semibold">{open.spot}</span>
          )}
        </span>
      )}
    </div>
  );
}
function ParkStampsWall({ p }: { p: Profile }) {
  const states = visitedStates(p.stamps);
  const national: ParkStamp[] = NATIONAL_PARKS.map((c) => ({
    key: `np-${c.code}`, name: c.name, icon: c.icon, spot: c.spot, bg: c.bg,
    lit: p.stamps.some((st) => st.includes(c.name)),
  }));
  const stateParks: ParkStamp[] = NY_SPOTS
    .filter((x) => x.kind === "州立公园")
    .map((x, i) => ({
      key: `sp-${i}-${x.name}`,
      name: x.name.replace(/州立公园$/, "").trim() || x.name,
      icon: parkStampIcon(x.name, x.desc),
      spot: x.desc.split("。")[0] ?? x.name,
      bg: STATE_ICON_BG[i % STATE_ICON_BG.length] ?? "#dcfce7",
      lit: p.stamps.some((st) => st.includes(x.name) || x.name.includes(st)),
    }));
  const stateSpots: ParkStamp[] = US_STATES.map((x, i) => ({
    key: `st-${x.abbr}`, name: x.name, icon: x.icon, spot: x.spot, abbr: x.abbr,
    bg: STATE_ICON_BG[i % STATE_ICON_BG.length] ?? "#dbeafe",
    lit: states.has(x.abbr),
  }));
  // 各州高峰印章：五十州最高峰一州一个，参加过那座峰的活动才点亮
  const statePeaks: ParkStamp[] = NY_SPOTS
    .filter((x) => x.kind === "各州最高峰")
    .map((x, i) => {
      const peak = x.name.replace(/^🏔️\s*/, "").replace(/^\S+最高[峰点]\s*/, "").trim() || x.name;
      return {
        key: `peak-${i}-${peak}`,
        name: peak,
        icon: "🏔️",
        spot: x.en,
        bg: STATE_ICON_BG[i % STATE_ICON_BG.length] ?? "#e0e7ff",
        lit: p.stamps.some((st) => st.includes(peak) || st.includes(x.name)),
      };
    });
  return (
    <div>
      <ParkStampRow title="🏞️ 国家公园印章" stamps={national} />
      <ParkStampRow title="🌲 州立公园印章" stamps={stateParks} />
      <ParkStampRow title="🇺🇸 各州景点印章" stamps={stateSpots} />
      <ParkStampRow title="🏔️ 各州高峰印章" stamps={statePeaks} />
    </div>
  );
}

function StateMarksRow({ p, wrap = false }: { p: Profile; wrap?: boolean }) {
  const lit = visitedStates(p.stamps);
  // 现在所在的州算点亮；纽约州排第一，其次当前州、去过的点亮的，没点亮的灰着排后面
  const homeText = `${p.city} ${p.home}`;
  const current = US_STATES.find((x) =>
    homeText.includes(`${x.name}州`) || homeText.includes(x.name)
    || new RegExp(`\\b${x.abbr}\\b`).test(homeText));
  if (current) lit.add(current.abbr);
  const rank = (abbr: string) =>
    abbr === "NY" ? 0 : abbr === current?.abbr ? 1 : lit.has(abbr) ? 2 : 3;
  const ordered = [...US_STATES].sort((a, b) => rank(a.abbr) - rank(b.abbr));
  const [openState, setOpenState] = useState<string | null>(null);
  const open = ordered.find((x) => x.abbr === openState) ?? null;
  // 跟运动方式与兴趣图标一样大小：30px 圆、地标图标在里面，不带州名，整行短一截
  return (
    <span className="block min-w-0 flex-1">
      <span data-hscroll className={wrap
        ? "flex flex-wrap items-center gap-1.5"
        : "flex touch-pan-x flex-nowrap items-center gap-1 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"} aria-label="去过的州">
        {ordered.map((x) => {
          const on = lit.has(x.abbr);
          return (
            <button key={x.abbr} type="button"
              aria-label={`${x.name}州徽章`}
              aria-expanded={openState === x.abbr}
              onClick={() => setOpenState(openState === x.abbr ? null : x.abbr)}
              className="flex min-h-0 w-8 shrink-0 flex-col items-center gap-0.5"
              style={{
                transform: openState === x.abbr ? "scale(1.14)" : undefined,
                filter: openState === x.abbr ? "drop-shadow(0 3px 6px rgba(0,0,0,0.3))" : undefined,
              }}>
              <StateBadge abbr={x.abbr} name={x.name} size={24} lit={on} />
              <span aria-hidden className="text-[10px] font-black leading-none"
                style={{ color: on ? "var(--text)" : "var(--dim)" }}>{x.abbr}</span>
            </button>
          );
        })}
      </span>
      {open && (
        <span role="status" className="mt-1.5 block rounded-2xl bg-[var(--bg)] px-3 py-1.5 text-center text-[12px] font-bold text-[var(--text)]">
          {open.name}州
        </span>
      )}
    </span>
  );
}

// 去过的国家数：护照印章里对得上的国家 + 家乡国家；点亮过美国的州就算去过美国
export function visitedCountries(p: Profile): Set<string> {
  const out = new Set<string>();
  for (const c of COUNTRIES) {
    const name = c.split(" ").slice(1).join(" ");
    if (name && p.stamps.some((st) => st.includes(name))) out.add(name);
  }
  const home = p.homeCountry.split(" ").slice(1).join(" ");
  if (home) out.add(home);
  if (visitedStates(p.stamps).size > 0) out.add("美国");
  return out;
}

// 级别：1 级起，最高 75 级封顶，服务端算好下发（参加活动 1 次算 1、
// 发布攻略 1 篇算 1、发布/组织活动双倍算 2，组织者再额外奖励一级；
// 分档 15 级以前 1 次升一级，16–25 级 2 次，26–35 级 3 次，
// 36–40 级 4 次，41–50 级 5 次，51–60 级 8 次，60 级以后 10 次）。
// 个人页、聊天群名字后面都显示这个级别，级别旁边是段位树苗牌。
const ACTIVITY_MAX_LEVEL = 75;

// 段位十档（按加入时间，每升一档时间乘以二，不加钻石）：
// 刚加入黑铁，1个月青铜，2个月白银，4个月黄金，8个月铂金，16个月星耀，
// 32个月王者，64个月最强王者，128个月荣耀王者，256个月传奇王者。
// 服务端按注册时间算好 medalLevel（0–9）下发，椭圆牌颜色各档不同，
// 中间原创绘制一棵树苗，段位越高叶子越茂盛，王者以上带金色皇冠叶尖。
const RANKS = [
  { name: "黑铁", months: 0, bg: "linear-gradient(135deg,#1f2937,#4b5563)", rim: "#9ca3af", leaf: "#f3f4f6", leaf2: "#d1d5db" },
  { name: "青铜", months: 1, bg: "linear-gradient(135deg,#7c4a21,#b0793f)", rim: "#e7c9a9", leaf: "#f5e6d3", leaf2: "#c98f4e" },
  { name: "白银", months: 2, bg: "linear-gradient(135deg,#64748b,#cbd5e1)", rim: "#f1f5f9", leaf: "#ffffff", leaf2: "#94a3b8" },
  { name: "黄金", months: 4, bg: "linear-gradient(135deg,#b45309,#f59e0b)", rim: "#fde68a", leaf: "#fef3c7", leaf2: "#f59e0b" },
  { name: "铂金", months: 8, bg: "linear-gradient(135deg,#94a3b8,#e2e8f0)", rim: "#ffffff", leaf: "#ffffff", leaf2: "#a8c3cf" },
  { name: "钻石", months: 16, bg: "linear-gradient(135deg,#9333ea,#ec4899)", rim: "#fbcfe8", leaf: "#fdf2f8", leaf2: "#f9a8d4" },
  { name: "王者", months: 32, bg: "linear-gradient(135deg,#9d174d,#db2777)", rim: "#fcd34d", leaf: "#fff1f2", leaf2: "#fda4af" },
  { name: "最强王者", months: 64, bg: "linear-gradient(135deg,#7f1d1d,#dc2626)", rim: "#fcd34d", leaf: "#fef2f2", leaf2: "#fca5a5" },
  { name: "荣耀之翼", months: 128, bg: "linear-gradient(135deg,#78350f,#d97706)", rim: "#fde68a", leaf: "#fffbeb", leaf2: "#fcd34d" },
  { name: "巅峰王者", months: 256, bg: "linear-gradient(135deg,#312e81,#7c3aed)", rim: "#fbbf24", leaf: "#eef2ff", leaf2: "#c4b5fd" },
] as const;
function rankOf(medalLevel: number) {
  const idx = Math.min(RANKS.length - 1, Math.max(0, Math.round(medalLevel)));
  return RANKS[idx] ?? RANKS[0];
}
function rankIndexOf(medalLevel: number): number {
  return RANKS.indexOf(rankOf(medalLevel));
}

// 段位星钻标记（原创绘制）：黑铁四角星、青铜五角星、白银六角星颜色加深、
// 黄金金色、铂金钻石色、星耀很闪；王者皇冠、再往上荣耀之翼、
// 最高传奇王者是巅峰钻冠。
function RankStarMark({ rank, size = 16 }: { rank: (typeof RANKS)[number]; size?: number }) {
  const idx = RANKS.indexOf(rank);
  const points = Math.min(8, 4 + idx);
  const star = (outer: number, inner: number, rot = -90) =>
    Array.from({ length: points * 2 }, (_, i) => {
      const r = i % 2 === 0 ? outer : inner;
      const a = ((rot + (i * 180) / points) * Math.PI) / 180;
      return `${(12 + r * Math.cos(a)).toFixed(2)},${(12 + r * Math.sin(a)).toFixed(2)}`;
    }).join(" ");
  const sparkle = (cx: number, cy: number, r: number, fill = "#ffffff") =>
    `M${cx} ${cy - r} L${cx + r * 0.28} ${cy - r * 0.28} L${cx + r} ${cy} L${cx + r * 0.28} ${cy + r * 0.28} L${cx} ${cy + r} L${cx - r * 0.28} ${cy + r * 0.28} L${cx - r} ${cy} L${cx - r * 0.28} ${cy - r * 0.28}Z`;
  if (idx >= 6) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
        {idx === 8 && (
          <>
            <path d="M8.6 12.5 C5.8 10.8 3.4 10.6 1.4 11.6 C3 13.4 5.4 14.4 8.2 14.2Z" fill={rank.leaf} opacity="0.95" />
            <path d="M15.4 12.5 C18.2 10.8 20.6 10.6 22.6 11.6 C21 13.4 18.6 14.4 15.8 14.2Z" fill={rank.leaf} opacity="0.95" />
            <path d="M8.4 15 C6.2 14.2 4.4 14.4 2.8 15.4 C4.2 16.6 6.2 17 8.2 16.6Z" fill={rank.leaf2} opacity="0.9" />
            <path d="M15.6 15 C17.8 14.2 19.6 14.4 21.2 15.4 C19.8 16.6 17.8 17 15.8 16.6Z" fill={rank.leaf2} opacity="0.9" />
          </>
        )}
        {idx === 8 ? (
          <>
            <polygon points="12,4.4 18,8 18,15.4 12,19.6 6,15.4 6,8" fill={rank.leaf2} stroke={rank.rim} strokeWidth="1" strokeLinejoin="round" />
            <polygon points="12,7.2 15.6,9.4 15.6,14.2 12,16.8 8.4,14.2 8.4,9.4" fill={rank.leaf} strokeLinejoin="round" />
            <path d="M12 9.6 13.8 12 12 14.8 10.2 12Z" fill="#ffffff" />
          </>
        ) : (
          <>
            <path d={idx >= 9
              ? "M4.6 17.6 6.2 7.8 9.6 12.2 12 5.4 14.4 12.2 17.8 7.8 19.4 17.6Z"
              : "M4.8 17.4 6 9.2 9.4 13 12 7.4 14.6 13 18 9.2 19.2 17.4Z"}
              fill={idx >= 9 ? "#c4b5fd" : "#fbbf24"}
              stroke={idx >= 9 ? "#fde68a" : "#fde68a"} strokeWidth="0.9" strokeLinejoin="round" />
            <path d="M12 9.8 14 12.6 12 16 10 12.6Z" fill={idx >= 9 ? "#ede9fe" : "#fff7ed"} />
            <rect x="4.8" y="17.4" width="14.4" height="2.1" rx="1" fill={idx >= 9 ? "#f59e0b" : "#d97706"} />
          </>
        )}
        <path d={sparkle(20.2, 4.6, 2.2)} fill="#ffffff" />
        {idx >= 8 && <path d={sparkle(3.8, 5.2, 1.7, "#fde68a")} fill="#fde68a" />}
      </svg>
    );
  }
  if (idx === 5) {
    // 星耀：钻石切面，很闪
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
        <polygon points="6,4 18,4 21.5,9.5 12,20.5 2.5,9.5" fill="#a855f7" stroke="#fbcfe8" strokeWidth="0.9" strokeLinejoin="round" />
        <polygon points="6,4 10,4 8.2,9.5 2.5,9.5" fill="#e9d5ff" />
        <polygon points="10,4 14,4 12,9.5 8.2,9.5" fill="#f5d0fe" />
        <polygon points="14,4 18,4 21.5,9.5 15.8,9.5" fill="#d8b4fe" />
        <polygon points="2.5,9.5 8.2,9.5 12,20.5" fill="#9333ea" />
        <polygon points="8.2,9.5 15.8,9.5 12,20.5" fill="#c084fc" />
        <polygon points="15.8,9.5 21.5,9.5 12,20.5" fill="#7e22ce" />
        <path d={sparkle(20.4, 3.6, 2.4)} fill="#ffffff" />
        <path d={sparkle(3.4, 17.8, 1.8)} fill="#ffffff" opacity="0.95" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      <polygon points={star(10.4, 4.6)} fill={rank.leaf2} stroke={rank.rim} strokeWidth="0.9" strokeLinejoin="round" />
      <polygon points={star(7.6, 3.4, -90 + 180 / points)} fill={rank.leaf} opacity="0.9" strokeLinejoin="round" />
      <polygon points={star(4.4, 2)} fill="#ffffff" opacity="0.95" strokeLinejoin="round" />
      {idx >= 5 && (
        <>
          <path d={sparkle(20.2, 4.2, 2.6)} fill="#ffffff" />
          <path d={sparkle(3.6, 17.6, 2)} fill="#ffffff" opacity="0.95" />
          <path d={sparkle(19.8, 18.8, 1.6, "#fde68a")} fill="#fde68a" />
          <circle cx="5" cy="5" r="1" fill="#ffffff" />
        </>
      )}
    </svg>
  );
}

// 段位椭圆牌：星钻 + 段位名，颜色随段位变（原创绘制，不用参考图素材）。
function RankPlaque({ level, large = false, dim = false }: { level: number; large?: boolean; dim?: boolean }) {
  const rank = rankOf(level);
  return (
    <span aria-hidden
      className={`inline-flex shrink-0 items-center rounded-full ${large ? "gap-1 px-2.5 py-1" : "gap-[2px] px-1 py-0.5"}`}
      style={{
        background: rank.bg,
        border: `1.5px solid ${rank.rim}`,
        boxShadow: "0 1px 4px rgba(20,17,20,0.28), inset 0 1px 0 rgba(255,255,255,0.4)",
        opacity: dim ? 0.45 : 1,
        filter: dim ? "grayscale(0.7)" : undefined,
      }}>
      <RankStarMark rank={rank} size={large ? 18 : 13} />
      <span className={`font-black leading-none text-white ${large ? "text-base" : "text-[11px]"}`}
        style={{ textShadow: "0 1px 2px rgba(0,0,0,0.35)" }}>
        {rank.name}
      </span>
    </span>
  );
}

// 数字小牌：紫色椭圆小牌，左边小钻石图标，右边白色数字（磨坊原创绘制，
// 参考阶段成长奖励小牌的感觉）。数字是级别，1–75 级。
function MedalCountPlaque({ level, large = false }: { level: number; large?: boolean }) {
  return (
    <span aria-hidden
      className={`inline-flex shrink-0 items-center rounded-full ${large ? "gap-1 px-2.5 py-1" : "gap-0.5 px-1.5 py-0.5"}`}
      style={{
        background: "linear-gradient(135deg, #7c3aed 0%, #a855f7 55%, #9333ea 100%)",
        border: "1.5px solid #e9d5ff",
        boxShadow: "0 1px 4px rgba(124, 58, 237, 0.45), inset 0 1px 0 rgba(255,255,255,0.35)",
      }}>
      {/* 钻石：多切面紫水晶，描边+高光+闪光 */}
      <svg viewBox="0 0 20 20" width={large ? 18 : 14} height={large ? 18 : 14} aria-hidden>
        <polygon points="6.2,2.2 13.8,2.2 17.6,7.2 10,17.8 2.4,7.2"
          fill="#c084fc" stroke="#f5d0fe" strokeWidth="0.9" strokeLinejoin="round" />
        <polygon points="6.2,2.2 8.1,7.2 2.4,7.2" fill="#f3e8ff" />
        <polygon points="6.2,2.2 13.8,2.2 11.9,7.2 8.1,7.2" fill="#e9d5ff" />
        <polygon points="13.8,2.2 17.6,7.2 11.9,7.2" fill="#d8b4fe" />
        <polygon points="2.4,7.2 8.1,7.2 10,17.8" fill="#a855f7" />
        <polygon points="8.1,7.2 11.9,7.2 10,17.8" fill="#c084fc" />
        <polygon points="11.9,7.2 17.6,7.2 10,17.8" fill="#9333ea" />
        <path d="M6.2 2.2 8.1 7.2 10 17.8M13.8 2.2 11.9 7.2 10 17.8M2.4 7.2h15.2"
          fill="none" stroke="#ffffff" strokeWidth="0.55" opacity="0.75" strokeLinejoin="round" />
        <ellipse cx="7.4" cy="4.6" rx="1.5" ry="0.8" fill="#ffffff" opacity="0.9" transform="rotate(-18 7.4 4.6)" />
        <path d="M16.4 0.6l.45 1.25 1.25.45-1.25.45-.45 1.25-.45-1.25-1.25-.45 1.25-.45Z" fill="#ffffff" />
        <path d="M3.2 10.4l.35.95.95.35-.95.35-.35.95-.35-.95-.95-.35.95-.35Z" fill="#ffffff" opacity="0.85" />
      </svg>
      <span className={`font-black leading-none text-white ${large ? "text-base" : "text-xs"}`}>
        {Math.min(ACTIVITY_MAX_LEVEL, Math.max(1, level))}
      </span>
    </span>
  );
}

// 个人页粉丝后面的徽章：段位树苗牌（资料里不放级别数字牌），
// 后面各州徽章合并成一个、运动徽章合并成一个，点进去展开看全部。
function MedalBox({ p }: { p: Profile }) {
  const [panel, setPanel] = useState<"rank" | "states" | "sports" | null>(null);
  const litStates = visitedStates(p.stamps);
  // 各州徽章按他现在所在的州体现第一个：城市/家乡里写的州排最前
  const homeText = `${p.city} ${p.home}`;
  const currentState = US_STATES.find((x) =>
    homeText.includes(`${x.name}州`) || homeText.includes(x.name)
    || new RegExp(`\\b${x.abbr}\\b`).test(homeText));
  const mergedState = currentState
    ?? US_STATES.find((x) => litStates.has(x.abbr))
    ?? US_STATES.find((x) => x.abbr === "NY") ?? US_STATES[0];
  const litSports = new Set([...p.joinedCats, ...p.interests].map(normalizeCat).filter((c) => SPORT_KEYS.includes(c)));
  // 运动徽章首页体现哪个，点亮后可以自己选择（记在这台设备上）
  const [pickedSport, setPickedSport] = useState<string>(() => {
    try { return localStorage.getItem(`mofang-sport-badge-${p.id}`) ?? ""; }
    catch { return ""; }
  });
  const pickSport = (key: string) => {
    setPickedSport(key);
    try { localStorage.setItem(`mofang-sport-badge-${p.id}`, key); } catch { /* ignore */ }
  };
  // 自己想要哪个运动徽章就显示哪个，不用先参加过才选
  const mergedSport = CATEGORIES.find((c) => c.key === pickedSport && litSports.has(c.key) && c.key !== "吃饭" && c.key !== "夜生活")
    ?? CATEGORIES.find((c) => litSports.has(c.key))
    ?? CATEGORIES.find((c) => c.key === "徒步") ?? CATEGORIES[0];
  const close = () => setPanel(null);
  return (
    <>
      {/* 段位→各州→运动一整组不拆行，排在粉丝后面：段位后面先各州徽章，
          运动徽章紧跟在各州徽章后面，整组一起换行也不拆开。
          资料里不体现级别，级别只在聊天群名字后面。 */}
      <span className="ml-2 inline-flex shrink-0 flex-nowrap items-center gap-2.5"
        aria-label="段位、各州徽章、运动徽章">
      {/* 段位树苗牌：点进去段位竖着一排排下来 */}
      <button type="button" onClick={() => setPanel("rank")}
        aria-label={`段位${rankOf(p.medalLevel).name}，点开看全部段位`}
        aria-haspopup="dialog"
        className="inline-flex min-h-0 shrink-0 items-center rounded-full p-0">
        <RankPlaque level={p.medalLevel} />
      </button>
      {/* 各州徽章合并成一个，摆在段位后面，点开看全部州 */}
      <button type="button" onClick={() => setPanel("states")}
        aria-label={`各州徽章，已点亮${litStates.size}个州，点开看全部`}
        aria-haspopup="dialog"
        className="relative flex h-[30px] min-h-0 w-[30px] shrink-0 items-center justify-center rounded-full"
        style={{ background: "var(--bg)", border: "1.5px solid var(--border)" }}>
        {mergedState && (
          <StateBadge abbr={mergedState.abbr} name={mergedState.name}
            size={22} lit={litStates.size > 0 || mergedState.abbr === currentState?.abbr} />
        )}
      </button>
      {/* 运动徽章合并成一个，摆在段位和各州后面，点开看全部运动，不要红色外圈 */}
      <button type="button" onClick={() => setPanel("sports")}
        aria-label={`运动徽章，参加过${litSports.size}种运动，点开看全部`}
        aria-haspopup="dialog"
        className="relative flex h-[30px] min-h-0 w-[30px] shrink-0 items-center justify-center rounded-full"
        style={{ background: litSports.size > 0 ? "#fff1f2" : "var(--bg)" }}>
        {mergedSport && (
          <span aria-hidden style={{
            opacity: litSports.size > 0 ? 1 : 0.6,
            filter: litSports.size > 0 ? undefined : "grayscale(1)",
          }}>
            <CatGlyph catKey={mergedSport.key} icon={mergedSport.icon} size={21} />
          </span>
        )}
      </button>
      </span>
      {panel && createPortal(
        <div className="fixed inset-0 z-[90] flex items-end justify-center bg-black/45 sm:items-center"
          role="dialog" aria-modal="true"
          aria-label={panel === "rank" ? "段位" : panel === "states" ? "各州徽章" : "运动徽章"}
          onClick={close}>
          <div className={`${panel === "rank" ? "max-h-[52dvh] max-w-[15.5rem] backdrop-blur-xl" : "max-h-[86dvh] max-w-md bg-[var(--surface)]"} w-full overflow-y-auto rounded-t-3xl p-4 pb-safe sm:rounded-3xl`}
            style={panel === "rank" ? { background: "rgba(255,255,255,.62)" } : undefined}
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-[var(--text)]">
                {panel === "rank" ? "段位" : panel === "states" ? "各州徽章" : "运动徽章"}
              </h3>
              <button type="button" aria-label="关闭" onClick={close}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--bg)] text-lg font-black text-[var(--dim)]">
                ✕
              </button>
            </div>
            {panel === "states" && (
              <>
                <div className="mt-3">
                  <StateMarksRow p={p} wrap />
                </div>
              </>
            )}
            {panel === "sports" && (
              <>
                <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="选择资料里显示的运动徽章">
                  {CATEGORIES.filter((c) => c.key !== "吃饭" && c.key !== "夜生活").map((c) => {
                    const on = mergedSport?.key === c.key;
                    const lit = litSports.has(c.key);
                    return (
                      <button key={c.key} type="button" aria-pressed={on} disabled={!lit}
                        aria-label={lit ? `资料里显示${c.key}徽章` : `${c.key}徽章还没点亮，不能选`}
                        onClick={() => { pickSport(c.key); close(); }}
                        className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold"
                        style={{
                          background: on ? "var(--accent)" : "var(--bg)",
                          color: on ? "#fff" : "var(--text)",
                          border: `1.5px solid ${on ? "var(--accent)" : "var(--border)"}`,
                          opacity: on || lit ? 1 : 0.75,
                        }}>
                        <span aria-hidden style={{ filter: on || lit ? undefined : "grayscale(1)" }}>
                          <CatGlyph catKey={c.key} icon={c.icon} size={18} />
                        </span>
                        {c.key}
                        {on && <span aria-hidden>✓</span>}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
            {panel === "rank" && (
              <div className="mt-2 max-h-[36dvh] overflow-y-auto pr-0.5"
                aria-label={`段位十档，当前${rankOf(p.medalLevel).name}，上下滚动看`}>
                <div className="flex flex-col items-start gap-1.5">
                {RANKS.map((r, i) => {
                  const cur = rankIndexOf(p.medalLevel);
                  return (
                    <div key={r.name}
                      className="flex w-auto items-center gap-2 rounded-full py-1 pl-1.5 pr-3 backdrop-blur"
                      style={{
                        background: "rgba(255,255,255,.45)",
                        border: i === cur ? "2px solid #f59e0b" : "1.5px solid var(--border)",
                      }}>
                      <RankPlaque level={i} />
                      {i === cur && (
                        <span className="text-xs font-black text-[var(--text)]">当前</span>
                      )}
                    </div>
                  );
                })}
                </div>
              </div>
            )}
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}

function Mine({ state, onEdit, onDm }: {
  state: State; onEdit: () => void; onDm: (p: Profile) => void;
}) {
  const me = state.me;
  if (!me) return null;
  return (
    <div className="px-4 pb-28">
      {/* 首页点头像进来就直接看到这套资料：地球地图、头像、国家数、点赞/见面、
          照片、关于我、活动、行程、护照印章、去过的国家、旅行风格和兴趣 */}
      <div className="pt-4">
        <PersonProfileSheet
          p={me}
          state={state}
          embedded
          onEdit={onEdit}
          onClose={() => undefined}
          onDm={onDm}
        />
      </div>
    </div>
  );
}

// ---------- 主框架 ----------

type Tab = "discover" | "trips" | "share" | "chat" | "mine";
const TABS: { key: Tab; icon: string; label: string; hideLabel?: boolean }[] = [
  // 底栏全部只留图标，不显示中文字（label 留着给无障碍读屏）
  { key: "discover", icon: "", label: "导航", hideLabel: true },
  { key: "trips", icon: "", label: "行程", hideLabel: true },
  { key: "share", icon: "", label: "探索", hideLabel: true },
  { key: "chat", icon: "", label: "聊天", hideLabel: true },
];

// 底部图标：导航=纸飞机，行程=一部车，聊天=双对话气泡（前后重叠），探索=指南针，我=人像
function TabIcon({ tabKey, icon }: { tabKey: Tab; icon: string }) {
  if (tabKey === "discover") {
    // 导航：纸飞机（朝右上飞）
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
        <path d="M21.5 2.5 11 13" />
        <path d="M21.5 2.5 15 21.5l-4-8.5L2.5 9Z" />
      </svg>
    );
  }
  if (tabKey === "trips") {
    // 行程：简洁吉普车侧面，只留车身、一排车窗和两个大轮子
    return (
      <svg width="28" height="24" viewBox="0 0 28 24" fill="none" stroke="currentColor"
        strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
        <path d="M2.6 16.6v-4.4q0-.7.7-.7h6.2l1.3-5.1q.2-.7.9-.7h12.1q.7 0 .7.7v10.2h-.6a3.5 3.5 0 0 0-7 0h-6.2a3.5 3.5 0 0 0-7 0Z" />
        <path d="M12.7 7.6h10.2v3.4H11.9Z" />
        <circle cx="7.2" cy="17.7" r="3.2" />
        <circle cx="20.4" cy="17.7" r="3.2" />
      </svg>
    );
  }
  if (tabKey === "chat") {
    // 聊天：最早版本那个双气泡（左下气泡在前、右上气泡在后），不是铃铛
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
        {/* 后面的气泡：只画露在外面的上边、右边和右下小尾巴 */}
        <path d="M8.8 8.6V6.2a3.2 3.2 0 0 1 3.2-3.2h5.6a3.2 3.2 0 0 1 3.2 3.2v5.3l-.2 3.8-3-2.2h-2.1" />
        {/* 前面的气泡：左下，尾巴朝左下 */}
        <path d="M6.6 8.5h5.9a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H7.2l-3.6 3.1V11.5a3 3 0 0 1 3-3Z" />
      </svg>
    );
  }
  if (tabKey === "share") {
    // 探索：指南针（圆圈 + 斜指的指针）
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M16.6 7.4 13.6 13.6 7.4 16.6 10.4 10.4Z" />
      </svg>
    );
  }
  if (tabKey === "mine") {
    // 我：人像线条标（头 + 肩膀）
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
      </svg>
    );
  }
  return <span className="text-[22px] leading-none" aria-hidden>{icon}</span>;
}

export function App() {
  useSpaceViewer();
  const [loggedOut, setLoggedOut] = useState(() => {
    try { return localStorage.getItem("mofang-logged-out") === "1"; } catch { return false; }
  });
  const [tab, setTab] = useState<Tab>("discover");
  const [editing, setEditing] = useState(false);
  const [registering, setRegistering] = useState(false);
  const [thread, setThread] = useState<Thread | null>(null);
  const [composeRequest, setComposeRequest] = useState(0);
  const [wantRequest, setWantRequest] = useState(0);
  const [tripRequest, setTripRequest] = useState(0);
  const [groupOpen, setGroupOpen] = useState(false);

  const stateQ = useQuery({
    queryKey: ["state"],
    queryFn: () => api.getState({}),
    refetchInterval: 30000,
  });
  const state = stateQ.data;
  if (stateQ.isPending) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[var(--bg)]">
        <SafeAreaTopScrim backgroundColor="var(--bg)" />
        <div className="text-center"><MofangLogo size={54} /><p className="mt-2 text-lg font-bold text-[var(--dim)]">加载中…</p></div>
      </div>
    );
  }
  if (stateQ.error || !state) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-[var(--bg)] px-6">
        <SafeAreaTopScrim backgroundColor="var(--bg)" />
        <p className="text-center font-bold text-[var(--text)]">加载失败，请检查网络后重试</p>
        <button type="button" onClick={() => void stateQ.refetch()}
          className="rounded-full px-6 py-3 font-extrabold text-white" style={{ background: "var(--accent)" }}>
          重新加载
        </button>
      </div>
    );
  }

  if (loggedOut && state.me) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-[var(--bg)] px-6">
        <SafeAreaTopScrim backgroundColor="var(--bg)" />
        <MofangLogo size={54} />
        <p className="text-center text-lg font-extrabold text-[var(--text)]">已退出登录</p>
        <button type="button" aria-label="重新登录磨坊"
          onClick={() => {
            try { localStorage.removeItem("mofang-logged-out"); } catch { /* 忽略 */ }
            setLoggedOut(false);
          }}
          className="rounded-full px-8 py-3.5 text-lg font-black text-white shadow-lg"
          style={{ background: "var(--accent)" }}>
          重新登录
        </button>
      </div>
    );
  }
  if (!state.me || registering) {
    return (
      <div className="bg-[var(--bg)]">
        <RegisterFlow
          onStart={() => setRegistering(true)}
          onDone={() => { setRegistering(false); setTab("discover"); }}
        />
      </div>
    );
  }
  if (editing) {
    return (
      <div className="bg-[var(--bg)]">
        <ProfileForm
          initial={state.me}
          onDone={() => setEditing(false)}
          onCancel={() => setEditing(false)}
        />
      </div>
    );
  }

  const openDm = (p: Profile) =>
    setThread({ kind: "dm", ref: p.id, title: p.name, subtitle: "私信", lastText: "", lastAt: null, category: "" });

  if (thread) {
    return (
      <div className="bg-[var(--bg)]">
        <ChatView thread={thread} state={state} onBack={() => setThread(null)} onDm={openDm} />
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-[var(--bg)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <main className="mx-auto w-full max-w-[430px] bg-[var(--bg)] sm:border-x sm:border-[var(--border)] sm:shadow-[0_0_70px_rgba(20,17,20,0.14)]">
        {tab === "discover" && (
          <Discover state={state} onDm={openDm} onChat={setThread} onGoTab={setTab}
            wantRequest={wantRequest} onWantConsumed={() => setWantRequest(0)}
            onPublishGuide={() => { setComposeRequest(Date.now()); setTab("share"); }} />
        )}
        {tab === "share" && (
          <ShareFeed state={state} composeRequest={composeRequest}
            onComposeConsumed={() => setComposeRequest(0)} />
        )}
        {tab === "trips" && (
          <div className="px-4 pb-28">
            <TripsSection state={state} addRequest={tripRequest}
              onAddConsumed={() => setTripRequest(0)} />
          </div>
        )}
        {tab === "chat" && <ChatList state={state} onOpen={setThread} />}
        {tab === "mine" && (
          <Mine state={state} onEdit={() => setEditing(true)} onDm={openDm} />
        )}
      </main>
      <nav
        aria-label="主导航"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-safe"
      >
        <div className="pointer-events-auto mb-3 flex w-[22rem] max-w-full items-center gap-0.5 rounded-full bg-white/92 p-1 shadow-[0_10px_36px_rgba(0,0,0,.28)] backdrop-blur-xl">
          {TABS.map((t, i) => (
            <Fragment key={t.key}>
              {i === 2 && (
                <button
                  key="center-plus"
                  type="button"
                  aria-label={tab === "discover" ? "我想去哪里"
                    : tab === "trips" ? "发起户外活动、步道导航或发布行程"
                    : tab === "chat" ? "建群"
                    : "发布作品"}
                  onClick={() => {
                    // 中间加号功能按所在页面分：导航=我想去哪里、
                    // 行程=发起户外活动/步道导航/发布我的行程、
                    // 探索/资料=发布作品、聊天=建群
                    if (tab === "discover") setWantRequest(Date.now());
                    else if (tab === "trips") setTripRequest(Date.now());
                    else if (tab === "chat") setGroupOpen(true);
                    else { setComposeRequest(Date.now()); setTab("share"); }
                  }}
                  className="mx-1 flex h-11 w-14 shrink-0 items-center justify-center rounded-2xl text-[26px] font-light leading-none shadow-[0_6px_18px_rgba(0,0,0,.25)]"
                  style={{ background: "#ffffff", color: "var(--accent)", border: "1.5px solid var(--border)" }}
                >
                  ＋
                </button>
              )}
              <button
                key={t.key}
                type="button"
                aria-label={t.label}
                aria-pressed={tab === t.key}
                onClick={() => setTab(t.key)}
                className="flex flex-1 flex-col items-center justify-center gap-0 self-stretch rounded-full py-1.5 transition-colors"
                style={{
                  color: "#141114",
                  background: tab === t.key && t.key !== "share" ? "rgba(20,17,20,.09)" : "transparent",
                }}
              >
                <span className="flex h-6 items-center" aria-hidden>
                  <TabIcon tabKey={t.key} icon={t.icon} />
                </span>
                {!t.hideLabel && <span className="text-[11px] font-extrabold">{t.label}</span>}
              </button>
            </Fragment>
          ))}
        </div>
      </nav>
      {groupOpen && (
        <CreateGroupSheet state={state} onClose={() => setGroupOpen(false)}
          onCreated={(t) => { setGroupOpen(false); setThread(t); }} />
      )}
    </div>
  );
}
