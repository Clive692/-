UPDATE profiles SET id = replace(id, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE id LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE activities SET host_key = replace(host_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE host_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE activity_members SET profile_key = replace(profile_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE profile_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE messages SET sender_key = replace(sender_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE sender_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE messages SET thread_key = replace(thread_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE thread_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE trips SET profile_key = replace(profile_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE profile_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE blocks SET blocker_key = replace(blocker_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE blocker_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE blocks SET blocked_key = replace(blocked_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE blocked_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE reports SET reporter_key = replace(reporter_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE reporter_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE reports SET target_key = replace(target_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE target_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE reviews SET from_key = replace(from_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE from_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE reviews SET to_key = replace(to_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE to_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE posts SET author_key = replace(author_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE author_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE post_likes SET profile_key = replace(profile_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE profile_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE chat_groups SET owner_key = replace(owner_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE owner_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE chat_group_members SET profile_key = replace(profile_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE profile_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE shake_presence SET profile_key = replace(profile_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE profile_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE route_guide_photos SET updated_by = replace(updated_by, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE updated_by LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE friends SET requester_key = replace(requester_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE requester_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE friends SET target_key = replace(target_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE target_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE spot_reviews SET profile_key = replace(profile_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE profile_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE person_ratings SET rater_key = replace(rater_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE rater_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE person_ratings SET target_key = replace(target_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE target_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE guide_likes SET profile_key = replace(profile_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE profile_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE content_favorites SET profile_key = replace(profile_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE profile_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE content_shares SET profile_key = replace(profile_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE profile_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE saved_places SET profile_key = replace(profile_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE profile_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE saved_lists SET profile_key = replace(profile_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE profile_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE profile_views SET viewer_key = replace(viewer_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE viewer_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE profile_views SET target_key = replace(target_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE target_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE membership_interest SET profile_key = replace(profile_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE profile_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE user_settings SET profile_key = replace(profile_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE profile_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE settings_submissions SET profile_key = replace(profile_key, 'peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y', 'u_15e520764aefae1c6888e9344025') WHERE profile_key LIKE '%peer:muse15ajf5thqw7z4csyuygkwsp5rec9v8svg9ngdmxvk6m5urq07tvjqp8ma4y%';
--> statement-breakpoint
UPDATE profiles SET id = replace(id, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE id LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE activities SET host_key = replace(host_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE host_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE activity_members SET profile_key = replace(profile_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE profile_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE messages SET sender_key = replace(sender_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE sender_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE messages SET thread_key = replace(thread_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE thread_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE trips SET profile_key = replace(profile_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE profile_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE blocks SET blocker_key = replace(blocker_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE blocker_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE blocks SET blocked_key = replace(blocked_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE blocked_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE reports SET reporter_key = replace(reporter_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE reporter_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE reports SET target_key = replace(target_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE target_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE reviews SET from_key = replace(from_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE from_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE reviews SET to_key = replace(to_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE to_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE posts SET author_key = replace(author_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE author_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE post_likes SET profile_key = replace(profile_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE profile_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE chat_groups SET owner_key = replace(owner_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE owner_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE chat_group_members SET profile_key = replace(profile_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE profile_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE shake_presence SET profile_key = replace(profile_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE profile_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE route_guide_photos SET updated_by = replace(updated_by, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE updated_by LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE friends SET requester_key = replace(requester_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE requester_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE friends SET target_key = replace(target_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE target_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE spot_reviews SET profile_key = replace(profile_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE profile_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE person_ratings SET rater_key = replace(rater_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE rater_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE person_ratings SET target_key = replace(target_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE target_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE guide_likes SET profile_key = replace(profile_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE profile_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE content_favorites SET profile_key = replace(profile_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE profile_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE content_shares SET profile_key = replace(profile_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE profile_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE saved_places SET profile_key = replace(profile_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE profile_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE saved_lists SET profile_key = replace(profile_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE profile_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE profile_views SET viewer_key = replace(viewer_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE viewer_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE profile_views SET target_key = replace(target_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE target_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE membership_interest SET profile_key = replace(profile_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE profile_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE user_settings SET profile_key = replace(profile_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE profile_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
--> statement-breakpoint
UPDATE settings_submissions SET profile_key = replace(profile_key, 'peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2', 'u_1a44f08db342f7012655f6fa240e') WHERE profile_key LIKE '%peer:muse1a47kvwcylpdv0jexmmwkrtgg8q7ke6zrc63nngyvf29cckwkx64s7t2qy2%';
