import { integer, primaryKey, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

const now = () => new Date();

export const profiles = sqliteTable("profiles", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  age: integer("age"),
  gender: text("gender").notNull().default(""),
  home: text("home").notNull().default(""),
  city: text("city").notNull().default(""),
  languages: text("languages").notNull().default("[]"),
  interests: text("interests").notNull().default("[]"),
  bio: text("bio").notNull().default(""),
  // 新用户注册流程：从哪知道我们、家乡国家（含国旗）、Instagram、玩家类型（JSON 数组，最多2个）、下一个目的地
  hearFrom: text("hear_from").notNull().default(""),
  homeCountry: text("home_country").notNull().default(""),
  instagram: text("instagram").notNull().default(""),
  travelerTypes: text("traveler_types").notNull().default("[]"),
  destination: text("destination").notNull().default(""),
  photoBlobKey: text("photo_blob_key"),
  // 每个人可以拥有三张头像照片
  photo2BlobKey: text("photo2_blob_key"),
  photo3BlobKey: text("photo3_blob_key"),
  // 个人页顶部背景图
  coverBlobKey: text("cover_blob_key"),
  emoji: text("emoji").notNull().default("🧳"),
  color: text("color").notNull().default("#FF4D6D"),
  // 隐身：打开后定位关掉，别人附近搭子/地图/摇一摇都看不到我
  invisible: integer("invisible").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
});

export const activities = sqliteTable("activities", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  hostKey: text("host_key").notNull(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  city: text("city").notNull(),
  place: text("place").notNull().default(""),
  startsAt: text("starts_at").notNull(),
  maxPeople: integer("max_people").notNull().default(6),
  note: text("note").notNull().default(""),
  womenOnly: integer("women_only").notNull().default(0),
  lat: real("lat"),
  lng: real("lng"),
  // 活动详情（照群里活动帖的格式）：路线景点、长度、爬升、等级、星级、装备等
  spots: text("spots").notNull().default(""),
  routeLength: text("route_length").notNull().default(""),
  elevation: text("elevation").notNull().default(""),
  level: text("level").notNull().default(""),
  ratings: text("ratings").notNull().default("{}"),
  equipment: text("equipment").notNull().default(""),
  radioFreq: text("radio_freq").notNull().default(""),
  carpoolFee: text("carpool_fee").notNull().default(""),
  signupRules: text("signup_rules").notNull().default(""),
  disclaimer: text("disclaimer").notNull().default(""),
  disclaimerUrl: text("disclaimer_url").notNull().default(""),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
});

export const activityMembers = sqliteTable(
  "activity_members",
  {
    activityId: integer("activity_id").notNull(),
    profileKey: text("profile_key").notNull(),
    // 接龙报名信息：名字 + 地址 + 自驾/拼车，报名即同意免责声明
    signupName: text("signup_name").notNull().default(""),
    fromPlace: text("from_place").notNull().default(""),
    transport: text("transport").notNull().default(""),
    agreedWaiver: integer("agreed_waiver").notNull().default(0),
    joinedAt: integer("joined_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
  },
  (t) => [primaryKey({ columns: [t.activityId, t.profileKey] })],
);

// 拼车表：每个活动排几辆车，第一名是司机，按编号上各车
export const carpoolCars = sqliteTable("carpool_cars", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  activityId: integer("activity_id").notNull(),
  label: text("label").notNull().default(""),
  driverName: text("driver_name").notNull().default(""),
  passengers: text("passengers").notNull().default(""),
  pickupArea: text("pickup_area").notNull().default(""),
  pickupPlace: text("pickup_place").notNull().default(""),
  pickupTime: text("pickup_time").notNull().default(""),
  note: text("note").notNull().default(""),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
});

export const messages = sqliteTable("messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  threadKey: text("thread_key").notNull(),
  senderKey: text("sender_key").notNull(),
  senderName: text("sender_name").notNull(),
  text: text("text").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
});

export const trips = sqliteTable("trips", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  profileKey: text("profile_key").notNull(),
  city: text("city").notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull(),
  note: text("note").notNull().default(""),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
});

export const blocks = sqliteTable(
  "blocks",
  {
    blockerKey: text("blocker_key").notNull(),
    blockedKey: text("blocked_key").notNull(),
  },
  (t) => [primaryKey({ columns: [t.blockerKey, t.blockedKey] })],
);

