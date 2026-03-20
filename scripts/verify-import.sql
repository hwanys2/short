-- Run after data_import.sql + 002_after_data_import.sql
SELECT 'users' AS t, COUNT(*) AS n FROM users
UNION ALL
SELECT 'urls', COUNT(*) FROM urls;

SELECT 'max_user_id' AS k, MAX(id)::text AS v FROM users
UNION ALL
SELECT 'max_url_id', MAX(id)::text FROM urls;

SELECT id, username, LEFT(password_hash, 7) AS hash_prefix FROM users WHERE id = 1;
