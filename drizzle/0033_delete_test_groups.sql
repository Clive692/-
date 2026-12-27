DELETE FROM messages WHERE thread_key IN (SELECT 'group:' || id FROM chat_groups WHERE name LIKE '%测试%' OR lower(name) LIKE '%test%');
--> statement-breakpoint
DELETE FROM chat_group_members WHERE group_id IN (SELECT id FROM chat_groups WHERE name LIKE '%测试%' OR lower(name) LIKE '%test%');
--> statement-breakpoint
DELETE FROM chat_groups WHERE name LIKE '%测试%' OR lower(name) LIKE '%test%';
--> statement-breakpoint
DELETE FROM messages WHERE thread_key IN (SELECT 'activity:' || id FROM activities WHERE title LIKE '%测试%' OR lower(title) LIKE '%test%');
--> statement-breakpoint
DELETE FROM activity_members WHERE activity_id IN (SELECT id FROM activities WHERE title LIKE '%测试%' OR lower(title) LIKE '%test%');
--> statement-breakpoint
DELETE FROM carpool_cars WHERE activity_id IN (SELECT id FROM activities WHERE title LIKE '%测试%' OR lower(title) LIKE '%test%');
--> statement-breakpoint
DELETE FROM reviews WHERE activity_id IN (SELECT id FROM activities WHERE title LIKE '%测试%' OR lower(title) LIKE '%test%');
--> statement-breakpoint
DELETE FROM activities WHERE title LIKE '%测试%' OR lower(title) LIKE '%test%';
