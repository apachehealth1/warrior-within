-- Warrior Within demo — automatic member messages for provider responses (release 1.1.0).
-- ADD-ONLY: one new table. Existing users, rides, admission requests and other data are not touched.
-- All content is fictional demonstration data.

CREATE TABLE IF NOT EXISTS member_messages (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  category ENUM('admission','transportation') NOT NULL,
  title VARCHAR(120) NOT NULL,
  body VARCHAR(2500) NOT NULL,
  status_label VARCHAR(60) NOT NULL DEFAULT '',
  link_type ENUM('admission','ride') NOT NULL,
  link_id VARCHAR(48) NOT NULL,
  dedupe_key VARCHAR(120) NOT NULL,
  created_at BIGINT UNSIGNED NOT NULL,
  read_at BIGINT UNSIGNED NULL,
  -- One message per event: a retried or repeated action can never create a second copy.
  UNIQUE KEY uq_member_message (user_id, dedupe_key),
  KEY ix_member_messages_user (user_id, created_at),
  CONSTRAINT fk_member_messages_user FOREIGN KEY (user_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