export const reports = sqliteTable("reports", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  reporterKey: text("reporter_key").notNull(),
  targetKey: text("target_key").notNull(),
  reason: text("reason").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
});

export const reviews = sqliteTable("reviews", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  activityId: integer("activity_id").notNull(),
  fromKey: text("from_key").notNull(),
  toKey: text("to_key").notNull(),
  stars: integer("stars").notNull(),
  text: text("text").notNull().default(""),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
});

export const posts = sqliteTable("posts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  authorKey: text("author_key").notNull(),
  text: text("text").notNull(),
  place: text("place").notNull().default(""),
  category: text("category").notNull().default("爬山"),
  imageBlobKey: text("image_blob_key"),
  // 作品视频（个人页作品里发的视频，一条一个）
  videoBlobKey: text("video_blob_key"),
  // 作品置顶 + 可见范围（公开/仅朋友可见/仅自己可见）
  pinned: integer("pinned").notNull().default(0),
  visibility: text("visibility").notNull().default("公开"),
  // 发布攻略四项五星评分：风景指数 / 体力指数 / 探险指数 / 危险系数，0 = 没打分
  sceneryRating: integer("scenery_rating").notNull().default(0),
  fitnessRating: integer("fitness_rating").notNull().default(0),
  adventureRating: integer("adventure_rating").notNull().default(0),
  dangerRating: integer("danger_rating").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
});

// 朋友圈九宫格多图：一条动态最多9张
export const postImages = sqliteTable("post_images", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  postId: integer("post_id").notNull(),
  imageBlobKey: text("image_blob_key").notNull(),
  sort: integer("sort").notNull().default(0),
});

export const postLikes = sqliteTable(
  "post_likes",
  {
    postId: integer("post_id").notNull(),
    profileKey: text("profile_key").notNull(),
  },
  (t) => [primaryKey({ columns: [t.postId, t.profileKey] })],
);

// 自己创建的聊天群：创建人是群主，可以拉人、踢人、解散群
export const chatGroups = sqliteTable("chat_groups", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  ownerKey: text("owner_key").notNull(),
  name: text("name").notNull(),
  intro: text("intro").notNull().default(""),
  // 群类型/兴趣分类：聚餐、运动、滑雪…群头像用对应图标
  category: text("category").notNull().default("运动"),
  hidden: integer("hidden").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
});

export const chatGroupMembers = sqliteTable(
  "chat_group_members",
  {
    groupId: integer("group_id").notNull(),
    profileKey: text("profile_key").notNull(),
    role: text("role").notNull().default("member"),
    joinedAt: integer("joined_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
  },
  (t) => [primaryKey({ columns: [t.groupId, t.profileKey] })],
);

// 摇一摇：记录每个人最近一次摇的时间，摇到同一时间一起摇的人
export const shakePresence = sqliteTable("shake_presence", {
  profileKey: text("profile_key").primaryKey(),
  shookAt: integer("shook_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
});

// 攻略每条路线底下的照片：一条路线可多张，可一次多选上传
export const routeGuidePhotos = sqliteTable("route_guide_photos", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  guideKey: text("guide_key").notNull(),
  imageBlobKey: text("image_blob_key").notNull(),
  updatedBy: text("updated_by").notNull().default(""),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
});

// 加好友：单向申请；对方也加了我（或点了接受）就是好友
export const friends = sqliteTable(
  "friends",
  {
    requesterKey: text("requester_key").notNull(),
    targetKey: text("target_key").notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
  },
  (t) => [primaryKey({ columns: [t.requesterKey, t.targetKey] })],
);

// 餐厅评价：每个餐厅下面打星 + 写评价文字；一个人对一家店一条，可改可删
export const spotReviews = sqliteTable(
  "spot_reviews",
  {
    spotKey: text("spot_key").notNull(),
    profileKey: text("profile_key").notNull(),
    profileName: text("profile_name").notNull().default(""),
    stars: integer("stars").notNull(),
    text: text("text").notNull().default(""),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
    updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
  },
  (t) => [primaryKey({ columns: [t.spotKey, t.profileKey] })],
);

// 个人评价：像亚马逊评价商品一样给人打五颗星，一人对一人一条，可改
export const personRatings = sqliteTable(
  "person_ratings",
  {
    raterKey: text("rater_key").notNull(),
    targetKey: text("target_key").notNull(),
    stars: integer("stars").notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
    updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
  },
  (t) => [primaryKey({ columns: [t.raterKey, t.targetKey] })],
);

// 路线攻略点赞：攻略是内置路线（guide_key），一人一条，可取消
export const guideLikes = sqliteTable(
  "guide_likes",
  {
    guideKey: text("guide_key").notNull(),
    profileKey: text("profile_key").notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
  },
  (t) => [primaryKey({ columns: [t.guideKey, t.profileKey] })],
);

// 收藏（星星）：target_key 是 "guide:<路线key>" 或 "post:<动态id>"，一人一条，可取消
export const contentFavorites = sqliteTable(
  "content_favorites",
  {
    targetKey: text("target_key").notNull(),
    profileKey: text("profile_key").notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
  },
  (t) => [primaryKey({ columns: [t.targetKey, t.profileKey] })],
);

// 转发记录：转发给一位搭子记一条，数量就是转发数
export const contentShares = sqliteTable("content_shares", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  targetKey: text("target_key").notNull(),
  profileKey: text("profile_key").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
});

