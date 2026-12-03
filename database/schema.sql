CREATE DATABASE IF NOT EXISTS titiptahu
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE titiptahu;

CREATE TABLE users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  phone VARCHAR(30) NULL,
  role ENUM('user', 'admin') NOT NULL DEFAULT 'user',
  email_verified_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE categories (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL UNIQUE,
  slug VARCHAR(90) NOT NULL UNIQUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE reports (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  category_id BIGINT UNSIGNED NOT NULL,
  type ENUM('lost', 'found') NOT NULL,
  title VARCHAR(160) NOT NULL,
  description TEXT NOT NULL,
  brand VARCHAR(100) NULL,
  color VARCHAR(60) NULL,
  location_label VARCHAR(180) NOT NULL,
  occurred_at DATETIME NOT NULL,
  status ENUM('pending', 'published', 'matched', 'resolved', 'rejected') NOT NULL DEFAULT 'pending',
  -- Secret ownership details must never be returned by public report endpoints.
  secret_details TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_reports_user FOREIGN KEY (user_id) REFERENCES users(id),
  CONSTRAINT fk_reports_category FOREIGN KEY (category_id) REFERENCES categories(id),
  INDEX idx_reports_type_status (type, status),
  INDEX idx_reports_category (category_id),
  INDEX idx_reports_occurred (occurred_at)
) ENGINE=InnoDB;

CREATE TABLE report_images (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  report_id BIGINT UNSIGNED NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_report_images_report FOREIGN KEY (report_id) REFERENCES reports(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE matches (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  lost_report_id BIGINT UNSIGNED NOT NULL,
  found_report_id BIGINT UNSIGNED NOT NULL,
  score DECIMAL(5,2) NOT NULL DEFAULT 0,
  status ENUM('suggested', 'reviewed', 'dismissed', 'confirmed') NOT NULL DEFAULT 'suggested',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_matches_lost FOREIGN KEY (lost_report_id) REFERENCES reports(id),
  CONSTRAINT fk_matches_found FOREIGN KEY (found_report_id) REFERENCES reports(id),
  UNIQUE KEY uq_report_match (lost_report_id, found_report_id)
) ENGINE=InnoDB;

CREATE TABLE claims (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  report_id BIGINT UNSIGNED NOT NULL,
  claimant_id BIGINT UNSIGNED NOT NULL,
  ownership_answer TEXT NOT NULL,
  evidence_url VARCHAR(500) NULL,
  status ENUM('submitted', 'under_review', 'approved', 'rejected', 'cancelled') NOT NULL DEFAULT 'submitted',
  reviewed_by BIGINT UNSIGNED NULL,
  reviewed_at DATETIME NULL,
  review_note TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_claims_report FOREIGN KEY (report_id) REFERENCES reports(id),
  CONSTRAINT fk_claims_user FOREIGN KEY (claimant_id) REFERENCES users(id),
  CONSTRAINT fk_claims_reviewer FOREIGN KEY (reviewed_by) REFERENCES users(id),
  INDEX idx_claims_report_status (report_id, status)
) ENGINE=InnoDB;

CREATE TABLE handovers (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  claim_id BIGINT UNSIGNED NOT NULL UNIQUE,
  verification_code_hash VARCHAR(255) NULL,
  status ENUM('pending', 'scheduled', 'completed', 'cancelled') NOT NULL DEFAULT 'pending',
  scheduled_at DATETIME NULL,
  completed_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_handovers_claim FOREIGN KEY (claim_id) REFERENCES claims(id)
) ENGINE=InnoDB;

CREATE TABLE notifications (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  title VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  read_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_notifications_user FOREIGN KEY (user_id) REFERENCES users(id),
  INDEX idx_notifications_user_read (user_id, read_at)
) ENGINE=InnoDB;

INSERT INTO categories (name, slug) VALUES
  ('Elektronik', 'elektronik'),
  ('Dokumen & Kartu', 'dokumen-kartu'),
  ('Aksesori', 'aksesori'),
  ('Pakaian', 'pakaian'),
  ('Lainnya', 'lainnya');
