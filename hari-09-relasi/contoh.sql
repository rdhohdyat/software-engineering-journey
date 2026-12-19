-- Potongan DDL untuk dibaca di editor.
CREATE TABLE penulis (id INTEGER PRIMARY KEY);
CREATE TABLE buku (
  id INTEGER PRIMARY KEY,
  penulis_id INTEGER NOT NULL REFERENCES penulis(id)
);
