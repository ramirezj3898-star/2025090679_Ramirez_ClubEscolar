-- Base de datos del examen extraordinario de Programación Web
-- Ejecutar completo en MySQL Workbench (o con: mysql -u root -p < club_escolar.sql)

DROP DATABASE IF EXISTS club_escolar;
CREATE DATABASE club_escolar CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE club_escolar;

CREATE TABLE inscripciones (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(80) NOT NULL,
  correo VARCHAR(100) NOT NULL,
  grupo VARCHAR(10) NOT NULL,
  club VARCHAR(40) NOT NULL,
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO inscripciones (nombre, correo, grupo, club) VALUES
  ('Ana López', 'ana.lopez@correo.com', '5IM7', 'Ajedrez'),
  ('Luis Pérez', 'luis.perez@correo.com', '5IM8', 'Robótica'),
  ('María Torres', 'maria.torres@correo.com', '5IM7', 'Danza');
