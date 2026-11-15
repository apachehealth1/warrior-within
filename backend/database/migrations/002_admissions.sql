-- Warrior Within demo — centralized admission requests (release 1.1.0).
-- ADD-ONLY: new tables. Existing users, rides and other data are not touched.
-- All content is fictional demonstration data. No insurance details, diagnoses or medical records.

-- Which admissions a provider account handles: one fictional facility and its service categories.
CREATE TABLE IF NOT EXISTS provider_profiles (
  user_id INT UNSIGNED NOT NULL PRIMARY KEY,
  facility_id VARCHAR(60) NULL,
  categories VARCHAR(200) NOT NULL DEFAULT '',
  updated_at DATETIME NOT NULL,
  CONSTRAINT fk_profiles_user FOREIGN KEY (user_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admission_requests (
  id VARCHAR(48) NOT NULL PRIMARY KEY,
  owner_user_id INT UNSIGNED NOT NULL,
  client_key VARCHAR(64) NOT NULL,
  service_type ENUM('bhrf','residential','iop','outpatient','counseling') NOT NULL,
  routing ENUM('facility','network') NOT NULL,
  facility_id VARCHAR(60) NULL,
  status ENUM('submitted','under_review','more_info','accepted','declined') NOT NULL DEFAULT 'submitted',
  applicant_name VARCHAR(100) NOT NULL,
  applicant_dob VARCHAR(40) NOT NULL DEFAULT '',
  preferred_start VARCHAR(40) NOT NULL DEFAULT '',
  reason VARCHAR(600) NOT NULL DEFAULT '',
  responder_user_id INT UNSIGNED NULL,
  responder_facility_id VARCHAR(60) NULL,
  created_at BIGINT UNSIGNED NOT NULL,
  updated_at BIGINT UNSIGNED NOT NULL,
  UNIQUE KEY uq_admission_client (owner_user_id, client_key),
  KEY ix_admission_owner (owner_user_id),
  KEY ix_admission_route (routing, service_type, facility_id),
  KEY ix_admission_created (created_at),
  CONSTRAINT fk_admission_owner FOREIGN KEY (owner_user_id) REFERENCES users(id),
  CONSTRAINT fk_admission_responder FOREIGN KEY (responder_user_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Every step in a request's life (who, when, what, message). Also the source of member notifications.
CREATE TABLE IF NOT EXISTS admission_events (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  request_id VARCHAR(48) NOT NULL,
  actor_user_id INT UNSIGNED NULL,
  actor_name VARCHAR(80) NOT NULL DEFAULT '',
  facility_id VARCHAR(60) NULL,
  type ENUM('submitted','review_started','more_info','member_reply','accepted','declined','passed') NOT NULL,
  message VARCHAR(1000) NOT NULL DEFAULT '',
  created_at BIGINT UNSIGNED NOT NULL,
  KEY ix_events_request (request_id, id),
  CONSTRAINT fk_events_request FOREIGN KEY (request_id) REFERENCES admission_requests(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