// 收藏夹：收藏的地点（图钉样式 + 备注 + 在哪些列表里，lists 是 JSON 数组）
export const savedPlaces = sqliteTable(
  "saved_places",
  {
    profileKey: text("profile_key").notNull(),
    spotKey: text("spot_key").notNull(),
    name: text("name").notNull().default(""),
    en: text("en").notNull().default(""),
    kind: text("kind").notNull().default(""),
    borough: text("borough").notNull().default(""),
    lat: real("lat").notNull().default(0),
    lng: real("lng").notNull().default(0),
    pinStyle: text("pin_style").notNull().default("🔖"),
    note: text("note").notNull().default(""),
    lists: text("lists").notNull().default("[]"),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
    updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
  },
  (t) => [primaryKey({ columns: [t.profileKey, t.spotKey] })],
);

// 收藏夹里自己新建的列表（四个默认列表不存表，界面固定显示）
export const savedLists = sqliteTable(
  "saved_lists",
  {
    profileKey: text("profile_key").notNull(),
    name: text("name").notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
  },
  (t) => [primaryKey({ columns: [t.profileKey, t.name] })],
);

// 谁看过主页：一个人看另一个人记一条（重复看更新时间），会员功能的数据来源
export const profileViews = sqliteTable(
  "profile_views",
  {
    viewerKey: text("viewer_key").notNull(),
    targetKey: text("target_key").notNull(),
    viewedAt: integer("viewed_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
  },
  (t) => [primaryKey({ columns: [t.viewerKey, t.targetKey] })],
);

// 磨坊会员开通意向登记（会员正式开通前先记下来）
export const membershipInterest = sqliteTable("membership_interest", {
  profileKey: text("profile_key").primaryKey(),
  plan: text("plan").notNull().default(""),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
});

// 个人设置：谁能发消息、通知开关、隐藏距离/性别
export const userSettings = sqliteTable("user_settings", {
  profileKey: text("profile_key").primaryKey(),
  messageFrom: text("message_from").notNull().default("everyone"),
  notifyProfileView: integer("notify_profile_view").notNull().default(1),
  notifyFriendRequest: integer("notify_friend_request").notNull().default(1),
  hideDistance: integer("hide_distance").notNull().default(0),
  hideGender: integer("hide_gender").notNull().default(0),
});

// 设置里提交的东西：举报问题、意见反馈、合作伙伴、创作者、评分、兑换码
export const settingsSubmissions = sqliteTable("settings_submissions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  profileKey: text("profile_key").notNull(),
  kind: text("kind").notNull(),
  text: text("text").notNull().default(""),
  stars: integer("stars").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
});

// 我对某个搭子的关系设置：备注、特别关注、分组、不让他看我的动态、不看他的动态
export const personPrefs = sqliteTable(
  "person_prefs",
  {
    ownerKey: text("owner_key").notNull(),
    targetKey: text("target_key").notNull(),
    remark: text("remark").notNull().default(""),
    special: integer("special").notNull().default(0),
    groupName: text("group_name").notNull().default(""),
    hideFrom: integer("hide_from").notNull().default(0),
    hideThem: integer("hide_them").notNull().default(0),
    updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull().$defaultFn(now),
  },
  (t) => [primaryKey({ columns: [t.ownerKey, t.targetKey] })],
);
