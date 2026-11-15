-- Warrior Within demo — initial tables.
-- Rule for every migration: only ADD tables/columns/indexes. Never drop or rewrite demo data.
-- All content is fictional demonstration data.

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(190) NOT NULL,
  display_name VARCHAR(80) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('patient','provider','admin') NOT NULL DEFAULT 'patient',
  persona_id VARCHAR(40) NOT NULL DEFAULT 'joe',
  status ENUM('active','disabled') NOT NULL DEFAULT 'active',
  must_change_password TINYINT(1) NOT NULL DEFAULT 0,
  temp_password_expires_at DATETIME NULL,
  session_version INT UNSIGNED NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  last_login_at DATETIME NULL,
  UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS invites (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  code_hash CHAR(64) NOT NULL,
  role ENUM('patient','provider') NOT NULL DEFAULT 'patient',
  note VARCHAR(120) NOT NULL DEFAULT '',
  created_by INT UNSIGNED NOT NULL,
  created_at DATETIME NOT NULL,
  expires_at DATETIME NOT NULL,
  used_at DATETIME NULL,
  used_by INT UNSIGNED NULL,
  revoked_at DATETIME NULL,
  UNIQUE KEY uq_invites_code (code_hash),
  CONSTRAINT fk_invites_creator FOREIGN KEY (created_by) REFERENCES users(id),
  CONSTRAINT fk_invites_user FOREIGN KEY (used_by) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS rides (
  id VARCHAR(48) NOT NULL PRIMARY KEY,
  owner_user_id INT UNSIGNED NOT NULL,
  status ENUM('pending','accepted','declined') NOT NULL DEFAULT 'pending',
  rider_name VARCHAR(100) NOT NULL,
  rider_dob VARCHAR(40) NOT NULL DEFAULT '',
  ahcccs_id VARCHAR(40) NOT NULL DEFAULT '',
  pickup VARCHAR(200) NOT NULL,
  dropoff VARCHAR(200) NOT NULL,
  service_date VARCHAR(40) NOT NULL,
  pickup_time VARCHAR(20) NOT NULL,
  reason VARCHAR(500) NOT NULL DEFAULT '',
  medical VARCHAR(3) NOT NULL DEFAULT 'Yes',
  wheelchair VARCHAR(3) NOT NULL DEFAULT 'No',
  instructions VARCHAR(500) NOT NULL DEFAULT '',
  company VARCHAR(80) NULL,
  company_phone VARCHAR(30) NULL,
  driver VARCHAR(60) NULL,
  vehicle VARCHAR(100) NULL,
  pickup_window VARCHAR(120) NULL,
  decline_reason VARCHAR(300) NULL,
  decided_by INT UNSIGNED NULL,
  created_at BIGINT UNSIGNED NOT NULL,
  decided_at BIGINT UNSIGNED NULL,
  KEY ix_rides_owner (owner_user_id),
  KEY ix_rides_created (created_at),
  CONSTRAINT fk_rides_owner FOREIGN KEY (owner_user_id) REFERENCES users(id),
  CONSTRAINT fk_rides_decider FOREIGN KEY (decided_by) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS rate_limit_events (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  bucket VARCHAR(120) NOT NULL,
  created_at DATETIME NOT NULL,
  KEY ix_rate_bucket (bucket, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS audit_log (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NULL,
  action VARCHAR(60) NOT NULL,
  details VARCHAR(255) NOT NULL DEFAULT '',
  ip VARCHAR(45) NOT NULL DEFAULT '',
  created_at DATETIME NOT NULL,
  KEY ix_audit_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
