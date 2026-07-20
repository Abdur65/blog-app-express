-- migrate:up
ALTER TABLE users
    ADD COLUMN uuid CHAR(36)
      CHARACTER SET ascii
      COLLATE ascii_bin
      NULL
      AFTER id;

  UPDATE users
  SET uuid = UUID()
  WHERE uuid IS NULL;

  ALTER TABLE users
    ADD UNIQUE KEY uq_users_uuid (uuid);

  ALTER TABLE blogs
    ADD COLUMN author_uuid CHAR(36)
      CHARACTER SET ascii
      COLLATE ascii_bin
      NULL
      AFTER author_id;

  UPDATE blogs AS b
  INNER JOIN users AS u ON u.id = b.author_id
  SET b.author_uuid = u.uuid
  WHERE b.author_uuid IS NULL;

  ALTER TABLE blogs
    ADD KEY idx_blogs_author_uuid (author_uuid),
    ADD CONSTRAINT fk_blogs_author_uuid
      FOREIGN KEY (author_uuid)
      REFERENCES users (uuid)
      ON DELETE CASCADE;

-- migrate:down

ALTER TABLE blogs
    DROP FOREIGN KEY fk_blogs_author_uuid,
    DROP INDEX idx_blogs_author_uuid,
    DROP COLUMN author_uuid;

  ALTER TABLE users
    DROP INDEX uq_users_uuid,
    DROP COLUMN uuid;