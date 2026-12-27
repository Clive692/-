UPDATE activities SET disclaimer_url = '';
--> statement-breakpoint
UPDATE activities SET disclaimer = replace(disclaimer, '参与者报名既是签字同意“免责声明”与如下群规：', '参与者报名既是签字同意“免责声明”与登山队队规。');
--> statement-breakpoint
UPDATE activities SET disclaimer = replace(disclaimer, '参与者报名既是签字同意“免责声明”与登山队队规：', '参与者报名既是签字同意“免责声明”与登山队队规。');
