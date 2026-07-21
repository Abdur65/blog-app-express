-- migrate:up

UPDATE users
  SET uuid = UUID()
  WHERE uuid IS NULL;

  UPDATE blogs AS b
  INNER JOIN users AS u ON u.id = b.author_id
  SET b.author_uuid = u.uuid
  WHERE b.author_uuid IS NULL;

  ALTER TABLE users
    MODIFY COLUMN uuid CHAR(36)
      CHARACTER SET ascii
      COLLATE ascii_bin
      NOT NULL;

  ALTER TABLE blogs
    MODIFY COLUMN author_uuid CHAR(36)
      CHARACTER SET ascii
      COLLATE ascii_bin
      NOT NULL;

-- migrate:down

ALTER TABLE blogs
    MODIFY COLUMN author_uuid CHAR(36)
      CHARACTER SET ascii
      COLLATE ascii_bin
      NULL;

  ALTER TABLE users
    MODIFY COLUMN uuid CHAR(36)
      CHARACTER SET ascii
      COLLATE ascii_bin
      NULL