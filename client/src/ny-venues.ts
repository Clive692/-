// 纽约场地（2026-12-24 用 Meta places local-search 核对名称/地址/坐标）：
// 行程里发起活动时按类型在集合地点里滚动选择对应真实场地（攀岩选攀岩馆、
// 吃饭选唐人街/法拉盛餐厅、射击选打枪场地、高空绳索选 Skyline 场地……），
// 选了就把场地地址和坐标存进活动，地图上按坐标打点。
export type NyVenue = { name: string; address: string; lat: number; lng: number };

export const NY_VENUES: Record<string, { label: string; venues: NyVenue[] }> = {
  羽毛球: {
    label: "🏸 纽约羽毛球场地",
    venues: [
      { name: "New York Badminton Center", address: "132-70 34th Ave, Flushing", lat: 40.76555, lng: -73.83454 },
      { name: "Badminton Gallery 法拉盛", address: "133-33 39th Ave, Flushing", lat: 40.75974, lng: -73.83363 },
      { name: "Tiger Badminton Training Center", address: "97-30 Queens Blvd, Rego Park", lat: 40.72871, lng: -73.85921 },
      { name: "Badminton Gallery LIC", address: "43-56 10th St, Long Island City", lat: 40.75096, lng: -73.95029 },
      { name: "Brooklyn Badminton Center", address: "14 Woodward Ave, Brooklyn", lat: 40.71333, lng: -73.92079 },
      { name: "Reflex Recreation Badminton Club", address: "59th St, Brooklyn", lat: 40.63303, lng: -74.00353 },
      { name: "Manhattan Badminton Club 上东区", address: "220 E 76th St, Manhattan", lat: 40.77176, lng: -73.9577 },
      { name: "Tiger Badminton Training Center 上东区", address: "317 E 67th St, Manhattan", lat: 40.76542, lng: -73.95975 },
      { name: "NYBC Manhattan Badminton Club", address: "351 W 18th St, Manhattan", lat: 40.74323, lng: -74.00257 },
      { name: "Columbia University Badminton Club", address: "3030 Broadway, Manhattan", lat: 40.80944, lng: -73.9618 },
      { name: "Jersey City Badminton Club", address: "95 Broadway, Jersey City", lat: 40.73589, lng: -74.07235 },
      { name: "Kotofit Brunswick St 羽毛球", address: "189 Brunswick St, Jersey City", lat: 40.72648, lng: -74.05086 },
      { name: "Kotofit Summit Ave 羽毛球", address: "413 Summit Ave, Jersey City", lat: 40.72977, lng: -74.06209 },
    ],
  },
  室内攀岩: {
    label: "🧗 纽约攀岩场地",
    venues: [
      { name: "VITAL Climbing Gym 下东区", address: "182 Broome St, Manhattan", lat: 40.71706, lng: -73.98642 },
      { name: "Central Rock Gym Chelsea", address: "537 W 27th St, Manhattan", lat: 40.75108, lng: -74.00419 },
      { name: "VITAL Climbing Gym 上东区", address: "1506 Lexington Ave, Manhattan", lat: 40.78678, lng: -73.95038 },
      { name: "VITAL Climbing Gym Harlem", address: "3225 Broadway, Manhattan", lat: 40.81668, lng: -73.95797 },
      { name: "VITAL Climbing Gym Williamsburg", address: "221 N 14th St, Brooklyn", lat: 40.72266, lng: -73.95484 },
      { name: "Movement Gowanus", address: "242 Butler St, Brooklyn", lat: 40.68135, lng: -73.98543 },
      { name: "Bouldering Project Gowanus", address: "575 Degraw St, Brooklyn", lat: 40.67961, lng: -73.98428 },
      { name: "MetroRock Bushwick", address: "321 Starr St, Brooklyn", lat: 40.70814, lng: -73.92027 },
      { name: "GP81 Bushwick", address: "379 Jefferson St, Brooklyn", lat: 40.70692, lng: -73.92401 },
      { name: "HAPIK Climbing Gym Brooklyn", address: "926 3rd Ave, Brooklyn", lat: 40.65637, lng: -74.00605 },
      { name: "Movement LIC", address: "11-11 44th Dr, Long Island City", lat: 40.74855, lng: -73.94881 },
      { name: "Brooklyn Boulders Queensbridge", address: "23-10 41st Ave, Long Island City", lat: 40.75265, lng: -73.94007 },
      { name: "The Gravity Vault Hoboken", address: "1423 Clinton St, Hoboken", lat: 40.75484, lng: -74.03026 },
    ],
  },
  "吃饭": {
    label: "🍴 唐人街/法拉盛餐厅",
    venues: [
      { name: "Joe's Shanghai", address: "46 Bowery, New York", lat: 40.71567, lng: -73.99669 },
      { name: "Nom Wah Tea Parlor", address: "13 Doyers St, New York", lat: 40.71451, lng: -73.99817 },
      { name: "Jing Fong", address: "202 Centre St, New York", lat: 40.71891, lng: -73.99912 },
      { name: "Nan Xiang Xiao Long Bao", address: "24 W 33rd St, New York", lat: 40.74829, lng: -73.9864 },
    ],
  },
  "厨艺": {
    label: "🍳 纽约厨艺场地",
    venues: [
      { name: "Evento", address: "75 Murray St, New York", lat: 40.71473, lng: -74.01067 },
      { name: "Julie Sahni's", address: "101 Clark St, New York", lat: 40.69742, lng: -73.99248 },
      { name: "Cooking by the Book", address: "13 Worth St, New York", lat: 40.71803, lng: -74.00808 },
      { name: "Pasta Boss Stuffed Pasta Course", address: "191 Grand St, New York", lat: 40.71912, lng: -73.99717 },
      { name: "Kitsby Studio", address: "393 Broadway 5th floor, New York", lat: 40.71856, lng: -74.00297 },
    ],
  },
  "Bar": {
    label: "🍻 纽约Bar场地",
    venues: [
      { name: "Laissez Faire", address: "10 Theatre Alley, New York", lat: 40.71131, lng: -74.00693 },
      { name: "Overstory", address: "70 Pine St, New York", lat: 40.70659, lng: -74.00769 },
      { name: "Boss Tweeds", address: "41 Murray St, New York", lat: 40.71403, lng: -74.00912 },
      { name: "Gair", address: "41 Washington St, Brooklyn", lat: 40.70311, lng: -73.98941 },
      { name: "Recreation", address: "26 Ann St, New York", lat: 40.71082, lng: -74.00783 },
    ],
  },
  "夜生活": {
    label: "🌃 夜生活酒吧场地",
    venues: [
      { name: "Laissez Faire", address: "10 Theatre Alley, New York", lat: 40.71131, lng: -74.00693 },
      { name: "Overstory", address: "70 Pine St, New York", lat: 40.70659, lng: -74.00769 },
      { name: "Boss Tweeds", address: "41 Murray St, New York", lat: 40.71403, lng: -74.00912 },
      { name: "Gair", address: "41 Washington St, Brooklyn", lat: 40.70311, lng: -73.98941 },
      { name: "Recreation", address: "26 Ann St, New York", lat: 40.71082, lng: -74.00783 },
    ],
  },
  "咖啡": {
    label: "☕ 纽约咖啡场地",
    venues: [
      { name: "Blue Bottle Coffee", address: "396 Broadway, New York", lat: 40.71846, lng: -74.00243 },
      { name: "Cafe Atelier", address: "112 Hudson St, New York", lat: 40.71958, lng: -74.00846 },
      { name: "Hungry Ghost Coffee", address: "165 Church St, New York", lat: 40.71532, lng: -74.00753 },
    ],
  },
  "烧烤": {
    label: "🍢 纽约烧烤场地",
    venues: [
      { name: "Gunbae Tribeca", address: "67 Murray St, New York", lat: 40.71457, lng: -74.01035 },
      { name: "Tofu Tofu", address: "96 Bowery, New York", lat: 40.71763, lng: -73.99543 },
      { name: "KOBA Korean BBQ", address: "136 William St, New York", lat: 40.70921, lng: -74.00635 },
      { name: "Antoya Korean BBQ", address: "37 W 32nd St, New York", lat: 40.74803, lng: -73.98726 },
      { name: "KPOT Korean BBQ & Hot Pot", address: "430 Albee Sq, Brooklyn", lat: 40.69086, lng: -73.98366 },
    ],
  },
  "摄影": {
    label: "📸 纽约摄影场地",
    venues: [
      { name: "Headshot Photography", address: "15 Warren St, New York", lat: 40.71368, lng: -74.0078 },
      { name: "Dune Studios", address: "55 Water St, New York", lat: 40.70331, lng: -74.00889 },
      { name: "NY Image Studio", address: "68 Jay St, Brooklyn", lat: 40.70273, lng: -73.98678 },
      { name: "Fulton Street Studio", address: "139 Fulton St #418, New York", lat: 40.71043, lng: -74.00767 },
    ],
  },
  "汉服": {
    label: "👘 汉服活动集合地",
    venues: [
      { name: "Flushing Town Hall", address: "137-35 Northern Blvd, Flushing", lat: 40.76375, lng: -73.83003 },
      { name: "China Institute of America", address: "100 Washington St, New York", lat: 40.70845, lng: -74.01474 },
      { name: "Museum of Chinese in America", address: "215 Centre St, New York", lat: 40.71937, lng: -73.99904 },
    ],
  },
  "City Walk": {
    label: "🏙️ City Walk 集合地",
    venues: [
      { name: "Central Park", address: "240 Central Park S, New York", lat: 40.78261, lng: -73.96555 },
      { name: "Brooklyn Bridge", address: "Bridge Park Drive, New York", lat: 40.70277, lng: -73.99545 },
      { name: "Times Square", address: "1560 Broadway, New York", lat: 40.75797, lng: -73.98554 },
    ],
  },
  "瑜伽": {
    label: "🧘 纽约瑜伽场地",
    venues: [
      { name: "Yoga Loft Manhattan", address: "Inside Chain Theatre, 312 W 36th St. 4th floor, New York", lat: 40.75372, lng: -73.99326 },
      { name: "Sky Ting Yoga", address: "324 Lafayette St 4th floor, New York", lat: 40.7256, lng: -73.99526 },
      { name: "Modo Yoga", address: "109 Metropolitan Ave, Brooklyn", lat: 40.71668, lng: -73.96293 },
    ],
  },
  "K歌": {
    label: "🎤 纽约K歌场地",
    venues: [
      { name: "Karaoke Duet 35", address: "53 W 35th St 2nd floor, New York", lat: 40.75014, lng: -73.98636 },
      { name: "Gagopa Karaoke", address: "28 W 32nd St, New York", lat: 40.74761, lng: -73.98708 },
      { name: "POP Karaoke | Koreatown NYC", address: "34 W 32nd St Fl 9, New York", lat: 40.74781, lng: -73.98726 },
    ],
  },
  "密室逃脱": {
    label: "🔐 纽约密室逃脱场地",
    venues: [
      { name: "BrainXcape Escape Room NYC", address: "160 Broadway 3rd floor, New York", lat: 40.70942, lng: -74.01008 },
      { name: "PanIQ Escape Room NYC", address: "39 W 32nd St, New York", lat: 40.74808, lng: -73.98741 },
      { name: "The Escape Game NYC", address: "295 Madison Ave, New York", lat: 40.75201, lng: -73.97981 },
    ],
  },
  "游乐园": {
    label: "🎢 纽约游乐园场地",
    venues: [
      { name: "Luna Park in Coney Island", address: "1000 Surf Ave, Brooklyn", lat: 40.57516, lng: -73.9785 },
      { name: "Deno's Wonder Wheel Amusement Park", address: "3059 W 12th St, Brooklyn", lat: 40.57351, lng: -73.97922 },
      { name: "Adventureland", address: "2245 Broadhollow Rd, Farmingdale", lat: 40.75257, lng: -73.41988 },
      { name: "Playland Park", address: "1 Playland Pkwy, Rye", lat: 40.96513, lng: -73.67516 },
    ],
  },
  "水上乐园": {
    label: "🛝 纽约水上乐园场地",
    venues: [
      { name: "Splish Splash Water Park", address: "2549 Splish Splash Dr, Calverton", lat: 40.92082, lng: -72.72951 },
      { name: "DreamWorks Water Park", address: "1 American Dream Wy, East Rutherford", lat: 40.80731, lng: -74.06882 },
      { name: "Six Flags Hurricane Harbor", address: "1 Six Flags Blvd, Jackson Township", lat: 40.14657, lng: -74.43887 },
    ],
  },
  "狼人杀": {
    label: "🐺 纽约狼人杀场地",
    venues: [
      { name: "Chess NYC Play N’ Go™", address: "108 Wooster St Ste C2, New York", lat: 40.72466, lng: -74.0004 },
      { name: "The Uncommons", address: "230 Thompson St, New York", lat: 40.72944, lng: -73.99874 },
      { name: "Brooklyn Game Knight", address: "86 34th St Unit 06 01 d117, New York", lat: 40.65683, lng: -74.00573 },
    ],
  },
  "德州扑克": {
    label: "♠️ 纽约德州扑克场地",
    venues: [
      { name: "NYC Poker Clubs", address: "270 W 36th St., New York", lat: 40.75329, lng: -73.99225 },
      { name: "Social Poker NYC", address: "324 7th Ave, New York", lat: 40.75437, lng: -73.99442 },
    ],
  },
  "塔罗牌": {
    label: "🔮 纽约塔罗牌场地",
    venues: [
      { name: "Namaste Bookshop", address: "2 W 14th St, New York", lat: 40.73593, lng: -73.99393 },
      { name: "Spiritual House of Intuition", address: "150 E 65th St, New York", lat: 40.76551, lng: -73.96456 },
    ],
  },
  "牌类": {
    label: "🎴 纽约牌类场地",
    venues: [
      { name: "Chess NYC Play N’ Go™", address: "108 Wooster St Ste C2, New York", lat: 40.72466, lng: -74.0004 },
      { name: "The Uncommons", address: "230 Thompson St, New York", lat: 40.72944, lng: -73.99874 },
      { name: "Brooklyn Game Knight", address: "86 34th St Unit 06 01 d117, New York", lat: 40.65683, lng: -74.00573 },
    ],
  },
  "游戏室": {
    label: "🎮 纽约游戏室场地",
    venues: [
      { name: "Barcade - FIDI", address: "10 Cortlandt St, New York", lat: 40.71009, lng: -74.01039 },
      { name: "Dave & Buster's", address: "625 Atlantic Ave, Brooklyn", lat: 40.68345, lng: -73.97456 },
      { name: "Barcade", address: "148 W 24th St, New York", lat: 40.74434, lng: -73.99446 },
      { name: "Chinatown Fair Family Fun Center", address: "8 Mott St, New York", lat: 40.71402, lng: -73.9986 },
    ],
  },
  "打篮球": {
    label: "🏀 纽约打篮球场地",
    venues: [
      { name: "Brooklyn Bridge Park Basketball Courts", address: "150 Furman St, New York", lat: 40.69953, lng: -73.99894 },
      { name: "Basketball City", address: "299 South St, New York", lat: 40.70997, lng: -73.98466 },
    ],
  },
  "晨跑": {
    label: "🌅 晨跑集合地",
    venues: [
      { name: "Central Park", address: "240 Central Park S, New York", lat: 40.78261, lng: -73.96555 },
      { name: "Prospect Park", address: "Prospect Ave &, 6th Ave, New York", lat: 40.6602, lng: -73.96895 },
      { name: "Flushing Meadows Corona Park", address: "Grand Central Pkwy, Corona", lat: 40.73995, lng: -73.84173 },
      { name: "Hudson River Park", address: "Hudson River Greenway, New York", lat: 40.71952, lng: -74.0128 },
    ],
  },
  "桌游": {
    label: "🎲 纽约桌游场地",
    venues: [
      { name: "Chess NYC Play N’ Go™", address: "108 Wooster St Ste C2, New York", lat: 40.72466, lng: -74.0004 },
      { name: "The Uncommons", address: "230 Thompson St, New York", lat: 40.72944, lng: -73.99874 },
      { name: "Brooklyn Game Knight", address: "86 34th St Unit 06 01 d117, New York", lat: 40.65683, lng: -74.00573 },
    ],
  },
  "剧本杀": {
    label: "📖 纽约剧本杀场地",
    venues: [
      { name: "BrainXcape Escape Room NYC", address: "160 Broadway 3rd floor, New York", lat: 40.70942, lng: -74.01008 },
      { name: "PanIQ Escape Room NYC", address: "39 W 32nd St, New York", lat: 40.74808, lng: -73.98741 },
      { name: "The Escape Game NYC", address: "295 Madison Ave, New York", lat: 40.75201, lng: -73.97981 },
    ],
  },
  "台球": {
    label: "🎱 纽约台球场地",
    venues: [
      { name: "Sour Mouse", address: "110 Delancey St, New York", lat: 40.71884, lng: -73.98844 },
      { name: "Blatt Billiards", address: "330 W 38th St, New York", lat: 40.75535, lng: -73.99334 },
      { name: "Amsterdam Billiards", address: "110 E 11th St, New York", lat: 40.73165, lng: -73.98989 },
    ],
  },
  "保龄球": {
    label: "🎳 纽约保龄球场地",
    venues: [
      { name: "The Gutter L.E.S.", address: "77 Essex St, New York", lat: 40.71801, lng: -73.98858 },
      { name: "Lucky Strike Times Square", address: "222 W 44th St, New York", lat: 40.75759, lng: -73.9873 },
      { name: "Lucky Strike Chelsea Piers", address: "60 Chelsea Piers, New York", lat: 40.74661, lng: -74.0099 },
      { name: "Brooklyn Bowl", address: "61 Wythe Ave, Brooklyn", lat: 40.72193, lng: -73.95762 },
    ],
  },
  "乒乓球": {
    label: "🏓 纽约乒乓球场地",
    venues: [
      { name: "PingPod", address: "42 Allen St, New York", lat: 40.71623, lng: -73.99156 },
      { name: "SPIN New York Flatiron", address: "48 E 23rd St, New York", lat: 40.74036, lng: -73.98693 },
      { name: "Wang Chen Table Tennis Club", address: "250 W 100th St, New York", lat: 40.79746, lng: -73.97074 },
    ],
  },
  "网球": {
    label: "🎾 纽约网球场地",
    venues: [
      { name: "Super Duper Tennis", address: "222 Broadway, New York", lat: 40.71077, lng: -74.00847 },
      { name: "Court 16 Manhattan-FiDi – Tennis & Pickleball", address: "28 Liberty St, New York", lat: 40.70776, lng: -74.00886 },
      { name: "Washington Market Park Tennis Court", address: "Washington Market Park Chambers St. &, Tribeca Bridge, New York", lat: 40.71718, lng: -74.01232 },
    ],
  },
  "游泳": {
    label: "🏊 纽约游泳场地",
    venues: [
      { name: "Astoria Pool", address: "19TH St, Astoria", lat: 40.77888, lng: -73.9226 },
      { name: "Hamilton Fish Pool", address: "Stanton St. &, Pitt St, New York", lat: 40.71961, lng: -73.98076 },
      { name: "Asphalt Green", address: "212 N End Ave, New York", lat: 40.71599, lng: -74.0149 },
      { name: "Chelsea Piers", address: "62 Chelsea Piers, New York", lat: 40.74828, lng: -74.00842 },
    ],
  },
  "健身": {
    label: "🏋️ 纽约健身场地",
    venues: [
      { name: "Planet Fitness", address: "61-10 Queens Blvd, New York", lat: 40.74111, lng: -73.90423 },
      { name: "Chelsea Piers Fitness", address: "265 Schermerhorn St, Brooklyn", lat: 40.68803, lng: -73.98313 },
    ],
  },
  "看电影": {
    label: "🎬 纽约看电影场地",
    venues: [
      { name: "AMC Empire 25", address: "234 W 42nd St, New York", lat: 40.75672, lng: -73.98897 },
      { name: "Regal Tangram", address: "133-36 37th Ave, Flushing", lat: 40.76036, lng: -73.8336 },
      { name: "Alamo Drafthouse Cinema Brooklyn", address: "445 Albee Square W, Brooklyn", lat: 40.6913, lng: -73.98323 },
      { name: "AMC Bay Terrace", address: "211-01 26th Ave, New York", lat: 40.77896, lng: -73.77903 },
    ],
  },
  "演唱会": {
    label: "🎵 纽约演唱会场地",
    venues: [
      { name: "Radio City Music Hall", address: "1260 6th Ave, New York", lat: 40.75998, lng: -73.97996 },
      { name: "Madison Square Garden", address: "4 Pennsylvania Plz, New York", lat: 40.75055, lng: -73.99355 },
      { name: "Beacon Theatre", address: "2124 Broadway, New York", lat: 40.78053, lng: -73.98108 },
      { name: "Carnegie Hall", address: "881 7th Ave, New York", lat: 40.76512, lng: -73.97992 },
    ],
  },
  "脱口秀": {
    label: "🎙️ 纽约脱口秀场地",
    venues: [
      { name: "Tribeca Comedy Club", address: "22 Warren St, New York", lat: 40.71432, lng: -74.00775 },
      { name: "Comedy Village", address: "352 W 44th St, New York", lat: 40.75925, lng: -73.99122 },
      { name: "Polite Chuckle", address: "137 Grand St, New York", lat: 40.72014, lng: -73.99974 },
      { name: "ComedySportz New York City", address: "68-117 Jay St, New York", lat: 40.70277, lng: -73.98682 },
      { name: "Sesh Comedy", address: "55 Chrystie St, New York", lat: 40.71646, lng: -73.99489 },
    ],
  },
  "百老汇": {
    label: "🎭 纽约百老汇场地",
    venues: [
      { name: "Majestic Theatre", address: "245 W 44th St, New York", lat: 40.75833, lng: -73.98812 },
      { name: "Gershwin Theatre", address: "Gershwin Theatre, 222 W 51st St, New York", lat: 40.76255, lng: -73.98496 },
      { name: "Richard Rodgers Theatre", address: "226 W 46th St, New York", lat: 40.7591, lng: -73.9866 },
      { name: "Booth Theatre", address: "222 W 45th St, New York", lat: 40.75844, lng: -73.98693 },
    ],
  },
  "爵士乐": {
    label: "🎷 纽约爵士乐场地",
    venues: [
      { name: "The Django", address: "2 6th Ave, New York", lat: 40.71923, lng: -74.00499 },
      { name: "Jazz at Lincoln Center", address: "10 Columbus Cir, New York", lat: 40.76846, lng: -73.98319 },
      { name: "One Flight Up", address: "108 Greenwich St, New York", lat: 40.70862, lng: -74.01362 },
      { name: "Birdland Jazz Club", address: "315 W 44th St, New York", lat: 40.75901, lng: -73.98972 },
      { name: "Close Up", address: "154 Orchard St, New York", lat: 40.72076, lng: -73.98851 },
    ],
  },
  "博物馆": {
    label: "🏛️ 纽约博物馆场地",
    venues: [
      { name: "The Metropolitan Museum of Art", address: "1000 5th Ave, New York", lat: 40.77944, lng: -73.96324 },
      { name: "American Museum of Natural History", address: "200 Central Park W, New York", lat: 40.78132, lng: -73.97397 },
      { name: "Museum of Modern Art", address: "11 W 53rd St, New York", lat: 40.76135, lng: -73.97768 },
      { name: "Brooklyn Museum", address: "200 Eastern Pkwy, Brooklyn", lat: 40.67119, lng: -73.96359 },
    ],
  },
  "展览": {
    label: "🖼️ 纽约展览场地",
    venues: [
      { name: "One Art Space", address: "23 Warren St, New York", lat: 40.71421, lng: -74.00817 },
      { name: "Montague Contemporary", address: "526 W 26th St 4th Floor, New York", lat: 40.75012, lng: -74.0042 },
      { name: "Hercules Art Studio Program", address: "25 Park Pl, New York", lat: 40.71341, lng: -74.00873 },
      { name: "Karma Gallery", address: "549 W 26th St, New York", lat: 40.75068, lng: -74.00482 },
      { name: "High Noon Gallery", address: "68 Reade St, New York", lat: 40.71526, lng: -74.00668 },
    ],
  },
  "市集": {
    label: "🛍️ 纽约市集场地",
    venues: [
      { name: "The Good Flea NYC", address: "Canal St, 411 W Broadway, New York", lat: 40.71919, lng: -74.00233 },
      { name: "Brooklyn Flea", address: "80 Pearl St, Brooklyn", lat: 40.70338, lng: -73.98816 },
      { name: "Brooklyn Bazaar Dumbo", address: "68 Jay St, New York", lat: 40.70302, lng: -73.9868 },
    ],
  },
  "游船": {
    label: "🚢 纽约游船场地",
    venues: [
      { name: "City Cruises New York Pier 15", address: "78 South St, New York", lat: 40.70511, lng: -74.00408 },
      { name: "City Cruises New York Pier 40", address: "353 West St, New York", lat: 40.72913, lng: -74.01271 },
      { name: "Chelsea Piers Marina", address: "59 Chelsea Piers Ste 5915, New York", lat: 40.74568, lng: -74.00873 },
    ],
  },
  "观景台": {
    label: "🔭 纽约观景台场地",
    venues: [
      { name: "Empire State Building 观景台", address: "350 5th Ave, New York", lat: 40.74905, lng: -73.98566 },
      { name: "One World Observatory", address: "117 West St, New York", lat: 40.71304, lng: -74.01339 },
      { name: "Top of the Rock", address: "30 Rockefeller Plaza, New York", lat: 40.759, lng: -73.97932 },
    ],
  },
  "动物园": {
    label: "🦁 纽约动物园场地",
    venues: [
      { name: "Prospect Park Zoo", address: "450 Flatbush Ave, Brooklyn", lat: 40.66567, lng: -73.96447 },
      { name: "Staten Island Zoo", address: "614 Broadway, Staten Island", lat: 40.62533, lng: -74.11498 },
      { name: "Bronx Zoo", address: "2300 Southern Blvd, Bronx", lat: 40.85014, lng: -73.87672 },
    ],
  },
  "水族馆": {
    label: "🐠 纽约水族馆场地",
    venues: [
      { name: "New York Aquarium", address: "602 Surf Ave, Brooklyn", lat: 40.57469, lng: -73.97356 },
      { name: "SEA LIFE New Jersey Aquarium", address: "1 American Dream Way, East Rutherford", lat: 40.80914, lng: -74.06915 },
      { name: "The Maritime Aquarium at Norwalk", address: "10 N Water St, Norwalk", lat: 41.10115, lng: -73.4166 },
    ],
  },
  "滑冰": {
    label: "⛸️ 纽约滑冰场地",
    venues: [
      { name: "The Rink at Brookfield Place", address: "Three World Financial Center, 230 Vesey St, New York", lat: 40.71306, lng: -74.01547 },
      { name: "Wollman Rink", address: "830 5th Ave, New York", lat: 40.76778, lng: -73.97447 },
      { name: "Winterland", address: "89 S St Viaduct, New York", lat: 40.70558, lng: -74.00137 },
      { name: "Glide at Brooklyn Bridge Park", address: "Emily Warren Roebling Plaza, Brooklyn Bridge Park, New York", lat: 40.70388, lng: -73.99403 },
    ],
  },
  "烹饪课": {
    label: "👩‍🍳 纽约烹饪课场地",
    venues: [
      { name: "Evento", address: "75 Murray St, New York", lat: 40.71473, lng: -74.01067 },
      { name: "Julie Sahni's", address: "101 Clark St, New York", lat: 40.69742, lng: -73.99248 },
      { name: "Cooking by the Book", address: "13 Worth St, New York", lat: 40.71803, lng: -74.00808 },
      { name: "CocuSocial", address: "69 Charlton St, New York", lat: 40.72711, lng: -74.00593 },
      { name: "Kitsby Studio", address: "393 Broadway 5th floor, New York", lat: 40.71856, lng: -74.00297 },
    ],
  },
  "舞蹈课": {
    label: "💃 纽约舞蹈课场地",
    venues: [
      { name: "Downtown Dance Factory", address: "291 Broadway, New York", lat: 40.71486, lng: -74.00595 },
      { name: "Gibney 890 Broadway", address: "890 Broadway, New York", lat: 40.73862, lng: -73.98977 },
      { name: "Dance with Miss Rachel - TRIBECA", address: "19 Warren St, New York", lat: 40.71397, lng: -74.00778 },
      { name: "Forward Space", address: "24 Spring St, New York", lat: 40.72145, lng: -73.99521 },
      { name: "The Platform", address: "181 Broadway, New York", lat: 40.71015, lng: -74.01 },
    ],
  },
  "射箭": {
    label: "🏹 纽约射箭场地",
    venues: [
      { name: "Gotham Archery", address: "73 Allen St 2nd Floor, New York", lat: 40.71771, lng: -73.99144 },
      { name: "Gotham Archery", address: "480 Baltic St, Brooklyn", lat: 40.68248, lng: -73.98594 },
      { name: "Jersey City Archery", address: "7 Sherman Ave, Jersey City", lat: 40.74114, lng: -74.04938 },
      { name: "Metropolitan Rod & Gun Club", address: "162 Pacific St, Brooklyn", lat: 40.68936, lng: -73.9943 },
      { name: "Hidden Gems Archery", address: "576 3rd Ave, Brooklyn", lat: 40.66776, lng: -73.99436 },
    ],
  },
  "卡丁车": {
    label: "🏎️ 纽约卡丁车场地",
    venues: [
      { name: "RPM Raceway", address: "99 Caven Point Rd, Jersey City", lat: 40.6997, lng: -74.0732 },
      { name: "Supercharged Entertainment", address: "987 US Highway 1, Edison", lat: 40.52034, lng: -74.37025 },
    ],
  },
  "VR游戏": {
    label: "🥽 纽约VR游戏场地",
    venues: [
      { name: "Barcade - FIDI", address: "10 Cortlandt St, New York", lat: 40.71009, lng: -74.01039 },
      { name: "Tidal Force VR", address: "166 5th Ave 2 Floor, New York", lat: 40.74072, lng: -73.99062 },
      { name: "Chinatown Fair Family Fun Center", address: "8 Mott St, New York", lat: 40.71402, lng: -73.9986 },
    ],
  },
  "夜市": {
    label: "🌃 纽约夜市场地",
    venues: [
      { name: "Chinatown Night Market", address: "Forsyth St &, Canal St, New York", lat: 40.71541, lng: -73.99457 },
      { name: "UNION SQUARE NIGHT MARKET BY URBANSPACE", address: "Union Square W, New York", lat: 40.73513, lng: -73.99082 },
    ],
  },
  "美食节": {
    label: "🍡 纽约美食节场地",
    venues: [
      { name: "Chinatown Night Market", address: "Forsyth St &, Canal St, New York", lat: 40.71541, lng: -73.99457 },
      { name: "Smorgasburg WTC", address: "185 Greenwich St, New York", lat: 40.71185, lng: -74.01141 },
      { name: "UNION SQUARE NIGHT MARKET BY URBANSPACE", address: "Union Square W, New York", lat: 40.73513, lng: -73.99082 },
    ],
  },
  "街头表演": {
    label: "🤹 街头表演集合地",
    venues: [
      { name: "Washington Square Park", address: "29 MacDougal St, New York", lat: 40.73089, lng: -73.99733 },
      { name: "Union Square", address: "Union Square W, New York", lat: 40.73564, lng: -73.99097 },
    ],
  },
  "插花": {
    label: "💐 纽约插花场地",
    venues: [
      { name: "The Bloom Florist", address: "23 Murray St, New York", lat: 40.71371, lng: -74.00836 },
      { name: "FlowerSchool New York", address: "253 W 28th St, New York", lat: 40.74828, lng: -73.99559 },
      { name: "Amaranth Floral Atelier", address: "27 Barclay St, New York", lat: 40.71263, lng: -74.00921 },
      { name: "Ikebana Flower New York", address: "1133 Broadway, New York", lat: 40.74373, lng: -73.98933 },
      { name: "F‍l‍o‍w‍e‍r‍ ‍D‍e‍l‍i‍v‍e‍r‍y‍ ‍F‍i‍n‍a‍n‍c‍i‍a‍l‍ ‍D‍i‍s‍t‍r‍i‍c‍t", address: "100 Church St #1100, New York", lat: 40.71332, lng: -74.01011 },
    ],
  },
  "茶艺": {
    label: "🍵 纽约茶艺场地",
    venues: [
      { name: "Tea Dealers & Ceramics", address: "90 Hudson St, New York", lat: 40.71875, lng: -74.00853 },
      { name: "Ten Ren's Tea and Ginseng Company", address: "73 Mott St, New York", lat: 40.71635, lng: -73.99815 },
      { name: "F W Mocha At Silkroad", address: "30 Mott St, New York", lat: 40.71466, lng: -73.99872 },
      { name: "Chicha San Chen", address: "72-74 Bayard St, New York", lat: 40.71572, lng: -73.99823 },
      { name: "Miss Du's Tea Shop", address: "33 Pell St, New York", lat: 40.71487, lng: -73.9986 },
    ],
  },
  "品酒": {
    label: "🍷 纽约品酒场地",
    venues: [
      { name: "freddy’s tribeca", address: "76 Chambers St, New York", lat: 40.71429, lng: -74.00691 },
      { name: "Moore Wine", address: "300 W 22nd St, New York", lat: 40.74468, lng: -73.99947 },
      { name: "Chambers", address: "94 Chambers St, New York", lat: 40.71464, lng: -74.00749 },
      { name: "The Cloud One Lounge", address: "133 Greenwich St, New York", lat: 40.70942, lng: -74.01282 },
      { name: "Della's", address: "66 W Broadway, New York", lat: 40.71463, lng: -74.01013 },
    ],
  },
  "志愿者": {
    label: "🤝 纽约志愿者场地",
    venues: [
      { name: "Food Bank For New York City", address: "39 Broadway, New York", lat: 40.70631, lng: -74.01315 },
    ],
  },
  "亲子活动": {
    label: "👨‍👩‍👧 纽约亲子活动场地",
    venues: [
      { name: "Brooklyn Children's Museum", address: "145 Brooklyn Ave, Brooklyn", lat: 40.67439, lng: -73.94411 },
      { name: "Children's Museum of Manhattan", address: "212 W 83rd St, New York", lat: 40.78599, lng: -73.97725 },
      { name: "New York Hall of Science", address: "47-01 111th St, Corona", lat: 40.74733, lng: -73.85188 },
      { name: "Bronx Zoo", address: "2300 Southern Blvd, Bronx", lat: 40.85014, lng: -73.87672 },
    ],
  },
  "宠物聚会": {
    label: "🐶 纽约宠物聚会场地",
    venues: [
      { name: "Kensington Dog Run", address: "397 Coney Island Ave, Brooklyn", lat: 40.64913, lng: -73.97138 },
      { name: "Gotham Park", address: "1 Rose St, New York", lat: 40.7115, lng: -74.00282 },
      { name: "Brooklyn Paws", address: "110 York St, Brooklyn", lat: 40.70146, lng: -73.98695 },
    ],
  },
  "飞镖": {
    label: "🎯 纽约飞镖场地",
    venues: [
      { name: "Chambers", address: "94 Chambers St, New York", lat: 40.71464, lng: -74.00749 },
      { name: "Bleecker Street Bar", address: "648 Broadway, New York", lat: 40.72658, lng: -73.99537 },
      { name: "Laissez Faire", address: "10 Theatre Alley, New York", lat: 40.71131, lng: -74.00693 },
      { name: "Live Axe", address: "96 Lafayette St, New York", lat: 40.71765, lng: -74.00144 },
      { name: "Nassau Bar", address: "118 Nassau St, New York", lat: 40.71079, lng: -74.00693 },
    ],
  },
  "植物园": {
    label: "🌷 纽约植物园场地",
    venues: [
      { name: "New York Botanical Garden", address: "2900 Southern Blvd, Bronx", lat: 40.86229, lng: -73.8774 },
      { name: "Winter Garden", address: "230 Vesey St, New York", lat: 40.71317, lng: -74.01541 },
      { name: "NYU Native Woodland Garden", address: "Schwartz Plaza, New York", lat: 40.72916, lng: -73.99692 },
    ],
  },
  "高空绳索": {
    label: "🪢 Skyline/绳索场地",
    venues: [
      { name: "Boundless Adventures", address: "735 Anderson Hill Rd, Purchase", lat: 41.04554, lng: -73.69678 },
      { name: "The Adventure Park at Long Island", address: "75 Colonial Springs Rd, Wheatley Heights", lat: 40.76275, lng: -73.37691 },
      { name: "Bronx Zoo Treetop Adventure 高空绳索", address: "Boston Rd &, E 180th St, New York", lat: 40.84266, lng: -73.87813 },
      { name: "Alley Pond Adventure Course", address: "Alley Pond Park, New York", lat: 40.74277, lng: -73.74113 },
    ],
  },
  "射击": {
    label: "🎯 打枪场地（射击场）",
    venues: [
      { name: "Westside Rifle & Pistol Range", address: "20 W 20th St, New York", lat: 40.7401, lng: -73.99235 },
      { name: "New Jersey Firearms Academy", address: "174 Danforth Ave, Jersey City", lat: 40.69763, lng: -74.09212 },
      { name: "Bay Ridge Range", address: "6716 Fort Hamilton Pkwy, Brooklyn", lat: 40.62941, lng: -74.01131 },
    ],
  },
  "打飞碟": {
    label: "🛸 打飞碟场地",
    venues: [
      { name: "Thunder Mountain Skeet & Trap", address: "1 Morris Rd, Ringwood", lat: 41.13233, lng: -74.23433 },
      { name: "Suffolk CountyTrap, Skeet & Sporting clays", address: "165 Gerard Rd, Yaphank", lat: 40.81042, lng: -72.90279 },
      { name: "Blue Mountain Sportsman Center", address: "183 Watch Hill Rd, Cortlandt Manor", lat: 41.2576, lng: -73.89907 },
    ],
  },
  "陶艺": {
    label: "🏺 纽约陶艺场地",
    venues: [
      { name: "Chambers Pottery Classes", address: "153 Chambers St, New York", lat: 40.71594, lng: -74.01004 },
      { name: "Blue Room Pottery Studio", address: "440 Union St, Brooklyn", lat: 40.67997, lng: -73.99007 },
      { name: "Tribeca ClayWorks", address: "120 Warren St, New York", lat: 40.7163, lng: -74.01234 },
      { name: "Gasworks NYC", address: "673 5th Ave, Brooklyn", lat: 40.66171, lng: -73.99268 },
      { name: "Color Me Mine", address: "123 Baxter St, New York", lat: 40.71818, lng: -73.99879 },
    ],
  },
  "语言交换": {
    label: "🗣️ 纽约语言交换场地",
    venues: [
      { name: "Queens Public Library", address: "31-32 Union St, Flushing", lat: 40.76928, lng: -73.82674 },
      { name: "New York Public Library - Stephen A. Schwarzman Building", address: "476 5th Ave, New York", lat: 40.75311, lng: -73.98212 },
      { name: "Central Library", address: "10 Grand Army Plz, Brooklyn", lat: 40.67206, lng: -73.96818 },
    ],
  },
  "读书会": {
    label: "📚 纽约读书会场地",
    venues: [
      { name: "Queens Public Library at Flushing", address: "41-17 Main St, Flushing", lat: 40.75788, lng: -73.829 },
      { name: "Chatham Square Library", address: "33 E Broadway, New York", lat: 40.71336, lng: -73.9965 },
      { name: "New Amsterdam Library", address: "9 Murray St, New York", lat: 40.71359, lng: -74.0079 },
      { name: "Seward Park Library", address: "192 E Broadway, New York", lat: 40.71441, lng: -73.98855 },
    ],
  },
  "电子游戏": {
    label: "🕹️ 纽约电子游戏场地",
    venues: [
      { name: "Barcade - FIDI", address: "10 Cortlandt St, New York", lat: 40.71009, lng: -74.01039 },
      { name: "Tidal Force VR", address: "166 5th Ave 2 Floor, New York", lat: 40.74072, lng: -73.99062 },
      { name: "J & L Game", address: "1026 6th Ave, New York", lat: 40.75256, lng: -73.98562 },
      { name: "Chinatown Fair Family Fun Center", address: "8 Mott St, New York", lat: 40.71402, lng: -73.9986 },
    ],
  },
  "看球赛": {
    label: "🏟️ 纽约看球赛场地",
    venues: [
      { name: "Yankee Stadium", address: "1 E 161st St, Bronx", lat: 40.82964, lng: -73.92617 },
      { name: "Citi Field", address: "38-15 126th Pl, New York", lat: 40.75555, lng: -73.84457 },
      { name: "Madison Square Garden", address: "4 Pennsylvania Plz, New York", lat: 40.75055, lng: -73.99355 },
      { name: "Barclays Center", address: "620 Atlantic Ave, Brooklyn", lat: 40.68275, lng: -73.9754 },
      { name: "UBS Arena", address: "Belmont Hall, 2400 Hempstead Tpke, Elmont", lat: 40.7118, lng: -73.72604 },
    ],
  },
  "画画": {
    label: "🎨 纽约画画场地",
    venues: [
      { name: "Muse Paintbar", address: "329 Greenwich St, New York", lat: 40.7177, lng: -74.01042 },
    ],
  },
  "书法": {
    label: "🖌️ 纽约书法场地",
    venues: [
      { name: "Flushing Town Hall", address: "137-35 Northern Blvd, Flushing", lat: 40.76375, lng: -73.83003 },
      { name: "China Institute of America", address: "100 Washington St, New York", lat: 40.70845, lng: -74.01474 },
      { name: "Museum of Chinese in America", address: "215 Centre St, New York", lat: 40.71937, lng: -73.99904 },
    ],
  },
};
