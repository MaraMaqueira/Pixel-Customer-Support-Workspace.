BEGIN;
CREATE TABLE workspaces (id uuid PRIMARY KEY, name text NOT NULL CHECK (length(trim(name)) > 0));
CREATE TABLE users (id uuid PRIMARY KEY);
CREATE TABLE memberships (
 workspace_id uuid NOT NULL REFERENCES workspaces(id),
 user_id uuid NOT NULL REFERENCES users(id),
 role text NOT NULL CHECK (role IN ('operator','editor','admin')),
 active boolean NOT NULL DEFAULT true,
 PRIMARY KEY (workspace_id,user_id)
);
CREATE TABLE procedures (
 workspace_id uuid NOT NULL REFERENCES workspaces(id),
 id uuid NOT NULL,
 title text NOT NULL CHECK (length(trim(title)) > 0),
 body text NOT NULL,
 status text NOT NULL CHECK (status IN ('draft','published')),
 PRIMARY KEY (workspace_id,id)
);
-- The runtime role must not own tables, be superuser or have BYPASSRLS.
ALTER TABLE procedures ENABLE ROW LEVEL SECURITY;
ALTER TABLE procedures FORCE ROW LEVEL SECURITY;
CREATE POLICY procedure_read ON procedures FOR SELECT USING (
 workspace_id = nullif(current_setting('pixel.workspace_id',true),'')::uuid
 AND EXISTS (
 SELECT 1 FROM memberships m WHERE m.workspace_id = procedures.workspace_id
 AND m.user_id = nullif(current_setting('pixel.user_id',true),'')::uuid
 AND m.active AND (procedures.status = 'published' OR m.role IN ('editor','admin'))
 )
);
-- No write policies: mutations are intentionally unavailable to runtime roles.
COMMIT;
